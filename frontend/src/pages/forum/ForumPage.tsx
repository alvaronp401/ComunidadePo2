import { useState, useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";
import { PageLoader } from "../../components/ui/PageLoader";
import { Button } from "../../components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaSearch, FaComment, FaClock, FaArrowUp, FaChevronLeft, FaChevronRight, FaDiscord } from "react-icons/fa";
import { forumService } from "../../services/forumService";

interface ForumTopic {
    id: string;
    title: string;
    content: string;
    authorName: string;
    status: string; // APPROVED, PENDING, REJECTED
    category: string;
    createdAt: string;
    voteCount: number;
    commentCount?: number;
    upvotedBy: string[];
}

export function ForumPage() {
    const auth = useAuth();
    const navigate = useNavigate();
    const [topics, setTopics] = useState<ForumTopic[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New Topic State
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("GAMEPLAY");

    const fetchTopics = async () => {
        if (!auth.user?.access_token) return;
        setLoading(true); // Ensure loading state shows during page transitions
        try {
            const data = await forumService.getTopics(auth.user.access_token, page, 5);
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
    }, [auth.isAuthenticated, page]);

    const handleCreateTopic = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!auth.user?.access_token) return;

        try {
            await forumService.createTopic(auth.user.access_token, {
                title,
                content,
                category
            });
            alert("Tópico enviado para aprovação! Aguarde um moderador.");
            setIsModalOpen(false);
            setTitle("");
            setContent("");
        } catch (e: any) {
            console.error(e);
            alert(`Erro ao criar tópico: ${e.message || "Erro desconhecido"}`);
        }
    };

    const handleToggleVote = async (e: React.MouseEvent, topic: ForumTopic) => {
        e.stopPropagation();
        if (!auth.user?.access_token || !auth.user.profile.sub) return;

        const userId = auth.user.profile.sub;
        const isUpvoted = topic.upvotedBy?.includes(userId);

        // Optimistic Update
        const originalTopics = [...topics];
        setTopics(prev => prev.map(t => {
            if (t.id === topic.id) {
                const newUpvotedBy = isUpvoted
                    ? (t.upvotedBy || []).filter(id => id !== userId)
                    : [...(t.upvotedBy || []), userId];

                return {
                    ...t,
                    upvotedBy: newUpvotedBy,
                    voteCount: newUpvotedBy.length
                };
            }
            return t;
        }));

        try {
            await forumService.toggleUpvote(auth.user.access_token, topic.id);
        } catch (error) {
            console.error("Failed to vote", error);
            setTopics(originalTopics);
        }
    };

    // Helper to format date
    const formatDate = (dateString: string) => {
        if (!dateString) return "Data desconhecida";
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) return <PageLoader />;

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-cinzel font-bold text-amber-500">Fórum de Dúvidas</h1>
                    <p className="text-slate-400">Compartilhe conhecimento e tire suas dúvidas com a comunidade.</p>
                </div>
                <div className="flex gap-3">
                    <a
                        href="https://discord.gg/knwYUfkG"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-2 px-4 py-2 rounded-md transition-colors"
                    >
                        <FaDiscord size={20} /> <span className="hidden sm:inline">Comunidade Discord</span>
                    </a>
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold flex items-center gap-2"
                    >
                        <FaPlus /> Novo Tópico
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Pesquisar tópicos..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                </div>
                <select className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-300 focus:border-amber-500 outline-none">
                    <option value="ALL">Todas as Categorias</option>
                    <option value="BUILDS">Builds</option>
                    <option value="ECONOMY">Economia</option>
                    <option value="GAMEPLAY">Gameplay</option>
                </select>
            </div>

            {/* Topic List */}
            <div className="space-y-4">
                {topics.map(topic => (
                    <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => navigate(`/blog/forum/topic/${topic.id}`)}
                        className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors cursor-pointer group"
                    >
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs">
                                    <span className="bg-slate-800 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20 font-bold text-[10px]">
                                        {topic.category}
                                    </span>
                                    <span className="text-slate-500">•</span>
                                    <span className="text-slate-400 font-medium">{topic.authorName}</span>
                                    <span className="text-slate-500">•</span>
                                    <span className="text-slate-600 flex items-center gap-1">
                                        <FaClock size={10} /> {formatDate(topic.createdAt)}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-200 group-hover:text-amber-500 transition-colors">
                                    {topic.title}
                                </h3>
                                <p className="text-slate-400 line-clamp-2 text-sm">
                                    {topic.content}
                                </p>
                            </div>

                            <div className="flex flex-col items-center gap-2">
                                <button
                                    onClick={(e) => handleToggleVote(e, topic)}
                                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${topic.upvotedBy?.includes(auth.user?.profile.sub || "")
                                        ? "text-amber-500 bg-amber-500/10"
                                        : "text-slate-500 hover:bg-slate-800 hover:text-slate-300"
                                        }`}
                                >
                                    <FaArrowUp size={20} />
                                    <span className="font-bold text-sm">{topic.voteCount || 0}</span>
                                </button>

                                <div className="flex items-center gap-1 text-slate-500 text-xs mt-2">
                                    <FaComment /> {topic.commentCount || 0}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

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

            {/* Create Topic Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-lg shadow-2xl"
                        >
                            <h2 className="text-2xl font-cinzel font-bold text-white mb-4">Criar Novo Tópico</h2>

                            <form onSubmit={handleCreateTopic} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Título</label>
                                    <input
                                        type="text"
                                        required
                                        value={title}
                                        onChange={e => setTitle(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 outline-none"
                                        placeholder="Ex: Dúvida sobre Atlas Passive"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Categoria</label>
                                    <select
                                        value={category}
                                        onChange={e => setCategory(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 outline-none"
                                    >
                                        <option value="GAMEPLAY">Gameplay</option>
                                        <option value="BUILDS">Builds</option>
                                        <option value="ECONOMY">Economia</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Conteúdo</label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={content}
                                        onChange={e => setContent(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 outline-none resize-none"
                                        placeholder="Descreva sua dúvida com detalhes..."
                                    />
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
                                        Cancelar
                                    </Button>
                                    <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                                        Enviar para Aprovação
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div >
    );
}
