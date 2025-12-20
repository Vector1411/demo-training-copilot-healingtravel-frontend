import { apiGet, apiPost, apiPut } from './http';

export interface AdminTourSummaryApi {
  id?: string;
  tourId?: string;
  title: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
}

export interface AdminTourDetailApi {
  tourId?: string;
  title: string;
  description: string;
  itinerary: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
  images?: string[];
}

export interface AdminTourListItem {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
}

export interface AdminTourFormData {
  title: string;
  description: string;
  itinerary: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
}

function normalizeId(item: { id?: string; tourId?: string }): string {
  return String(item.tourId ?? item.id ?? '');
}

function mapSummary(item: AdminTourSummaryApi): AdminTourListItem {
  return {
    id: normalizeId(item),
    title: item.title,
    startDate: item.startDate,
    endDate: item.endDate,
    price: item.price ?? null,
    status: item.status,
  };
}

export async function fetchAdminTours(): Promise<AdminTourListItem[]> {
  const data = await apiGet<AdminTourSummaryApi[]>('/admin/tours');
  return (data || []).map(mapSummary);
}

export async function fetchAdminTourDetail(id: string): Promise<AdminTourFormData> {
  const data = await apiGet<AdminTourDetailApi>(`/admin/tours/${encodeURIComponent(id)}`);
  return {
    title: data.title,
    description: data.description,
    itinerary: data.itinerary,
    startDate: data.startDate,
    endDate: data.endDate,
    price: data.price ?? null,
    status: data.status,
  };
}

export async function createAdminTour(payload: AdminTourFormData): Promise<string> {
  const res = await apiPost<{ tourId: string }>('/admin/tours', payload);
  return res.tourId;
}

export async function updateAdminTour(id: string, payload: Partial<AdminTourFormData>): Promise<string> {
  const res = await apiPut<{ tourId: string }>(`/admin/tours/${encodeURIComponent(id)}`,
    payload,
  );
  return res.tourId;
}
