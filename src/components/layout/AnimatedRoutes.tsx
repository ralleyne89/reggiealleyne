import { lazy, Suspense } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  CLLCTVE_PROJECT_CANONICAL_PATH,
  CLLCTVE_PROJECT_ROUTE_ALIASES,
} from "@/lib/projectRoutes";
import { DUR, EASE } from "@/lib/motion";

const Index = lazy(() => import("@/pages/Index"));
const Works = lazy(() => import("@/pages/Works"));
const About = lazy(() => import("@/pages/About"));
const Playground = lazy(() => import("@/pages/Playground"));
const Project = lazy(() => import("@/pages/Project"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const RouteFallback = () => (
  <main className="min-h-screen bg-white pt-28">
    <div className="container mx-auto px-4">
      <div className="h-2 w-32 rounded-full bg-primary/20" />
    </div>
  </main>
);

const PageTransitionLayer = ({ routeKey }: { routeKey: string }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      key={`page-wipe-${routeKey}`}
      aria-hidden="true"
      className="page-transition-wipe"
      initial={{
        clipPath: "inset(100% 0% 0% 0%)",
      }}
      animate={{
        clipPath: [
          "inset(100% 0% 0% 0%)",
          "inset(0% 0% 0% 0%)",
          "inset(0% 0% 100% 0%)",
        ],
      }}
      transition={{
        duration: 0.74,
        ease: EASE.out,
        times: [0, 0.46, 1],
      }}
    >
      <span className="page-transition-wipe__label">Reggie Alleyne</span>
      <span className="page-transition-wipe__beam" />
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const routeKey = location.pathname;

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          id="main-content"
          tabIndex={-1}
          className="route-motion-shell outline-none"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          transition={{
            duration: shouldReduceMotion ? 0 : DUR.base * 0.75,
            ease: EASE.out,
          }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Index />} />
              <Route path="/work" element={<Works />} />
              <Route path="/works" element={<Navigate to="/work" replace />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="/about" element={<About />} />
              {CLLCTVE_PROJECT_ROUTE_ALIASES.map((alias) => (
                <Route
                  key={alias}
                  path={alias}
                  element={
                    <Navigate to={CLLCTVE_PROJECT_CANONICAL_PATH} replace />
                  }
                />
              ))}
              {["/project/doggy-date", "/project/improv-learning", "/project/vaultjs-validate"].map((retired) => (
                <Route key={retired} path={retired} element={<Navigate to="/work" replace />} />
              ))}
              <Route path="/project/:slug" element={<Project />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
      <PageTransitionLayer routeKey={routeKey} />
    </>
  );
};

export default AnimatedRoutes;
