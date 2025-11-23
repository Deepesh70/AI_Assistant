import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const AnswerDisplay = ({ answer, loading }) => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        if (!answer) return;
        navigator.clipboard.writeText(answer);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-3xl mx-auto mt-8 min-h-[200px]">
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center h-40 space-y-4"
                    >
                        <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                        <p className="text-slate-400 animate-pulse">Thinking...</p>
                    </motion.div>
                ) : answer ? (
                    <motion.div
                        key="answer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel rounded-2xl p-8 relative overflow-hidden"
                    >
                        <div className="absolute top-4 right-4">
                            <button
                                onClick={copyToClipboard}
                                className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                                title="Copy to clipboard"
                            >
                                {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                            </button>
                        </div>

                        <div className="prose prose-invert max-w-none">
                            <div className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                                {answer}
                            </div>
                        </div>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </div>
    );
};

export default AnswerDisplay;
