import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { motion } from "framer-motion";

export function SalesFunnel() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 space-y-6"
        >
            <h3 className="text-2xl font-cinzel text-white mb-6 border-b border-slate-800 pb-4">
                Por que você deve assistir isso agora?
            </h3>

            <ul className="space-y-4">
                <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                    <div>
                        <h4 className="text-white font-bold">Autofinanciamento Garantido</h4>
                        <p className="text-slate-400 text-sm">Mostramos resultados reais: Pagamos essa propaganda com o próprio dinheiro gerado no jogo na última liga.</p>
                    </div>
                </li>
                <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                    <div>
                        <h4 className="text-white font-bold">Quebre a Barreira do Ceticismo</h4>
                        <p className="text-slate-400 text-sm">Tirando a rejeição a propagandas financeiras: Isso não é day-trade, não é PLR, nem vendas de afiliados, ISSO É RMT!</p>
                    </div>
                </li>
                <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                    <div>
                        <h4 className="text-white font-bold">Comunidade ativa com suporte eficaz</h4>
                        <p className="text-slate-400 text-sm">Ótimo espaço para networking, dúvidas e trocas.</p>
                    </div>
                </li>
                <li className="flex items-start gap-3">
                    <FaExclamationTriangle className="text-amber-500 mt-1 shrink-0" />
                    <div>
                        <h4 className="text-white font-bold">Escassez Real</h4>
                        <p className="text-slate-400 text-sm">Contato direto com a staff do curso disponível apenas para os primeiros alunos desta turma.</p>
                    </div>
                </li>
            </ul>
        </motion.div>
    );
}
