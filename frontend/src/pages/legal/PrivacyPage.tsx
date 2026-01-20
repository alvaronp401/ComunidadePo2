import { motion } from "framer-motion";

export function PrivacyPage() {
    return (
        <div className="max-w-4xl mx-auto pt-16 pb-20 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-invert prose-lg max-w-none"
            >
                <h1 className="font-cinzel text-amber-500 text-4xl font-bold mb-8">Política de Privacidade</h1>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 space-y-6 text-slate-300">
                    <p>
                        <strong>Última atualização:</strong> 15 de Janeiro de 2026
                    </p>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">1. Nosso Compromisso com a LGPD</h3>
                        <p>
                            O Refúgio dos Exilados está comprometido com a proteção de seus dados pessoais, em conformidade com a
                            <strong> Lei Geral de Proteção de Dados (Lei n. 13.709/2018)</strong>.
                            Esta política explica transparentemente como coletamos, usamos e protegemos suas informações.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">2. Dados que Coletamos</h3>
                        <p>Coletamos apenas o necessário para a prestação do serviço e cumprimento legal:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li><strong>Identificação:</strong> Nome, E-mail e CPF (para emissão de nota fiscal).</li>
                            <li><strong>Navegação e Segurança:</strong> Endereço IP, Tipo de Dispositivo e Logs de Acesso (para auditoria de aceite de termos e segurança da conta).</li>
                            <li><strong>Pagamento:</strong> Dados processados por gateway seguro externo (ex: Stripe/Hotmart). Não armazenamos números de cartão de crédito.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">3. Finalidade do Tratamento</h3>
                        <p>Utilizamos seus dados para:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Fornecer acesso à área de membros e conteúdo contratado.</li>
                            <li>Enviar atualizações importantes sobre o curso ou manuais (com opção de opt-out).</li>
                            <li>Prevenir fraudes e garantir a segurança da plataforma.</li>
                            <li>Cumprir obrigações legais e regulatórias.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xl font-bold text-white">4. Seus Direitos</h3>
                        <p>
                            Você tem direito de solicitar a confirmação da existência de tratamento, acesso aos dados,
                            correção de dados incompletos ou a revogação do consentimento, através do canal de suporte: <strong>legal@refugiodosexilados.com</strong>.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
}
