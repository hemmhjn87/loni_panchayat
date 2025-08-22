import { User, HouseRegistration, LoginCredentials, HouseFormData, UserFormData, DashboardStats } from '../types';

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    systemId: 'ADMIN001',
    aadhaarId: 'AADH001',
    name: 'Admin User',
    email: 'admin@loni.gov.in',
    phone: '9876543210',
    aadhaarNumber: '1234-5678-9012',
    address: 'Loni Panchayat Office',
    role: 'admin' as any,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    systemId: 'DATA001',
    aadhaarId: 'AADH002',
    name: 'Data Entry Operator',
    email: 'dataentry@loni.gov.in',
    phone: '9876543211',
    aadhaarNumber: '2345-6789-0123',
    address: 'Loni Village',
    role: 'data_entry' as any,
    isActive: true,
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  },
];

const mockHouses: HouseRegistration[] = [
  {
    id: '1',
    systemId: 'LONI001',
    aadhaarId: 'AADH001',
    houseNumber: 'A-123',
    year: 2024,
    ownerName: 'राम कुमार शर्मा',
    aadhaarNumber: '1234-5678-9012',
    address: 'मुख्य मार्ग, लोनी',
    landTax: 5000,
    lightingTax: 1200,
    waterTax: 800,
    otherTaxes: 300,
    totalAmount: 7300,
    isPaid: true,
    paymentDate: new Date('2024-01-15'),
    photos: [],
    createdBy: 'admin',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    systemId: 'LONI002',
    aadhaarId: 'AADH002',
    houseNumber: 'B-456',
    year: 2024,
    ownerName: 'सुनीता देवी',
    aadhaarNumber: '2345-6789-0123',
    address: 'पुरानी बस्ती, लोनी',
    landTax: 3500,
    lightingTax: 1000,
    waterTax: 600,
    otherTaxes: 200,
    totalAmount: 5300,
    isPaid: false,
    photos: [],
    createdBy: 'data_entry',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12')
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await delay(1000);
    const user = mockUsers.find(u => u.email === credentials.email);
    if (!user || credentials.password !== 'password') {
      throw new Error('Invalid credentials');
    }
    return { user, token: 'mock-jwt-token-' + Date.now() };
  },

  async getDashboardStats(): Promise<DashboardStats> {
    await delay(500);

    return {
      totalHouses: 1250,
      totalCollection: 4500000,
      pendingPayments: 180000,
      thisMonthCollection: 320000,
      lastMonthCollection: 280000
    };
  },

  async getHouses(): Promise<HouseRegistration[]> {
    await delay(800);
    return mockHouses;
  },

  async getUsers(): Promise<User[]> {
    await delay(600);
    return mockUsers;
  },

  async createHouse(data: HouseFormData): Promise<HouseRegistration> {
    await delay(1000);

    const newHouse: HouseRegistration = {
      id: Date.now().toString(),
      systemId: `LONI${String(mockHouses.length + 1).padStart(3, '0')}`,
      aadhaarId: `AADH${String(mockHouses.length + 1).padStart(3, '0')}`,
      houseNumber: data.houseNumber,
      year: data.year,
      ownerName: data.ownerName,
      aadhaarNumber: data.aadhaarNumber,
      address: data.address,
      landTax: data.landTax,
      lightingTax: data.lightingTax,
      waterTax: data.waterTax,
      otherTaxes: data.otherTaxes,
      totalAmount: data.landTax + data.lightingTax + data.waterTax + data.otherTaxes,
      isPaid: false,
      photos: [],
      notes: data.notes,
      createdBy: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    mockHouses.push(newHouse);
    return newHouse;
  },

  async createUser(data: UserFormData): Promise<User> {
    await delay(1000);

    const newUser: User = {
      id: Date.now().toString(),
      systemId: `DATA${String(mockUsers.length + 1).padStart(3, '0')}`,
      aadhaarId: `AADH${String(mockUsers.length + 1).padStart(3, '0')}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      aadhaarNumber: data.aadhaarNumber,
      address: data.address,
      role: data.role,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    mockUsers.push(newUser);
    return newUser;
  },

  async uploadFiles(files: File[]): Promise<string[]> {
    await delay(2000);
    return files.map(file => `https://example.com/uploads/${file.name}`);
  },

  async generateReport(filters: any): Promise<Blob> {
    await delay(1500);
    // Mock PDF generation
    return new Blob(['Mock PDF content'], { type: 'application/pdf' });
  }
};
