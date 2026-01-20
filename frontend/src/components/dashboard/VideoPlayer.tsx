import { FaLock, FaCheckCircle } from "react-icons/fa";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface VideoPlayerProps {
    activeLesson: any;
    onToggleCompletion: (lessonId: string) => void;
}

export function VideoPlayer({ activeLesson, onToggleCompletion }: VideoPlayerProps) {
    return (
        <motion.div
            key={activeLesson?.id || "video-player"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
        >
            {/* Video Controls / Title */}
            {activeLesson && (
                <div className="flex justify-between items-start gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                    <div>
                        <h3 className="text-lg font-bold text-white">{activeLesson.title}</h3>
                        {activeLesson.completed && (
                            <span className="text-xs text-green-500 flex items-center gap-1 mt-1">
                                <FaCheckCircle /> Aula Concluída
                            </span>
                        )}
                    </div>
                    <Button
                        onClick={() => onToggleCompletion(activeLesson.id)}
                        variant={activeLesson.completed ? "outline" : "default"}
                        className={cn(
                            "shrink-0",
                            activeLesson.completed
                                ? "bg-transparent border-green-600 text-green-500 hover:bg-green-500/10 hover:text-green-400"
                                : "bg-amber-600 hover:bg-amber-700 text-white"
                        )}
                    >
                        {activeLesson.completed ? "Concluída (Desmarcar)" : "Concluir Aula"}
                    </Button>
                </div>
            )}

            <div className="aspect-video bg-black rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative group">
                {activeLesson?.videoId ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${activeLesson.videoId}?autoplay=0`}
                        title={activeLesson.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                    ></iframe>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-slate-500">
                        <div className="text-center p-6">
                            <FaLock size={48} className="mx-auto mb-4 opacity-50" />
                            <p>Conteúdo Bloqueado ou Indisponível</p>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
