import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import BookingPage from './components/BookingPage';
import GalleryPage from './components/GalleryPage';
import LoginPage from './components/LoginPage';
import SMSPage from './components/SMSPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sms" element={<SMSPage />} />
      </Routes>
    </Router>
  );
}
