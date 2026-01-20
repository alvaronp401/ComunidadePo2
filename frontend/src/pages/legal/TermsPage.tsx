import { motion } from "framer-motion";

export function TermsPage() {
    return (
        <div className="max-w-4xl mx-auto pt-16 pb-20 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-invert prose-lg max-w-none"
            >
                <h1 className="font-cinzel text-amber-500 text-4xl font-bold mb-8">Termos de Uso</h1>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 space-y-6 text-slate-300">
                    <p>
                        <strong>Última atualização:</strong> 15 de Janeiro de 2026
                    </p>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">1. Visão Geral e Aceite</h3>
                        <p>
                            Estes Termos de Uso ("Termos") regem o acesso e uso da plataforma <strong>Refúgio dos Exilados</strong>.
                            Ao acessar ou comprar nosso conteúdo educativo, você concorda integralmente com estes termos.
                            Se você não concorda com qualquer parte, não deve usar nossos serviços.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">2. Natureza Educacional e Isenção de Risco (Disclaimer)</h3>
                        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg">
                            <p className="font-bold text-red-400 mb-2">⚠ AVISO IMPORTANTE SOBRE RMT</p>
                            <p>
                                O conteúdo fornecido neste curso é estritamente <strong>EDUCACIONAL</strong>.
                                O "Real Money Trade" (RMT) pode violar os Termos de Serviço de publicadoras de jogos (como Grinding Gear Games, Blizzard, etc.).
                            </p>
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                <li>Não somos afiliados, associados ou endossados por nenhuma desenvolvedora de jogos.</li>
                                <li>A prática do que é ensinado pode resultar em suspensão ou banimento de contas de jogos em caso de fraudes e golpes aplicados pelo próprio jogador ao executar a ação de venda.</li>
                                <li><strong>Você assume 100% do risco</strong> ao aplicar as técnicas ensinadas. O Refúgio dos Exilados não se responsabiliza por perdas de contas, itens virtuais ou dinheiro.</li>
                            </ul>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">3. Propriedade Intelectual</h3>
                        <p>
                            Todo o material (vídeos, textos, métodos) é propriedade exclusiva do Refúgio dos Exilados.
                            É <strong>estritamente proibido</strong> compartilhar, revender ou distribuir seu acesso ou o conteúdo do curso (pirataria).
                            Violações resultarão em banimento imediato sem reembolso e medidas legais cabíveis.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">4. Garantia e Reembolso</h3>
                        <p>
                            Oferecemos uma garantia incondicional de 7 dias, conforme exigido pelo Art. 49 do Código de Defesa do Consumidor (Brasil),
                            para compras realizadas online. Após este período, não haverá reembolsos, visto que o produto é digital e de consumo imediato.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">5. Auditoria e Segurança</h3>
                        <p>
                            Por motivos de segurança e cumprimento legal, registramos o endereço IP e dados de dispositivo no momento do aceite destes termos e durante o acesso à plataforma, para prevenção de fraudes e compartilhamento indevido de contas.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
}
