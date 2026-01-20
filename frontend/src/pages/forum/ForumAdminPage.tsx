import { useState, useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { forumService } from "../../services/forumService";
import { PageLoader } from "../../components/ui/PageLoader";
import { Button } from "../../components/ui/button";
import { FaCheck, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface ForumTopic {
    id: string;
    title: string;
    content: string;
    authorName: string;
    status: string;
    category: string;
    createdAt: string;
}

export function ForumAdminPage() {
    const auth = useAuth();
    const [topics, setTopics] = useState<ForumTopic[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<"PENDING" | "APPROVED">("PENDING");
    const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const fetchTopics = async () => {
        if (!auth.user?.access_token) return;
        setLoading(true);
        try {
            const data = await forumService.getAdminTopics(auth.user.access_token, activeTab, page, 5);
            setTopics(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (auth.isAuthenticated) {
            fetchTopics();
        }
    }, [auth.isAuthenticated, activeTab, page]);

    const handleStatusUpdate = async (id: string, status: "APPROVED" | "REJECTED") => {
        if (!auth.user?.access_token) return;
        try {
            await forumService.updateStatus(auth.user.access_token, id, status);
            fetchTopics();
        } catch (e) {
            alert("Erro ao atualizar status.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!auth.user?.access_token) return;
        if (!confirm("Tem certeza que deseja excluir este tópico?")) return;
        try {
            await forumService.deleteTopic(auth.user.access_token, id);
            fetchTopics();
        } catch (e) {
            alert("Erro ao excluir tópico.");
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 p-6">
            <h1 className="text-3xl font-cinzel font-bold text-amber-500">Moderação de Fórum</h1>

            {/* Tabs */}
            <div className="flex space-x-4 border-b border-slate-800">
                <button
                    onClick={() => setActiveTab("PENDING")}
                    className={`pb-2 px-4 font-bold transition-colors ${activeTab === "PENDING"
                        ? "text-amber-500 border-b-2 border-amber-500"
                        : "text-slate-400 hover:text-white"
                        }`}
                >
                    Pendentes
                </button>
                <button
                    onClick={() => setActiveTab("APPROVED")}
                    className={`pb-2 px-4 font-bold transition-colors ${activeTab === "APPROVED"
                        ? "text-amber-500 border-b-2 border-amber-500"
                        : "text-slate-400 hover:text-white"
                        }`}
                >
                    Aprovados
                </button>
            </div>

            {loading ? (
                <PageLoader />
            ) : topics.length === 0 ? (
                <div className="text-slate-400 py-8 text-center bg-slate-900/50 rounded-lg">
                    {activeTab === "PENDING" ? "Nenhum tópico pendente." : "Nenhum tópico aprovado."}
                </div>
            ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-800 text-slate-400 uppercase font-medium">
                            <tr>
                                <th className="px-6 py-4">Título</th>
                                <th className="px-6 py-4">Autor</th>
                                <th className="px-6 py-4">Categoria</th>
                                <th className="px-6 py-4">Conteúdo</th>
                                <th className="px-6 py-4 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {topics.map((topic) => (
                                <tr key={topic.id} className="hover:bg-slate-800/50">
                                    <td className="px-6 py-4 font-bold text-white max-w-xs break-words">{topic.title}</td>
                                    <td className="px-6 py-4">{topic.authorName}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-xs text-amber-500">
                                            {topic.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 max-w-xs truncate">
                                        <button
                                            onClick={() => setSelectedTopic(topic)}
                                            className="text-amber-500 hover:text-amber-400 underline underline-offset-4 decoration-amber-500/50 hover:decoration-amber-500 transition-colors text-xs font-medium"
                                        >
                                            Ver conteúdo
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {activeTab === "PENDING" ? (
                                            <>
                                                <Button
                                                    className="bg-green-600 hover:bg-green-700 text-white"
                                                    onClick={() => handleStatusUpdate(topic.id, "APPROVED")}
                                                >
                                                    <FaCheck /> Aprovar
                                                </Button>
                                                <Button
                                                    className="bg-red-600 hover:bg-red-700 text-white"
                                                    onClick={() => handleStatusUpdate(topic.id, "REJECTED")}
                                                >
                                                    <FaTimes /> Rejeitar
                                                </Button>
                                            </>
                                        ) : (
                                            <Button
                                                className="bg-red-600 hover:bg-red-700 text-white"
                                                onClick={() => handleDelete(topic.id)}
                                            >
                                                <FaTimes /> Excluir
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8 pt-4 border-t border-slate-800">
                    <Button
                        variant="outline"
                        disabled={page === 0}
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        className="w-10 h-10 p-0 border-slate-700 text-slate-300 hover:bg-slate-800 flex items-center justify-center rounded-lg"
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
                        className="w-10 h-10 p-0 border-slate-700 text-slate-300 hover:bg-slate-800 flex items-center justify-center rounded-lg"
                    >
                        <FaChevronRight size={14} />
                    </Button>
                </div>
            )}

            {/* Topic Detail Modal */}
            {selectedTopic && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="p-6 border-b border-slate-800 flex justify-between items-start gap-4 bg-slate-800/50">
                            <div>
                                <span className="inline-block px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-2">
                                    {selectedTopic.category}
                                </span>
                                <h2 className="text-xl font-bold text-white leading-tight">
                                    {selectedTopic.title}
                                </h2>
                                <p className="text-slate-400 text-xs mt-1">
                                    Por <span className="text-slate-300">{selectedTopic.authorName}</span>
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedTopic(null)}
                                className="text-slate-400 hover:text-white transition-colors p-1"
                            >
                                <FaTimes size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 overflow-y-auto custom-scrollbar">
                            <p className="text-slate-300 whitespace-pre-wrap leading-relaxed text-sm">
                                {selectedTopic.content}
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-slate-950/50 border-t border-slate-800 flex justify-end gap-3">
                            <Button
                                variant="outline"
                                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                                onClick={() => setSelectedTopic(null)}
                            >
                                Fechar
                            </Button>
                            {selectedTopic.status === "PENDING" && (
                                <>
                                    <Button
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                        onClick={() => {
                                            handleStatusUpdate(selectedTopic.id, "REJECTED");
                                            setSelectedTopic(null);
                                        }}
                                    >
                                        Rejeitar
                                    </Button>
                                    <Button
                                        className="bg-green-600 hover:bg-green-700 text-white"
                                        onClick={() => {
                                            handleStatusUpdate(selectedTopic.id, "APPROVED");
                                            setSelectedTopic(null);
                                        }}
                                    >
                                        Aprovar
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
