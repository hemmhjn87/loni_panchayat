import React from 'react';
import { Link } from 'react-router-dom';
import {
  HomeIcon, UserGroupIcon, DocumentTextIcon, ChartBarIcon, 
  UserPlusIcon, ClipboardDocumentListIcon, CogIcon
} from '@heroicons/react/24/outline';
import { DashboardStats, HouseRegistration } from '../types';

// Mock data - replace with actual API calls
const mockStats: DashboardStats = {
  totalHouses: 1250,
  totalCollection: 4500000,
  pendingPayments: 180000,
  thisMonthCollection: 320000,
  lastMonthCollection: 280000
};

const mockRecentHouses: HouseRegistration[] = [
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

const StatCard: React.FC<{
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  change?: number;
  changeType?: 'increase' | 'decrease';
}> = ({ title, value, icon: Icon, change, changeType }) => (
  <div className="card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {change && (
          <p className={`text-sm ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
            {changeType === 'increase' ? '↗' : '↘'} {Math.abs(change)}%
          </p>
        )}
      </div>
      <div className="p-3 bg-primary-100 rounded-lg">
        <Icon className="h-6 w-6 text-primary-600" />
      </div>
    </div>
  </div>
);

const DashboardButton: React.FC<{
  title: string;
  titleHindi: string;
  description: string;
  descriptionHindi: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
}> = ({ title, titleHindi, description, descriptionHindi, icon: Icon, href, color }) => (
  <Link to={href} className={`block p-6 rounded-lg border-2 border-dashed border-gray-300 hover:border-${color}-400 hover:bg-${color}-50 transition-all duration-200 group`}>
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-lg bg-${color}-100 group-hover:bg-${color}-200 transition-colors`}>
        <Icon className={`h-8 w-8 text-${color}-600`} />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700">
          {title} / {titleHindi}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {description} / {descriptionHindi}
        </p>
      </div>
      <div className={`text-${color}-400 group-hover:text-${color}-600 transition-colors`}>
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </Link>
);

export const Dashboard: React.FC = () => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (isPaid: boolean): React.JSX.Element => {
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isPaid 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {isPaid ? 'Paid' : 'Pending'}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard / डैशबोर्ड</h1>
          <p className="text-gray-600">Welcome to Loni Panchayat Tax Management System</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Current Year: 2024</p>
          <p className="text-sm text-gray-500">लोनी ग्राम पंचायत</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Houses" 
          value={mockStats.totalHouses.toLocaleString()} 
          icon={HomeIcon} 
          change={12} 
          changeType="increase" 
        />
        <StatCard 
          title="Total Collection" 
          value={formatCurrency(mockStats.totalCollection)} 
          icon={DocumentTextIcon} 
          change={8} 
          changeType="increase" 
        />
        <StatCard 
          title="Pending Payments" 
          value={formatCurrency(mockStats.pendingPayments)} 
          icon={ClipboardDocumentListIcon} 
          change={5} 
          changeType="decrease" 
        />
        <StatCard 
          title="This Month" 
          value={formatCurrency(mockStats.thisMonthCollection)} 
          icon={ChartBarIcon} 
          change={15} 
          changeType="increase" 
        />
      </div>

      {/* Main Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardButton
          title="Register New House/User"
          titleHindi="नया घर/उपयोगकर्ता पंजीकृत करें"
          description="Add new house registration with tax details"
          descriptionHindi="कर विवरण के साथ नया घर पंजीकरण जोड़ें"
          icon={UserPlusIcon}
          href="/register-house"
          color="blue"
        />
        
        <DashboardButton
          title="View Registered Users"
          titleHindi="पंजीकृत उपयोगकर्ता देखें"
          description="Browse all registered houses and users"
          descriptionHindi="सभी पंजीकृत घरों और उपयोगकर्ताओं को देखें"
          icon={UserGroupIcon}
          href="/users"
          color="green"
        />
        
        <DashboardButton
          title="Reports (Paid/Unpaid)"
          titleHindi="रिपोर्ट (भुगतान किया/बकाया)"
          description="Generate tax collection reports and analytics"
          descriptionHindi="कर संग्रह रिपोर्ट और विश्लेषण तैयार करें"
          icon={ChartBarIcon}
          href="/reports"
          color="purple"
        />
        
        <DashboardButton
          title="Manage Users"
          titleHindi="उपयोगकर्ता प्रबंधन"
          description="Add, edit, and manage data entry operators"
          descriptionHindi="डेटा एंट्री ऑपरेटर जोड़ें, संपादित करें और प्रबंधित करें"
          icon={CogIcon}
          href="/manage-users"
          color="orange"
        />
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent House Registrations / हाल के घर पंजीकरण</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">System ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">House No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockRecentHouses.map((house) => (
                <tr key={house.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {house.systemId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {house.houseNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {house.ownerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(house.totalAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(house.isPaid)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {house.createdAt.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
