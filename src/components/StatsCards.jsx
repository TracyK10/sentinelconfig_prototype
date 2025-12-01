import { CheckCircle, AlertTriangle, Clock } from 'lucide-react';

const StatsCards = ({ systems = [] }) => {
  // Calculate stats from systems data
  const driftCount = systems.filter(s => s.status === 'Drift Detected').length;
  const compliantCount = systems.filter(s => s.status === 'Compliant').length;
  const complianceScore = systems.length > 0 
    ? Math.round((compliantCount / systems.length) * 100) 
    : 100;

  const stats = [
    {
      title: 'Compliance Score',
      value: `${complianceScore}%`,
      icon: CheckCircle,
      valueColor: 'text-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      title: 'Active Drifts',
      value: driftCount.toString(),
      icon: AlertTriangle,
      valueColor: driftCount > 0 ? 'text-red-600 font-bold' : 'text-green-600',
      bgColor: driftCount > 0 ? 'bg-red-50' : 'bg-green-50',
      iconColor: driftCount > 0 ? 'text-red-600' : 'text-green-600',
    },
    {
      title: 'Last Audit',
      value: '12m ago',
      icon: Clock,
      valueColor: 'text-gray-700',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2">{stat.title}</p>
              <p className={`text-3xl font-bold ${stat.valueColor}`}>
                {stat.value}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
