import React from 'react';
import { Leaf, Shield } from 'lucide-react';

interface HeaderProps {
  navigateToPage: (page: any) => void;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ navigateToPage, isAdmin, onAdminClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => navigateToPage('landing')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl text-gray-900">Healing Travel</span>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigateToPage('landing')}
              className="text-gray-700 hover:text-green-600 transition-colors"
            >
              Trang chủ
            </button>
            <button
              onClick={() => navigateToPage('tour-list')}
              className="text-gray-700 hover:text-green-600 transition-colors"
            >
              Tour chữa lành
            </button>
            <button className="text-gray-700 hover:text-green-600 transition-colors">
              Về chúng tôi
            </button>
            <button className="text-gray-700 hover:text-green-600 transition-colors">
              Liên hệ
            </button>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Admin Mode Toggle */}
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isAdmin
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {isAdmin ? 'Visitor Mode' : 'Admin Mode'}
                </span>
              </button>
            )}

            {/* CTA Button */}
            <button
              onClick={() => navigateToPage('tour-list')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};