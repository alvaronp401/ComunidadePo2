import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { motion } from "framer-motion";
import { FoundersSection } from "../components/dashboard/FoundersSection";
import { WhyWatchNow } from "../components/dashboard/WhyWatchNow";
import { GamificationBar } from "../components/dashboard/GamificationBar";
import { VideoPlayer } from "../components/dashboard/VideoPlayer";
import { LessonNavigation } from "../components/dashboard/LessonNavigation";
import { SidebarModule } from "../components/dashboard/SidebarModule";
import { DiscordCard } from "../components/dashboard/DiscordCard";
import { Button } from "../components/ui/button";
import { ArrowDown } from "lucide-react";

// Mock Data for Dashboard Preview (Subset or same structure as MemberArea)
const modules = [
    {
        title: "Módulo 1: Fundamentos do RMT",
        items: [
            { id: "mod1-1", title: "Boas vindas e Configuração", type: "video", videoDuration: "05:00", videoId: "dQw4w9WgXcQ", completed: true, locked: false },
            { id: "mod1-2", title: "Entendendo a Economia do PoE", type: "video", videoDuration: "15:30", videoId: "M5V_IXMTEw4", completed: false, locked: false },
            { id: "mod1-3", title: "Segurança e Banimentos", type: "video", videoDuration: "20:00", videoId: "", completed: false, locked: false },
        ]
    }
];

export function DashboardPage() {
    // State
    const [activeLesson, setActiveLesson] = useState(modules[0].items[0]);
    const [progressPercentage] = useState(35); // Mock progress
    const auth = useAuth();

    // Check for role access (Student or Admin)
    const hasAccess = useMemo(() => {
        if (!auth.isAuthenticated || !auth.user?.access_token) return false;
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            const roles = payload.realm_access?.roles || [];
            return roles.includes("student") || roles.includes("admin");
        } catch (e) {
            return false;
        }
    }, [auth.isAuthenticated, auth.user]);

    // Apply strict locking based on role
    // If NOT student/admin -> Lock everything except the first lesson (or specific free ones)
    const processedModules = useMemo(() => {
        return modules.map(module => ({
            ...module,
            items: module.items.map((item, index) => ({
                ...item,
                // Lock if user has no access AND it's not the very first intro video
                // Adjust logic here if more free videos allowed
                locked: !hasAccess && index > 0
            }))
        }));
    }, [hasAccess]);

    // Use processedModules instead of raw 'modules'
    const allLessons = useMemo(() => {
        return processedModules.flatMap(module => module.items);
    }, [processedModules]);

    const currentIndex = allLessons.findIndex((l: any) => l.id === activeLesson.id);
    const hasPrev = currentIndex > 0;
    const hasNext = currentIndex < allLessons.length - 1;

    const handlePrev = () => {
        if (hasPrev) {
            setActiveLesson(allLessons[currentIndex - 1]);
        }
    };

    const handleNext = () => {
        if (hasNext) {
            const nextLesson = allLessons[currentIndex + 1];
            if (!nextLesson.locked) {
                setActiveLesson(nextLesson);
            }
        }
    };

    const toggleCompletion = (lessonId: string) => {
        console.log("Toggle completion for:", lessonId);
        // logic would go here to update the local mock state or call API
    };

    const handleScrollToPreview = () => {
        const element = document.getElementById("preview-section");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="max-w-7xl mx-auto pb-20 pt-8 px-4 space-y-12">

            {/* Header / Title */}
            <div className="text-center space-y-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-cinzel tracking-widest uppercase mb-4"
                >
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    Vagas limitadas - Turma Fenix
                </motion.div>

                <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-amber-500 drop-shadow-2xl">
                    Bem vindo, viajante.
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Entenda como transformar o <span className="text-amber-500 font-bold">Path of Exile 2 (PoE2 - Jogo steam)</span> na sua nova fonte de renda.
                </p>
            </div>

            {/* Founders / Marketing Section */}
            <FoundersSection />
            <WhyWatchNow />

            {/* Visual Cue Button */}
            <div className="flex justify-center py-4">
                <Button
                    variant="ghost"
                    onClick={handleScrollToPreview}
                    className="group flex flex-col items-center gap-2 h-auto border border-amber-500/30 rounded-xl p-6 bg-amber-500/5 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all duration-300"
                >
                    <span className="text-amber-500 text-lg md:text-xl font-cinzel font-bold text-center group-hover:text-amber-400 transition-colors">
                        veja uma prévia do conteúdo disponibilizado na plataforma
                    </span>
                    <ArrowDown className="w-8 h-8 text-amber-500 animate-bounce group-hover:text-amber-400" />
                </Button>
            </div>

            {/* Gamification Bar */}
            <div id="preview-section" className="scroll-mt-8">
                <GamificationBar progressPercentage={progressPercentage} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Video + Sales Pitch */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Centralized Video Player Container */}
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

                {/* Sidebar: Module 1 Preview */}
                <div className="space-y-6">
                    <SidebarModule
                        module={processedModules[0]}
                        activeLesson={activeLesson}
                        onSelectLesson={setActiveLesson}
                        onToggleCompletion={toggleCompletion}
                        isOpen={true}
                    />

                    {/* CTA Button - Relocated to Sidebar */}
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.02 }}
                        className="p-1 rounded-2xl bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 shadow-[0_0_50px_rgba(245,158,11,0.3)]"
                    >
                        <Button className="w-full bg-slate-900 hover:bg-slate-800 text-amber-500 font-cinzel font-bold text-base md:text-lg py-6 md:py-8 rounded-xl border border-amber-500/20 transition-all uppercase tracking-widest flex flex-col gap-1 h-auto">
                            <span>Desbloquear Acesso Completo</span>
                            <span className="text-xs font-sans font-normal text-slate-400 normal-case opacity-70">Comece a faturar na próxima liga </span>
                        </Button>
                    </motion.div>

                    <DiscordCard />
                </div>
            </div>
        </div>
    );
}
