import { Suspense, lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/ThemeProvider";

const FulbrightMapPage = lazy(() => import("./pages/FulbrightMapPage.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <Suspense fallback={null}>
        <FulbrightMapPage />
      </Suspense>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
