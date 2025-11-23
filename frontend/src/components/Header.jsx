import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Header = () => {
    return (
        <motion.header
            className="w-full max-w-4xl mx-auto py-12 flex flex-col items-center justify-center text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <motion.div
                className="flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass-panel border-indigo-500/30"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <Sparkles size={16} className="text-indigo-400" />
                <span className="text-xs font-medium text-indigo-200 tracking-wide uppercase">AI Powered Learning</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
                Study <span className="text-gradient">Assistant</span>
            </h1>

            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
                Your intelligent companion for deep work and learning. Ask anything, get instant clarity.
            </p>
        </motion.header>
    );
};

export default Header;
