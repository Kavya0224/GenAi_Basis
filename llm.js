import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({ apiKey: "AIzaSyCFbbhU4GmXHdIXTt4SbmSFuEHw2AiDbk4" });
-------------------------------------------------------------------------------------------
  //stores chats
const history = [];

async function chatting(prob) {
  // Push user message correctly
  history.push({
    role: "user",
    parts: [{ text: prob }]
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: history,
  });

  // Push model response correctly
  history.push({
    role: "model",
    parts: [{ text: response.text }]
  });

  console.log("AI:", response.text);
}
------------------------------------------------------------------------------------------
//answer on basis trained data
  async function main() {
  while (true) {
    const prob = readlineSync.question("Ask any question --> ");
    
    if (prob.toLowerCase() === "exit") break;

    await chatting(prob);
  }
}

main();

