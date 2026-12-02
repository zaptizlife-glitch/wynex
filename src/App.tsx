import { BrowserRouter, HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import SectorPage from "./pages/Sector";
import CoursePage from "./pages/Course";
import Pricing from "./pages/Pricing";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

const Router = __HASH_ROUTER__ ? HashRouter : BrowserRouter;

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Programs />} />
          <Route path="programs/:slug" element={<SectorPage />} />
          <Route path="courses" element={<Navigate to="/programs" replace />} />
          <Route path="courses/:slug" element={<CoursePage />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="apply" element={<Navigate to="/contact" replace />} />
          <Route path="privacy" element={<Privacy />} />
          {/* Old catalogue addresses go to the new sectors list */}
          <Route path="institutes/*" element={<Navigate to="/programs" replace />} />
          <Route path="test-prep/*" element={<Navigate to="/programs" replace />} />
          <Route path="future-skills" element={<Navigate to="/programs" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
