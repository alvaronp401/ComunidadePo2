import { useState } from 'react';

interface TermsTabsProps {
    onAcceptChange: (allAccepted: boolean) => void;
}

export function TermsTabs({ onAcceptChange }: TermsTabsProps) {
    const [activeTab, setActiveTab] = useState<'USE' | 'PRIVACY'>('USE');
    const [checkedUse, setCheckedUse] = useState(false);
    const [checkedPrivacy, setCheckedPrivacy] = useState(false);

    const handleCheckUse = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = e.target.checked;
        setCheckedUse(newVal);
        onAcceptChange(newVal && checkedPrivacy);
    };

    const handleCheckPrivacy = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = e.target.checked;
        setCheckedPrivacy(newVal);
        onAcceptChange(checkedUse && newVal);
    };

    return (
        <div className="flex flex-col h-full">
            {/* Tabs Header */}
            <div className="flex border-b border-slate-700 mb-4">
                <button
                    onClick={() => setActiveTab('USE')}
                    className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'USE'
                        ? 'text-amber-500 border-b-2 border-amber-500 bg-amber-500/5'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                >
                    Termos de Uso
                </button>
                <button
                    onClick={() => setActiveTab('PRIVACY')}
                    className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'PRIVACY'
                        ? 'text-amber-500 border-b-2 border-amber-500 bg-amber-500/5'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                >
                    Privacidade
                </button>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto pr-2 mb-4 custom-scrollbar bg-slate-950/50 p-4 rounded-lg border border-slate-800/50 max-h-[300px]">
                {activeTab === 'USE' && (
                    <div className="text-slate-300 text-sm leading-relaxed space-y-4">
                        <h3 className="text-white font-bold text-lg mb-2">1. Aceitação</h3>
                        <p>Ao acessar o Refúgio dos Exilados (plataforma educacional), você concorda com estes termos. O serviço é destinado ao aprendizado de mecânicas de jogos (Path of Exile).</p>

                        <h3 className="text-white font-bold text-lg mb-2">2. Uso Permitido</h3>
                        <p>O conteúdo é para uso pessoal e intransferível. É proibido revender, distribuir ou usar o material para fins ilícitos.</p>

                        <h3 className="text-white font-bold text-lg mb-2">3. Regras do Jogo (RMT)</h3>
                        <p>O Refúgio não apoia nem incentiva a prática de Real Money Trading (RMT). O uso dessas práticas infringe os termos da GGG (Grinding Gear Games) e pode resultar em banimento no jogo. Nós ensinamos a jogar, não a quebrar regras.</p>

                        <h3 className="text-white font-bold text-lg mb-2">4. Responsabilidade</h3>
                        <p>Não nos responsabilizamos por suspensões, banimentos ou perdas de contas em jogos de terceiros decorrentes da aplicação do conhecimento adquirido aqui. Você é responsável por suas ações.</p>
                    </div>
                )}

                {activeTab === 'PRIVACY' && (
                    <div className="text-slate-300 text-sm leading-relaxed space-y-4">
                        <h3 className="text-white font-bold text-lg mb-2">1. Coleta de Dados</h3>
                        <p>Coletamos dados básicos de acesso como IP, User-Agent e data/hora para fins de auditoria e segurança, conforme exigido pelo Marco Civil da Internet (Lei 12.965/14).</p>

                        <h3 className="text-white font-bold text-lg mb-2">2. Login Social</h3>
                        <p>Ao usar login com Google/Discord, armazenamos apenas seu e-mail e nome público para criar sua conta de aluno.</p>

                        <h3 className="text-white font-bold text-lg mb-2">3. Cookies</h3>
                        <p>Utilizamos cookies essenciais para manter sua sessão ativa. Não vendemos seus dados para terceiros.</p>
                    </div>
                )}
            </div>

            {/* Checkboxes */}
            <div className="space-y-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            className="peer appearance-none w-5 h-5 border-2 border-slate-600 rounded bg-slate-800 checked:bg-amber-500 checked:border-amber-500 transition-colors"
                            checked={checkedUse}
                            onChange={handleCheckUse}
                        />
                        <svg className="absolute w-3.5 h-3.5 text-slate-900 pointer-events-none opacity-0 peer-checked:opacity-100 left-1 top-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <span className="text-sm text-slate-400 group-hover:text-amber-400 transition-colors pt-0.5">
                        Li e concordo com os <span className="text-white font-bold">Termos de Uso</span>.
                    </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            className="peer appearance-none w-5 h-5 border-2 border-slate-600 rounded bg-slate-800 checked:bg-amber-500 checked:border-amber-500 transition-colors"
                            checked={checkedPrivacy}
                            onChange={handleCheckPrivacy}
                        />
                        <svg className="absolute w-3.5 h-3.5 text-slate-900 pointer-events-none opacity-0 peer-checked:opacity-100 left-1 top-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <span className="text-sm text-slate-400 group-hover:text-amber-400 transition-colors pt-0.5">
                        Li e concordo com a <span className="text-white font-bold">Política de Privacidade</span>.
                    </span>
                </label>
            </div>
        </div>
    );
}
