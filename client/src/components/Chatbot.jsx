import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Loader2 } from 'lucide-react'; // Assuming lucide-react is installed

export default function Chatbot({ prediction }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        question: input,
        prediction,
      });
      setMessages((prev) => [...prev, { sender: "bot", text: res.data.answer }]);
    } catch (error) {
      console.error("Chatbot API error:", error);
      setMessages((prev) => [...prev, { sender: "bot", text: "Oops, something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">💬 Chatbot Assistant</h3>
      <div className="flex flex-col space-y-4 h-80 overflow-y-auto p-4 border border-gray-200 rounded-2xl bg-gray-50 mb-4">
        {messages.length === 0 && (
          <p className="text-center text-gray-500 italic">No messages yet. Ask a question to get started!</p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`p-3 rounded-2xl max-w-[80%] ${
                msg.sender === "user"
                  ? "bg-green-500 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-800 rounded-bl-none"
              }`}
            >
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          className="flex-1 border p-3 rounded-l-2xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="e.g., 'How do I treat this problem?'"
          disabled={loading}
        />
        <button
          className="bg-green-600 text-white px-6 rounded-r-2xl font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400"
          onClick={sendMessage}
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="animate-spin" />
          ) : (
            "Send"
          )}
        </button>
      </div>
    </div>
  );
}
