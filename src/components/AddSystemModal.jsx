import { useState } from 'react';
import { X } from 'lucide-react';

const AddSystemModal = ({ isOpen, onClose, onAddSystem }) => {
  const [formData, setFormData] = useState({
    hostname: '',
    ip: '',
    os: 'Ubuntu 22.04 LTS',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create full system object
    const osProfileMap = {
      'Ubuntu 22.04 LTS': 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
      'Ubuntu 20.04 LTS': 'CIS Ubuntu Linux 20.04 LTS Benchmark v1.1.0',
      'Red Hat Enterprise Linux 8': 'CIS Red Hat Enterprise Linux 8 Benchmark v2.0.0',
      'Debian 11': 'CIS Debian Linux 11 Benchmark v1.0.0',
      'CentOS 8': 'CIS CentOS Linux 8 Benchmark v2.0.0',
    };

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newSystem = {
      name: formData.hostname,
      hostname: formData.hostname,
      ip: formData.ip,
      os: formData.os,
      cisProfile: osProfileMap[formData.os] || 'CIS Benchmark',
      lastScan: timestamp,
    };

    // Call the callback
    onAddSystem(newSystem);
    
    // Reset form
    setFormData({ hostname: '', ip: '', os: 'Ubuntu 22.04 LTS' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Add New System</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Hostname */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hostname
              </label>
              <input
                type="text"
                value={formData.hostname}
                onChange={(e) =>
                  setFormData({ ...formData, hostname: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., web-server-01"
                required
              />
            </div>

            {/* IP Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                IP Address
              </label>
              <input
                type="text"
                value={formData.ip}
                onChange={(e) =>
                  setFormData({ ...formData, ip: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 10.0.1.50"
                required
                pattern="^(\d{1,3}\.){3}\d{1,3}$"
              />
            </div>

            {/* OS */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Operating System
              </label>
              <select
                value={formData.os}
                onChange={(e) =>
                  setFormData({ ...formData, os: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Ubuntu 22.04 LTS">Ubuntu 22.04 LTS</option>
                <option value="Ubuntu 20.04 LTS">Ubuntu 20.04 LTS</option>
                <option value="Red Hat Enterprise Linux 8">Red Hat Enterprise Linux 8</option>
                <option value="Debian 11">Debian 11</option>
                <option value="CentOS 8">CentOS 8</option>
              </select>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add System
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSystemModal;
