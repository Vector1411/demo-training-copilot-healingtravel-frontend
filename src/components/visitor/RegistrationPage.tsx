import React, { useState } from 'react';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { MapPin, Calendar, DollarSign, CheckCircle, ArrowLeft } from 'lucide-react';
import { tours } from '../../data/mockData';

interface RegistrationPageProps {
  tourId: string;
  navigateToPage: (page: any, tourId?: string) => void;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const RegistrationPage: React.FC<RegistrationPageProps> = ({ tourId, navigateToPage, isAdmin, onAdminClick }) => {
  const tour = tours.find(t => t.id === tourId);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    participants: 1,
    notes: ''
  });

  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    participants: ''
  });

  if (!tour) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header navigateToPage={navigateToPage} isAdmin={isAdmin} onAdminClick={onAdminClick} />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <p className="text-gray-600">Tour không tồn tại</p>
          <button
            onClick={() => navigateToPage('tour-list')}
            className="mt-4 text-green-600 hover:text-green-700"
          >
            Quay lại danh sách tour
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { fullName: '', phone: '', participants: '' };

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Vui lòng nhập họ và tên';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Vui lòng nhập số điện thoại';
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
      isValid = false;
    }

    if (formData.participants < 1) {
      newErrors.participants = 'Số người tham gia phải lớn hơn 0';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // In a real app, this would send data to the backend
      console.log('Registration submitted:', { ...formData, tourId });
      setIsSubmitted(true);
      window.scrollTo(0, 0);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header navigateToPage={navigateToPage} />
        
        <div className="max-w-2xl mx-auto px-4 py-16">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            
            <h1 className="text-3xl text-gray-900 mb-4">
              Đăng ký thành công!
            </h1>
            
            <p className="text-gray-600 text-lg mb-8">
              Chúng tôi đã nhận được đăng ký của bạn cho tour <strong>{tour.name}</strong>.
              Đội ngũ tư vấn của Healing Travel sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận
              và tư vấn chi tiết về chương trình.
            </p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-left">
              <h3 className="text-gray-900 mb-3">Thông tin đăng ký của bạn:</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="text-gray-600">Họ và tên:</span> {formData.fullName}</p>
                <p><span className="text-gray-600">Số điện thoại:</span> {formData.phone}</p>
                <p><span className="text-gray-600">Số người:</span> {formData.participants}</p>
                {formData.notes && (
                  <p><span className="text-gray-600">Ghi chú:</span> {formData.notes}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigateToPage('landing')}
                className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                Về trang chủ
              </button>
              <button
                onClick={() => navigateToPage('tour-list')}
                className="px-8 py-3 bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 rounded-lg transition-colors"
              >
                Xem tour khác
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateToPage={navigateToPage} isAdmin={isAdmin} onAdminClick={onAdminClick} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigateToPage('tour-detail', tour.id)}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Quay lại thông tin tour
        </button>

        <h1 className="text-3xl text-gray-900 mb-8">
          Đăng ký tham gia tour
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tour Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-xl text-gray-900 mb-4">Thông tin tour</h2>
              
              <div className="h-40 rounded-lg overflow-hidden mb-4">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-gray-900 mb-4">{tour.name}</h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{tour.location}</span>
                </div>

                <div className="flex items-start gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600 pt-3 border-t border-gray-200">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-green-600">
                    {tour.price.toLocaleString('vi-VN')}đ/người
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl text-gray-900 mb-6">Thông tin đăng ký</h2>

              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      errors.fullName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Nhập họ và tên của bạn"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Số điện thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Nhập số điện thoại"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                  )}
                </div>

                {/* Participants */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Số người tham gia <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.participants}
                    onChange={(e) => handleInputChange('participants', parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      errors.participants ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.participants && (
                    <p className="mt-1 text-sm text-red-500">{errors.participants}</p>
                  )}
                  <p className="mt-1 text-sm text-gray-500">
                    Tổng chi phí: {(tour.price * formData.participants).toLocaleString('vi-VN')}đ
                  </p>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Ghi chú (không bắt buộc)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Nếu bạn có câu hỏi hoặc yêu cầu đặc biệt, vui lòng ghi chú ở đây..."
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors"
                >
                  Gửi đăng ký
                </button>
                <p className="mt-4 text-sm text-gray-500 text-center">
                  Bằng cách gửi đăng ký, bạn đồng ý với điều khoản và chính sách của Healing Travel
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};