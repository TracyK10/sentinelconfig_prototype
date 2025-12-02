import { useState } from 'react';
import { PlayCircle } from 'lucide-react';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import SystemsTable from './components/SystemsTable';
import DriftModal from './components/DriftModal';
import SystemDetailsModal from './components/SystemDetailsModal';
import Toast from './components/Toast';
import SystemsView from './components/SystemsView';
import PoliciesView from './components/PoliciesView';
import SettingsView from './components/SettingsView';

// Initial mock data for systems - 12 systems, 4 with drift
const initialSystems = [
  {
    id: 1,
    name: 'web-server-01',
    hostname: 'web-server-01',
    ip: '10.0.1.10',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 07:23',
    status: 'Compliant',
    lastChecked: '5 minutes ago',
  },
  {
    id: 2,
    name: 'db-node-02',
    hostname: 'db-node-02',
    ip: '10.0.1.20',
    os: 'RHEL 8.5',
    cisProfile: 'CIS Red Hat Enterprise Linux 8 Benchmark v2.0.0',
    lastScan: '2025-12-01 07:15',
    status: 'Drift Detected',
    lastChecked: '12 minutes ago',
  },
  {
    id: 3,
    name: 'cache-redis-01',
    hostname: 'cache-redis-01',
    ip: '10.0.1.30',
    os: 'Debian 11',
    cisProfile: 'CIS Debian Linux 11 Benchmark v1.0.0',
    lastScan: '2025-12-01 07:20',
    status: 'Compliant',
    lastChecked: '8 minutes ago',
  },
  {
    id: 4,
    name: 'api-gateway-01',
    hostname: 'api-gateway-01',
    ip: '10.0.2.10',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 06:45',
    status: 'Drift Detected',
    lastChecked: '50 minutes ago',
  },
  {
    id: 5,
    name: 'worker-node-01',
    hostname: 'worker-node-01',
    ip: '10.0.3.11',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 07:10',
    status: 'Compliant',
    lastChecked: '18 minutes ago',
  },
  {
    id: 6,
    name: 'worker-node-02',
    hostname: 'worker-node-02',
    ip: '10.0.3.12',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 07:12',
    status: 'Compliant',
    lastChecked: '16 minutes ago',
  },
  {
    id: 7,
    name: 'storage-nas-01',
    hostname: 'storage-nas-01',
    ip: '10.0.4.20',
    os: 'RHEL 8.5',
    cisProfile: 'CIS Red Hat Enterprise Linux 8 Benchmark v2.0.0',
    lastScan: '2025-12-01 06:30',
    status: 'Drift Detected',
    lastChecked: '58 minutes ago',
  },
  {
    id: 8,
    name: 'mail-relay-01',
    hostname: 'mail-relay-01',
    ip: '10.0.5.15',
    os: 'Debian 11',
    cisProfile: 'CIS Debian Linux 11 Benchmark v1.0.0',
    lastScan: '2025-12-01 07:18',
    status: 'Compliant',
    lastChecked: '10 minutes ago',
  },
  {
    id: 9,
    name: 'monitor-prometheus-01',
    hostname: 'monitor-prometheus-01',
    ip: '10.0.6.25',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 07:05',
    status: 'Compliant',
    lastChecked: '23 minutes ago',
  },
  {
    id: 10,
    name: 'lb-haproxy-01',
    hostname: 'lb-haproxy-01',
    ip: '10.0.7.30',
    os: 'Ubuntu 22.04 LTS',
    cisProfile: 'CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0',
    lastScan: '2025-12-01 07:22',
    status: 'Compliant',
    lastChecked: '6 minutes ago',
  },
  {
    id: 11,
    name: 'vpn-server-01',
    hostname: 'vpn-server-01',
    ip: '10.0.8.50',
    os: 'RHEL 8.5',
    cisProfile: 'CIS Red Hat Enterprise Linux 8 Benchmark v2.0.0',
    lastScan: '2025-12-01 06:55',
    status: 'Drift Detected',
    lastChecked: '33 minutes ago',
  },
  {
    id: 12,
    name: 'backup-server-01',
    hostname: 'backup-server-01',
    ip: '10.0.9.40',
    os: 'Debian 11',
    cisProfile: 'CIS Debian Linux 11 Benchmark v1.0.0',
    lastScan: '2025-12-01 07:25',
    status: 'Compliant',
    lastChecked: '3 minutes ago',
  },
];

