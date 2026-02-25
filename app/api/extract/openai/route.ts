import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs";
import path from "path";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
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

        for (const file of files) {
            console.log(`Processing extracted image for: ${file.name}`);

            // The base64 string comes from the client-side canvas
            const base64Image = file.base64.split(",")[1] || file.base64;

            // Send to OpenAI Vision
            const response = await openai.chat.completions.create({
                model: "gpt-4o",
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: "Extract all data from this receipt/invoice. Identify the company name from the logo if possible. Extract all table rows and key-value pairs (Date, Total, etc.). Format as clear text or a table-like structure. If there are status icons, translate them to text.",
                            },
                            {
                                type: "image_url",
                                image_url: {
                                    url: `data:image/png;base64,${base64Image}`,
                                },
                            },
                        ],
                    },
                ],
            });

            const extractedText = response.choices[0].message.content || "";

            // Save to .txt file
            const fileNameWithoutExt = path.parse(file.name).name;
            const txtPath = path.join(txtDir, `${fileNameWithoutExt}.txt`);
            fs.writeFileSync(txtPath, extractedText);

            console.log(`Successfully extracted and saved: ${txtPath}`);

            results.push({
                fileName: file.name,
                txtPath: txtPath,
                content: extractedText
            });
        }

        return NextResponse.json({ success: true, results });
    } catch (error: any) {
        console.error("Extraction error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
