import React, { useState } from 'react';
import { 
  ChartBarIcon, 
  DocumentArrowDownIcon,
  FunnelIcon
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
  }
];

export const Reports: React.FC = () => {
  const [filterYear, setFilterYear] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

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

  // Filter houses based on filters
  const filteredHouses = mockHouses.filter(house => {
    const matchesYear = filterYear === '' || house.year.toString() === filterYear;
    const matchesStatus = filterStatus === '' || 
      (filterStatus === 'paid' && house.isPaid) || 
      (filterStatus === 'unpaid' && !house.isPaid);
    
    const matchesDateRange = !startDate || !endDate || 
      (house.createdAt >= new Date(startDate) && house.createdAt <= new Date(endDate));

    return matchesYear && matchesStatus && matchesDateRange;
  });

  const totalCollection = filteredHouses.reduce((sum, house) => sum + (house.isPaid ? house.totalAmount : 0), 0);
  const pendingAmount = filteredHouses.reduce((sum, house) => sum + (house.isPaid ? 0 : house.totalAmount), 0);
  const totalHouses = filteredHouses.length;
  const paidHouses = filteredHouses.filter(house => house.isPaid).length;

  const years = Array.from(new Set(mockHouses.map(house => house.year))).sort((a, b) => b - a);

  const handleExportPDF = () => {
    console.log('Exporting to PDF...');
    // Implement PDF export
  };

  const handleExportExcel = () => {
    console.log('Exporting to Excel...');
    // Implement Excel export
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports / रिपोर्ट</h1>
          <p className="text-gray-600">Generate tax collection reports and analytics</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleExportPDF}
            className="btn-secondary flex items-center space-x-2"
          >
            <DocumentArrowDownIcon className="h-5 w-5" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="btn-primary flex items-center space-x-2"
          >
            <DocumentArrowDownIcon className="h-5 w-5" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center mb-4">
          <FunnelIcon className="h-5 w-5 mr-2 text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="form-label">Year</label>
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

          <div>
            <label className="form-label">Payment Status</label>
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

          <div>
            <label className="form-label">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="form-input"
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Houses</p>
              <p className="text-2xl font-bold text-gray-900">{totalHouses}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Paid Houses</p>
              <p className="text-2xl font-bold text-gray-900">{paidHouses}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Collection</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalCollection)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Amount</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(pendingAmount)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Report Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Report</h3>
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
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredHouses.map((house) => (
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
                    {house.year}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(house.totalAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(house.isPaid)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {house.paymentDate ? house.paymentDate.toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredHouses.length === 0 && (
          <div className="text-center py-8">
            <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No data found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
