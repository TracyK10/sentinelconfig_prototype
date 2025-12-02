import { Shield, LayoutDashboard, Server, ShieldCheck, Settings } from 'lucide-react';

const Sidebar = ({ currentView, onNavigate }) => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'Systems', icon: Server, view: 'systems' },
    { name: 'Policies (OPA)', icon: ShieldCheck, view: 'policies' },
    { name: 'Settings', icon: Settings, view: 'settings' },
  ];

  return (
    <div className="w-64 bg-blue-900 text-white h-screen flex flex-col">
      {/* App Header - Clickable Logo */}
      <div className="p-6 border-b border-blue-800">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity w-full"
        >
          <Shield className="w-8 h-8" />
          <h1 className="text-xl font-bold">SentinelConfig</h1>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => onNavigate(item.view)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === item.view
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-200 hover:bg-blue-800/50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
