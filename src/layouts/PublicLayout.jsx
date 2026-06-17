import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  LoadingScreen,
  WhatsAppFloat,
  BackToTop,
  StickyMobileBooking,
  LiveChat,
} from '../components/FloatingElements';

export default function PublicLayout() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
      <StickyMobileBooking />
      <LiveChat />
    </>
  );
}
