import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white p-8">
                    <h1 className="text-3xl font-bold text-red-500 mb-4">Algo deu errado! 😵</h1>
                    <p className="text-lg text-slate-300 mb-4">Ocorreu um erro inesperado na aplicação.</p>

                    <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 max-w-2xl w-full overflow-auto shadow-2xl">
                        <h2 className="text-xl font-bold text-slate-200 mb-2">Detalhes do Erro:</h2>
                        <pre className="text-red-400 font-mono text-sm whitespace-pre-wrap break-all bg-black/50 p-4 rounded mb-4">
                            {this.state.error?.toString()}
                        </pre>

                        {this.state.errorInfo && (
                            <details className="text-slate-500 text-xs">
                                <summary className="cursor-pointer hover:text-slate-300">Stack Trace</summary>
                                <pre className="mt-2 whitespace-pre-wrap">
                                    {this.state.errorInfo.componentStack}
                                </pre>
                            </details>
                        )}
                    </div>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors"
                    >
                        Recarregar Página
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
