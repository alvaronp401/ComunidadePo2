import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

interface LessonNavigationProps {
    onPrev?: () => void;
    onNext?: () => void;
    hasPrev: boolean;
    hasNext: boolean;
}

export function LessonNavigation({ onPrev, onNext, hasPrev, hasNext }: LessonNavigationProps) {
    return (
        <div className="flex items-center justify-between gap-4 py-4 border-t border-slate-800">
            <Button
                variant="default"
                onClick={onPrev}
                disabled={!hasPrev}
                className={cn(
                    "flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white border-amber-500/20",
                    !hasPrev && "opacity-50 cursor-not-allowed bg-slate-800 text-slate-500 border-slate-700"
                )}
            >
                <FaChevronLeft size={14} />
                <span>Aula Anterior</span>
            </Button>

            <Button
                variant="default"
                onClick={onNext}
                disabled={!hasNext}
                className={cn(
                    "flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white border-amber-500/20",
                    !hasNext && "opacity-50 cursor-not-allowed bg-slate-800 text-slate-500 border-slate-700"
                )}
            >
                <span>Próxima Aula</span>
                <FaChevronRight size={14} />
            </Button>
        </div>
    );
}
