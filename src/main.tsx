import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/instrument-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "./index.css";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const AgentTraceCase = lazy(() => import("./pages/AgentTraceCase"));
const StaySphereCase = lazy(() => import("./pages/StaySphereCase"));
const GenomicCase = lazy(() => import("./pages/GenomicCase"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="projects/*"
            element={
              <Suspense fallback={<div className="min-h-screen" />}>
                <Routes>
                  <Route path="agenttrace-ai" element={<AgentTraceCase />} />
                  <Route path="staysphere" element={<StaySphereCase />} />
                  <Route path="genomic-ml" element={<GenomicCase />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
