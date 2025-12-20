import { apiGet, apiPut } from './http';

export interface AdminRegistrationApi {
  id: string;
  tourId: string;
  tourName: string;
  fullName: string;
  phone: string;
  email?: string | null;
  note?: string | null;
  status: 'pending' | 'contacted';
  createdAt: string;
}

export interface AdminRegistrationItem {
  id: string;
  tourId: string;
  tourName: string;
  fullName: string;
  phone: string;
  email?: string | null;
  note?: string | null;
  status: 'pending' | 'contacted';
  createdAt: string;
}

export type AdminRegistrationStatus = 'pending' | 'contacted';

function mapRegistration(item: AdminRegistrationApi): AdminRegistrationItem {
  return {
    id: item.id,
    tourId: item.tourId,
    tourName: item.tourName,
    fullName: item.fullName,
    phone: item.phone,
    email: item.email ?? null,
    note: item.note ?? null,
    status: item.status,
    createdAt: item.createdAt,
  };
}

export async function fetchAdminRegistrations(tourId?: string): Promise<AdminRegistrationItem[]> {
  const query = tourId ? `?tourId=${encodeURIComponent(tourId)}` : '';
  const data = await apiGet<AdminRegistrationApi[]>(`/admin/registrations${query}`);
  return (data || []).map(mapRegistration);
}

// TODO(BA): Xác nhận API update status với backend; tạm thời giả định PUT /admin/registrations/:id với body { status }
export async function updateAdminRegistrationStatus(
  id: string,
  status: AdminRegistrationStatus,
): Promise<void> {
  await apiPut(`/admin/registrations/${encodeURIComponent(id)}`, { status });
}
