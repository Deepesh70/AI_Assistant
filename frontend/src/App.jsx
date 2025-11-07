import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Loader2 } from "lucide-react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setAnswer(data.answer || "No response from AI.");
    } catch (error) {
      setAnswer("Error: Could not connect to AI service. " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 flex flex-col items-center p-8">
      <Motion.h1
        className="text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        Study Assistant (AI)
      </Motion.h1>

      <Motion.textarea
        className="w-full max-w-2xl h-36 p-4 border border-gray-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
        placeholder="Ask your question here..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
      />

      <Motion.button
        onClick={askAI}
        disabled={loading}
        className="mt-5 bg-blue-600 hover:bg-blue-700 transition-all text-white px-8 py-3 rounded-full shadow-lg flex items-center gap-2 disabled:opacity-70"
        whileTap={{ scale: 0.95 }}
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : "Ask AI"}
      </Motion.button>

      <Motion.div
        className="w-full max-w-2xl mt-10 p-6 bg-white rounded-2xl shadow-md border border-gray-100"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Answer:</h2>
        <div className="text-gray-700 whitespace-pre-line leading-relaxed">
          {loading ? "Thinking..." : answer || "Ask something to get started!"}
        </div>
      </Motion.div>
    </div>
  );
}

export default App;
