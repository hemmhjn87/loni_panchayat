export interface User {
  id: string;
  systemId: string;
  aadhaarId: string; // Encrypted Aadhaar-based ID
  name: string;
  email: string;
  phone: string;
  aadhaarNumber: string; // Encrypted
  address: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  ADMIN = 'admin',
  DATA_ENTRY = 'data_entry'
}

export interface HouseRegistration {
  id: string;
  systemId: string; // Auto-generated system ID
  aadhaarId: string; // Aadhaar-based encrypted ID
  houseNumber: string;
  year: number;
  ownerName: string;
  aadhaarNumber: string; // Encrypted
  address: string;
  landTax: number;
  lightingTax: number;
  waterTax: number;
  otherTaxes: number;
  totalAmount: number;
  isPaid: boolean;
  paymentDate?: Date;
  photos: HousePhoto[];
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HousePhoto {
  id: string;
  houseId: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedAt: Date;
  description?: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  createdAt: Date;
}

export interface ReportFilter {
  year?: number;
  isPaid?: boolean;
  startDate?: Date;
  endDate?: Date;
  houseNumber?: string;
  ownerName?: string;
}

export interface DashboardStats {
  totalHouses: number;
  totalCollection: number;
  pendingPayments: number;
  thisMonthCollection: number;
  lastMonthCollection: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

export interface HouseFormData {
  houseNumber: string;
  year: number;
  ownerName: string;
  aadhaarNumber: string;
  address: string;
  landTax: number;
  lightingTax: number;
  waterTax: number;
  otherTaxes: number;
  notes?: string;
  photos: File[];
}

export interface UserFormData {
  name: string;
  email: string;
  phone: string;
  aadhaarNumber: string;
  role: UserRole;
  password: string;
}
