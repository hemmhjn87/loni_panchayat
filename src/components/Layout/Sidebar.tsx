import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon, UserGroupIcon, ChartBarIcon, CogIcon,
  ArrowRightOnRectangleIcon, UserPlusIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';

interface NavItem {
  name: string;
  nameHindi: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: string[];
}

const navigation: NavItem[] = [
  { name: 'Dashboard', nameHindi: 'डैशबोर्ड', href: '/dashboard', icon: HomeIcon, roles: ['admin', 'data_entry'] },
  { name: 'Register House', nameHindi: 'घर पंजीकृत करें', href: '/register-house', icon: UserPlusIcon, roles: ['admin', 'data_entry'] },
  { name: 'View Users', nameHindi: 'उपयोगकर्ता देखें', href: '/users', icon: UserGroupIcon, roles: ['admin', 'data_entry'] },
  { name: 'Reports', nameHindi: 'रिपोर्ट', href: '/reports', icon: ChartBarIcon, roles: ['admin', 'data_entry'] },
  { name: 'Manage Users', nameHindi: 'उपयोगकर्ता प्रबंधन', href: '/manage-users', icon: CogIcon, roles: ['admin'] },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [language, setLanguage] = React.useState<'en' | 'hi'>('en');

  const handleLogout = () => {
    logout();
  };

  const filteredNavigation = navigation.filter(item => 
    item.roles.includes(user?.role || '')
  );

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
        <div className="text-center">
          <h1 className="text-xl font-bold text-primary-600">लोनी पंचायत</h1>
          <p className="text-xs text-gray-500">Loni Panchayat</p>
        </div>
      </div>

      {/* Language Toggle */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setLanguage('en')}
            className={`flex-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              language === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`flex-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              language === 'hi' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {filteredNavigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              <span className={language === 'hi' ? 'font-hindi' : ''}>
                {language === 'hi' ? item.nameHindi : item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary-700">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role?.replace('_', ' ')}
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5 mr-3" />
          <span className={language === 'hi' ? 'font-hindi' : ''}>
            {language === 'hi' ? 'लॉगआउट' : 'Logout'}
          </span>
        </button>
      </div>
    </div>
  );
};
