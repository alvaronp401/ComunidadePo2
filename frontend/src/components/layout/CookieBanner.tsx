import { useState, useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { FaShieldAlt } from "react-icons/fa";
import { TermsTabs } from "./TermsTabs";

export function CookieBanner() {
    const auth = useAuth();
    const [isVisible, setIsVisible] = useState(false);
    const [canAccept, setCanAccept] = useState(false);

    useEffect(() => {
        // Only show for authenticated users
        if (!auth.isAuthenticated) return;

        // Check if user has already accepted
        const consent = localStorage.getItem("cookie_consent");
        if (!consent) {
            // Show after a small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1000);
            return () => clearTimeout(timer);
        }
    }, [auth.isAuthenticated]);

    const handleAccept = async () => {
        if (!canAccept) return;

        const userEmail = auth.user?.profile?.email || auth.user?.profile?.preferred_username || "guest@refugio.com";

        try {
            // Log acceptance in Backend (Audit Trail)
            await fetch("http://localhost:8080/api/legal/accept", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    termType: "TERMS_OF_USE",
                    email: userEmail
                })
            });

            // Also accept Privacy Policy implicitly for this interaction
            await fetch("http://localhost:8080/api/legal/accept", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    termType: "PRIVACY_POLICY",
                    email: userEmail
                })
            });

        } catch (error) {
            console.error("Failed to log acceptance via API", error);
        }

        localStorage.setItem("cookie_consent", "true");
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        className="max-w-4xl w-full bg-slate-900 border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.2)] rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        {/* Header Fixed */}
                        <div className="bg-slate-950 p-6 border-b border-slate-800 text-center shrink-0">
                            <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
                                <FaShieldAlt className="text-amber-500 text-3xl" />
                            </div>
                            <h2 className="font-cinzel text-2xl font-bold text-white mb-1">Termos de Uso Obrigatórios</h2>
                            <p className="text-slate-400 text-sm">Para acessar o Refúgio, você precisa aceitar nossas regras.</p>
                        </div>

                        {/* Scrollable/Content Body */}
                        <div className="p-8 grow overflow-hidden flex flex-col">
                            <TermsTabs onAcceptChange={setCanAccept} />
                        </div>

                        {/* Footer Fixed */}
                        <div className="p-6 border-t border-slate-800 bg-slate-950 shrink-0">
                            <Button
                                disabled={!canAccept}
                                className={`w-full font-bold py-6 text-lg uppercase tracking-wider shadow-lg transition-all ${canAccept
                                        ? "bg-amber-600 hover:bg-amber-700 text-white hover:shadow-amber-500/20 component-shine"
                                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                                    }`}
                                onClick={handleAccept}
                            >
                                {canAccept ? "Li e Concordo com os Termos" : "Leia e aceite os termos acima"}
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
