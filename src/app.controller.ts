import express, { Express } from "express";
import config from "./config";
import { connectDB } from "./DB";
import { globalErrorHandler } from "./utils/error/globalErrorHandler";
import { sendWhatsappMessage } from "./utils/whatsapp/SendMessage";
import cors from "cors";
import { AppError } from "./utils/error/AppError";

const bootstrap = (app: Express): void => {
  connectDB();
  app.use(express.json());
  app.use(
    cors({
      origin: "*",
    })
  );

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.use(globalErrorHandler);

  app.post("/send-template-message", async (req, res) => {
    const { to } = req.body;
    const response = await sendWhatsappMessage({
      to,
      template: { language: { code: "en_US" }, name: "appointment_confirmation" },
      type: "template",
      messaging_product: "whatsapp",
    });
    console.log(response);
    if (response.messages[0].message_status === "accepted") {
      return res
        .status(200)
        .json({ message: "Message sent successfully", data: response.messages, success: true });
    } else {
      throw new AppError("Failed to send template message", 500);
    }
  });

  app.use(globalErrorHandler);

  app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
  });
};

export default bootstrap;
