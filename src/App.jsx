import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { PageTransition } from '@/components/motion/PageTransition'
import Home from '@/pages/Home'

/*
  Home is bundled eagerly because it is the landing route and must paint fast.
  The rest are split so a first visit doesn't download the whole site — each
  page arrives on navigation.
*/
const Servicios = lazy(() => import('@/pages/Servicios'))
const Proyectos = lazy(() => import('@/pages/Proyectos'))
const ProyectoDetalle = lazy(() => import('@/pages/ProyectoDetalle'))
const Proceso = lazy(() => import('@/pages/Proceso'))
const Estudio = lazy(() => import('@/pages/Estudio'))
const Contacto = lazy(() => import('@/pages/Contacto'))
// Páginas locales por ciudad: un mismo componente, el slug fijado por la ruta.
const Ciudad = lazy(() => import('@/pages/Ciudad'))
const Privacidad = lazy(() => import('@/pages/Privacidad'))
const Cookies = lazy(() => import('@/pages/Cookies'))
const AvisoLegal = lazy(() => import('@/pages/AvisoLegal'))
const NotFound = lazy(() => import('@/pages/NotFound'))

/** Minimal placeholder while a lazy page chunk loads. */
function RouteFallback() {
  return <div className="min-h-svh" aria-busy="true" />
}

/**
 * Keyed by pathname so each navigation remounts the wrapper and replays the
 * entrance transition.
 */
function AnimatedRoute({ children }) {
  const { pathname } = useLocation()
  return <PageTransition key={pathname}>{children}</PageTransition>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route
            index
            element={
              <AnimatedRoute>
                <Home />
              </AnimatedRoute>
            }
          />
          <Route
            path="servicios"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Servicios />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="proyectos"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Proyectos />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="proyectos/:slug"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <ProyectoDetalle />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="proceso"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Proceso />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="estudio"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Estudio />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="contacto"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Contacto />
                </AnimatedRoute>
              </Suspense>
            }
          />
          {/*
            Cada ciudad tiene su propia ruta literal en lugar de un parámetro
            (/ciudad/:slug) porque la URL es en sí misma una señal de
            posicionamiento: "agencia-diseno-web-monterrey" describe la
            búsqueda que la página persigue.
          */}
          <Route
            path="agencia-diseno-web-saltillo"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Ciudad slug="agencia-diseno-web-saltillo" />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="agencia-diseno-web-monterrey"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Ciudad slug="agencia-diseno-web-monterrey" />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="privacidad"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Privacidad />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="cookies"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <Cookies />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="aviso-legal"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnimatedRoute>
                  <AvisoLegal />
                </AnimatedRoute>
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
