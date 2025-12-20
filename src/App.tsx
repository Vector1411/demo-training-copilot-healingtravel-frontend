import React, { useEffect, useState } from 'react';
import { LandingPage } from './components/visitor/LandingPage';
import { TourListPage } from './components/visitor/TourListPage';
import { TourDetailPage } from './components/visitor/TourDetailPage';
import { RegistrationPage } from './components/visitor/RegistrationPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { TourManagement } from './components/admin/TourManagement';
import { RegistrationManagement } from './components/admin/RegistrationManagement';
import { AdminLoginModal } from './components/AdminLoginModal';
import { getAdminToken } from './services/auth/tokenStore';

type PageType = 
  | 'landing' 
  | 'tour-list' 
  | 'tour-detail' 
  | 'registration' 
  | 'registration-success'
  | 'admin-dashboard'
  | 'admin-tours'
  | 'admin-registrations';

export interface Tour {
  id: string;
  name: string;
  location: string;
  description: string;
  duration: string;
  price: number;
  startDate: string;
  endDate: string;
  image: string;
  status: 'OPEN' | 'CLOSED';
  content: {
    introduction: string;
    schedule: string;
    activities: string;
    suitableFor: string;
    notes: string;
  };
}

export interface Registration {
  id: string;
  tourId: string;
  tourName: string;
  fullName: string;
  phone: string;
  participants: number;
  notes: string;
  date: string;
  status: 'contacted' | 'pending';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [selectedTourId, setSelectedTourId] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const stored = getAdminToken();
    if (stored?.token) {
      setIsAdmin(true);
    }
  }, []);

  const navigateToPage = (page: PageType, tourId?: string) => {
    if (page === 'admin-dashboard' || page === 'admin-tours' || page === 'admin-registrations') {
      if (!isAdmin) {
        setIsLoginModalOpen(true);
        return;
      }
    }
    if (tourId) setSelectedTourId(tourId);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleAdminClick = () => {
    if (isAdmin) {
      // Đang ở chế độ Admin, quay về Visitor Mode
      setIsAdmin(false);
      setCurrentPage('landing');
    } else {
      // Chưa đăng nhập, hiển thị modal đăng nhập
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setIsLoginModalOpen(false);
    setCurrentPage('admin-dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {currentPage === 'landing' && (
        <LandingPage 
          navigateToPage={navigateToPage}
          isAdmin={isAdmin}
          onAdminClick={handleAdminClick}
        />
      )}
      {currentPage === 'tour-list' && (
        <TourListPage 
          navigateToPage={navigateToPage}
          isAdmin={isAdmin}
          onAdminClick={handleAdminClick}
        />
      )}
      {currentPage === 'tour-detail' && (
        <TourDetailPage 
          tourId={selectedTourId} 
          navigateToPage={navigateToPage}
          isAdmin={isAdmin}
          onAdminClick={handleAdminClick}
        />
      )}
      {currentPage === 'registration' && (
        <RegistrationPage 
          tourId={selectedTourId} 
          navigateToPage={navigateToPage}
          isAdmin={isAdmin}
          onAdminClick={handleAdminClick}
        />
      )}
      {currentPage === 'admin-dashboard' && (
        <AdminDashboard navigateToPage={navigateToPage} />
      )}
      {currentPage === 'admin-tours' && (
        <TourManagement navigateToPage={navigateToPage} />
      )}
      {currentPage === 'admin-registrations' && (
        <RegistrationManagement navigateToPage={navigateToPage} />
      )}
    </div>
  );
}