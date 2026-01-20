import { FaDiscord, FaComments } from "react-icons/fa";
import { Button } from "../ui/button";
import { motion } from "framer-motion";

export function DiscordCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg relative overflow-hidden group"
        >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <FaDiscord size={80} />
            </div>

            <div className="relative z-10 space-y-4 text-center">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors">
                    <FaComments className="text-indigo-400 text-xl" />
                </div>

                <div>
                    <h3 className="text-white font-bold text-lg mb-1">Ainda com dúvidas?</h3>
                    <p className="text-slate-400 text-xs">Entre na nossa comunidade e converse com outros alunos e especialistas.</p>
                </div>

                <a
                    href="https://discord.gg/knwYUfkG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all h-10 px-4 py-2 rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50"
                >
                    <FaDiscord className="mr-2 text-lg" /> ACESSAR DISCORD
                </a>
            </div>
        </motion.div>
    );
}
