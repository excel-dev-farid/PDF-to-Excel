import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
    const apiKey = process.env.GOOGLE_API_KEY?.trim();
    console.log("Gemini API Key loaded:", apiKey ? `${apiKey.slice(0, 5)}...${apiKey.slice(-5)}` : "MISSING");

    if (!apiKey) {
        return NextResponse.json({ error: "Google API Key is missing in .env" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        const body = await req.json();
        const { files } = body; // Array of { name: string, base64: string }

        if (!files || files.length === 0) {
            return NextResponse.json({ error: "No image data provided" }, { status: 400 });
        }

        const results = [];

        // Ensure txt directory exists
        const txtDir = path.join(process.cwd(), "txt");
        if (!fs.existsSync(txtDir)) {
            fs.mkdirSync(txtDir);
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        for (const file of files) {
            console.log(`Processing ${file.name} with Gemini...`);

            const base64Data = file.base64.split(",")[1] || file.base64;
            const prompt = "Extract all data from this receipt/invoice. Identify the company name from the logo. Extract all table rows and key-value pairs (Date, Total, etc.). Format as clear text.";

            let extractedText = "";
            let retries = 5;
            let waitTime = 10000; // Start with 10s wait

            while (retries > 0) {
                try {
                    const result = await model.generateContent([
                        prompt,
                        {
                            inlineData: {
                                data: base64Data,
                                mimeType: "image/png",
                            },
                        },
                    ]);
                    extractedText = result.response.text();
                    break;
                } catch (err: any) {
                    if (err.status === 429 && retries > 1) {
                        console.warn(`Rate limit! Waiting ${waitTime / 1000}s and retrying ${file.name}...`);
                        await new Promise(resolve => setTimeout(resolve, waitTime));
                        waitTime += 5000;
                        retries--;
                    } else {
                        throw err;
                    }
                }
            }

            const fileNameWithoutExt = path.parse(file.name).name;
            const txtPath = path.join(txtDir, `${fileNameWithoutExt}.txt`);
            fs.writeFileSync(txtPath, extractedText);

            results.push({
                fileName: file.name,
                txtPath: txtPath,
                content: extractedText
            });

            // Delay between files for free tier
            await new Promise(resolve => setTimeout(resolve, 3000));
        }

        return NextResponse.json({ success: true, results });
    } catch (error: any) {
        console.error("Gemini Extraction error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
