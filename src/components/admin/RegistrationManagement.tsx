import React, { useEffect, useMemo, useState } from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  FileText, 
  Search,
  X,
  Calendar,
  Phone,
  User,
  Users as UsersIcon
} from 'lucide-react';
import {
  fetchAdminRegistrations,
  updateAdminRegistrationStatus,
  AdminRegistrationItem,
  AdminRegistrationStatus,
} from '../../services/api/adminRegistrations';

interface RegistrationManagementProps {
  navigateToPage: (page: any) => void;
}

export const RegistrationManagement: React.FC<RegistrationManagementProps> = ({ navigateToPage }) => {
  const [registrations, setRegistrations] = useState<AdminRegistrationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRegistration, setSelectedRegistration] = useState<AdminRegistrationItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTour, setFilterTour] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchAdminRegistrations()
      .then((data) => {
        if (!isMounted) return;
        setRegistrations(data);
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

  const uniqueTours = useMemo(
    () => Array.from(new Set(registrations.map((r) => r.tourName))),
    [registrations],
  );

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((reg) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        reg.fullName.toLowerCase().includes(query) ||
        reg.phone.includes(query) ||
        (reg.email ?? '').toLowerCase().includes(query);
      const matchesTour = filterTour === 'all' || reg.tourName === filterTour;
      const matchesStatus = filterStatus === 'all' || reg.status === filterStatus;

      return matchesSearch && matchesTour && matchesStatus;
    });
  }, [registrations, searchQuery, filterTour, filterStatus]);

  const clearFilters = () => {
    setSearchQuery('');
    setFilterTour('all');
    setFilterStatus('all');
  };

  const openDetailDrawer = (registration: AdminRegistrationItem) => {
    setSelectedRegistration(registration);
    setIsDrawerOpen(true);
  };

  const toggleContactStatus = async () => {
    if (!selectedRegistration) return;

    const newStatus: AdminRegistrationStatus =
      selectedRegistration.status === 'pending' ? 'contacted' : 'pending';

    try {
      await updateAdminRegistrationStatus(selectedRegistration.id, newStatus);
      setRegistrations((prev) =>
        prev.map((r) => (r.id === selectedRegistration.id ? { ...r, status: newStatus } : r)),
      );
      setSelectedRegistration({ ...selectedRegistration, status: newStatus });
    } catch {
      // Nếu cần chi tiết hơn sẽ map errorCode sau
      alert('Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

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
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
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
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 bg-green-50 border border-green-200 rounded-lg"
                >
                  <FileText className="w-5 h-5" />
                  <span>Quản lý Đăng ký</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl text-gray-900 mb-6">Quản lý đăng ký tour</h2>

            {/* Filter Bar */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Tìm theo tên/SĐT..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>

                {/* Tour Filter */}
                <div>
                  <select
                    value={filterTour}
                    onChange={(e) => setFilterTour(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">Tất cả tour</option>
                    {uniqueTours.map(tour => (
                      <option key={tour} value={tour}>{tour}</option>
                    ))}
                  </select>
                </div>

                {/* Status Filter */}
                <div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">Tất cả trạng thái</option>
                    <option value="pending">Chưa liên hệ</option>
                    <option value="contacted">Đã liên hệ</option>
                  </select>
                </div>

                {/* Clear Filter */}
                <button
                  onClick={clearFilters}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <X className="w-5 h-5" />
                  Xoá lọc
                </button>
              </div>

              <div className="text-sm text-gray-600">
                Tìm thấy <span className="text-green-600">{filteredRegistrations.length}</span> đăng ký
              </div>
            </div>

            {/* Registration Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                {loading && (
                  <div className="p-6 text-center text-gray-600">Đang tải danh sách đăng ký...</div>
                )}
                {!loading && error && (
                  <div className="p-6 text-center text-red-600">{error}</div>
                )}
                {!loading && !error && (
                  <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Họ và tên
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        SĐT
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Tour
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Số người
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Ngày đăng ký
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{reg.fullName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{reg.phone}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate">
                            {reg.tourName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <UsersIcon className="w-4 h-4" />
                            1
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            {formatDate(reg.createdAt)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {reg.status === 'contacted' ? (
                            <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                              Đã liên hệ
                            </span>
                          ) : (
                            <span className="px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-full">
                              Chưa liên hệ
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => openDetailDrawer(reg)}
                            className="text-green-600 hover:text-green-700 text-sm"
                          >
                            Xem chi tiết
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                )}
              </div>
              {!loading && !error && filteredRegistrations.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600">Không tìm thấy đăng ký nào</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Drawer */}
      {isDrawerOpen && selectedRegistration && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="w-full max-w-lg bg-white h-full overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl text-gray-900">Chi tiết đăng ký</h3>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Toggle */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-700">Trạng thái liên hệ</span>
                  {selectedRegistration.status === 'contacted' ? (
                    <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                      Đã liên hệ
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded-full">
                      Chưa liên hệ
                    </span>
                  )}
                </div>
                <button
                  onClick={toggleContactStatus}
                  className={`w-full py-2 rounded-lg transition-colors ${
                    selectedRegistration.status === 'pending'
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  {selectedRegistration.status === 'pending' 
                    ? 'Đánh dấu đã liên hệ' 
                    : 'Đánh dấu chưa liên hệ'
                  }
                </button>
              </div>

              {/* Customer Info */}
              <div>
                <h4 className="text-lg text-gray-900 mb-4">Thông tin khách hàng</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Họ và tên</p>
                      <p className="text-gray-900">{selectedRegistration.fullName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Số điện thoại</p>
                      <p className="text-gray-900">{selectedRegistration.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UsersIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Số người tham gia</p>
                      <p className="text-gray-900">1 người</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Ngày đăng ký</p>
                      <p className="text-gray-900">{formatDate(selectedRegistration.createdAt)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tour Info */}
              <div className="border-t pt-6">
                <h4 className="text-lg text-gray-900 mb-4">Thông tin tour</h4>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-green-700 mb-1">Tour đăng ký</p>
                      <p className="text-gray-900">{selectedRegistration.tourName}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedRegistration.note && (
                <div className="border-t pt-6">
                  <h4 className="text-lg text-gray-900 mb-4">Ghi chú từ khách hàng</h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-gray-700">{selectedRegistration.note}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="border-t pt-6 space-y-3">
                <a
                  href={`tel:${selectedRegistration.phone}`}
                  className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Gọi điện ngay
                </a>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
