import { useEffect } from 'react';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { HelmetProvider } from 'react-helmet-async';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import NotFound from '@/pages/not-found';

import Home from '@/pages/Home';
import AboutUs from '@/pages/AboutUs';
import TeamGrid from '@/pages/TeamGrid';
import TeamMember from '@/pages/TeamMember';
import ServicesHub from '@/pages/ServicesHub';
import WebDev from '@/pages/WebDev';
import MobileApps from '@/pages/MobileApps';
import ServiceLeaf from '@/pages/ServiceLeaf';
import SoftwareDev from '@/pages/SoftwareDev';
import { FrontendHub, BackendHub } from '@/pages/SoftwareHubs';
import { DatabaseSolutions, CloudSolutions } from '@/pages/InfraHubs';
import AISolutions from '@/pages/AISolutions';
import DigitalMarketing from '@/pages/DigitalMarketing';
import PortfolioHub from '@/pages/PortfolioHub';
import PortfolioCategory from '@/pages/PortfolioCategory';
import Industries from '@/pages/Industries';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import Careers from '@/pages/Careers';
import Testimonials from '@/pages/Testimonials';
import Pricing from '@/pages/Pricing';
import Contact from '@/pages/Contact';
import { PrivacyPolicy, Terms } from '@/pages/Legal';
import Sitemap from '@/pages/Sitemap';
import FAQs from '@/pages/FAQs';

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const [pathname] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          
          <Route path="/about-us" component={AboutUs} />
          <Route path="/about-us/" component={AboutUs} />
          
          <Route path="/team" component={TeamGrid} />
          <Route path="/team/" component={TeamGrid} />
          <Route path="/team/:slug" component={TeamMember} />
          <Route path="/team/:slug/" component={TeamMember} />
          
          <Route path="/services" component={ServicesHub} />
          <Route path="/services/" component={ServicesHub} />
          
          <Route path="/services/web-development" component={WebDev} />
          <Route path="/services/web-development/" component={WebDev} />
          <Route path="/services/web-development/:slug">{(params) => <ServiceLeaf type="web-development" />}</Route>
          <Route path="/services/web-development/:slug/">{(params) => <ServiceLeaf type="web-development" />}</Route>
          
          <Route path="/services/mobile-app-development" component={MobileApps} />
          <Route path="/services/mobile-app-development/" component={MobileApps} />
          <Route path="/services/mobile-app-development/:slug">{(params) => <ServiceLeaf type="mobile-app-development" />}</Route>
          <Route path="/services/mobile-app-development/:slug/">{(params) => <ServiceLeaf type="mobile-app-development" />}</Route>

          <Route path="/services/software-development" component={SoftwareDev} />
          <Route path="/services/software-development/" component={SoftwareDev} />
          
          <Route path="/services/software-development/frontend" component={FrontendHub} />
          <Route path="/services/software-development/frontend/" component={FrontendHub} />
          <Route path="/services/software-development/frontend/:slug">{(params) => <ServiceLeaf type="software-development/frontend" />}</Route>
          <Route path="/services/software-development/frontend/:slug/">{(params) => <ServiceLeaf type="software-development/frontend" />}</Route>
          
          <Route path="/services/software-development/backend" component={BackendHub} />
          <Route path="/services/software-development/backend/" component={BackendHub} />
          <Route path="/services/software-development/backend/:slug">{(params) => <ServiceLeaf type="software-development/backend" />}</Route>
          <Route path="/services/software-development/backend/:slug/">{(params) => <ServiceLeaf type="software-development/backend" />}</Route>
          
          <Route path="/services/database-solutions" component={DatabaseSolutions} />
          <Route path="/services/database-solutions/" component={DatabaseSolutions} />
          <Route path="/services/database-solutions/:slug">{(params) => <ServiceLeaf type="database-solutions" />}</Route>
          <Route path="/services/database-solutions/:slug/">{(params) => <ServiceLeaf type="database-solutions" />}</Route>

          <Route path="/services/cloud-solutions" component={CloudSolutions} />
          <Route path="/services/cloud-solutions/" component={CloudSolutions} />
          <Route path="/services/cloud-solutions/:slug">{(params) => <ServiceLeaf type="cloud-solutions" />}</Route>
          <Route path="/services/cloud-solutions/:slug/">{(params) => <ServiceLeaf type="cloud-solutions" />}</Route>

          <Route path="/services/ai-solutions" component={AISolutions} />
          <Route path="/services/ai-solutions/" component={AISolutions} />
          <Route path="/services/ai-solutions/:slug">{(params) => <ServiceLeaf type="ai-solutions" />}</Route>
          <Route path="/services/ai-solutions/:slug/">{(params) => <ServiceLeaf type="ai-solutions" />}</Route>

          <Route path="/services/digital-marketing" component={DigitalMarketing} />
          <Route path="/services/digital-marketing/" component={DigitalMarketing} />
          <Route path="/services/digital-marketing/:slug">{(params) => <ServiceLeaf type="digital-marketing" />}</Route>
          <Route path="/services/digital-marketing/:slug/">{(params) => <ServiceLeaf type="digital-marketing" />}</Route>

          <Route path="/portfolio" component={PortfolioHub} />
          <Route path="/portfolio/" component={PortfolioHub} />
          <Route path="/portfolio/:category" component={PortfolioCategory} />
          <Route path="/portfolio/:category/" component={PortfolioCategory} />

          <Route path="/industries" component={Industries} />
          <Route path="/industries/" component={Industries} />

          <Route path="/blog" component={Blog} />
          <Route path="/blog/" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/blog/:slug/" component={BlogPost} />

          <Route path="/careers" component={Careers} />
          <Route path="/careers/" component={Careers} />

          <Route path="/testimonials" component={Testimonials} />
          <Route path="/testimonials/" component={Testimonials} />

          <Route path="/pricing" component={Pricing} />
          <Route path="/pricing/" component={Pricing} />

          <Route path="/contact-us" component={Contact} />
          <Route path="/contact-us/" component={Contact} />

          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/privacy-policy/" component={PrivacyPolicy} />

          <Route path="/terms-and-conditions" component={Terms} />
          <Route path="/terms-and-conditions/" component={Terms} />

          <Route path="/sitemap" component={Sitemap} />
          <Route path="/sitemap/" component={Sitemap} />

          <Route path="/faqs" component={FAQs} />
          <Route path="/faqs/" component={FAQs} />

          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function MainLayout() {
  useLenis(() => ScrollTrigger.update());
  
  useEffect(() => { 
    gsap.ticker.lagSmoothing(0);
  }, []);

  return (
    <ReactLenis root options={{ duration: 1.1, smoothWheel: true }}>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 bg-[var(--paper)]">
          <Router />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <MainLayout />
      </WouterRouter>
    </HelmetProvider>
  );
}
