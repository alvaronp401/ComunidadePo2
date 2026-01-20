import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { cn } from "../../lib/utils";
import { PageLoader } from "../ui/PageLoader";
import { CookieBanner } from "./CookieBanner";

export function Layout() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();

    // DMAIC Analyze:
    // Junior approach often puts loading state in every page.
    // Senior approach: Centralize loading logic on route change here in the layout.

    useEffect(() => {
        // Simulate backend fetch delay for gamified feel
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 800); // 800ms "fake" load
        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
            {/* Sidebar (Fixed Left) */}
            <Sidebar
                isCollapsed={isCollapsed}
                toggleCollapse={() => setIsCollapsed(!isCollapsed)}
                isMobileOpen={isMobileOpen}
                toggleMobile={() => setIsMobileOpen(!isMobileOpen)}
            />

            {/* Main Content Wrapper */}
            <div
                className={cn(
                    "flex-1 flex flex-col transition-all duration-300 ease-in-out",
                    isCollapsed ? "md:ml-20" : "md:ml-64" // Adjust margin based on sidebar state
                )}
            >
                <Header toggleMobile={() => setIsMobileOpen(!isMobileOpen)} />

                <main className="flex-1 p-6 relative overflow-x-hidden">
                    {/* Gamified Loading Layer */}
                    {isLoading ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm z-10 transition-all">
                            <PageLoader />
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <Outlet />
                        </div>
                    )}
                </main>

                <CookieBanner />
            </div>
        </div>
    );
}
