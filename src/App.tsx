import { Component, Suspense, lazy, type ErrorInfo, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/ThemeProvider";

const FulbrightMapPage = lazy(() => import("./pages/FulbrightMapPage.tsx"));

const queryClient = new QueryClient();

class AppErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Map app failed to render", error, errorInfo);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const MapLoadingScreen = () => (
  <main className="grid min-h-[100svh] place-items-center bg-neutral-950 p-5 text-center text-white">
    <div>
      <div className="mx-auto h-10 w-10 animate-pulse rounded-full bg-white/80 shadow-lg shadow-black/30" />
      <div className="mt-4 text-lg font-semibold">Preparing the map</div>
      <p className="mt-1 text-sm leading-5 text-white/65">Loading New Taipei and shared spots.</p>
    </div>
  </main>
);

const MapErrorScreen = () => (
  <main className="grid min-h-[100svh] place-items-center bg-neutral-950 p-5 text-center text-white">
    <section className="max-w-md rounded-[1.25rem] border border-white/15 bg-neutral-950/80 p-6 shadow-2xl">
      <div className="text-lg font-semibold">The map could not finish loading</div>
      <p className="mt-2 text-sm leading-6 text-white/65">
        Refresh the page once. If it still fails, the browser may be blocking
        the map script, WebGL, or the Mapbox request.
      </p>
    </section>
  </main>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AppErrorBoundary fallback={<MapErrorScreen />}>
        <Suspense fallback={<MapLoadingScreen />}>
          <FulbrightMapPage />
        </Suspense>
      </AppErrorBoundary>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
