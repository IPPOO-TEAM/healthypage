import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props { children: ReactNode; }
interface State { error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Healthy Page – erreur non gérée :', error, info.componentStack);
  }

  reset = () => {
    this.setState({ error: null });
    try { window.location.reload(); } catch {}
  };

  goHome = () => {
    this.setState({ error: null });
    try { window.location.href = '/'; } catch {}
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="min-h-[100dvh] bg-gradient-to-b from-emerald-50 via-white to-rose-50/40 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-sm ring-1 ring-slate-200 p-6 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 text-rose-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Une erreur est survenue</h2>
          <p className="text-sm text-slate-600 mt-2">
            Pas de panique, vos données restent en sécurité. Rechargez la page ou revenez à l'accueil.
          </p>
          <pre className="mt-3 text-[10px] text-left bg-slate-50 rounded-lg p-2 overflow-auto max-h-24 text-slate-500">
            {this.state.error.message}
          </pre>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button onClick={this.reset}
              className="h-11 rounded-xl bg-emerald-600 text-white font-bold inline-flex items-center justify-center gap-2 hover:brightness-105">
              <RefreshCw className="w-4 h-4" /> Recharger
            </button>
            <button onClick={this.goHome}
              className="h-11 rounded-xl bg-slate-100 text-slate-700 font-bold inline-flex items-center justify-center gap-2 hover:bg-slate-200">
              <Home className="w-4 h-4" /> Accueil
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
