import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { NotFound } from './pages/NotFound'

const Home = lazy(() =>
  import('./pages/Home').then((module) => ({ default: module.Home })),
)
const Services = lazy(() =>
  import('./pages/Services').then((module) => ({ default: module.Services })),
)
const ServiceDetail = lazy(() =>
  import('./pages/ServiceDetail').then((module) => ({
    default: module.ServiceDetail,
  })),
)
const Industries = lazy(() =>
  import('./pages/Industries').then((module) => ({
    default: module.Industries,
  })),
)
const Pricing = lazy(() =>
  import('./pages/Pricing').then((module) => ({ default: module.Pricing })),
)
const About = lazy(() =>
  import('./pages/About').then((module) => ({ default: module.About })),
)
const Process = lazy(() =>
  import('./pages/Process').then((module) => ({ default: module.Process })),
)
const Contact = lazy(() =>
  import('./pages/Contact').then((module) => ({ default: module.Contact })),
)
const Legal = lazy(() =>
  import('./pages/Legal').then((module) => ({ default: module.Legal })),
)

function LoadingPage() {
  return <div className="route-loading">Loading CST…</div>
}

export function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Services />} path="/services" />
          <Route element={<ServiceDetail />} path="/services/:slug" />
          <Route element={<Industries />} path="/industries" />
          <Route element={<Pricing />} path="/pricing" />
          <Route element={<About />} path="/about" />
          <Route element={<Process />} path="/process" />
          <Route element={<Contact />} path="/contact" />
          <Route element={<Legal type="privacy" />} path="/legal/privacy" />
          <Route element={<Legal type="terms" />} path="/legal/terms" />
          <Route element={<Navigate replace to="/" />} path="/home" />
          <Route element={<NotFound />} path="*" />
        </Routes>
      </Suspense>
    </Layout>
  )
}
