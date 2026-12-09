import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Load pages only when users visit them.
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Education = lazy(() => import('./pages/Education'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const Signin = lazy(() => import('./pages/Signin'));
const Signup = lazy(() => import('./pages/Signup'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminProjects = lazy(() => import('./pages/AdminProjects'));
const AdminEducation = lazy(() => import('./pages/AdminEducation'));
const AdminContacts = lazy(() => import('./pages/AdminContacts'));

// Reset scroll position whenever the user navigates.
function RouteReset() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

// Display a page when the requested route does not exist.
function NotFound() {
  return (
    <section className="container page-section not-found">
      <span className="eyebrow">NOT FOUND</span>
      <h1>Let’s get you back to the portfolio.</h1>
      <a className="btn btn-dark" href="/">
        Back home ↗
      </a>
    </section>
  );
}

// Main application layout and routes.
export default function App() {
  return (
    <div className="app-shell">
      <RouteReset />

      <Navbar />

      <main className="page-transition">
        <Suspense
          fallback={
            <div className="container page-section" role="status">
              Loading page...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/education" element={<AdminEducation />} />
            <Route path="/admin/contacts" element={<AdminContacts />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
