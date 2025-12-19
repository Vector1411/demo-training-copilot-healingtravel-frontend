import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  FileText, 
  TrendingUp,
  Phone,
  Calendar,
  Activity
} from 'lucide-react';
import { tours, registrations } from '../../data/mockData';

interface AdminDashboardProps {
  navigateToPage: (page: any) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigateToPage }) => {
  const totalTours = tours.length;
  const openTours = tours.filter(t => t.status === 'OPEN').length;
  const totalRegistrations = registrations.length;
  const pendingRegistrations = registrations.filter(r => r.status === 'pending').length;

  const recentRegistrations = registrations.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl text-gray-900">Healing Travel Admin</h1>
                <p className="text-xs text-gray-500">Hệ thống quản lý</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Sidebar & Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-8">
              <nav className="space-y-2">
                <button
                  onClick={() => navigateToPage('admin-dashboard')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 bg-green-50 border border-green-200 rounded-lg"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>
                
                <button
                  onClick={() => navigateToPage('admin-tours')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  <span>Quản lý Tour</span>
                </button>

                <button
                  onClick={() => navigateToPage('admin-registrations')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <FileText className="w-5 h-5" />
                  <span>Quản lý Đăng ký</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl text-gray-900 mb-6">Tổng quan hệ thống</h2>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Tổng số tour</p>
                <p className="text-3xl text-gray-900">{totalTours}</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Tour đang mở</p>
                <p className="text-3xl text-gray-900">{openTours}</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Tổng đăng ký</p>
                <p className="text-3xl text-gray-900">{totalRegistrations}</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Chưa liên hệ</p>
                <p className="text-3xl text-gray-900">{pendingRegistrations}</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h3 className="text-xl text-gray-900 mb-6">Thống kê nhanh</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Đăng ký theo tour</p>
                  <div className="space-y-2">
                    {tours.slice(0, 3).map(tour => {
                      const count = registrations.filter(r => r.tourId === tour.id).length;
                      return (
                        <div key={tour.id} className="flex items-center justify-between text-sm">
                          <span className="text-gray-700 truncate flex-1">{tour.name}</span>
                          <span className="text-green-600 ml-2">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Tỷ lệ đã liên hệ</p>
                  <div className="flex items-end gap-2 h-32">
                    <div className="flex-1 bg-green-100 rounded-t" style={{ height: '60%' }}>
                      <div className="text-center pt-2 text-sm text-green-700">Đã</div>
                    </div>
                    <div className="flex-1 bg-orange-100 rounded-t" style={{ height: '40%' }}>
                      <div className="text-center pt-2 text-sm text-orange-700">Chưa</div>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Đăng ký theo thời gian</p>
                  <div className="flex items-end gap-1 h-32">
                    {[65, 45, 80, 55, 70].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-blue-200 rounded-t"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Pending Registrations */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-xl text-gray-900">Đăng ký chưa liên hệ</h3>
                <button
                  onClick={() => navigateToPage('admin-registrations')}
                  className="text-green-600 hover:text-green-700 text-sm"
                >
                  Xem tất cả
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Khách hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        SĐT
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Tour
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Ngày đăng ký
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{reg.fullName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{reg.phone}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate">
                            {reg.tourName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            {new Date(reg.date).toLocaleDateString('vi-VN')}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => navigateToPage('admin-registrations')}
                            className="text-green-600 hover:text-green-700 text-sm"
                          >
                            Xem
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => navigateToPage('admin-tours')}
                className="p-6 bg-white hover:bg-gray-50 rounded-xl shadow-sm border-2 border-transparent hover:border-green-500 transition-all text-left"
              >
                <MapPin className="w-8 h-8 text-green-600 mb-3" />
                <h4 className="text-gray-900 mb-1">Tạo tour mới</h4>
                <p className="text-sm text-gray-600">Thêm chương trình tour mới</p>
              </button>

              <button
                onClick={() => navigateToPage('admin-tours')}
                className="p-6 bg-white hover:bg-gray-50 rounded-xl shadow-sm border-2 border-transparent hover:border-green-500 transition-all text-left"
              >
                <FileText className="w-8 h-8 text-green-600 mb-3" />
                <h4 className="text-gray-900 mb-1">Quản lý tour</h4>
                <p className="text-sm text-gray-600">Chỉnh sửa và cập nhật tour</p>
              </button>

              <button
                onClick={() => navigateToPage('admin-registrations')}
                className="p-6 bg-white hover:bg-gray-50 rounded-xl shadow-sm border-2 border-transparent hover:border-green-500 transition-all text-left"
              >
                <Users className="w-8 h-8 text-green-600 mb-3" />
                <h4 className="text-gray-900 mb-1">Xem đăng ký</h4>
                <p className="text-sm text-gray-600">Quản lý đăng ký khách hàng</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