// Initial settings
const initialSettings = {
  scanFrequency: 'daily',
  notificationEmail: 'admin@sentinelconfig.com',
  cloudProviders: {
    aws: true,
    azure: false,
    gcp: true,
  },
};

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Persistent state with localStorage
  const [systems, setSystems] = useLocalStorage('sentinel_systems', initialSystems);
  const [settings, setSettings] = useLocalStorage('sentinel_settings', initialSettings);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState(null);
  const [isSystemDetailsOpen, setIsSystemDetailsOpen] = useState(false);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const handleDriftClick = (systemId) => {
    const system = systems.find((s) => s.id === systemId);
    setSelectedSystem(system);
    setIsModalOpen(true);
  };

  const handleRemediate = () => {
    // Show fixing toast
    setToast({
      visible: true,
      message: 'Fixing configuration...',
      type: 'info',
    });

    // Update system status after a delay and persist to localStorage
    setTimeout(() => {
      setSystems((prevSystems) =>
        prevSystems.map((system) =>
          system.id === selectedSystem.id
            ? { ...system, status: 'Compliant' }
            : system
        )
      );
      
      setToast({
        visible: true,
        message: 'Configuration remediated successfully!',
        type: 'success',
      });
    }, 1500);
  };

  const handleRunBenchmark = () => {
    setIsBenchmarking(true);
    setToast({
      visible: true,
      message: 'Scanning infrastructure...',
      type: 'info',
    });

    // Simulate benchmark completion - update all systems
    setTimeout(() => {
      setSystems((prevSystems) =>
        prevSystems.map((system) => ({
          ...system,
          lastChecked: 'Just now',
          lastScan: new Date().toISOString().slice(0, 16).replace('T', ' '),
        }))
      );
      
      setIsBenchmarking(false);
      setToast({
        visible: true,
        message: 'Benchmark complete. Fleet status updated.',
        type: 'success',
      });
    }, 2000);
  };

  const handleSimulateDrift = () => {
    // Find all compliant systems
    const compliantSystems = systems.filter((s) => s.status === 'Compliant');
    
    if (compliantSystems.length === 0) {
      setToast({
        visible: true,
        message: 'No compliant systems available to drift',
        type: 'info',
      });
      return;
    }

    // Randomly select one compliant system
    const randomIndex = Math.floor(Math.random() * compliantSystems.length);
    const systemToDrift = compliantSystems[randomIndex];

    // Update its status to Drift Detected
    setSystems((prevSystems) =>
      prevSystems.map((system) =>
        system.id === systemToDrift.id
          ? { ...system, status: 'Drift Detected' }
          : system
      )
    );

    setToast({
      visible: true,
      message: `⚠️ Configuration drift injected into ${systemToDrift.name}!`,
      type: 'warning',
    });
  };

  const handleSystemClick = (systemId) => {
    const system = systems.find((s) => s.id === systemId);
    if (system.status === 'Compliant') {
      setSelectedSystem(system);
      setIsSystemDetailsOpen(true);
    } else {
      handleDriftClick(systemId);
    }
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleAddSystem = (newSystem) => {
    // Generate new ID
    const newId = systems.length > 0 ? Math.max(...systems.map(s => s.id)) + 1 : 1;
    
    const systemToAdd = {
      id: newId,
      ...newSystem,
      status: 'Compliant',
      lastChecked: 'Just now',
    };

    setSystems([...systems, systemToAdd]);
    
    setToast({
      visible: true,
      message: `System "${newSystem.name}" added successfully!`,
      type: 'success',
    });
  };

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
  };

  // Render Dashboard View
  const renderDashboard = () => (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Security Posture</h1>
        <div className="flex gap-3">
          <button
            onClick={handleSimulateDrift}
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md hover:shadow-lg"
          >
            ⚠️ Simulate Drift
          </button>
          <button
            onClick={handleRunBenchmark}
            disabled={isBenchmarking}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              isBenchmarking
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
            }`}
          >
            <PlayCircle className="w-5 h-5" />
            {isBenchmarking ? 'Running...' : 'Run New Benchmark'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards systems={systems} />

      {/* Systems Table */}
      <SystemsTable systems={systems} onSystemClick={handleSystemClick} />
    </div>
  );

  // Render current view
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return renderDashboard();
      case 'systems':
        return <SystemsView systems={systems} onAddSystem={handleAddSystem} />;
      case 'policies':
        return <PoliciesView />;
      case 'settings':
        return <SettingsView settings={settings} onSettingsChange={handleSettingsChange} />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-100">
        {renderView()}
      </div>

      {/* Drift Detection Modal */}
      <DriftModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRemediate={handleRemediate}
        systemName={selectedSystem?.name}
      />

      {/* System Details Modal (for compliant systems) */}
      <SystemDetailsModal
        isOpen={isSystemDetailsOpen}
        onClose={() => setIsSystemDetailsOpen(false)}
        system={selectedSystem}
      />

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
}

export default App;
