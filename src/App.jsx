import { useState } from 'react';
import LandingPage from './components/LandingPage/LandingPage';
import BookingStepper from './components/Booking/BookingStepper';
import WhatsAppButton from './components/Layout/WhatsAppButton';
import './App.css';

function App() {
  const [view, setView] = useState('landing');
  const [selectedService, setSelectedService] = useState(null);
  const [targetSection, setTargetSection] = useState(null);

  const handleOpenBooking = (serviceId = null) => {
    setSelectedService(serviceId);
    setView('booking');
  };

  const handleExitBooking = (sectionId = null) => {
    setTargetSection(sectionId);
    setView('landing');
  };

  return (
    <>
      {view === 'landing' ? (
        <LandingPage
          onBookAppointment={handleOpenBooking}
          initialSection={targetSection}
        />
      ) : (
        <BookingStepper
          onExit={handleExitBooking}
          initialService={selectedService}
        />
      )}
      <WhatsAppButton />
    </>
  );
}

export default App;
