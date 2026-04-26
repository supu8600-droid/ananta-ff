import { Layout } from "@/components/Layout";
import { ShimmerList } from "@/components/ui/ShimmerCard";
import { AuthProvider } from "@/contexts/AuthContext";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const HomePage = lazy(() => import("@/pages/Home"));
const TournamentsPage = lazy(() => import("@/pages/Tournaments"));
const WalletPage = lazy(() => import("@/pages/Wallet"));
const ProfilePage = lazy(() => import("@/pages/Profile"));
const LeaderboardPage = lazy(() => import("@/pages/Leaderboard"));
const SupportPage = lazy(() => import("@/pages/Support"));
const NotificationsPage = lazy(() => import("@/pages/Notifications"));

function PageLoader() {
  return (
    <Layout>
      <div className="pt-4">
        <ShimmerList count={4} />
      </div>
    </Layout>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  ),
});

// Define all routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const tournamentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tournaments",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TournamentsPage />
    </Suspense>
  ),
});

const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <WalletPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProfilePage />
    </Suspense>
  ),
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LeaderboardPage />
    </Suspense>
  ),
});

const supportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/support",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SupportPage />
    </Suspense>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  tournamentsRoute,
  walletRoute,
  profileRoute,
  leaderboardRoute,
  supportRoute,
  notificationsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
