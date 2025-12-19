import React, { useState } from 'react';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { Search, MapPin, Calendar, DollarSign, X } from 'lucide-react';
import { tours } from '../../data/mockData';

interface TourListPageProps {
  navigateToPage: (page: any, tourId?: string) => void;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const TourListPage: React.FC<TourListPageProps> = ({ navigateToPage, isAdmin, onAdminClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');

  const locations = ['all', 'Sapa, Lào Cai', 'Phú Quốc, Kiên Giang', 'Lâm Đồng - Ninh Thuận', 'Huế, Thừa Thiên Huế'];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || tour.location === selectedLocation;
    
    let matchesPrice = true;
    if (selectedPriceRange === 'low') matchesPrice = tour.price < 6000000;
    else if (selectedPriceRange === 'mid') matchesPrice = tour.price >= 6000000 && tour.price <= 10000000;
    else if (selectedPriceRange === 'high') matchesPrice = tour.price > 10000000;

    return matchesSearch && matchesLocation && matchesPrice;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedLocation('all');
    setSelectedPriceRange('all');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateToPage={navigateToPage} isAdmin={isAdmin} onAdminClick={onAdminClick} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl text-gray-900 mb-2">
            Danh sách tour chữa lành
          </h1>
          <p className="text-gray-600">
            Khám phá và lựa chọn tour phù hợp với nhu cầu của bạn
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm theo tên tour..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Location */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">Tất cả địa điểm</option>
                {locations.filter(l => l !== 'all').map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">Tất cả mức giá</option>
                <option value="low">Dưới 6 triệu</option>
                <option value="mid">6-10 triệu</option>
                <option value="high">Trên 10 triệu</option>
              </select>
            </div>

            {/* Clear Filter Button */}
            <button
              onClick={clearFilters}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5" />
              Xoá lọc
            </button>
          </div>

          <div className="text-sm text-gray-600">
            Tìm thấy <span className="text-green-600">{filteredTours.length}</span> tour
          </div>
        </div>

        {/* Tour Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  {tour.status === 'OPEN' ? (
                    <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">
                      Đang mở
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-gray-600 text-white text-sm rounded-full">
                      Đã đóng
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl text-gray-900 mb-2">
                  {tour.name}
                </h3>
                
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{tour.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>

                <div className="flex items-center justify-between text-sm mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="text-green-600">
                    {tour.price.toLocaleString('vi-VN')}đ
                  </div>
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

        {filteredTours.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Không tìm thấy tour phù hợp với tiêu chí lọc của bạn
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-green-600 hover:text-green-700"
            >
              Xoá bộ lọc và xem tất cả tour
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};