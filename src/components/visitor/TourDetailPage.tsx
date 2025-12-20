import React, { useEffect, useState } from 'react';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { MapPin, Calendar, Clock, DollarSign, Users, ArrowLeft } from 'lucide-react';
import { fetchPublicTourDetail, PublicTourDetail } from '../../services/api/tours';

interface TourDetailPageProps {
  tourId: string;
  navigateToPage: (page: any, tourId?: string) => void;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const TourDetailPage: React.FC<TourDetailPageProps> = ({ tourId, navigateToPage, isAdmin, onAdminClick }) => {
  const [tour, setTour] = useState<PublicTourDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tourId) return;
    let isMounted = true;
    setLoading(true);
    setError(null);
    setTour(null);

    fetchPublicTourDetail(tourId)
      .then((data) => {
        if (!isMounted) return;
        setTour(data);
      })
      .catch((e: any) => {
        if (!isMounted) return;
        if (e?.code === 'TOUR_NOT_FOUND') {
          setError('TOUR_NOT_FOUND');
        } else {
          setError('GENERIC');
        }
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [tourId]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateToPage={navigateToPage} isAdmin={isAdmin} onAdminClick={onAdminClick} />

      {/* Hero / states */}
      <div className="relative h-[400px] overflow-hidden bg-gray-200 flex items-center justify-center">
        {tour && (
          <>
            <img
              src={tour.image}
              alt={tour.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30" />
          </>
        )}
        {loading && !tour && (
          <div className="text-white text-lg">Đang tải thông tin tour...</div>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10 pb-16">
        {/* Back Button */}
        <button
          onClick={() => navigateToPage('tour-list')}
          className="mb-4 flex items-center gap-2 text-white hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Quay lại danh sách tour
        </button>

        {/* Error / not found */}
        {!loading && !tour && error === 'TOUR_NOT_FOUND' && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center">
            <p className="text-gray-700 mb-4">Không tìm thấy tour.</p>
            <button
              onClick={() => navigateToPage('tour-list')}
              className="mt-2 text-green-600 hover:text-green-700"
            >
              Quay lại danh sách tour
            </button>
          </div>
        )}

        {!loading && !tour && error === 'GENERIC' && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center">
            <p className="text-gray-700 mb-4">Đã xảy ra lỗi. Vui lòng thử lại.</p>
            <button
              onClick={() => navigateToPage('tour-list')}
              className="mt-2 text-green-600 hover:text-green-700"
            >
              Quay lại danh sách tour
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-10 bg-gray-200 rounded w-full mt-4" />
          </div>
        )}

        {tour && (
        <>
        {/* Tour Overview Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl text-gray-900 mb-4">
                {tour.name}
              </h1>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <MapPin className="w-5 h-5" />
                <span>{tour.location}</span>
              </div>
            </div>
            <div>
              {tour.status === 'open' ? (
                <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  Đang mở đăng ký
                </span>
              ) : (
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
                  Đã đóng đăng ký
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-6 border-y border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Thời gian</p>
                <p className="text-gray-900">
                  {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Thời lượng</p>
                <p className="text-gray-900">{tour.duration}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Nhóm nhỏ</p>
                <p className="text-gray-900">10-15 người</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Giá tour</p>
                <p className="text-green-600">
                  {tour.price.toLocaleString('vi-VN')}đ
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigateToPage('registration', tour.id)}
              disabled={tour.status !== 'open'}
              className={`w-full md:w-auto px-8 py-3 rounded-lg transition-colors ${
                tour.status === 'open'
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {tour.status === 'open' ? 'Đăng ký tham gia tour' : 'Tour đã đóng đăng ký'}
            </button>
          </div>
        </div>

        {/* Tour Content */}
        <div className="space-y-6">
          {/* Giới thiệu */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl text-gray-900 mb-4">Giới thiệu</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {tour.description}
            </p>
          </div>

          {/* Lịch trình */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl text-gray-900 mb-4">Lịch trình</h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-line">
              {tour.itinerary}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
          <p className="text-gray-700 mb-4">
            Bạn quan tâm đến tour này? Đăng ký ngay để được tư vấn chi tiết!
          </p>
          <button
            onClick={() => navigateToPage('registration', tour.id)}
            disabled={tour.status !== 'open'}
            className={`px-8 py-3 rounded-lg transition-colors ${
              tour.status === 'open'
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {tour.status === 'open' ? 'Đăng ký ngay' : 'Tour đã đóng đăng ký'}
          </button>
        </div>
        </>
        )}
      </div>

      <Footer />
    </div>
  );
};