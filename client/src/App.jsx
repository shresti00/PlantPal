import { useState } from "react";
import axios from "axios";
import Chatbot from "./components/chatbot.jsx";
import { CircleLoader } from 'react-spinners';
import { CloudUpload } from 'lucide-react'; // Assuming you have lucide-react installed

export default function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const handleImageUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setLoading(true);
    setError(null);
    setPrediction(null);

    const formData = new FormData();
    formData.append("image", uploadedFile);

    try {
      const res = await axios.post("http://localhost:5000/api/detect", formData);
      setPrediction(res.data);
    } catch (err) {
      console.error("Error detecting disease:", err);
      setError("Detection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center justify-center font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-green-700">PlantPal 🌱</h1>
          <p className="mt-2 text-lg text-gray-600">Your AI-powered plant disease diagnostic tool</p>
        </div>

        <div className="relative border-4 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-green-400 transition-colors cursor-pointer group">
          <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
            <CloudUpload className="w-16 h-16 text-gray-400 group-hover:text-green-500 transition-colors"/>
            <span className="mt-4 text-xl font-semibold text-gray-600 group-hover:text-green-600">
              {file ? file.name : 'Click or drop an image here'}
            </span>
            <span className="mt-1 text-sm text-gray-400">Accepted formats: .jpg, .jpeg, .png</span>
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        {loading && (
          <div className="mt-6 flex flex-col items-center justify-center">
            <CircleLoader color="#34D399" size={40} />
            <p className="mt-2 text-gray-500">Detecting... this may take a moment.</p>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 text-center text-red-700 bg-red-100 rounded-lg">
            {error}
          </div>
        )}

        {prediction && (
          <div className="mt-8 p-6 bg-green-100 rounded-2xl shadow-inner">
            <h2 className="text-3xl font-bold text-green-800 mb-4 text-center">🌿 Detection Result</h2>
            <div className="text-gray-700 text-lg space-y-2">
              <p><strong>Disease:</strong> <span className="text-green-900 font-semibold">{prediction.predicted_class}</span></p>
              <p><strong>Confidence:</strong> <span className="text-green-900 font-semibold">{(prediction.confidence * 100).toFixed(2)}%</span></p>
            </div>
            <Chatbot prediction={prediction} />
          </div>
        )}
      </div>
    </div>
  );
}
