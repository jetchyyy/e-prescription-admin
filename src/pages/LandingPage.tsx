// LandingPage.tsx
import { LayoutDashboard, Shield, LogIn } from 'lucide-react';
import { Sidebar } from '../components/navigation/Sidebar';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 ml-0 lg:ml-0">
        <div className="max-w-7xl mx-auto mt-16 lg:mt-0">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              User Management Dashboard
            </h2>
            <p className="text-gray-600">Manage and monitor all users in your system.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <LayoutDashboard className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm font-semibold text-green-600">+12%</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">2,543</h3>
              <p className="text-sm text-gray-600">Total Users</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-sm font-semibold text-green-600">+8%</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">1,234</h3>
              <p className="text-sm text-gray-600">Active Sessions</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <LogIn className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-sm font-semibold text-red-600">-3%</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">892</h3>
              <p className="text-sm text-gray-600">New Sign-ups</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-semibold">{item}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">User Activity {item}</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};