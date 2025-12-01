import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import AddSystemModal from './AddSystemModal';

const SystemsView = ({ systems: propSystems = [], onAddSystem }) => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Expanded systems data with full details
  const expandedSystems = propSystems.map(system => {
    // If system has full details already, return it
    if (system.hostname) return system;
    
    // Otherwise, create expanded data for dashboard systems
    const osMap = {
      'web-server-01': { os: 'Ubuntu 22.04 LTS', ip: '10.0.1.10', cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0', lastScan: '2025-12-01 07:23' },
      'db-node-02': { os: 'RHEL 8.5', ip: '10.0.1.20', cisProfile: 'CIS Red Hat Enterprise Linux 8 Benchmark v2.0.0', lastScan: '2025-12-01 07:15' },
      'cache-redis-01': { os: 'Debian 11', ip: '10.0.1.30', cisProfile: 'CIS Debian Linux 11 Benchmark v1.0.0', lastScan: '2025-12-01 07:20' },
    };
    
    const details = system.name ? osMap[system.name] || { os: 'Unknown', ip: '0.0.0.0', cisProfile: 'Unknown', lastScan: 'Never' } : {};
    
    return {
      ...system,
      hostname: system.name,
      ...details,
    };
  });

  const filteredSystems = expandedSystems.filter((system) => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'compliant') return system.status === 'Compliant';
    if (filterStatus === 'drifted') return system.status === 'Drift Detected';
    return true;
  });

  const getStatusBadge = (status) => {
    if (status === 'Compliant') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
          Compliant
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
          Drift Detected
        </span>
      );
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Systems</h1>
          <p className="text-gray-600 mt-2">
            Manage and monitor all infrastructure systems
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add System
        </button>
      </div>

      {/* Filter and Stats */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <label className="text-sm font-medium text-gray-700">Filter:</label>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Systems</option>
              <option value="compliant">Compliant Only</option>
              <option value="drifted">Drift Detected Only</option>
            </select>
          </div>
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold">{filteredSystems.length}</span> of{' '}
            <span className="font-semibold">{expandedSystems.length}</span> systems
          </div>
        </div>
      </div>

      {/* Systems Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hostname
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  OS Version
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CIS Profile
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Scan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSystems.map((system) => (
                <tr key={system.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {system.hostname}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{system.ip}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{system.os}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-700 max-w-xs truncate">
                      {system.cisProfile}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{system.lastScan}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(system.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add System Modal */}
      <AddSystemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddSystem={onAddSystem}
      />
    </div>
  );
};

export default SystemsView;
