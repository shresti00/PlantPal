import express from "express";
import cors from "cors";
import detectRoute from "./routes/detect.js";
import chatRoute from "./routes/chat.js";

// Import a file that handles dotenv.config() for you
import "./config.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/detect", detectRoute);
app.use("/api/chat", chatRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));