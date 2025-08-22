import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  EyeIcon,
  DocumentArrowDownIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { HouseRegistration } from '../types';

// Mock data - replace with actual API calls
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
  },
  {
    id: '3',
    systemId: 'LONI003',
    aadhaarId: 'AADH003',
    houseNumber: 'C-789',
    year: 2024,
    ownerName: 'अमित पटेल',
    aadhaarNumber: '3456-7890-1234',
    address: 'नई बस्ती, लोनी',
    landTax: 7500,
    lightingTax: 1500,
    waterTax: 1000,
    otherTaxes: 500,
    totalAmount: 10500,
    isPaid: true,
    paymentDate: new Date('2024-01-20'),
    photos: [],
    createdBy: 'admin',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20')
  }
];

export const Users: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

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

  // Filter houses based on search and filters
  const filteredHouses = mockHouses.filter(house => {
    const matchesSearch = 
      house.systemId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      house.houseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      house.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      house.aadhaarNumber.replace(/-/g, '').includes(searchTerm.replace(/-/g, '')) ||
      house.aadhaarId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesYear = filterYear === '' || house.year.toString() === filterYear;
    const matchesStatus = filterStatus === '' || 
      (filterStatus === 'paid' && house.isPaid) || 
      (filterStatus === 'unpaid' && !house.isPaid);

    return matchesSearch && matchesYear && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredHouses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentHouses = filteredHouses.slice(startIndex, endIndex);

  const years = Array.from(new Set(mockHouses.map(house => house.year))).sort((a, b) => b - a);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Registered Houses / पंजीकृत घर</h1>
          <p className="text-gray-600">View and manage all registered houses in Loni Panchayat</p>
        </div>
        <Link
          to="/register-house"
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Register New House</span>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by System ID, House No, Name, Aadhaar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input pl-10"
            />
          </div>

          {/* Year Filter */}
          <div>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="form-input"
            >
              <option value="">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
            >
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>

          {/* Export Button */}
          <div>
            <button className="btn-secondary w-full flex items-center justify-center space-x-2">
              <DocumentArrowDownIcon className="h-5 w-5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">
          Showing {startIndex + 1} to {Math.min(endIndex, filteredHouses.length)} of {filteredHouses.length} results
        </p>
        <p className="text-sm text-gray-600">
          Total Collection: {formatCurrency(filteredHouses.reduce((sum, house) => sum + (house.isPaid ? house.totalAmount : 0), 0))}
        </p>
      </div>

      {/* Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  System ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  House No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Owner Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aadhaar ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Registration Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentHouses.map((house) => (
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
                    {house.aadhaarId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {house.year}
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link
                      to={`/user-profile/${house.id}`}
                      className="text-primary-600 hover:text-primary-900 flex items-center space-x-1"
                    >
                      <EyeIcon className="h-4 w-4" />
                      <span>View</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
            <div className="text-sm text-gray-600">
              {filteredHouses.length} total records
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
