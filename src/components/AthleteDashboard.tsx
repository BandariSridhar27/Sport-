import React from 'react';
import { 
  TrendingUp, Target, Calendar, Award, AlertTriangle, 
  Activity, Zap, Users, Trophy, BarChart3, Clock,
  Star, ArrowUp, ArrowDown, Timer, Heart
} from 'lucide-react';

const AthleteDashboard: React.FC = () => {
  const performanceData = [
    { metric: 'Speed (km/h)', value: 28.5, change: +2.3, trend: 'up' },
    { metric: 'Endurance Score', value: 87, change: +5, trend: 'up' },
    { metric: 'Strength Index', value: 92, change: -1, trend: 'down' },
    { metric: 'Agility Rating', value: 85, change: +3, trend: 'up' }
  ];

  const recentActivities = [
    { date: '2025-01-08', activity: 'Sprint Training', duration: '45 min', intensity: 'High' },
    { date: '2025-01-07', activity: 'Strength Training', duration: '60 min', intensity: 'Medium' },
    { date: '2025-01-06', activity: 'Recovery Session', duration: '30 min', intensity: 'Low' },
    { date: '2025-01-05', activity: 'Technical Drills', duration: '90 min', intensity: 'High' }
  ];

  const upcomingEvents = [
    { date: '2025-01-15', event: 'Regional Championship', type: 'Competition', priority: 'high' },
    { date: '2025-01-20', event: 'Fitness Assessment', type: 'Assessment', priority: 'medium' },
    { date: '2025-01-25', event: 'Team Training Camp', type: 'Training', priority: 'low' }
  ];

  const achievements = [
    { title: 'Speed Demon', description: 'Achieved personal best in 100m sprint', date: '2025-01-01' },
    { title: 'Consistency King', description: '30 days of continuous training', date: '2024-12-28' },
    { title: 'Strength Builder', description: 'Increased max lift by 15%', date: '2024-12-20' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Athlete Dashboard</h1>
          <p className="text-gray-600">Track your progress, monitor performance, and achieve your goals</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {performanceData.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Activity className="h-5 w-5 text-blue-600" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  item.trend === 'up' ? 'text-green-600' : 'text-red-500'
                }`}>
                  {item.trend === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                  <span>{Math.abs(item.change)}</span>
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{item.value}</div>
              <div className="text-sm text-gray-600">{item.metric}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Performance Chart */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Performance Trends</h2>
                <BarChart3 className="h-5 w-5 text-gray-400" />
              </div>
              <div className="h-64 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Performance visualization chart</p>
                  <p className="text-sm text-gray-500 mt-1">Interactive charts coming soon</p>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Activity className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{activity.activity}</div>
                      <div className="text-sm text-gray-600">{activity.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{activity.duration}</div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        activity.intensity === 'High' ? 'bg-red-100 text-red-700' :
                        activity.intensity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {activity.intensity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Goals & Targets */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Goals & Targets</h2>
                <Target className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">100m Sprint Time</span>
                    <span className="text-gray-900">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Weekly Training Hours</span>
                    <span className="text-gray-900">70%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Strength Targets</span>
                    <span className="text-gray-900">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
                <Clock className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      event.priority === 'high' ? 'bg-red-500' :
                      event.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{event.event}</div>
                      <div className="text-sm text-gray-600">{event.date}</div>
                    </div>
                    <div className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                      {event.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Achievements</h2>
                <Award className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Trophy className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{achievement.title}</div>
                      <div className="text-sm text-gray-600 mb-1">{achievement.description}</div>
                      <div className="text-xs text-gray-500">{achievement.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Health Alert */}
            <div className="bg-gradient-to-r from-orange-100 to-red-100 p-6 rounded-xl border border-orange-200">
              <div className="flex items-center space-x-3 mb-3">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <h3 className="font-semibold text-orange-900">Injury Prevention Alert</h3>
              </div>
              <p className="text-sm text-orange-800 mb-3">
                Your training intensity has increased 15% this week. Consider adding recovery sessions to prevent overtraining.
              </p>
              <button className="text-xs bg-orange-600 text-white px-3 py-1 rounded-full hover:bg-orange-700 transition-colors">
                View Recommendations
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteDashboard;