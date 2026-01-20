import { useState, useEffect } from "react";
import axios from "axios";
import { PageLoader } from "../components/ui/PageLoader";
import { FaDiscord, FaEdit } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "react-oidc-context";

// --- TYPES ---
interface Quote {
    currency: string;
    price_brl: number;
    updated_at: string;
    discord_url: string;
}

// --- FAKE SALES DATA ---
const FAKE_SALES = [
    { name: "João Silva", amount: 600 },
    { name: "Pedro H.", amount: 1500 },
    { name: "Mariana Costa", amount: 300 },
    { name: "Lucas Gamer", amount: 5000 },
    { name: "Rafael Souza", amount: 100 },
    { name: "Gabriel P.", amount: 2500 },
];

// --- COMPONENT: SALES POPUP ---
const SalesPopup = () => {
    const [sale, setSale] = useState(FAKE_SALES[0]);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const cycle = () => {
            // Pick a RANDOM sale
            const randomSale = FAKE_SALES[Math.floor(Math.random() * FAKE_SALES.length)];
            setSale(randomSale);
            setVisible(true);

            // Hide after 5s
            setTimeout(() => setVisible(false), 5000);
        };

        // Intervalo de 2 minutos (120000 ms)
        const interval = setInterval(cycle, 120000);

        // Timeout inicial aleatorio entre 5s e 30s para não aparecer logo de cara sempre
        const initialTimeout = setTimeout(cycle, 10000);

        return () => {
            clearInterval(interval);
            clearTimeout(initialTimeout);
        };
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, x: 0 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: 50, x: 0 }}
                    className="fixed bottom-8 right-8 bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-2xl flex items-center gap-4 z-50 max-w-sm"
                >
                    <div className="relative w-12 h-12 flex-shrink-0">
                        {/* Imagem personalizada solicitada */}
                        <img
                            src="/img/image.png"
                            alt="Divine Orb"
                            className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]"
                        />
                    </div>
                    <div>
                        <p className="text-sm text-slate-300">
                            <span className="font-bold text-white">{sale.name}</span> vendeu
                        </p>
                        <p className="text-amber-500 font-bold text-lg">
                            {sale.amount} Divines
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// --- MAIN PAGE ---
export function MarketplacePage() {
    const auth = useAuth();
    const [quote, setQuote] = useState<Quote | null>(null);
    const [loading, setLoading] = useState(true);

    const API_URL = "http://localhost:5000";

    // Check auth for Admin/Keys role
    const isAdmin = () => {
        if (!auth.user?.access_token) return false;
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            return payload.realm_access?.roles?.includes("keys") || payload.realm_access?.roles?.includes("admin");
        } catch { return false; }
    };

    const fetchQuote = async () => {
        try {
            const res = await axios.get(`${API_URL}/quote`);
            setQuote(res.data);
        } catch (error) {
            console.error("Erro ao buscar cotação:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    const handleUpdatePrice = async () => {
        if (!quote) return;
        const newPrice = prompt("Novo Preço da Divine (BRL):", quote.price_brl.toString());
        if (!newPrice) return;

        try {
            const token = auth.user?.access_token;
            await axios.post(
                `${API_URL}/admin/set_quote`,
                { price: parseFloat(newPrice) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchQuote(); // Refresh UI
            alert("Preço atualizado!");
        } catch (e) {
            alert("Erro ao atualizar. (Acesso Negado?)");
        }
    };

    if (loading) return <PageLoader />;

    return (
        <div className="max-w-7xl mx-auto pt-16 px-4 pb-20 text-white">
            <SalesPopup />

            <div className="text-center mb-16">
                <h1 className="font-cinzel text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600 mb-4">
                    Mercado de Divines
                </h1>
                <p className="text-xl text-slate-400">
                    Cotação atualizada e entrega imediata
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
                {/* CARD 1: PRICE QUOTATION */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-xl hover:border-amber-500/50 transition-colors relative"
                >
                    {isAdmin() && (
                        <button
                            onClick={handleUpdatePrice}
                            className="absolute top-4 right-4 text-slate-500 hover:text-amber-500 p-2"
                            title="Alterar Preço (Admin)"
                        >
                            <FaEdit size={20} />
                        </button>
                    )}

                    <h2 className="text-xl text-slate-400 uppercase tracking-wider font-bold mb-8">Cotação Atual</h2>

                    <div className="flex items-end gap-2 mb-4">
                        <span className="text-6xl font-bold text-white">
                            R$ {quote?.price_brl.toFixed(2)}
                        </span>
                        <span className="text-xl text-slate-500 mb-2">/ un</span>
                    </div>

                    <p className="text-sm text-slate-500 mb-8">
                        Última atualização: {quote?.updated_at ? new Date(quote.updated_at).toLocaleTimeString() : '...'}
                    </p>

                    <div className="flex items-center gap-2 text-green-400 text-sm font-medium bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        Pagamento imediato - via pix
                    </div>
                </motion.div>

                {/* CARD 2: DISCORD CTA */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-[#5865F2] rounded-2xl p-8 shadow-xl hover:bg-[#4752C4] transition-colors relative overflow-hidden group cursor-pointer"
                    onClick={() => window.open(quote?.discord_url, "_blank")}
                >
                    {/* Background Pattern */}
                    <FaDiscord className="absolute -right-10 -bottom-10 text-9xl text-white/10 group-hover:scale-110 transition-transform duration-500" />

                    <h2 className="text-2xl font-bold text-white mb-4 relative z-10">
                        Vender via Discord
                    </h2>
                    <p className="text-white/80 mb-8 max-w-xs relative z-10">
                        Entre no nosso servidor oficial para negociar diretamente com nossos vendedores verificados.
                    </p>

                    <button className="bg-white text-[#5865F2] font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-3">
                        <FaDiscord className="text-xl" />
                        Entrar no Servidor
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
