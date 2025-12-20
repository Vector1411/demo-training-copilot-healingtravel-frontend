import { apiGet } from './http';

export interface TourSummaryApi {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
  thumbnail?: string | null;
}

export interface TourDetailApi {
  id: string;
  title: string;
  description: string;
  itinerary: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
  images?: string[];
}

export interface PublicTourSummary {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  price?: number | null;
  status: 'draft' | 'open' | 'closed';
  image: string;
}

export interface PublicTourDetail extends PublicTourSummary {
  itinerary: string;
}

function mapSummary(item: TourSummaryApi): PublicTourSummary {
  return {
    id: String((item as any).tourId ?? item.id),
    name: (item as any).name ?? item.title,
    description: (item as any).description ?? '',
    startDate: item.startDate,
    endDate: item.endDate,
    price: item.price ?? null,
    status: (item.status || 'draft') as 'draft' | 'open' | 'closed',
    image:
      (item.thumbnail as string | null | undefined) ??
      'https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1200&q=80',
  };
}

function mapDetail(item: TourDetailApi): PublicTourDetail {
  const summary = mapSummary(item as unknown as TourSummaryApi);
  return {
    ...summary,
    description: item.description,
    itinerary: item.itinerary,
  };
}

export async function fetchPublicTours(): Promise<PublicTourSummary[]> {
  const data = await apiGet<TourSummaryApi[]>('/tours');
  return (data || []).map(mapSummary);
}

export async function fetchPublicTourDetail(tourId: string): Promise<PublicTourDetail> {
  const data = await apiGet<TourDetailApi>(`/tours/${encodeURIComponent(tourId)}`);
  return mapDetail(data);
}
