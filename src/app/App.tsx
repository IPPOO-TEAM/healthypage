import { AppRouter } from './routes';
import { LocaleProvider } from './i18n';
import { AIAssistant } from './components/AIAssistant';
import { UniversalAuthProvider } from './auth/UniversalAuth';
import { GlobalTranslator } from './i18n/GlobalTranslator';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <LocaleProvider>
        <UniversalAuthProvider>
          <AppRouter />
          <AIAssistant />
          <GlobalTranslator />
        </UniversalAuthProvider>
      </LocaleProvider>
    </ErrorBoundary>
  );
}
