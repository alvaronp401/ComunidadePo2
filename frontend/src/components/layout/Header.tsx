import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars, FaBell } from "react-icons/fa";
import { Button } from "../ui/button";
import { useAuth } from "react-oidc-context";
import { notificationService, type UserNotification } from "../../services/notificationService";

interface HeaderProps {
    toggleMobile: () => void;
}

export function Header({ toggleMobile }: HeaderProps) {
    const auth = useAuth();
    const [notificationCount, setNotificationCount] = useState(0);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState<UserNotification[]>([]);

    // Polling for Unread Count
    useEffect(() => {
        if (!auth.isAuthenticated || !auth.user?.access_token) return;

        const checkCount = async () => {
            try {
                if (auth.user?.access_token) {
                    const count = await notificationService.getUnreadCount(auth.user.access_token);
                    setNotificationCount(count);
                }
            } catch (e) {
                console.error("Failed to fetch notifications", e);
            }
        };

        checkCount();
        const interval = setInterval(checkCount, 15000); // Poll every 15s

        return () => clearInterval(interval);
    }, [auth.isAuthenticated, auth.user?.access_token]);

    // Fetch details when opening dropdown
    useEffect(() => {
        if (isNotificationsOpen && auth.user?.access_token) {
            notificationService.getMyNotifications(auth.user.access_token)
                .then(data => setNotifications(data))
                .catch(e => console.error(e));
        }
    }, [isNotificationsOpen, auth.user?.access_token]);

    const handleNotificationClick = async (n: UserNotification) => {
        try {
            // Optimistic Update: Remove from list immediately
            setNotifications(prev => prev.filter(item => item.id !== n.id));

            // If it was unread, decrement count
            if (!n.isRead) {
                setNotificationCount(prev => Math.max(0, prev - 1));
            }

            setIsNotificationsOpen(false);

            if (auth.user?.access_token) {
                // Delete from Backend (Optimization: "Visualizar = Apagar")
                await notificationService.deleteNotification(auth.user.access_token, n.id);
            }
        } catch (e) {
            console.error("Failed to delete notification", e);
        }
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="sticky top-0 z-40 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700 shadow-sm h-16"
        >
            <div className="h-full px-4 flex items-center justify-between">

                {/* Left: Mobile Toggle & Title (if Sidebar hidden) */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleMobile}
                        className="md:hidden text-white/80 hover:text-white p-2"
                    >
                        <FaBars size={24} />
                    </button>

                    <Link to="/" className="md:hidden font-bold text-lg text-white">
                        Refúgio dos Exilados
                    </Link>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4 ml-auto">
                    {auth.isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            {/* Notification Icon */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                                    className={`relative transition-colors p-1 ${isNotificationsOpen ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}`}
                                >
                                    <FaBell size={18} />
                                    {notificationCount > 0 && (
                                        <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 bg-red-500 rounded-full text-[10px] font-bold text-white border border-slate-900 px-1">
                                            {notificationCount}
                                        </span>
                                    )}
                                </button>

                                {/* Notification Dropdown */}
                                {isNotificationsOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                                        <div className="p-3 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
                                            <span className="text-xs font-bold text-slate-300 uppercase">Notificações</span>
                                            {notificationCount > 0 && (
                                                <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full border border-amber-500/20">
                                                    {notificationCount} Novas
                                                </span>
                                            )}
                                        </div>

                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length > 0 ? (
                                                notifications.map(n => (
                                                    n.type === 'ADMIN_APPROVAL' ? (
                                                        <div key={n.id} className="p-4 border-b border-slate-800 bg-slate-900/50">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                                                                <span className="font-bold text-slate-200 text-sm">Tópicos Pendentes</span>
                                                            </div>
                                                            <p className="text-slate-400 text-xs mb-4 pl-4 leading-relaxed">
                                                                {n.message.replace("Há", "Existem")}
                                                            </p>
                                                            <div className="text-center">
                                                                <Link
                                                                    to="/admin/forum"
                                                                    onClick={() => setIsNotificationsOpen(false)}
                                                                    className="text-amber-500 hover:text-amber-400 text-xs font-bold uppercase tracking-wide hover:underline"
                                                                >
                                                                    Ver Painel Admin
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <Link
                                                            key={n.id}
                                                            to={`/blog/forum/topic/${n.relatedEntityId}`}
                                                            onClick={() => handleNotificationClick(n)}
                                                            className={`block p-4 hover:bg-slate-800 transition-colors border-b border-slate-800/50 last:border-0 ${!n.isRead ? 'bg-slate-800/30' : ''}`}
                                                        >
                                                            <div className="flex items-start gap-3">
                                                                {!n.isRead && (
                                                                    <div className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                                                                )}
                                                                <div className={!n.isRead ? '' : 'pl-5'}>
                                                                    <p className={`text-sm ${!n.isRead ? 'text-slate-200 font-medium' : 'text-slate-400'}`}>
                                                                        {n.message}
                                                                    </p>
                                                                    <p className="text-slate-500 text-[10px] mt-1 uppercase tracking-wide">
                                                                        {new Date(n.createdAt).toLocaleDateString()}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    )
                                                ))
                                            ) : (
                                                <div className="p-6 text-center text-slate-500">
                                                    <p className="text-sm italic">Nenhuma notificação.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-2 text-white bg-slate-800/50 py-1.5 px-3 rounded-full border border-white/5">
                                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs">
                                    {auth.user?.profile.preferred_username?.[0]?.toUpperCase() || "U"}
                                </div>
                                <span className="text-sm font-medium hidden sm:block">
                                    {auth.user?.profile.preferred_username || "Exilado"}
                                </span>
                            </div>
                            <Button
                                variant="ghost"
                                onClick={() => auth.signoutRedirect()}
                                className="border border-red-500/30 text-red-500 bg-transparent hover:bg-red-500/10 hover:text-red-400 h-9 px-3"
                            >
                                Sair
                            </Button>
                        </div>
                    ) : (
                        <>
                            <Button
                                variant="outline"
                                onClick={() => auth.signinRedirect()}
                                className="hidden sm:flex border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:text-white"
                            >
                                Login
                            </Button>

                        </>
                    )}
                </div>
            </div>
        </motion.header>
    );
}
