import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Message from "./models/Message.js";
import { rateLimit } from "express-rate-limit";

dotenv.config();

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "https://w3eng.github.io",
  "http://localhost:5173",
];

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minut
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Zbyt wiele prób wysłania wiadomości. Spróbuj ponownie za 15 minut.",
  },
});

app.use(cors({
  origin: allowedOrigins,
}));

app.use(express.json());

/* -------- POŁĄCZENIE Z MONGODB -------- */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB połączone ✅"))
  .catch((err) => console.error("Błąd MongoDB:", err));

/* -------- ROUTA KONTAKT -------- */


app.post("/api/contact", contactLimiter, async (req, res) => {
  const { name, email, message } = req.body;

  // Sprawdzanie typów i pustych pól
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Wszystkie pola są wymagane.",
    });
  }

  // Limity długości
  if (
    name.length > 80 ||
    email.length > 120 ||
    message.length > 3000
  ) {
    return res.status(400).json({
      success: false,
      message: "Przekroczono maksymalną długość jednego z pól.",
    });
  }

  try {
    const newMessage = new Message({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    await newMessage.save();

    res.json({
      success: true,
      message: "Wiadomość zapisana w bazie danych!",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Błąd zapisu do bazy.",
    });
  }
});


/* -------- START -------- */

app.listen(PORT, () => {
  console.log(`Serwer działa na http://localhost:${PORT}`);
});