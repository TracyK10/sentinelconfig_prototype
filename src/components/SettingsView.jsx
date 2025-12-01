import { Save, Clock, Mail, Cloud } from 'lucide-react';
import Toast from './Toast';
import { useState } from 'react';

const SettingsView = ({ settings, onSettingsChange }) => {
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const handleSave = (e) => {
    e.preventDefault();
    
    // Persist settings through callback
    onSettingsChange(settings);
    
    // Show success toast
    setToast({
      visible: true,
      message: 'Settings saved successfully!',
      type: 'success',
    });
  };

  const handleCloudProviderToggle = (provider) => {
    onSettingsChange({
      ...settings,
      cloudProviders: {
        ...settings.cloudProviders,
        [provider]: !settings.cloudProviders[provider],
      },
    });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">
          Configure system preferences and scanning options
        </p>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Scan Frequency */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Scan Frequency
                </h3>
                <p className="text-sm text-gray-600">
                  How often should systems be scanned for compliance
                </p>
              </div>
            </div>
            <select
              value={settings.scanFrequency}
              onChange={(e) =>
                onSettingsChange({ ...settings, scanFrequency: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          {/* Notification Email */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Mail className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Notification Email
                </h3>
                <p className="text-sm text-gray-600">
                  Email address for compliance alerts and reports
                </p>
              </div>
            </div>
            <input
              type="email"
              value={settings.notificationEmail}
              onChange={(e) =>
                onSettingsChange({ ...settings, notificationEmail: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="admin@example.com"
              required
            />
          </div>

          {/* Cloud Provider Integration */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Cloud className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Cloud Provider Integration
                </h3>
                <p className="text-sm text-gray-600">
                  Enable scanning for cloud-based infrastructure
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* AWS Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center">
                    <span className="text-lg font-bold text-orange-600">AWS</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Amazon Web Services</p>
                    <p className="text-sm text-gray-500">EC2, RDS, S3 scanning</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCloudProviderToggle('aws')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.cloudProviders.aws ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.cloudProviders.aws ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Azure Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">Azure</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Microsoft Azure</p>
                    <p className="text-sm text-gray-500">VMs, Storage, SQL scanning</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCloudProviderToggle('azure')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.cloudProviders.azure ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.cloudProviders.azure ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* GCP Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center">
                    <span className="text-sm font-bold text-red-600">GCP</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Google Cloud Platform</p>
                    <p className="text-sm text-gray-500">Compute, Storage scanning</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCloudProviderToggle('gcp')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.cloudProviders.gcp ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.cloudProviders.gcp ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center justify-end pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
};

export default SettingsView;
