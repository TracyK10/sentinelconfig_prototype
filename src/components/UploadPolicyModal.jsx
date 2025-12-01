import { useState } from 'react';
import { X, Upload } from 'lucide-react';

const UploadPolicyModal = ({ isOpen, onClose, onUploadPolicy }) => {
  const [formData, setFormData] = useState({
    policyName: '',
    description: '',
    fileName: '',
    fileContent: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsLoading(true);
      
      // Read file content
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        
        // Auto-populate policy name from filename
        // Remove .rego extension and convert underscores to spaces, capitalize
        const nameFromFile = file.name
          .replace('.rego', '')
          .split('_')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        setFormData({
          ...formData,
          fileName: file.name,
          fileContent: content,
          policyName: formData.policyName || `CIS ${nameFromFile}`,
        });
        setIsLoading(false);
      };
      
      reader.onerror = () => {
        setIsLoading(false);
        alert('Error reading file');
      };
      
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fileContent) {
      alert('Please select a .rego file');
      return;
    }

   setIsLoading(true);

    // Simulate parsing delay
    setTimeout(() => {
      // Extract package name from Rego code
      const packageMatch = formData.fileContent.match(/package\s+([\w.]+)/);
      const packageName = packageMatch ? packageMatch[1] : 'custom';

      // Create new policy object
      const newPolicy = {
        id: Date.now(),
        name: formData.policyName,
        description: formData.description,
        controls: ['Custom'],
        status: 'Active',
        code: formData.fileContent,
        package: packageName,
      };

      // Call the callback with new policy
      onUploadPolicy(newPolicy);

      // Reset form
      setFormData({ policyName: '', description: '', fileName: '', fileContent: '' });
      setIsLoading(false);
      onClose();
    }, 1500); // Simulate parsing time
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Upload New Policy</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Policy File (.rego) *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition-colors">
                <input
                  type="file"
                  accept=".rego"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  disabled={isLoading}
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">
                    {formData.fileName || 'Click to select .rego file'}
                  </span>
                  {formData.fileName && (
                    <span className="text-xs text-green-600 mt-1">
                      ✓ File loaded
                    </span>
                  )}
                </label>
              </div>
            </div>

            {/* Policy Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Policy Name *
              </label>
              <input
                type="text"
                value={formData.policyName}
                onChange={(e) =>
                  setFormData({ ...formData, policyName: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., CIS 5.2 SSH Server"
                required
                disabled={isLoading}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Enforces CIS Level 1 SSH hardening"
                rows="3"
                required
                disabled={isLoading}
              />
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                <span className="text-sm text-blue-700">
                  {formData.fileContent ? 'Parsing Rego policy...' : 'Loading file...'}
                </span>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={isLoading || !formData.fileContent}
            >
              {isLoading ? 'Uploading...' : 'Upload Policy'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadPolicyModal;
