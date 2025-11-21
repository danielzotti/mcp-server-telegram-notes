import dotenv from "dotenv";
dotenv.config();

if (!process.env.TELEGRAM_TOKEN) {
  throw new Error("Missing TELEGRAM_TOKEN in .env");
}

export const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
export const TELEGRAM_PERSONAL_CHAT_ID = process.env.TELEGRAM_PERSONAL_CHAT_ID || "";
export const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;
