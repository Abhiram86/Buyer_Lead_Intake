export interface Buyer {
  id: string;
  fullName: string;
  email?: string | null;
  phone: string;
  city: string;
  propertyType: string;
  bhk?: string | null;
  purpose: string;
  budgetMin?: number | null;
  budgetMax?: number | null;
  timeline?: string | null;
  source?: string | null;
  status: string;
  tags?: string[] | null;
  notes?: string;
  ownerId: string;
  updatedAt: string;
}
