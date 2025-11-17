import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { name: 'Total Patients', value: '1,234', change: '+12%', changeType: 'increase' },
    { name: 'Total Doctors', value: '45', change: '+5%', changeType: 'increase' },
    { name: 'Appointments Today', value: '67', change: '-2%', changeType: 'decrease' },
    { name: 'Revenue', value: '$12,456', change: '+8%', changeType: 'increase' },
  ];

  const recentActivities = [
    { id: 1, action: 'New patient registered', user: 'John Doe', time: '2 min ago' },
    { id: 2, action: 'Appointment scheduled', user: 'Dr. Smith', time: '5 min ago' },
    { id: 3, action: 'Prescription created', user: 'Dr. Johnson', time: '10 min ago' },
    { id: 4, action: 'User account created', user: 'Admin', time: '15 min ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, Administrator</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <div className={`mt-2 text-sm ${
              stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">👥</div>
                <div className="text-sm font-medium">Manage Users</div>
              </button>
              <button className="bg-green-100 hover:bg-green-200 text-green-700 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="text-sm font-medium">Reports</div>
              </button>
              <button className="bg-purple-100 hover:bg-purple-200 text-purple-700 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">⚙️</div>
                <div className="text-sm font-medium">Settings</div>
              </button>
              <button className="bg-orange-100 hover:bg-orange-200 text-orange-700 p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">🔔</div>
                <div className="text-sm font-medium">Notifications</div>
              </button>
            </div>
          </div>

          {/* System Overview */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">System Status</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Operational</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Database</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Connected</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Server Load</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Users</span>
                <span className="text-gray-900 font-semibold">23</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">by {activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Pending Approvals</span>
                <span className="text-orange-600 font-semibold">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Unread Messages</span>
                <span className="text-blue-600 font-semibold">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">System Alerts</span>
                <span className="text-red-600 font-semibold">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;