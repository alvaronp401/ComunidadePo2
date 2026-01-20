import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaHome,
    FaUser,
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaChevronDown,
    FaDiscord,
    FaYoutube,
    FaWhatsapp,
    FaShieldAlt,
    FaLock
} from "react-icons/fa";
import { GiBroadsword } from "react-icons/gi";
import { cn } from "../../lib/utils";
import { useAuth } from "react-oidc-context";

interface SidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
    isMobileOpen: boolean;
    toggleMobile: () => void;
}

// Define the structure for navigation items
type NavItem = {
    name: string;
    href: string;
    icon: any;
    subItems?: { name: string; href: string }[];
};

const navItems: NavItem[] = [
    {
        name: "Início",
        href: "/",
        icon: FaHome,
        subItems: [
            { name: "Painel", href: "/" },
            { name: "Área de membros", href: "/membros" }

        ]
    },

    {
        name: "Comunidade",
        href: "/blog",
        icon: GiBroadsword,
        subItems: [
            { name: "Fórum de Dúvidas", href: "/blog/forum" },
            { name: "Marketplace", href: "/blog/marketplace" }
        ]
    },
    {
        name: "Suporte",
        href: "/suporte",
        icon: FaUser,
        subItems: [
            { name: "Sobre nós", href: "/sobre" },
        ],
    },
    {
        name: "Jurídico",
        href: "/legal",
        icon: FaShieldAlt,
        subItems: [
            { name: "Termos de Uso", href: "/termos" },
            { name: "Privacidade", href: "/privacidade" },
            { name: "Auditoria (Admin)", href: "/admin/audit" }
        ]
    }
];

