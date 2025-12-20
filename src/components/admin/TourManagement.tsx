import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  FileText, 
  Plus,
  Edit,
  Eye,
  X
} from 'lucide-react';
import {
  fetchAdminTours,
  fetchAdminTourDetail,
  createAdminTour,
  updateAdminTour,
  AdminTourListItem,
  AdminTourFormData,
} from '../../services/api/adminTours';

interface TourManagementProps {
  navigateToPage: (page: any) => void;
}

export const TourManagement: React.FC<TourManagementProps> = ({ navigateToPage }) => {
  const [tours, setTours] = useState<AdminTourListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingTourId, setEditingTourId] = useState<string | null>(null);
  const [formData, setFormData] = useState<AdminTourFormData>({
    title: '',
    description: '',
    itinerary: '',
    startDate: '',
    endDate: '',
    price: null,
    status: 'draft',
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchAdminTours()
      .then((data) => {
        if (!isMounted) return;
        setTours(data);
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

  const openDrawerForCreate = () => {
    setEditingTourId(null);
    setFormError(null);
    setFormData({
      title: '',
      description: '',
      itinerary: '',
      startDate: '',
      endDate: '',
      price: null,
      status: 'draft',
    });
    setIsDrawerOpen(true);
  };

  const openDrawerForEdit = async (tour: AdminTourListItem) => {
    setEditingTourId(tour.id);
    setFormError(null);
    setIsDrawerOpen(true);
    try {
      const detail = await fetchAdminTourDetail(tour.id);
      setFormData(detail);
    } catch {
      setFormError('Không tải được chi tiết tour. Vui lòng thử lại.');
    }
  };

  const handleSave = async () => {
    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.itinerary.trim() ||
      !formData.startDate ||
      !formData.endDate
    ) {
      setFormError('Vui lòng điền đầy đủ thông tin bắt buộc.');
      return;
    }

    setFormSubmitting(true);
    setFormError(null);
    try {
      if (editingTourId) {
        await updateAdminTour(editingTourId, formData);
      } else {
        await createAdminTour(formData);
      }

      const refreshed = await fetchAdminTours();
      setTours(refreshed);
      setIsDrawerOpen(false);
    } catch {
      setFormError('Đã xảy ra lỗi. Vui lòng thử lại.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN');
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
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 bg-green-50 border border-green-200 rounded-lg"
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
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-gray-900">Quản lý tour chữa lành</h2>
              <button
                onClick={openDrawerForCreate}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5" />
                Tạo tour mới
              </button>
            </div>

            {/* Tour Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                {loading && (
                  <div className="p-6 text-center text-gray-600">Đang tải danh sách tour...</div>
                )}
                {!loading && error && (
                  <div className="p-6 text-center text-red-600">{error}</div>
                )}
                {!loading && !error && (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Tên tour
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Thời gian
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Giá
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
                      {tours.map((tour) => (
                        <tr key={tour.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{tour.title}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">
                              {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-green-600">
                              {typeof tour.price === 'number'
                                ? tour.price.toLocaleString('vi-VN') + 'đ'
                                : '-'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {tour.status === 'open' ? (
                              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                                OPEN
                              </span>
                            ) : (
                              <span className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                                {tour.status.toUpperCase()}
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openDrawerForEdit(tour)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Chỉnh sửa"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                                title="Xem chi tiết"
                                onClick={() => openDrawerForEdit(tour)}
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              {!loading && !error && tours.length === 0 && (
                <div className="p-6 text-center text-gray-600">Chưa có tour nào.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Drawer for Create/Edit */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl text-gray-900">
                {editingTourId ? 'Chỉnh sửa tour' : 'Tạo tour mới'}
              </h3>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <label className="block text-gray-700 mb-2">Tên tour</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Nhập tên tour"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Mô tả</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Nhập mô tả ngắn"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Giá (VNĐ)</label>
                  <input
                    type="number"
                    value={formData.price ?? ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: e.target.value ? parseInt(e.target.value, 10) : null,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Ngày bắt đầu</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Ngày kết thúc</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as 'draft' | 'open' | 'closed',
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="draft">DRAFT - Nháp</option>
                  <option value="open">OPEN - Đang mở đăng ký</option>
                  <option value="closed">CLOSED - Đã đóng</option>
                </select>
              </div>

              {/* Content Details */}
              <div className="border-t pt-6">
                <h4 className="text-lg text-gray-900 mb-4">Nội dung chi tiết</h4>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Giới thiệu</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Lịch trình</label>
                    <textarea
                      value={formData.itinerary}
                      onChange={(e) => setFormData({ ...formData, itinerary: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </div>

              {formError && (
                <div className="text-sm text-red-600">{formError}</div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button
                  onClick={handleSave}
                  disabled={formSubmitting}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:text-gray-500 text-white py-3 rounded-lg transition-colors"
                >
                  {formSubmitting
                    ? 'Đang lưu...'
                    : editingTourId
                    ? 'Cập nhật'
                    : 'Tạo mới'}
                </button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
