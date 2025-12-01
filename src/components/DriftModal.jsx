import { X } from 'lucide-react';

const DriftModal = ({ isOpen, onClose, onRemediate, systemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Audit Report</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">System</p>
            <p className="text-lg font-semibold text-gray-900">{systemName}</p>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Failed Control</p>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-900 font-medium">
                CIS 5.2.10 Ensure SSH root login is disabled
              </p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-3">Configuration Diff</p>
            <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-green-400">+</span>
                <span className="text-gray-300">Expected:</span>
                <span className="text-green-400">PermitRootLogin no</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-400">-</span>
                <span className="text-gray-300">Actual:</span>
                <span className="text-red-400">PermitRootLogin yes</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">Recommendation:</span> Disable SSH
              root login to prevent direct root access and enforce the use of
              sudo for administrative tasks.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onRemediate();
              onClose();
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Remediate
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriftModal;
