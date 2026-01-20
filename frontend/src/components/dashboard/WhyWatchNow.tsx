import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export function WhyWatchNow() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full bg-slate-950/50 rounded-2xl border border-slate-800/60 p-6 md:p-8 space-y-6 shadow-xl backdrop-blur-sm"
        >
            <h3 className="font-cinzel text-2xl md:text-3xl text-amber-500 font-bold mb-6">
                Por que você deve assistir isso agora?
            </h3>

            <div className="grid gap-6">
                {/* Item 1 */}
                <div className="flex gap-4 items-start">
                    <div className="mt-1 shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-white font-bold text-lg">Autofinanciamento Garantido</h4>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                            Mostramos resultados reais: Pagamos essa propaganda com o próprio dinheiro gerado no jogo na última liga.
                        </p>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4 items-start">
                    <div className="mt-1 shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-white font-bold text-lg">Quebre a Barreira do Ceticismo</h4>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                            Tirando a rejeição a propagandas financeiras: Isso não é day-trade, não é PLR, nem vendas de afiliados, <span className="text-amber-500 font-bold tracking-wide">ISSO É RMT!</span>
                        </p>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4 items-start">
                    <div className="mt-1 shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-white font-bold text-lg">Comunidade ativa com suporte eficaz</h4>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                            Ótimo espaço para networking, dúvidas e trocas.
                        </p>
                    </div>
                </div>

                {/* Item 4 - Warning */}
                <div className="flex gap-4 items-start">
                    <div className="mt-1 shrink-0">
                        <AlertTriangle className="w-6 h-6 text-amber-500" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-white font-bold text-lg">Escassez Real</h4>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                            Contato direto com a staff do curso disponível apenas para os primeiros alunos desta turma.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
