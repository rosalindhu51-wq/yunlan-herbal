import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './router';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageToPathMap: Record<string, string> = {
    'home': '/',
    'products': '/products',
    'detail': '/products/dendrobium',
    'news-list': '/brand',
    'news-detail': '/brand/welfare',
    'brand-trace': '/brand/trace',
    'traceability-activity': '/brand/trace',
    'brand-intro': '/about/intro',
    'ingredients': '/about/material',
    'traceability-factory': '/about/factory',
    'traceability': '/about/factory',
    'museum': '/about/museum',
    'career': '/about/career',
    'traceability-base': '/traceability/base',
    'traceability-certifications': '/traceability/certifications',
    'lanmeng-base': '/brand/lanmeng',
  };

  const handleNavigate = (page: string, targetAnchor?: string) => {
    const targetPath = pageToPathMap[page] || '/';
    navigate(targetPath);
    if (targetAnchor) {
      setAnchor(targetAnchor);
      setTimeout(() => {
        setAnchor('');
      }, 1000);
    } else {
      setAnchor('');
    }
  };

  const handleSelectProduct = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const handleSelectArticle = (articleId: 'charity' | 'traceability' | 'awards' | 'reviews' | any) => {
    const articlePathMap: Record<string, string> = {
      awards: '/brand/welfare',
      charity: '/brand/welfare',
      traceability: '/brand/trace',
      reviews: '/brand/reviews',
    };
    navigate(articlePathMap[articleId] || '/brand/welfare');
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col justify-between selection:bg-[#FFD700] selection:text-[#3c8639]">
      <ScrollToTop />
      
      {/* Premium Top Navigation Bar */}
      <Navbar 
        onNavigate={handleNavigate as any} 
        onSelectArticle={handleSelectArticle}
      />

      {/* Main Page Router with Instant Smooth Transitions */}
      <main className="flex-grow">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1, ease: "easeOut" }}
        >
          <AppRoutes
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onSelectArticle={handleSelectArticle}
            anchor={anchor}
          />
        </motion.div>
      </main>

      {/* Premium Forest Green Footer */}
      <Footer 
        onNavigate={handleNavigate as any} 
        onSelectProduct={handleSelectProduct} 
        onSelectArticle={handleSelectArticle}
      />

      {/* Floating Back to Top Square Button (Transparent Gray Block, White Upward Icon) */}
      <button
        onClick={scrollToTop}
        aria-label="回到顶部"
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 rounded-[8px] flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-6 h-6 stroke-[2.5]" />
      </button>

    </div>
  );
}

