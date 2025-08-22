import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { PhotoIcon, XMarkIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { HouseFormData } from '../types';

interface HouseRegistrationFormProps {
  onSubmit: (data: HouseFormData) => void;
  initialData?: Partial<HouseFormData>;
  isLoading?: boolean;
}

export const HouseRegistrationForm: React.FC<HouseRegistrationFormProps> = ({
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<HouseFormData>({
    houseNumber: initialData?.houseNumber || '',
    year: initialData?.year || new Date().getFullYear(),
    ownerName: initialData?.ownerName || '',
    aadhaarNumber: initialData?.aadhaarNumber || '',
    address: initialData?.address || '',
    landTax: initialData?.landTax || 0,
    lightingTax: initialData?.lightingTax || 0,
    waterTax: initialData?.waterTax || 0,
    otherTaxes: initialData?.otherTaxes || 0,
    notes: initialData?.notes || '',
    photos: initialData?.photos || [],
  });

  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 10,
    maxSize: 5 * 1024 * 1024, // 5MB
    onDrop: (acceptedFiles) => {
      setUploadedFiles(prev => [...prev, ...acceptedFiles]);
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...acceptedFiles]
      }));
    }
  });

  const handleInputChange = (field: keyof HouseFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const calculateTotal = () => {
    return formData.landTax + formData.lightingTax + formData.waterTax + formData.otherTaxes;
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const translations = {
    en: {
      title: 'Register New House / User',
      subtitle: 'लोनी ग्राम पंचायत - नया घर पंजीकरण',
      houseNumber: 'House Number',
      houseNumberHindi: 'घर संख्या',
      year: 'Year',
      yearHindi: 'वर्ष',
      ownerName: 'Owner Name',
      ownerNameHindi: 'मालिक का नाम',
      aadhaarNumber: 'Aadhaar Number',
      aadhaarNumberHindi: 'आधार संख्या',
      address: 'Address',
      addressHindi: 'पता',
      landTax: 'Land Tax',
      landTaxHindi: 'भूमि कर',
      lightingTax: 'Lighting Tax',
      lightingTaxHindi: 'प्रकाश कर',
      waterTax: 'Water Tax',
      waterTaxHindi: 'जल कर',
      otherTaxes: 'Other Taxes',
      otherTaxesHindi: 'अन्य कर',
      totalAmount: 'Total Amount',
      totalAmountHindi: 'कुल राशि',
      notes: 'Notes',
      notesHindi: 'टिप्पणियां',
      photos: 'Upload Photos/Documents',
      photosHindi: 'फोटो/दस्तावेज अपलोड करें',
      submit: 'Register House',
      submitHindi: 'घर पंजीकृत करें',
      cancel: 'Cancel',
      cancelHindi: 'रद्द करें',
      dragDrop: 'Drag & drop files here, or click to select',
      dragDropHindi: 'फाइलें यहां खींचें और छोड़ें, या चुनने के लिए क्लिक करें',
      removeFile: 'Remove',
      removeFileHindi: 'हटाएं'
    },
    hi: {
      title: 'नया घर / उपयोगकर्ता पंजीकृत करें',
      subtitle: 'लोनी ग्राम पंचायत - नया घर पंजीकरण',
      houseNumber: 'घर संख्या',
      houseNumberHindi: 'House Number',
      year: 'वर्ष',
      yearHindi: 'Year',
      ownerName: 'मालिक का नाम',
      ownerNameHindi: 'Owner Name',
      aadhaarNumber: 'आधार संख्या',
      aadhaarNumberHindi: 'Aadhaar Number',
      address: 'पता',
      addressHindi: 'Address',
      landTax: 'भूमि कर',
      landTaxHindi: 'Land Tax',
      lightingTax: 'प्रकाश कर',
      lightingTaxHindi: 'Lighting Tax',
      waterTax: 'जल कर',
      waterTaxHindi: 'Water Tax',
      otherTaxes: 'अन्य कर',
      otherTaxesHindi: 'Other Taxes',
      totalAmount: 'कुल राशि',
      totalAmountHindi: 'Total Amount',
      notes: 'टिप्पणियां',
      notesHindi: 'Notes',
      photos: 'फोटो/दस्तावेज अपलोड करें',
      photosHindi: 'Upload Photos/Documents',
      submit: 'घर पंजीकृत करें',
      submitHindi: 'Register House',
      cancel: 'रद्द करें',
      cancelHindi: 'Cancel',
      dragDrop: 'फाइलें यहां खींचें और छोड़ें, या चुनने के लिए क्लिक करें',
      dragDropHindi: 'Drag & drop files here, or click to select',
      removeFile: 'हटाएं',
      removeFileHindi: 'Remove'
    }
  };

  const t = translations[language];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Language Toggle */}
      <div className="flex justify-end mb-6">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              language === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              language === 'hi' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Form Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-lg text-gray-600">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <DocumentTextIcon className="h-6 w-6 mr-2" />
            Basic Information / मूल जानकारी
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">
                {t.houseNumber} / {t.houseNumberHindi}
              </label>
              <input
                type="text"
                value={formData.houseNumber}
                onChange={(e) => handleInputChange('houseNumber', e.target.value)}
                className="form-input"
                required
                placeholder="Enter house number"
              />
            </div>

            <div>
              <label className="form-label">
                {t.year} / {t.yearHindi}
              </label>
              <input
                type="number"
                value={formData.year}
                onChange={(e) => handleInputChange('year', parseInt(e.target.value))}
                className="form-input"
                required
                min={2020}
                max={2030}
              />
            </div>

            <div>
              <label className="form-label">
                {t.ownerName} / {t.ownerNameHindi}
              </label>
              <input
                type="text"
                value={formData.ownerName}
                onChange={(e) => handleInputChange('ownerName', e.target.value)}
                className="form-input"
                required
                placeholder="Enter owner name"
              />
            </div>

            <div>
              <label className="form-label">
                {t.aadhaarNumber} / {t.aadhaarNumberHindi}
              </label>
              <input
                type="text"
                value={formData.aadhaarNumber}
                onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
                className="form-input"
                required
                pattern="[0-9]{4}-[0-9]{4}-[0-9]{4}"
                placeholder="XXXX-XXXX-XXXX"
                maxLength={14}
              />
            </div>

            <div className="md:col-span-2">
              <label className="form-label">
                {t.address} / {t.addressHindi}
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="form-input"
                rows={3}
                required
                placeholder="Enter complete address"
              />
            </div>
          </div>
        </div>

        {/* Tax Details */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tax Details / कर विवरण</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">
                {t.landTax} / {t.landTaxHindi}
              </label>
              <input
                type="number"
                value={formData.landTax}
                onChange={(e) => handleInputChange('landTax', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="form-label">
                {t.lightingTax} / {t.lightingTaxHindi}
              </label>
              <input
                type="number"
                value={formData.lightingTax}
                onChange={(e) => handleInputChange('lightingTax', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="form-label">
                {t.waterTax} / {t.waterTaxHindi}
              </label>
              <input
                type="number"
                value={formData.waterTax}
                onChange={(e) => handleInputChange('waterTax', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="form-label">
                {t.otherTaxes} / {t.otherTaxesHindi}
              </label>
              <input
                type="number"
                value={formData.otherTaxes}
                onChange={(e) => handleInputChange('otherTaxes', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Total Amount Display */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">
                {t.totalAmount} / {t.totalAmountHindi}:
              </span>
              <span className="text-2xl font-bold text-blue-600">
                ₹{calculateTotal().toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <label className="form-label">
            {t.notes} / {t.notesHindi}
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            className="form-input"
            rows={4}
            placeholder="Any additional notes or comments..."
          />
        </div>

        {/* Photo Upload */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <PhotoIcon className="h-6 w-6 mr-2" />
            {t.photos} / {t.photosHindi}
          </h2>
          
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg text-gray-600 mb-2">{t.dragDrop}</p>
            <p className="text-sm text-gray-500">
              Supported formats: JPG, PNG, GIF, PDF (Max 5MB each)
            </p>
          </div>

          {/* Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Uploaded Files:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="relative border rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="ml-2 p-1 text-red-500 hover:text-red-700"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => window.history.back()}
          >
            {t.cancel} / {t.cancelHindi}
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              `${t.submit} / ${t.submitHindi}`
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
