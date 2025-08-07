import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './pages/Home';
import TourListing from './pages/TourListing';
import TourDetails from './pages/TourDetails';
import TourBooking from './pages/Booking';
import ThankYou from './pages/Thankyou';
import Lottie from 'lottie-react';
import LoaderAnimation from './assets/animation/site-loader.json';
import ScrollToTop from './components/Ui/ScrollTop';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setLoading(false);

    // Check if document already loaded
    if (document.readyState === 'complete') {
      setLoading(false);
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <Lottie
          animationData={LoaderAnimation}
          loop
          autoplay
          className="aspect-square max-w-[400px]"
        />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<TourListing />} />
        <Route path="/exclusive" element={<TourListing />} />
        <Route path="/destination/:packageName" element={<TourDetails />} />
        <Route path="/book" element={<TourBooking />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
