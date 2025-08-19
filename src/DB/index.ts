import config from "../config";
import sql from "mssql";

const mssqlConfig: sql.config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST || "",
  database: process.env.DB_NAME,
  options: {
    encrypt: process.env.DB_ENCRYPT === "false",
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === "true",
  },
};

export const connectDB = async () => {
  try {
    await sql.connect(mssqlConfig);
    console.log("Connected to SQL Server");
  } catch (error) {
    console.log(error);
  }
};
