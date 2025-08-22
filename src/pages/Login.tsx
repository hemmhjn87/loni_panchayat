import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(language === 'en' ? 'Invalid email or password' : 'अमान्य ईमेल या पासवर्ड');
    } finally {
      setIsLoading(false);
    }
  };

  const translations = {
    en: {
      title: 'Welcome to Loni Panchayat',
      subtitle: 'Tax Management System',
      email: 'Email Address',
      password: 'Password',
      login: 'Login',
      loading: 'Logging in...',
      error: 'Invalid email or password',
      switchLanguage: 'हिंदी में देखें'
    },
    hi: {
      title: 'लोनी पंचायत में आपका स्वागत है',
      subtitle: 'कर प्रबंधन प्रणाली',
      email: 'ईमेल पता',
      password: 'पासवर्ड',
      login: 'लॉगिन',
      loading: 'लॉगिन हो रहा है...',
      error: 'अमान्य ईमेल या पासवर्ड',
      switchLanguage: 'View in English'
    }
  };

  const t = translations[language];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Language Toggle */}
        <div className="text-right">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="text-sm text-primary-600 hover:text-primary-500 transition-colors"
          >
            {t.switchLanguage}
          </button>
        </div>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">LP</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900 font-hindi">
            {t.title}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {t.subtitle}
          </p>
        </div>

        {/* Login Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="form-label font-hindi">
                {t.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder={language === 'en' ? 'Enter your email' : 'अपना ईमेल दर्ज करें'}
              />
            </div>

            <div>
              <label htmlFor="password" className="form-label font-hindi">
                {t.password}
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input pr-10"
                  placeholder={language === 'en' ? 'Enter your password' : 'अपना पासवर्ड दर्ज करें'}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-sm text-red-600 font-hindi">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed font-hindi"
          >
            {isLoading ? t.loading : t.login}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            {language === 'en' 
              ? 'Official Tax Management System of Loni Gram Panchayat'
              : 'लोनी ग्राम पंचायत की आधिकारिक कर प्रबंधन प्रणाली'
            }
          </p>
        </div>
      </div>
    </div>
  );
};
