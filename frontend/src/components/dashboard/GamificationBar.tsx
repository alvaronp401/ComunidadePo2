import { motion } from "framer-motion";

interface GamificationBarProps {
    progressPercentage: number;
}

export function GamificationBar({ progressPercentage }: GamificationBarProps) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden mx-auto max-w-4xl">
            <div className="flex justify-between items-end mb-2 relative z-10">
                <div>
                    <h3 className="text-amber-500 font-cinzel text-lg">Progresso no Treinamento</h3>
                    <p className="text-slate-500 text-xs">Complete as aulas para desbloquear o próximo módulo.</p>
                </div>
                <span className="text-amber-500 font-bold font-cinzel text-2xl">{progressPercentage}%</span>
            </div>
            {/* Progress Bar Track */}
            <div className="h-3 bg-slate-800 rounded-full overflow-hidden relative z-10">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1.0, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-amber-600 to-amber-400"
                />
            </div>
        </div>
    );
}
