import { useState } from "react";
import Background from "./components/Background";
import Header from "./components/Header";
import QuestionInput from "./components/QuestionInput";
import AnswerDisplay from "./components/AnswerDisplay";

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
    <div className="relative min-h-screen flex flex-col items-center p-6 md:p-12">
      <Background />

      <main className="w-full max-w-5xl flex flex-col items-center z-10">
        <Header />

        <QuestionInput
          prompt={prompt}
          setPrompt={setPrompt}
          askAI={askAI}
          loading={loading}
        />

        <AnswerDisplay
          answer={answer}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default App;