export function Sidebar({
    isCollapsed,
    toggleCollapse,
    isMobileOpen,
    toggleMobile
}: SidebarProps) {
    const { pathname } = useLocation();

    // State to track which categories are open
    const [openCategories, setOpenCategories] = useState<string[]>([]);

    const toggleCategory = (name: string) => {
        if (isCollapsed) return; // Disable toggling if collapsed
        setOpenCategories(prev =>
            prev.includes(name)
                ? prev.filter(c => c !== name)
                : [...prev, name]
        );
    };

    const auth = useAuth();
    const isAuthenticated = auth.isAuthenticated;

    // Helper to extract roles from Access Token (JWT)
    const getRoles = () => {
        if (!auth.user?.access_token) return [];
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            return payload.realm_access?.roles || [];
        } catch (e) {
            return [];
        }
    };

    const roles = getRoles();
    const isAdmin = roles.includes("admin");
    const isStudent = roles.includes("student");

    // Defined Allowed Public Paths (Normalized)
    const publicPaths = ["/", "/sobre", "/termos", "/privacidade", "/sobre/historia"];

    // Filter items based on role
    const filteredNavItems = navItems.filter(item => {
        if (item.name === "Jurídico" && !isAdmin) {
            // Let's hide ONLY the "Auditoria (Admin)" subitem.
            return true;
        }
        return true;
    }).map(item => {
        if (item.name === "Jurídico") {
            return {
                ...item,
                subItems: item.subItems?.filter(sub =>
                    sub.name === "Auditoria (Admin)" ? isAdmin : true
                )
            };
        }
        return item;
    });

    const isPathAllowed = (href: string) => {
        // Restricted Routes (Require Student or Admin)
        if (["/membros", "/blog/forum", "/blog/builds"].includes(href)) {
            if (isAdmin || isStudent) return true;
            return false;
        }

        if (isAuthenticated) return true; // Logged users can see everything else
        return publicPaths.some(p => href === p || href.startsWith(p + "/"));
    };

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleMobile}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Container */}
            <motion.aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen bg-[#0B1221] text-white shadow-xl transition-all duration-300 ease-in-out flex flex-col border-r border-[#1E293B]",
                    isCollapsed ? "w-20" : "w-64",
                    // Mobile: absolute positioning controlled by transform
                    "md:translate-x-0",
                    isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"
                )}
            >
                {/* Header / Logo + Toggle */}
                <div className="h-16 flex items-center justify-between px-4 shrink-0 relative bg-[#0B1221]">
                    <div className={cn("flex items-center gap-2 overflow-hidden", isCollapsed && "justify-center w-full")}>
                        {/* Logo Icon */}
                        <div className="h-14 w-14 flex items-center justify-center shrink-0 relative">
                            <img src="/img/logo.png" alt="Logo" className="object-contain w-full h-full drop-shadow-lg" />
                        </div>


                        {!isCollapsed && (
                            <div className="flex flex-col justify-center">
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="font-cinzel text-lg text-white drop-shadow-md tracking-wide"
                                >
                                    Refúgio
                                </motion.span>
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="font-cinzel text-sm text-amber-500 tracking-wider -mt-1"
                                >
                                    dos Exilados
                                </motion.span>
                            </div>
                        )}
                    </div>

                    {/* Desktop Toggle Button (Chevron) */}
                    <button
                        onClick={toggleCollapse}
                        className={cn(
                            "hidden md:flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 border border-white/30 text-white hover:bg-blue-500 transition-all absolute z-50 shadow-lg",
                            {
                                "-right-3": true,
                                "top-1/2 -translate-y-1/2": true
                            }
                        )}
                    >
                        {isCollapsed ? <FaChevronRight size={10} /> : <FaChevronLeft size={10} />}
                    </button>

                    {/* Mobile Close Button */}
                    <button onClick={toggleMobile} className="md:hidden text-white/80 hover:text-white">
                        <FaTimes size={24} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-3">
                    {filteredNavItems.map((item) => {
                        const hasSubItems = item.subItems && item.subItems.length > 0;
                        const isOpen = openCategories.includes(item.name);
                        const isActive = pathname === item.href || item.subItems?.some(sub => pathname === sub.href);

                        // Check main item permission (if it's a direct link)
                        const isMainAllowed = hasSubItems ? true : isPathAllowed(item.href);
                        // If has subitems, we might need to check if ANY subitem is allowed to show the parent active/enabled?
                        // Actually, for "Click Blocking" requested: "o restante tem restrição ... e não é clicavel".

                        return (
                            <div key={item.name} className="flex flex-col">
                                {/* Parent Item */}
                                <div
                                    onClick={() => {
                                        if (!isMainAllowed && !hasSubItems) return; // Block click on main link
                                        if (hasSubItems) toggleCategory(item.name);
                                    }}
                                    className={cn(
                                        "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative outline-none",
                                        isActive && !hasSubItems ? "bg-blue-600/10 text-blue-500 font-medium" : "text-slate-400 hover:bg-blue-600/5 hover:text-blue-400",
                                        isCollapsed ? "justify-center" : "",
                                        hasSubItems && isOpen ? "text-blue-400" : "",
                                        // Visual Disable Logic
                                        (!isMainAllowed && !hasSubItems) ? "opacity-50 cursor-not-allowed hover:bg-transparent hover:text-slate-400 grayscale" : "cursor-pointer"
                                    )}
                                >
                                    {/* Link if no subitems, or just a click trigger if it has subitems */}
                                    {hasSubItems ? (
                                        <>
                                            <item.icon className="text-xl shrink-0" />
                                            {!isCollapsed && (
                                                <>
                                                    <span className="font-medium whitespace-nowrap flex-1">{item.name}</span>
                                                    <FaChevronDown className={cn("text-xs transition-transform duration-200", isOpen && "rotate-180")} />
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        // If allowed, use Link. If not, use div to prevent navigation
                                        isMainAllowed ? (
                                            <Link to={item.href} className="flex items-center gap-4 w-full h-full">
                                                <item.icon className="text-xl shrink-0" />
                                                {!isCollapsed && (
                                                    <span className="font-medium whitespace-nowrap">{item.name}</span>
                                                )}
                                            </Link>
                                        ) : (
                                            <div className="flex items-center gap-4 w-full h-full">
                                                <item.icon className="text-xl shrink-0" />
                                                {!isCollapsed && (
                                                    <div className="flex items-center justify-between w-full">
                                                        <span className="font-medium whitespace-nowrap">{item.name}</span>
                                                        {isAuthenticated ? (
                                                            // Logged in but locked
                                                            <FaLock size={12} className="text-slate-600" />
                                                        ) : (
                                                            // Not logged in
                                                            <span className="text-[10px] uppercase bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 border border-slate-700">Login</span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    )}

                                    {/* Tooltip for collapsed state */}
                                    {isCollapsed && (
                                        <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-lg border border-white/10">
                                            {item.name} {!isMainAllowed && !hasSubItems && (isAuthenticated ? " (Bloqueado)" : " (Login)")}
                                        </div>
                                    )}
                                </div>

                                {/* SubItems Dropdown */}
                                <AnimatePresence>
                                    {hasSubItems && isOpen && !isCollapsed && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="flex flex-col gap-1 ml-6 border-l border-[#1E293B] pl-4 my-2">
                                                {item.subItems!.map((sub) => {
                                                    const isSubAllowed = isPathAllowed(sub.href);
                                                    return (
                                                        isSubAllowed ? (
                                                            <Link
                                                                key={sub.name}
                                                                to={sub.href}
                                                                className={cn(
                                                                    "text-sm py-2 px-2 rounded-lg transition-colors block relative",
                                                                    pathname === sub.href
                                                                        ? "text-blue-400 bg-blue-600/10"
                                                                        : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                                                                )}
                                                            >
                                                                {sub.name}
                                                            </Link>
                                                        ) : (
                                                            <div
                                                                key={sub.name}
                                                                className="text-sm py-2 px-2 rounded-lg text-slate-600 cursor-not-allowed flex justify-between items-center group/lock"
                                                            >
                                                                <span>{sub.name}</span>
                                                                <FaLock size={12} className="opacity-0 group-hover/lock:opacity-100 transition-opacity" />
                                                            </div>
                                                        )
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                {/* Social Media Footer */}
                {!isCollapsed && (
                    <div className="p-4 mt-auto mb-4 space-y-4">
                        {/* Auth Section Removed */}

                        <div className="flex items-center justify-center gap-4 p-3 bg-slate-800/50 rounded-xl border border-white/5">
                            <a href="#" className="text-white/70 hover:text-[#5865F2] transition-colors p-2 hover:bg-white/5 rounded-lg">
                                <FaDiscord size={20} />
                            </a>
                            <a href="#" className="text-white/70 hover:text-[#FF0000] transition-colors p-2 hover:bg-white/5 rounded-lg">
                                <FaYoutube size={20} />
                            </a>
                            <a href="#" className="text-white/70 hover:text-[#25D366] transition-colors p-2 hover:bg-white/5 rounded-lg">
                                <FaWhatsapp size={20} />
                            </a>
                        </div>
                        <p className="text-[10px] text-center text-white/40 mt-2 uppercase tracking-widest">
                            Comunidade
                        </p>
                    </div>
                )}
            </motion.aside>
        </>
    );
}


