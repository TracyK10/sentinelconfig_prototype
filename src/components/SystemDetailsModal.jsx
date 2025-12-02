import { X, CheckCircle2, Shield } from 'lucide-react';

const SystemDetailsModal = ({ isOpen, onClose, system }) => {
  if (!isOpen || !system) return null;

  // Sample passing controls for compliant systems
  const passingControls = [
    { id: '5.2.2', name: 'SSH Protocol 2', status: 'PASS' },
    { id: '5.2.10', name: 'SSH Root Login Disabled', status: 'PASS' },
    { id: '1.1.1', name: 'Cramfs Filesystem Disabled', status: 'PASS' },
    { id: '3.1.1', name: 'IP Forwarding Disabled', status: 'PASS' },
    { id: '4.1.1', name: 'Auditd Service Enabled', status: 'PASS' },
    { id: '5.3.1', name: 'Password Complexity Enabled', status: 'PASS' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-7 h-7 text-white" />
            <div>
              <h2 className="text-2xl font-bold text-white">System Details</h2>
              <p className="text-green-100 text-sm">{system.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* System Information */}
          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">IP Address</p>
                <p className="font-medium text-gray-900">{system.ip}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Operating System</p>
                <p className="font-medium text-gray-900">{system.os}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">CIS Profile</p>
                <p className="font-medium text-gray-900 text-sm">{system.cisProfile}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Last Scan</p>
                <p className="font-medium text-gray-900">{system.lastScan}</p>
              </div>
            </div>
          </div>

          {/* Compliance Status */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Compliance Status</h3>
              <span className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                All Checks Passed
              </span>
            </div>
          </div>

          {/* Passing Controls */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900">CIS Controls ({passingControls.length})</h4>
            </div>
            <div className="divide-y divide-gray-200">
              {passingControls.map((control) => (
                <div key={control.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">{control.name}</p>
                        <p className="text-sm text-gray-600">CIS Control {control.id}</p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                      {control.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Note */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900 mb-1">Secure Baseline Active</p>
                <p className="text-sm text-blue-700">
                  This system is fully compliant with the {system.cisProfile}. No action required.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemDetailsModal;
