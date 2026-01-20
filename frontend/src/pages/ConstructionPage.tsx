import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHammer, FaArrowLeft } from "react-icons/fa";
import { Button } from "../components/ui/button";

export function ConstructionPage() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center border-2 border-amber-500/30 text-amber-500 relative"
            >
                <FaHammer size={40} className="animate-pulse" />
            </motion.div>

            <div className="space-y-4 max-w-lg">
                <h1 className="font-cinzel text-3xl font-bold text-amber-500">
                    Área em Construção
                </h1>
                <p className="text-slate-400">
                    <br />
                    Volte em breve para conferir o conteúdo desbloqueado!
                </p>
            </div>

            <Button
                onClick={() => navigate(-1)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
            >
                <FaArrowLeft className="mr-2" />
                Voltar
            </Button>
        </div>
    );
}
