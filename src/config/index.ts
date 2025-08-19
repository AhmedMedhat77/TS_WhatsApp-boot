import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  DB_NAME: string;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_ENCRYPT: boolean;
  WHATS_APP_TOKEN: string;
  WHATS_APP_URL: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  DB_NAME: process.env.DB_NAME || "",
  DB_USER: process.env.DB_USER || "",
  DB_PASSWORD: process.env.DB_PASSWORD || "",
  DB_HOST: process.env.DB_HOST || "",
  DB_PORT: Number(process.env.DB_PORT) || 1433,
  DB_ENCRYPT: process.env.DB_ENCRYPT === "true",
  WHATS_APP_TOKEN: process.env.WHATS_APP_TOKEN || "",
  WHATS_APP_URL: process.env.WHATS_APP_URL || "",
};

export default config;
