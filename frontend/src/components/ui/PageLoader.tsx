import { motion } from "framer-motion";

export function PageLoader() {
    return (
        <div className="flex items-center justify-center w-full h-full min-h-[50vh]">
            <motion.div
                className="relative w-24 h-24"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
                {/* Outer Ring */}
                <span className="absolute inset-0 rounded-full border-4 border-slate-700 border-t-blue-500 opacity-70" />

                {/* Inner Pulsing Core */}
                <motion.div
                    className="absolute inset-4 bg-blue-600/20 rounded-full blur-md"
                    animate={{ scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            </motion.div>

            <p
                className="absolute mt-32 text-slate-400 text-sm font-medium tracking-wider"
            >
                CARREGANDO DADOS...
            </p>
        </div>
    );
}
