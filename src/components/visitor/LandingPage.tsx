import React from 'react';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { Heart, Users, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchPublicTours, PublicTourSummary } from '../../services/api/tours';

interface LandingPageProps {
  navigateToPage: (page: any, tourId?: string) => void;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ navigateToPage, isAdmin, onAdminClick }) => {
  const [tours, setTours] = useState<PublicTourSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    fetchPublicTours()
      .then((data) => {
        if (!isMounted) return;
        setTours(data.filter((t) => t.status === 'open'));
      })
      .catch(() => {
        if (!isMounted) return;
        setError('Đã xảy ra lỗi. Vui lòng thử lại.');
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredTours = tours.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Header navigateToPage={navigateToPage} isAdmin={isAdmin} onAdminClick={onAdminClick} />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1625395694544-079d163b769b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1lZGl0YXRpb24lMjBtb3VudGFpbiUyMHN1bnJpc2V8ZW58MXx8fHwxNzY1ODEzNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080)',
            filter: 'brightness(0.7)'
          }}
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl mb-6">
            Du lịch chữa lành – Tái tạo thân & tâm
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Khám phá những hành trình giúp bạn cân bằng và kết nối với chính mình
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigateToPage('tour-list')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              Xem các tour <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigateToPage('tour-list')}
              className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg transition-colors"
            >
              Đăng ký tư vấn
            </button>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-gray-900 mb-4">Tour Nổi Bật</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Những chương trình du lịch chữa lành được thiết kế đặc biệt để mang đến 
              trải nghiệm tái tạo năng lượng và bình yên nội tâm
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading &&
              Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse h-72"
                >
                  <div className="h-40 bg-gray-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}

            {!loading && !error && featuredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-gray-900 mb-2">
                    {tour.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {tour.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>
                      {tour.startDate} - {tour.endDate}
                    </span>
                    {typeof tour.price === 'number' && (
                      <span className="text-green-600">
                        {tour.price.toLocaleString('vi-VN')}đ
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => navigateToPage('tour-detail', tour.id)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </div>

          {!loading && !error && featuredTours.length === 0 && (
            <div className="text-center text-gray-600 mt-4">
              Hiện chưa có tour đang mở.
            </div>
          )}

          {!loading && error && (
            <div className="text-center text-red-600 mt-4">
              {error}
            </div>
          )}

          <div className="text-center mt-8">
            <button
              onClick={() => navigateToPage('tour-list')}
              className="bg-white hover:bg-gray-50 text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg transition-colors"
            >
              Xem tất cả tour
            </button>
          </div>
        </div>
      </section>

      {/* Why Healing Travel */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-gray-900 mb-4">Tại Sao Chọn Healing Travel</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Chúng tôi cam kết mang đến trải nghiệm chữa lành chất lượng và an toàn nhất
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">
                Chữa lành cùng thiên nhiên
              </h3>
              <p className="text-gray-600">
                Kết nối với thiên nhiên qua các hoạt động ngoài trời và thiền định
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">
                Hướng dẫn chuyên sâu
              </h3>
              <p className="text-gray-600">
                Đội ngũ giáo viên yoga, thiền sư có chứng chỉ và kinh nghiệm
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">
                Nhóm nhỏ, cá nhân hoá
              </h3>
              <p className="text-gray-600">
                Giới hạn 10-15 người/tour để chăm sóc từng cá nhân
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">
                An toàn & tin cậy
              </h3>
              <p className="text-gray-600">
                Bảo hiểm du lịch, đội ngũ y tế đi cùng, quy trình chuyên nghiệp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-24 bg-cover bg-center relative"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1626361498879-ea5e31e6acaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbmF0dXJlJTIwc3VucmlzZXxlbnwxfHx8fDE3NjU4MTEzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl text-white mb-6">
            Sẵn sàng bắt đầu hành trình chữa lành?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Đăng ký ngay hôm nay để nhận tư vấn miễn phí và ưu đãi đặc biệt
          </p>
          <button
            onClick={() => navigateToPage('tour-list')}
            className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-lg transition-colors"
          >
            Đăng ký ngay hôm nay
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};