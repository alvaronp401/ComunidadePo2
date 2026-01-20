import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export function FoundersSection() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/30 rounded-2xl border border-slate-800 p-6 md:p-8 mb-8 relative overflow-hidden"
        >
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">

                {/* Images Container */}
                <div className="flex -space-x-8 md:-space-x-10 shrink-0">
                    <div className="relative group">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-slate-900 shadow-xl overflow-hidden relative z-10 transition-transform transform group-hover:scale-105 group-hover:z-30">
                            <img src="/img/founder-vitor.png" alt="Vitor" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-2 -left-2 bg-slate-950 border border-slate-800 text-amber-500 text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full z-20 shadow-lg">
                            Vitor
                        </div>
                    </div>
                    <div className="relative group z-20">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-slate-900 shadow-xl overflow-hidden relative transition-transform transform group-hover:scale-105">
                            <img src="/img/founder-alvaro.png" alt="Alvaro" className="w-full h-full object-cover object-top" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-slate-950 border border-slate-800 text-blue-500 text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full z-30 shadow-lg">
                            Alvaro
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <div className="text-center md:text-left flex-1 space-y-4">
                    <h2 className="text-2xl md:text-3xl font-cinzel font-bold text-white leading-tight">
                        <span className="text-amber-500">Mestres</span> do Path of Exile
                        <br />
                        <span className="text-slate-400 text-lg md:text-xl font-sans font-normal">Uma metodologia validada.</span>
                    </h2>

                    <p className="text-slate-300 leading-relaxed text-sm md:text-base max-w-2xl">
                        Nós entendemos a frustração de olhar praquela árvore de passivas gigante ou itens complexos e não saber por onde começar.
                        Por isso criamos o <span className="text-amber-400 font-semibold">Refúgio dos Exilados</span>.
                        Diferente de tutoriais soltos e complexos, aqui nós entregamos um
                        <span className="text-blue-400 font-semibold"> roteiro claro e validado</span>.
                        Não é sorte, é método. Junte-se a nós e domine <span className="text-amber-400 font-semibold">RMT</span> de uma vez por todas.
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
                            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                            <span className="text-xs text-slate-400 font-medium">Método com retorno</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
                            <span className="flex h-2 w-2 rounded-full bg-amber-500"></span>
                            <span className="text-xs text-slate-400 font-medium">5000 horas acumuladas em jogo</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
                            <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
                            <span className="text-xs text-slate-400 font-medium">Suporte online e ativo</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons Column */}
                <div className="flex flex-col gap-4 shrink-0 w-full md:w-56 mt-6 md:mt-0 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-8">
                    <Link to="/sobre" className="w-full">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-[1px] rounded-lg bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600"
                        >
                            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-amber-500 font-cinzel font-bold text-sm tracking-widest uppercase py-4 h-auto rounded-[7px] border-none">
                                Sobre Nós
                            </Button>
                        </motion.div>
                    </Link>

                    <Link to="/termos" className="w-full">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-[1px] rounded-lg bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 hover:from-amber-600 hover:via-yellow-500 hover:to-amber-600 transition-colors group"
                        >
                            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-slate-400 group-hover:text-amber-500 font-cinzel font-bold text-sm tracking-widest uppercase py-4 h-auto rounded-[7px] border-none transition-colors">
                                Termos de Uso
                            </Button>
                        </motion.div>
                    </Link>

                    <Link to="/privacidade" className="w-full">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-[1px] rounded-lg bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 hover:from-amber-600 hover:via-yellow-500 hover:to-amber-600 transition-colors group"
                        >
                            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-slate-400 group-hover:text-amber-500 font-cinzel font-bold text-sm tracking-widest uppercase py-4 h-auto rounded-[7px] border-none transition-colors">
                                Privacidade
                            </Button>
                        </motion.div>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
