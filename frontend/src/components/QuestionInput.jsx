import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";

const QuestionInput = ({ prompt, setPrompt, askAI, loading }) => {
    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            askAI();
        }
    };

    return (
        <motion.div
            className="w-full max-w-3xl mx-auto relative z-10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
        >
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative glass-input rounded-2xl p-2">
                    <textarea
                        className="w-full bg-transparent text-slate-200 placeholder-slate-500 p-4 min-h-[120px] resize-none focus:outline-none text-lg leading-relaxed"
                        placeholder="What would you like to learn about today?"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={loading}
                    />

                    <div className="flex justify-between items-center px-4 pb-2">
                        <span className="text-xs text-slate-500 font-medium">
                            Press Enter to ask
                        </span>
                        <motion.button
                            onClick={askAI}
                            disabled={loading || !prompt.trim()}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-indigo-500/20"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <ArrowRight size={20} />
                            )}
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default QuestionInput;
