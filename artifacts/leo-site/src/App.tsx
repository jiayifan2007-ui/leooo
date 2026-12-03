import { type ReactNode, lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@workspace/leo-software/components/ui/toaster';
import SiteLayout from '@/layouts/SiteLayout';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const PricingPage = lazy(() => import('@/pages/PricingPage'));
const SecurityPage = lazy(() => import('@/pages/SecurityPage'));
// 延迟加载法律文档页面，保持各路由独立可访问。
const LegalDocumentPage = lazy(() => import('@/pages/LegalDocumentPage'));

const queryClient = new QueryClient();

function PageFallback() {
  return (
    <div
      className="min-h-[100dvh] flex items-center justify-center"
      style={{ backgroundColor: '#1C1917' }}
    >
      <div
        className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: '#F59E0B', borderTopColor: 'transparent' }}
      />
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <SiteLayout>
        <Suspense fallback={<PageFallback />}>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/product" component={ProductPage} />
            <Route path="/pricing" component={PricingPage} />
            <Route path="/security" component={SecurityPage} />
            {/* 三份真实草案分别使用稳定的公开路由。 */}
            <Route path="/privacy"><LegalDocumentPage document="privacy" /></Route>
            <Route path="/terms"><LegalDocumentPage document="terms" /></Route>
            <Route path="/cookies"><LegalDocumentPage document="cookies" /></Route>
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </SiteLayout>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
