import { FaLock, FaYoutube, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarModuleProps {
    module: any;
    activeLesson: any;
    onSelectLesson: (lesson: any) => void;
    onToggleCompletion: (lessonId: string) => void;
    isOpen?: boolean;
    onToggle?: () => void;
}

export function SidebarModule({
    module,
    activeLesson,
    onSelectLesson,
    onToggleCompletion,
    isOpen = true,
    onToggle
}: SidebarModuleProps) {
    return (
        <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
                <div
                    onClick={onToggle}
                    className={cn(
                        "p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center cursor-pointer hover:bg-slate-700/80 transition-colors",
                        !isOpen && "border-b-0"
                    )}
                >
                    <h3 className="font-bold text-white max-w-[80%]">{module.title}</h3>
                    {isOpen ? <FaChevronUp className="text-slate-400" /> : <FaChevronDown className="text-slate-400" />}
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="divide-y divide-slate-800/50"
                        >
                            {module.items.map((item: any) => (
                                <div
                                    key={item.id}
                                    onClick={() => {
                                        if (item.locked) return;
                                        onSelectLesson(item);
                                    }}
                                    className={cn(
                                        "p-4 flex gap-3 transition-colors duration-200 group cursor-pointer relative",
                                        activeLesson?.id === item.id
                                            ? "bg-slate-800"
                                            : "hover:bg-slate-800/50"
                                    )}
                                >
                                    {/* Active Highlight Gradient */}
                                    {activeLesson?.id === item.id && (
                                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />
                                    )}

                                    <div className="mt-1 relative shrink-0">
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (item.locked) return;
                                                onToggleCompletion(item.id);
                                            }}
                                            className={cn(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all z-20",
                                                item.locked
                                                    ? "border-slate-700 bg-transparent opacity-50 cursor-not-allowed"
                                                    : "cursor-pointer hover:scale-110",
                                                !item.locked && item.completed
                                                    ? "bg-amber-500 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                                                    : !item.locked && "bg-transparent border-slate-600 hover:border-amber-500"
                                            )}
                                        >
                                            {item.locked && (
                                                <FaLock size={8} className="text-slate-600" />
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h4 className={cn(
                                            "text-sm font-medium transition-colors line-clamp-2",
                                            activeLesson?.id === item.id
                                                ? "text-amber-400 font-bold"
                                                : "text-slate-300 group-hover:text-amber-400"
                                        )}>
                                            {item.title}
                                        </h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                                <FaYoutube size={10} /> {item.videoDuration}
                                            </span>
                                            {item.locked && (
                                                <span className="flex items-center gap-1 text-[10px] text-slate-600 bg-slate-900 px-1.5 rounded">
                                                    <FaLock size={8} /> Bloqueado
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
