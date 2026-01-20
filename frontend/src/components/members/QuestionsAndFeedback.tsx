import { useState } from "react";
import { FaPaperPlane, FaComments, FaQuestionCircle } from "react-icons/fa";
import { Button } from "../ui/button";

export function QuestionsAndFeedback() {
    const [question, setQuestion] = useState("");

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <FaComments className="text-amber-500 text-xl" />
                <div>
                    <h3 className="text-xl font-cinzel text-white font-bold">Dúvidas e Feedbacks</h3>
                    <p className="text-slate-400 text-xs">Envie suas perguntas diretamente para a nossa equipe.</p>
                </div>
            </div>

            {/* Questions List (Mock) */}
            <div className="space-y-3">
                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/30">
                    <div className="flex items-start gap-3">
                        <FaQuestionCircle className="text-slate-500 mt-1 shrink-0" />
                        <div>
                            <p className="text-sm text-slate-300 font-medium mb-1">Como configuro o filtro de loot corretamente?</p>
                            <span className="text-xs text-amber-500 font-bold">Respondida • Há 2 horas</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Input Form */}
            <div className="space-y-3">
                <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Digite sua dúvida ou feedback aqui..."
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors min-h-[100px] resize-none"
                />
                <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 rounded-xl flex items-center justify-center gap-2"
                >
                    <FaPaperPlane /> Enviar Dúvida
                </Button>
            </div>
        </div>
    );
}
