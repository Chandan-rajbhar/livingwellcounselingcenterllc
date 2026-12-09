import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import PageLayout from './components/PageLayout';
import PageSkeleton, { getSkeletonVariant } from './components/PageSkeleton';
import SplashScreen from './pages/SplashScreen';
import AuthScreen from './pages/AuthScreen';
import Home from './pages/Home';
import WhoWeAre from './pages/WhoWeAre';
import MeetLindsey from './pages/MeetLindsey';
import OurTeam from './pages/OurTeam';
import TherapistProfile from './pages/TherapistProfile';
import ServicesOverview from './pages/ServicesOverview';
import IndividualTherapy from './pages/IndividualTherapy';
import VirtualTherapy from './pages/VirtualTherapy';
import ClinicianConsultation from './pages/ClinicianConsultation';
import ConditionsOverview from './pages/Conditions/ConditionsOverview';
import ConditionDetail from './pages/Conditions/ConditionDetail';
import SpecialtiesOverview from './pages/Specialties/SpecialtiesOverview';
import SpecialtyDetail from './pages/Specialties/SpecialtyDetail';
import Articles from './pages/Articles';
import ArticleDetails from './pages/ArticleDetails';
import Contact from './pages/Contact';
import GoodFaithEstimate from './pages/GoodFaithEstimate';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Payment from './pages/Payment';
import MyBookings from './pages/MyBookings';
import EditProfile from './pages/EditProfile';
import PersonalDetails from './pages/PersonalDetails';

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);
  const [isRouteLoading, setIsRouteLoading] = useState(false);

  useEffect(() => {
    if (showSplash || !location.pathname || location.hash) {
      setIsRouteLoading(false);
      return undefined;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsRouteLoading(false);
      return undefined;
    }
    setIsRouteLoading(true);
    const timer = setTimeout(() => setIsRouteLoading(false), 220);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash, showSplash]);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('lw_authenticated') === '1';
    } catch {
      return false;
    }
  });

  const handleAuthSuccess = (user) => {
    try {
      sessionStorage.setItem('lw_authenticated', '1');
      if (user?.name) sessionStorage.setItem('lw_user_name', user.name);
      if (user?.email) sessionStorage.setItem('lw_user_email', user.email);
    } catch {
      // ignore storage errors
    }
    setIsAuthenticated(true);
    navigate('/', { replace: true });
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('lw_authenticated');
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    navigate('/', { replace: true });
  };

  const isPublicLegal = !isAuthenticated && location.pathname === '/privacy-policy';
  const hideChrome = showSplash || (!isAuthenticated && !isPublicLegal);

  return (
    <PageLayout hideChrome={hideChrome}>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : !isAuthenticated && !isPublicLegal ? (
        <AuthScreen onSuccess={handleAuthSuccess} />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {isRouteLoading ? (
            <motion.div
              key={`skeleton-${location.pathname}`}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <PageSkeleton variant={getSkeletonVariant(location.pathname)} />
            </motion.div>
          ) : (
            <motion.div
              key={location.pathname}
              className="flex-1 flex flex-col"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/who-we-are" element={<WhoWeAre />} />
              <Route path="/meet-lindsey" element={<MeetLindsey />} />
              <Route path="/team" element={<OurTeam />} />
              <Route path="/team/:slug" element={<TherapistProfile />} />

              <Route path="/services" element={<ServicesOverview />} />
              <Route path="/services/individual-therapy" element={<IndividualTherapy />} />
              <Route path="/services/virtual-therapy" element={<VirtualTherapy />} />
              <Route path="/consultation-for-clinicians" element={<ClinicianConsultation />} />

              <Route path="/conditions" element={<ConditionsOverview />} />
              <Route path="/conditions/:slug" element={<ConditionDetail />} />

              <Route path="/specialties" element={<SpecialtiesOverview />} />
              <Route path="/specialties/:slug" element={<SpecialtyDetail />} />

              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:slug" element={<ArticleDetails />} />

              <Route path="/contact" element={<Contact />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/personal-details" element={<PersonalDetails />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile onLogout={handleLogout} />} />
              <Route path="/good-faith-estimate" element={<GoodFaithEstimate />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />

              <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </PageLayout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
