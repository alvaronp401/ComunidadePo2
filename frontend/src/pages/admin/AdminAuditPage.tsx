import { useState, useEffect } from "react";
import { PageLoader } from "../../components/ui/PageLoader";
import { useAuth } from "react-oidc-context";

interface AuditLog {
    id: number;
    userId: number;
    termType: string;
    termVersion: string;
    acceptedAt: string;
    ipAddress: string;
    userAgent: string;
}

export function AdminAuditPage() {
    // Audit logic commented out to prevent crashes per user request
    // const [logs, setLogs] = useState<AuditLog[]>([]);
    // ...

    return (
        <div className="max-w-7xl mx-auto pt-8 px-4">
            <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                <h1 className="font-cinzel text-3xl font-bold text-white">
                    Gestão de Conteúdo
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Module: Publish Lessons */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl hover:border-amber-500/50 transition-colors group">
                    <div className="flex items-center justify-center w-16 h-16 bg-amber-500/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Publicar Novas Aulas</h2>
                    <p className="text-slate-400 mb-6">
                        Gerencie o conteúdo didático, faça upload de vídeos e crie novos módulos para os alunos.
                    </p>
                    <button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <span>Acessar Painel de Aulas</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Module: Forum Moderation */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl hover:border-amber-500/50 transition-colors group">
                    <div className="flex items-center justify-center w-16 h-16 bg-amber-500/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Moderação do Fórum</h2>
                    <p className="text-slate-400 mb-6">
                        Revise e aprove tópicos criados pelos alunos. Mantenha a comunidade saudável e organizada.
                    </p>
                    <button
                        onClick={() => window.location.href = "/admin/forum"}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        <span>Acessar Moderação</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Module: Audit Backup Info */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Auditoria & Backup
                    </h2>
                    <p className="text-slate-400 text-sm mb-4">
                        Os dados de aceite dos termos estão <strong>seguros no banco de dados</strong>.
                        Para fins jurídicos, solicite ao administrador o extrato SQL:
                    </p>
                    <div className="bg-black/50 p-3 rounded-lg border border-slate-700 font-mono text-xs text-green-400 break-all">
                        SELECT * FROM user_term_acceptances;
                    </div>
                    <p className="text-slate-500 text-xs mt-4">
                        * Esta informação é persistente e inviolável no servidor.
                    </p>
                </div>

                {/* Module: License Management (NEW) */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl hover:border-red-500/50 transition-colors group">
                    <div className="flex items-center justify-center w-16 h-16 bg-red-500/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Gestão de Licenças & Bots</h2>
                    <p className="text-slate-400 mb-6">
                        Gerencie acessos, visualize status online e bana usuários infratores em tempo real.
                    </p>
                    <button
                        onClick={() => window.location.href = "/admin/licenses"}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        <span>Acessar Painel de Controle</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
