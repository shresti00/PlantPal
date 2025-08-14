import dotenv from "dotenv";
dotenv.config();

export const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("ERROR: GEMINI_API_KEY is not defined in the .env file.");
  process.exit(1); // Exit the application if the key is missing
}