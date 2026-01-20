import { motion } from "framer-motion";

export function AboutPage() {
    return (
        <div className="max-w-7xl mx-auto pb-20 pt-8 px-4 space-y-16">

            {/* Header */}
            <div className="text-center space-y-4">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="font-cinzel text-4xl md:text-5xl font-bold text-amber-500 drop-shadow-2xl"
                >
                    Sobre o Refúgio
                </motion.h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                    Nossa missão é simplificar o universo complexo de <span className="text-amber-500 font-semibold">Path of Exile</span> e transformar jogadores em especialistas de mercado.
                </p>
            </div>

            {/* TOPICO - FUNDADORES */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center space-y-8"
            >
                <h2 className="text-2xl md:text-3xl font-bold text-amber-500 font-cinzel">
                    Quem Somos
                </h2>
                <div className="flex justify-center gap-12 md:gap-20">
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-amber-500/20 shadow-xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
                            <img src="/img/founder-vitor.png" alt="Vitor" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-amber-500 font-cinzel font-bold text-xl group-hover:text-amber-400">Vitor</span>
                    </div>
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-blue-500/20 shadow-xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
                            <img src="/img/founder-alvaro.png" alt="Alvaro" className="w-full h-full object-cover object-top" />
                        </div>
                        <span className="text-blue-500 font-cinzel font-bold text-xl group-hover:text-blue-400">Alvaro</span>
                    </div>
                </div>
            </motion.div>

            {/* EXPLICA VITOR */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 items-center bg-slate-900/40 p-8 rounded-2xl border border-amber-500/10 hover:border-amber-500/20 transition-colors"
            >
                <div className="order-2 md:order-1 space-y-6">
                    <div>
                        <h3 className="text-3xl font-cinzel text-amber-500 font-bold mb-2">
                            Vitor
                        </h3>

                    </div>

                    <p className="text-slate-300 leading-relaxed text-base">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil eveniet, id est facere, quod nemo, nam et assumenda magni repellat dolore animi expedita repudiandae eum illum aliquam odit alias molestias.
                    </p>
                    <ul className="space-y-3 text-sm text-slate-400 pt-2">
                        <li className="flex items-center gap-3"><span className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" /> --- </li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" /> --- </li>
                    </ul>
                </div>
                <div className="order-1 md:order-2 flex justify-center md:justify-end">
                    <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl relative rotate-3 hover:rotate-0 transition-transform duration-500">
                        <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay" />
                        <img src="/img/founder-vitor.png" alt="Vitor" className="w-full h-full object-cover" />
                    </div>
                </div>
            </motion.div>

            {/* EXPLICA ALVARO */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 items-center bg-slate-900/40 p-8 rounded-2xl border border-blue-500/10 hover:border-blue-500/20 transition-colors"
            >
                <div className="flex justify-center md:justify-start">
                    <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl relative -rotate-3 hover:rotate-0 transition-transform duration-500">
                        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
                        <img src="/img/founder-alvaro.png" alt="Alvaro" className="w-full h-full object-cover object-top" />
                    </div>
                </div>
                <div className="space-y-6 text-right">
                    <div>
                        <h3 className="text-3xl font-cinzel text-blue-500 font-bold mb-2">
                            Alvaro
                        </h3>
                    </div>

                    <p className="text-slate-300 leading-relaxed text-base">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil eveniet, id est facere, quod nemo, nam et assumenda magni repellat dolore animi expedita repudiandae eum illum aliquam odit alias molestias.
                        e escalabilidade a longo prazo.
                    </p>
                    <ul className="space-y-3 text-sm text-slate-400 pt-2 flex flex-col items-end">
                        <li className="flex items-center gap-3">--- <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" /></li>
                        <li className="flex items-center gap-3">--- <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" /></li>
                    </ul>
                </div>
            </motion.div>

            {/* POR QUE CRIAMOS O REFUGIO? */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 md:p-14 text-center space-y-8 backdrop-blur-sm shadow-2xl"
            >
                <div className="space-y-4">
                    <h2 className="text-2xl md:text-4xl font-cinzel text-white font-bold">
                        Por que criamos o <span className="text-amber-500">Refúgio dos Exilados</span>?
                    </h2>
                    <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-blue-500 mx-auto rounded-full opacity-80" />
                </div>

                <p className="text-slate-300 max-w-4xl mx-auto leading-relaxed text-lg md:text-xl font-light">
                    Em PoE, um exilado sozinho raramente sobrevive. O Refúgio é o seu porto seguro,
                    onde o conhecimento é a moeda mais valiosa. Aqui, não ensinamos apenas builds ou mecânicas;
                    ensinamos como <b className="text-white font-semibold">pensar, lucrar e dominar</b> a economia do jogo de forma consistente, liga após liga.
                </p>

                <div className="grid md:grid-cols-3 gap-6 pt-4 text-left">
                    <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                        <h4 className="text-amber-500 font-cinzel font-bold mb-2">Propósito</h4>
                        <p className="text-sm text-slate-400">Transformar a paixão por jogar em uma habilidade rentável e profissional.</p>
                    </div>
                    <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                        <h4 className="text-blue-500 font-cinzel font-bold mb-2">Comunidade</h4>
                        <p className="text-sm text-slate-400">Um ambiente sem toxicidade, focado em crescimento mútuo e networking.</p>
                    </div>
                    <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                        <h4 className="text-purple-500 font-cinzel font-bold mb-2">Legado</h4>
                        <p className="text-sm text-slate-400">Construir a maior base de conhecimento sobre Path of Exile do Brasil.</p>
                    </div>
                </div>

                <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto border-t border-slate-800 pt-8 mt-4">
                    Nós entendemos a frustração de olhar praquela árvore de passivas gigante ou itens complexos e não saber por onde começar.
                    Por isso criamos esta comunidade: <strong>para ser o guia que nós gostaríamos de ter tido no começo.</strong>
                </p>
            </motion.div>

        </div>
    );
}
