import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { forumService } from "../../services/forumService";
import { PageLoader } from "../../components/ui/PageLoader";
import { Button } from "../../components/ui/button";
import { FaArrowUp, FaComment, FaChevronLeft, FaUserCircle } from "react-icons/fa";

interface ForumTopic {
    id: string;
    title: string;
    content: string;
    authorName: string;
    category: string;
    createdAt: string;
    voteCount: number;
    upvotedBy: string[];
}

interface ForumComment {
    id: string;
    content: string;
    authorName: string;
    createdAt: string;
    parentId?: string | null;
}

// Utility for creating tree structure
const buildCommentTree = (comments: ForumComment[]) => {
    const commentMap: { [key: string]: ForumComment & { children: any[] } } = {};
    const roots: any[] = [];

    // First pass: create map
    comments.forEach(c => {
        commentMap[c.id] = { ...c, children: [] };
    });

    // Second pass: link children
    comments.forEach(c => {
        if (c.parentId && commentMap[c.parentId]) {
            commentMap[c.parentId].children.push(commentMap[c.id]);
        } else {
            roots.push(commentMap[c.id]);
        }
    });

    return roots;
};

const formatDate = (dateString: string) => {
    if (!dateString) return "?";
    return new Date(dateString).toLocaleDateString('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
};

// Extracted CommentItem to prevent re-renders losing focus
const CommentItem = ({
    comment,
    depth = 0,
    replyingTo,
    setReplyingTo,
    handlePostComment,
    replyContent,
    setReplyContent,
    submitting,
    isLast = false
}: {
    comment: any,
    depth?: number,
    replyingTo: string | null,
    setReplyingTo: (id: string | null) => void,
    handlePostComment: (e: React.FormEvent, parentId: string) => void,
    replyContent: string,
    setReplyContent: (val: string) => void,
    submitting: boolean,
    isLast?: boolean
}) => {
    if (!comment) return null;

    return (
        <div className={`relative ${depth > 0 ? "ml-0" : ""}`}>
            {/* Reddit-Style Thread Lines */}
            {depth > 0 && (
                <>
                    {/* The Extension Line (Vertical Spine) - Only if NOT last child */}
                    {!isLast && (
                        <div className="absolute left-[-24px] top-0 bottom-0 w-[2px] bg-slate-800" />
                    )}

                    {/* The Connector Curve (L-Shape) */}
                    <div className="absolute left-[-24px] top-0 h-[24px] w-[24px] border-l-[2px] border-b-[2px] border-slate-800 rounded-bl-2xl" />
                </>
            )}

            <div className="flex gap-4 group mb-4">
                <div className="shrink-0 mt-1 relative z-10">
                    <FaUserCircle className="text-slate-600 text-2xl bg-slate-900 rounded-full" />
                </div>
                <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-slate-300">{comment.authorName}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-500">{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                        {comment.content}
                    </p>

                    {/* Reply Action */}
                    <button
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="text-slate-500 hover:text-amber-500 text-xs font-bold pt-1 transition-colors flex items-center gap-1 opacity-70 hover:opacity-100"
                    >
                        <FaComment className="text-[10px]" /> Responder
                    </button>

                    {/* Reply Form */}
                    {replyingTo === comment.id && (
                        <form onSubmit={(e) => handlePostComment(e, comment.id)} className="mt-4 mb-2 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="relative">
                                {/* Connector line for reply box */}
                                <div className="absolute left-[-29px] top-[-15px] bottom-1/2 w-[2px] bg-slate-800 rounded-l-lg border-b-2 border-slate-800 h-6 w-4 " style={{ borderBottomLeftRadius: '8px' }}></div>

                                <textarea
                                    value={replyContent}
                                    autoFocus
                                    onChange={e => setReplyContent(e.target.value)}
                                    placeholder={`Respondendo a ${comment.authorName}...`}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 text-sm focus:border-amber-500 outline-none resize-none min-h-[80px]"
                                />
                                <div className="flex justify-end gap-2 mt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => setReplyingTo(null)}
                                        className="h-8 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                                    >
                                        Cancelar
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={submitting || !replyContent.trim()}
                                        className="h-8 bg-amber-600 hover:bg-amber-700 text-white text-xs"
                                    >
                                        Responder
                                    </Button>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Recursive Children */}
            {comment.children && comment.children.length > 0 && (
                <div className="pl-12">
                    {comment.children.map((child: any, index: number) => (
                        <CommentItem
                            key={child.id}
                            comment={child}
                            depth={depth + 1}
                            replyingTo={replyingTo}
                            setReplyingTo={setReplyingTo}
                            handlePostComment={handlePostComment}
                            replyContent={replyContent}
                            setReplyContent={setReplyContent}
                            submitting={submitting}
                            isLast={index === comment.children.length - 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export function ForumTopicPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const auth = useAuth();

    const [topic, setTopic] = useState<ForumTopic | null>(null);
    const [comments, setComments] = useState<ForumComment[]>([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState("");
    const [replyingTo, setReplyingTo] = useState<string | null>(null); // ID of comment being replied to
    const [replyContent, setReplyContent] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!auth.isAuthenticated || !auth.user?.access_token || !id) return;

        const fetchData = async () => {
            try {
                const [topicData, commentsData] = await Promise.all([
                    forumService.getTopicById(auth.user!.access_token, id),
                    forumService.getComments(auth.user!.access_token, id)
                ]);
                setTopic(topicData);
                setComments(commentsData);
            } catch (e) {
                console.error("Failed to fetch topic details", e);
                navigate("/forum"); // Fallback
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [auth.isAuthenticated, id, navigate]);

    const handleVote = async () => {
        if (!topic || !auth.user?.access_token) return;
        try {
            const updated = await forumService.toggleUpvote(auth.user.access_token, topic.id);
            setTopic(prev => prev ? { ...prev, voteCount: updated.voteCount, upvotedBy: updated.upvotedBy } : null);
        } catch (e) {
            console.error("Vote failed", e);
        }
    };

    const handlePostComment = async (e: React.FormEvent, parentId?: string) => {
        e.preventDefault();
        const contentToPost = parentId ? replyContent : newComment;

        if (!contentToPost.trim() || !auth.user?.access_token || !id) return;

        setSubmitting(true);
        try {
            const savedComment = await forumService.createComment(auth.user.access_token, id, contentToPost, parentId);

            // Optimistically add with parentId to help logical grouping immediately
            setComments(prev => [...prev, { ...savedComment, parentId: parentId || null }]);

            if (parentId) {
                setReplyingTo(null);
                setReplyContent("");
            } else {
                setNewComment("");
            }
        } catch (e) {
            console.error("Comment failed", e);
            alert("Erro ao enviar comentário.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <PageLoader />;
    if (!topic) return <div className="text-center text-slate-500 mt-20">Tópico não encontrado.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Back Button */}
            <Button
                variant="ghost"
                onClick={() => navigate("/blog/forum")}
                className="text-slate-400 hover:text-white hover:bg-slate-800 flex items-center gap-2 pl-2 pr-4 h-10"
            >
                <FaChevronLeft /> Voltar para o Fórum
            </Button>

            {/* Main Topic Card */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-xl">
                <div className="flex">
                    {/* Vote Sidebar */}
                    <div className="w-14 bg-slate-950/30 border-r border-slate-800 flex flex-col items-center py-4 gap-1">
                        <button
                            onClick={handleVote}
                            className={`p-2 rounded hover:bg-slate-800 transition-colors ${topic.upvotedBy?.includes(auth.user?.profile.sub || "")
                                ? "text-amber-500"
                                : "text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            <FaArrowUp size={20} />
                        </button>
                        <span className={`font-bold text-sm ${topic.upvotedBy?.includes(auth.user?.profile.sub || "")
                            ? "text-amber-500" : "text-slate-200"}`}>
                            {topic.voteCount}
                        </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                        <div className="flex items-center gap-2 text-xs mb-3">
                            <span className="bg-slate-800 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20 font-bold text-[10px] tracking-wide uppercase">
                                {topic.category}
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400">Postado por <span className="text-slate-300 font-medium hover:underline cursor-pointer">{topic.authorName}</span></span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-500">{formatDate(topic.createdAt)}</span>
                        </div>

                        <h1 className="text-2xl font-bold text-white mb-4 leading-tight">{topic.title}</h1>
                        <div className="text-slate-300 whitespace-pre-wrap leading-relaxed text-sm">
                            {topic.content}
                        </div>

                        <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-4 text-slate-500 text-sm">
                            <div className="flex items-center gap-2 px-2 py-1 bg-slate-800/50 rounded text-slate-400">
                                <FaComment /> {comments.length} Comentários
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comment Section */}
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800/50">
                <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
                    Comentários <span className="text-slate-600 text-sm font-normal">({comments.length})</span>
                </h3>

                {/* Comment Input (Root) */}
                <form onSubmit={(e) => handlePostComment(e)} className="mb-10 relative group">
                    <textarea
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        placeholder="Deixe seu comentário..."
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-slate-200 focus:border-amber-500 outline-none resize-none min-h-[100px] transition-colors"
                    />
                    <div className="flex justify-end mt-2 opacity-100 transition-opacity">
                        <Button
                            type="submit"
                            disabled={submitting || !newComment.trim()}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-6"
                        >
                            {submitting ? "Enviando..." : "Comentar"}
                        </Button>
                    </div>
                </form>

                {/* List */}
                <div className="space-y-6">
                    {comments.length === 0 ? (
                        <div className="text-center py-10 border border-dashed border-slate-800 rounded-lg">
                            <p className="text-slate-500 italic">Nenhum comentário ainda. Seja o primeiro a participar!</p>
                        </div>
                    ) : (
                        buildCommentTree(comments).map(root => (
                            <CommentItem
                                key={root.id}
                                comment={root}
                                replyingTo={replyingTo}
                                setReplyingTo={setReplyingTo}
                                handlePostComment={handlePostComment}
                                replyContent={replyContent}
                                setReplyContent={setReplyContent}
                                submitting={submitting}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
