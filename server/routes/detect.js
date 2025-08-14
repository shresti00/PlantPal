import express from "express";
import axios from "axios";
import multer from "multer";
import FormData from "form-data"; // 👈 Import form-data
import fs from 'fs';

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No image file provided." });
    }

    try {
        const mlModelApiUrl = "https://03ac6ff8a0dd.ngrok-free.app/predict";

        const formData = new FormData(); // 👈 Use the form-data library
        formData.append("image", fs.createReadStream(req.file.path)); // 👈 Use a read stream

        const mlResponse = await axios.post(mlModelApiUrl, formData, {
            headers: formData.getHeaders(), // 👈 Correctly set headers
        });

        const prediction = mlResponse.data;
        res.json(prediction);

    } catch (error) {
        console.error("ML model API error:", error);
        res.status(500).json({ error: "Detection failed." });
    } finally {
        // It's good practice to delete the temporary file after use
        fs.unlinkSync(req.file.path);
    }
});

export default router;