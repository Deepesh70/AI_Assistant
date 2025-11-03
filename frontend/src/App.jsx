import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {
    const res = await fetch("http://localhost:5000/api/ai/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    setAnswer(data.answer);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">Study Assistant (AI)</h1>

      <textarea
        className="w-full max-w-xl h-32 p-4 border rounded-lg"
        placeholder="Ask your question..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={askAI}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Ask AI
      </button>

      <div className="w-full max-w-xl mt-8 p-4 bg-white rounded-lg shadow">
        <h2 className="text-xl font-bold mb-2">Answer:</h2>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default App;
