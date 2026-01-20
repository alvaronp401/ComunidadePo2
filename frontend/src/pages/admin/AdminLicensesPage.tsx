import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "react-oidc-context"; // Import useAuth
import { PageLoader } from "../../components/ui/PageLoader";
import { Button } from "../../components/ui/button";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Interface para os dados do servidor Python
interface License {
    hwid: string;
    banned: boolean;
    expire_date: string;
    seconds_left: number; // Agora usamos segundos para precisão D/H/M
    status: string; // Active, Expired
}

const ITEMS_PER_PAGE = 8; // Adjust as needed

export function AdminLicensesPage() {
    const auth = useAuth(); // Hook de Autenticação
    const [licenses, setLicenses] = useState<License[]>([]);
    const [loading, setLoading] = useState(true); // Initial load
    const [stats, setStats] = useState({ active: 0, banned: 0, total: 0 });

    // Pagination State
    const [page, setPage] = useState(0);

    // Track which dropdown is open (by HWID)
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    // Python Server URL
    const API_URL = "http://localhost:5000/admin";

    // Verifica se o usuário tem a role 'keys'
    const hasKeysRole = () => {
        if (!auth.user?.access_token) return false;
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            const roles = payload.realm_access?.roles || [];
            // STRICT MODE: Apenas 'keys' libera o botão. Removido 'admin' para teste.
            return roles.includes("keys");
        } catch (e) {
            return false;
        }
    };

    const canCreate = hasKeysRole();

    useEffect(() => {
        // Close menu when clicking outside
        const closeMenu = () => setOpenMenu(null);
        document.addEventListener("click", closeMenu);
        if (auth.isAuthenticated) {
            fetchLicenses();
        }
        return () => document.removeEventListener("click", closeMenu);
    }, [auth.isAuthenticated]); // Depend on auth

    // Helper para gerar headers com token
    const getAuthHeaders = () => {
        return {
            headers: {
                Authorization: `Bearer ${auth.user?.access_token}`
            }
        };
    };

    const fetchLicenses = async () => {
        if (!auth.user?.access_token) return;
        setLoading(true); // Show loader on refresh
        try {
            const res = await axios.get(`${API_URL}/list`, getAuthHeaders());
            setLicenses(res.data);

            // Calc stats
            const total = res.data.length;
            const banned = res.data.filter((l: License) => l.banned).length;
            setStats({ total, banned, active: total - banned });
        } catch (error) {
            console.error("Erro ao buscar licenças (Auth Error):", error);
            // alert("Erro ao conectar com o Servidor Python (Porta 5000)");
        } finally {
            setLoading(false);
        }
    };

    // Formata segundos em D, H, M
    // "1808 dias restantes" -> "4d 23h 59m"
    const formatRemaining = (seconds: number) => {
        if (seconds <= 0) return "EXPIRADO";

        const d = Math.floor(seconds / (3600 * 24));
        const h = Math.floor((seconds % (3600 * 24)) / 3600);
        const m = Math.floor((seconds % 3600) / 60);

        if (d > 0) return `${d}d ${h}h ${m}m`;
        if (h > 0) return `${h}h ${m}m`;
        return `${m}m restantes`;
    };

    const toggleBan = async (hwid: string) => {
        if (!confirm(`Tem certeza que deseja alterar o status de ${hwid}?`)) return;

        try {
            await axios.post(`${API_URL}/toggle_ban`, { hwid }, getAuthHeaders());
            fetchLicenses(); // Reload
        } catch (error) {
            alert("Erro ao atualizar status (Permissão Negada?)");
        }
    };

    const deleteLicense = async (hwid: string) => {
        if (!confirm(`ATENÇÃO! Isso excluirá permanentemente a licença de ${hwid}.\n\nTem certeza?`)) return;

        try {
            await axios.post(`${API_URL}/delete`, { hwid }, getAuthHeaders());
            // alert(`Licença removida com sucesso.`);
            fetchLicenses();
        } catch (error) {
            alert("Erro ao excluir. (Permissão Negada?)");
        }
    };

    const updateDays = async (hwid: string) => {
        const daysStr = prompt("Quantos dias de acesso deseja definir a partir de HOJE? (Aceita decimais, ex: 0.5 para 12h)", "30");
        if (!daysStr) return;

        const days = parseFloat(daysStr); // Permite dias quebrados pra teste
        if (isNaN(days)) {
            alert("Por favor insira um número válido.");
            return;
        }

        try {
            // O endpoint /admin/add funciona como 'Upsert' (Atualiza ou Cria)
            await axios.post(`${API_URL}/add`, { hwid, days }, getAuthHeaders());
            alert(`Sucesso! Licença atualizada.`);
            fetchLicenses();
        } catch (error) {
            console.error(error);
            alert("Erro ao atualizar dias. (Permissão Negada?)");
        }
    };

    const handleCreateNew = async () => {
        // Double check na função
        if (!canCreate) {
            alert("Acesso Negado: Você precisa da role 'keys' para criar novas licenças.");
            return;
        }

        const hwid = prompt("Digite o HWID do novo cliente (Ex: AAAA-BBBB-CCCC):");
        if (!hwid) return;

        const daysStr = prompt("Quantos dias de acesso inicial? (Ex: 30 ou 0.5)", "30");
        if (!daysStr) return;
        const days = parseFloat(daysStr);

        try {
            await axios.post(`${API_URL}/add`, { hwid, days }, getAuthHeaders());
            alert(`Cliente ${hwid} cadastrado com sucesso!`);
            fetchLicenses();
        } catch (error) {
            alert("Erro ao cadastrar. Verifique se o servidor está rodando e se você tem permissão.");
        }
    };

    // Client-side Pagination Logic
    const totalPages = Math.ceil(licenses.length / ITEMS_PER_PAGE);
    const paginatedLicenses = licenses.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

    if (loading) return <PageLoader />;

    return (
        <div className="max-w-7xl mx-auto pt-8 px-4 text-white pb-20">
            <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                <div>
                    <h1 className="font-cinzel text-3xl font-bold text-white">
                        Controle de Bots & Licenças
                    </h1>
                    <p className="text-slate-400 mt-1">Gerenciamento em tempo real do servidor Python</p>
                </div>

                <div className="flex gap-4">
                    {/* Botão protegido pela role 'keys' */}
                    {canCreate && (
                        <button
                            onClick={handleCreateNew}
                            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                            Novo Cadastro
                        </button>
                    )}

                    <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 flex flex-col justify-center">
                        <span className="text-[10px] uppercase tracking-wider text-slate-500">Ativos</span>
                        <p className="text-xl font-bold text-green-500 leading-none">{stats.active}</p>
                    </div>
                    <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 flex flex-col justify-center">
                        <span className="text-[10px] uppercase tracking-wider text-slate-500">Banidos</span>
                        <p className="text-xl font-bold text-red-500 leading-none">{stats.banned}</p>
                    </div>

                    <div className="h-10 w-px bg-slate-800 mx-2"></div>

                    <button
                        onClick={fetchLicenses}
                        className="text-slate-400 hover:text-amber-500 transition-colors p-2"
                        title="Atualizar Lista"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>

                    <button onClick={() => window.location.href = "/admin/audit"} className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Voltar
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-xl flex flex-col">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase text-xs tracking-wider">
                            <th className="px-6 py-5 font-medium">HWID / Cliente</th>
                            <th className="px-6 py-5 font-medium">Validade (Expiracão)</th>
                            <th className="px-6 py-5 font-medium">Status</th>
                            <th className="px-6 py-5 font-medium text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {paginatedLicenses.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-10 text-center text-slate-500">
                                    Nenhuma licença encontrada.
                                </td>
                            </tr>
                        ) : (
                            paginatedLicenses.map((license) => (
                                <tr key={license.hwid} className="hover:bg-slate-800/40 transition-colors group">
                                    <td className="px-6 py-4 font-mono text-sm text-slate-300">{license.hwid}</td>

                                    <td className="px-6 py-4">
                                        {/* Display Full ISO Date in Tooltip, friendly in text */}
                                        <div className="text-white text-sm" title={license.expire_date}>
                                            {new Date(license.expire_date).toLocaleString('pt-BR')}
                                        </div>
                                        <div className={`text-xs font-bold mt-1 inline-block px-2 py-0.5 rounded ${license.seconds_left > 864000 ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                            {formatRemaining(license.seconds_left)}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        {license.banned ? (
                                            <span className="inline-flex items-center gap-2 text-red-500 font-bold bg-red-500/10 px-3 py-1 rounded-full text-xs">
                                                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                                BANIDO
                                            </span>
                                        ) : license.status === "EXPIRED" ? (
                                            <span className="inline-flex items-center gap-2 text-slate-500 font-bold bg-slate-800 px-3 py-1 rounded-full text-xs">
                                                EXPIRADO
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-2 text-green-500 font-bold bg-green-500/10 px-3 py-1 rounded-full text-xs">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                ATIVO
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-right relative">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setOpenMenu(openMenu === license.hwid ? null : license.hwid);
                                            }}
                                            className={`p-2 rounded-lg transition-all ${openMenu === license.hwid ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                            </svg>
                                        </button>

                                        {/* Dropdown Menu - Fixed Z-Index */}
                                        {openMenu === license.hwid && (
                                            <div className="absolute right-12 top-0 mt-2 w-56 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-right">
                                                <div className="px-4 py-3 border-b border-slate-700 bg-slate-800/50">
                                                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Gerenciar Acesso</p>
                                                </div>
                                                <button
                                                    onClick={() => updateDays(license.hwid)}
                                                    className="w-full text-left px-4 py-3 hover:bg-slate-700 text-sm text-slate-200 flex items-center gap-3 transition-colors"
                                                >
                                                    <span className="text-amber-500">✏️</span> Editar Dias
                                                </button>
                                                <button
                                                    onClick={() => toggleBan(license.hwid)}
                                                    className="w-full text-left px-4 py-3 hover:bg-slate-700 text-sm text-slate-200 flex items-center gap-3 transition-colors"
                                                >
                                                    <span>{license.banned ? "✅" : "🚫"}</span>
                                                    {license.banned ? "Desbanir Usuário" : "Banir Usuário"}
                                                </button>
                                                <div className="border-t border-slate-700 my-1"></div>
                                                <button
                                                    onClick={() => deleteLicense(license.hwid)}
                                                    className="w-full text-left px-4 py-3 hover:bg-red-500/10 text-sm text-red-400 hover:text-red-300 flex items-center gap-3 transition-colors group"
                                                >
                                                    <span className="group-hover:scale-110 transition-transform">🗑️</span> Excluir Registro
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 py-4 border-t border-slate-800 bg-slate-900/50 rounded-b-xl">
                        <Button
                            variant="outline"
                            disabled={page === 0}
                            onClick={() => setPage(p => Math.max(0, p - 1))}
                            className="w-10 h-10 p-0 border-slate-700 text-slate-300 hover:bg-slate-800 flex items-center justify-center rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaChevronLeft size={14} />
                        </Button>
                        <span className="text-slate-400 text-sm font-medium">
                            Página <span className="text-amber-500">{page + 1}</span> de {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            disabled={page >= totalPages - 1}
                            onClick={() => setPage(p => p + 1)}
                            className="w-10 h-10 p-0 border-slate-700 text-slate-300 hover:bg-slate-800 flex items-center justify-center rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaChevronRight size={14} />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
