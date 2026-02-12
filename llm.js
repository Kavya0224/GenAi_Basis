import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey : "AIzaSyCFbbhU4GmXHdIXTt4SbmSFuEHw2AiDbk4"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "2+2",
  });
  console.log(response.text);
}

await main();