import { useState } from 'react';
import { PlayCircle } from 'lucide-react';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import SystemsTable from './components/SystemsTable';
import DriftModal from './components/DriftModal';
import Toast from './components/Toast';
import SystemsView from './components/SystemsView';
import PoliciesView from './components/PoliciesView';
import SettingsView from './components/SettingsView';

// Initial mock data for systems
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
      message: 'Provisioning via Terraform...',
      type: 'info',
    });

    // Simulate benchmark completion
    setTimeout(() => {
      setIsBenchmarking(false);
      setToast({
        visible: true,
        message: 'Benchmark completed successfully!',
        type: 'success',
      });
    }, 3000);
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

      {/* Stats Cards */}
      <StatsCards systems={systems} />

      {/* Systems Table */}
      <SystemsTable systems={systems} onDriftClick={handleDriftClick} />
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
