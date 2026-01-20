import { useState, useMemo } from "react";
import { VideoPlayer } from "../components/dashboard/VideoPlayer";
import { SidebarModule } from "../components/dashboard/SidebarModule";
import { LessonNavigation } from "../components/dashboard/LessonNavigation";

// Mock Data for Member Area
const memberModules = [
    {
        title: "Módulo 1: Fundamentos do RMT",
        items: [
            { id: "mod1-1", title: "Boas vindas e Configuração", type: "video", videoDuration: "05:00", videoId: "dQw4w9WgXcQ", completed: true, locked: false },
            { id: "mod1-2", title: "Entendendo a Economia do PoE", type: "video", videoDuration: "15:30", videoId: "M5V_IXMTEw4", completed: false, locked: false },
            { id: "mod1-3", title: "Segurança e Banimentos", type: "video", videoDuration: "20:00", videoId: "", completed: false, locked: false },
        ]
    },
    {
        title: "Módulo 2: Configurando seu Setup",
        items: [
            { id: "mod2-1", title: "Escolhendo a Build Certa", type: "video", videoDuration: "12:00", completed: false, locked: true },
            { id: "mod2-2", title: "Filtros de Loot (Lootfilters)", type: "video", videoDuration: "08:45", completed: false, locked: true },
            { id: "mod2-3", title: "Stash Tabs Necessárias", type: "video", videoDuration: "06:20", completed: false, locked: true },
        ]
    },
    {
        title: "Módulo 3: Estratégias de Farm",
        items: [
            { id: "mod3-1", title: "Essence Farming T1", type: "video", videoDuration: "18:00", completed: false, locked: true },
            { id: "mod3-2", title: "Beasts & Menagerie", type: "video", videoDuration: "22:15", completed: false, locked: true },
        ]
    }
];

export function MemberAreaPage() {
    // State
    const [activeLesson, setActiveLesson] = useState(memberModules[0].items[0]);
    const [openModuleIndex, setOpenModuleIndex] = useState(0);

    // Flatten logic for easy navigation
    const allLessons = useMemo(() => {
        return memberModules.flatMap(module => module.items);
    }, []);

    const currentIndex = allLessons.findIndex((l: any) => l.id === activeLesson.id);
    const hasPrev = currentIndex > 0;
    const hasNext = currentIndex < allLessons.length - 1;

    const handlePrev = () => {
        if (hasPrev) {
            const prevLesson = allLessons[currentIndex - 1];
            setActiveLesson(prevLesson);
            // Optionally open the module containing this lesson
            // For simplicity, we loop to find which module it belongs to
            const moduleIndex = memberModules.findIndex(m => m.items.some(i => i.id === prevLesson.id));
            if (moduleIndex !== -1) setOpenModuleIndex(moduleIndex);
        }
    };

    const handleNext = () => {
        if (hasNext) {
            const nextLesson = allLessons[currentIndex + 1];
            // Check if next lesson is locked? Assuming we can't navigate to locked lessons via button for now
            if (nextLesson.locked) return;

            setActiveLesson(nextLesson);
            const moduleIndex = memberModules.findIndex(m => m.items.some(i => i.id === nextLesson.id));
            if (moduleIndex !== -1) setOpenModuleIndex(moduleIndex);
        }
    };

    // Mock Toggle Function (Updates local state only for demo)
    const toggleCompletion = (lessonId: string) => {
        console.log("Toggle completion for:", lessonId);
        // logic would go here to update the local mock state or call API
    };

    const handleModuleToggle = (index: number) => {
        setOpenModuleIndex(prev => prev === index ? -1 : index);
    };

    return (
        <div className="max-w-7xl mx-auto pb-20 pt-8 px-4 space-y-8">
            {/* Header */}
            <div>
                <h1 className="font-cinzel text-3xl font-bold text-amber-500 mb-2">Área de Membros</h1>
                <p className="text-slate-400">Bem-vindo ao seu ambiente de estudos.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Video Player */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-1">
                        <VideoPlayer
                            activeLesson={activeLesson}
                            onToggleCompletion={toggleCompletion}
                        />
                        <div className="px-4 pb-2">
                            <LessonNavigation
                                onPrev={handlePrev}
                                onNext={handleNext}
                                hasPrev={hasPrev}
                                hasNext={hasNext && !allLessons[currentIndex + 1]?.locked}
                            />
                        </div>
                    </div>
                </div>

                {/* Sidebar Navigation - Render All Modules */}
                <div className="space-y-6">
                    {memberModules.map((module, idx) => (
                        <SidebarModule
                            key={idx}
                            module={module}
                            activeLesson={activeLesson}
                            onSelectLesson={setActiveLesson}
                            onToggleCompletion={toggleCompletion}
                            isOpen={openModuleIndex === idx}
                            onToggle={() => handleModuleToggle(idx)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
