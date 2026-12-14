import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Message from "./models/Message.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "https://w3eng.github.io",
  "http://localhost:5000",
];

app.use(cors({
  origin: allowedOrigins,
}));

app.use(express.json());

/* -------- POŁĄCZENIE Z MONGODB -------- */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB połączone ✅"))
  .catch((err) => console.error("Błąd MongoDB:", err));

/* -------- ROUTA KONTAKT -------- */

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

 if (
  !name?.trim() ||
  !email?.trim() ||
  !message?.trim()
) {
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
  return res.status(400).json({
    success: false,
    message: "Wszystkie pola są wymagane.",
  });
}

  try {
    const newMessage = new Message({
      name,
      email,
      message,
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