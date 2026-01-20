export function HomePage() {
    return (
        <div className="space-y-6">
            <h1 className="font-cinzel text-3xl font-bold text-amber-500">
                Bem-vindo ao Refúgio, Viajante.
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-colors group cursor-pointer">
                        <div className="h-40 bg-slate-800/50 rounded-lg mb-4 flex items-center justify-center group-hover:bg-blue-900/10 transition-colors">
                            <span className="text-slate-500 text-sm">Preview {i}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Módulo de Aventura {i}</h3>
                        <p className="text-slate-400 text-sm">
                            Explore dungeons, gerencie fichas e controle o destino da sua campanha.
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
