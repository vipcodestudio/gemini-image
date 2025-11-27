import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
})

const analyzeImage = async (image: string, prompt: string) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            {
                inlineData: {
                    mimeType: 'image/png',
                    data: image
                }
            },
            {
                text: prompt
            }
        ]
    });

    return response.text;
}

export async function POST(request: Request) {
    const req = await request.formData();
    const image = req.get('image') as File;
    const prompt = req.get('prompt') as string;

    const dataImage = await image
        .arrayBuffer()
        .then((buf) => Buffer.from(buf).toString('base64'));

    const response = await analyzeImage(dataImage, prompt);

    return Response.json({ response });
}