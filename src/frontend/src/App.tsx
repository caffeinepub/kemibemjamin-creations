import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import AppLayout from './components/AppLayout';
import HomePage from './pages/HomePage';
import MyMeasurementsPage from './pages/MyMeasurementsPage';
import SizeRecommendationPage from './pages/SizeRecommendationPage';
import AdminSizeChartsPage from './pages/AdminSizeChartsPage';
import ProtectedAppGate from './components/ProtectedAppGate';
import AdminGate from './components/AdminGate';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';

function RootLayout() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const measurementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/measurements',
  component: () => (
    <ProtectedAppGate>
      <MyMeasurementsPage />
    </ProtectedAppGate>
  ),
});

const recommendationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recommendation',
  component: () => (
    <ProtectedAppGate>
      <SizeRecommendationPage />
    </ProtectedAppGate>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <ProtectedAppGate>
      <AdminGate>
        <AdminSizeChartsPage />
      </AdminGate>
    </ProtectedAppGate>
  ),
});

const routeTree = rootRoute.addChildren([indexRoute, measurementsRoute, recommendationRoute, adminRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
