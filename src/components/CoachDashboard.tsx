import React from 'react';
import { 
  Users, TrendingUp, AlertCircle, Calendar, Award, 
  Activity, BarChart3, Target, Clock, UserCheck,
  Brain, Zap, Shield, Eye, Settings, Bell
} from 'lucide-react';

const CoachDashboard: React.FC = () => {
  const teamStats = [
    { label: 'Active Athletes', value: 24, change: '+3', icon: Users, color: 'blue' },
    { label: 'Avg Performance', value: '87%', change: '+5%', icon: TrendingUp, color: 'green' },
    { label: 'Injury Alerts', value: 2, change: '-1', icon: AlertCircle, color: 'orange' },
    { label: 'Training Sessions', value: 156, change: '+12', icon: Activity, color: 'purple' }
  ];

  const athletes = [
    { 
      name: 'Rahul Sharma', 
      sport: 'Sprint', 
      performance: 92, 
      status: 'excellent', 
      lastActivity: '2 hours ago',
      riskLevel: 'low',
      improvement: '+8%'
    },
    { 
      name: 'Priya Patel', 
      sport: 'Long Jump', 
      performance: 88, 
      status: 'good', 
      lastActivity: '5 hours ago',
      riskLevel: 'medium',
      improvement: '+3%'
    },
    { 
      name: 'Arjun Kumar', 
      sport: 'Wrestling', 
      performance: 85, 
      status: 'good', 
      lastActivity: '1 day ago',
      riskLevel: 'low',
      improvement: '+12%'
    },
    { 
      name: 'Sneha Reddy', 
      sport: 'Swimming', 
      performance: 79, 
      status: 'improving', 
      lastActivity: '3 hours ago',
      riskLevel: 'high',
      improvement: '-2%'
    }
  ];

  const injuryAlerts = [
    {
      athlete: 'Sneha Reddy',
      type: 'Overtraining Risk',
      severity: 'high',
      description: 'Training load increased 25% without adequate recovery',
      recommendation: 'Reduce intensity by 20% and add recovery sessions'
    },
    {
      athlete: 'Vikram Singh',
      type: 'Movement Pattern',
      severity: 'medium',
      description: 'Irregular running gait detected in last 3 sessions',
      recommendation: 'Schedule biomechanical assessment'
    }
  ];

  const upcomingEvents = [
    { date: '2025-01-12', event: 'Team Assessment', athletes: 8, type: 'evaluation' },
    { date: '2025-01-18', event: 'Regional Trials', athletes: 5, type: 'competition' },
    { date: '2025-01-22', event: 'Training Camp', athletes: 15, type: 'training' }
  ];

  const performanceInsights = [
    {
      title: 'Weekly Performance Trend',
      insight: 'Team average improved by 5.2% this week',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Training Load Analysis',
      insight: '3 athletes approaching optimal training threshold',
      icon: Brain,
      color: 'blue'
    },
    {
      title: 'Recovery Patterns',
      insight: 'Sleep quality correlation: 89% with performance',
      icon: Shield,
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Coach Dashboard</h1>
            <p className="text-gray-600">Monitor athlete performance, track progress, and manage training programs</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {teamStats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${
                  stat.color === 'blue' ? 'bg-blue-100' :
                  stat.color === 'green' ? 'bg-green-100' :
                  stat.color === 'orange' ? 'bg-orange-100' : 'bg-purple-100'
                }`}>
                  <stat.icon className={`h-5 w-5 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'orange' ? 'text-orange-600' : 'text-purple-600'
                  }`} />
                </div>
                <div className="text-sm text-green-600 font-medium">{stat.change}</div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Athlete Performance Overview */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Athlete Performance</h2>
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Live Monitoring</span>
                </div>
              </div>
              <div className="space-y-4">
                {athletes.map((athlete, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {athlete.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">{athlete.name}</span>
                        <span className="text-sm text-gray-500">• {athlete.sport}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Performance: {athlete.performance}%</span>
                        <span>Last active: {athlete.lastActivity}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          athlete.improvement.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {athlete.improvement}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${
                        athlete.riskLevel === 'low' ? 'bg-green-500' :
                        athlete.riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <div className="text-right">
                        <div className={`text-sm font-medium ${
                          athlete.status === 'excellent' ? 'text-green-600' :
                          athlete.status === 'good' ? 'text-blue-600' : 'text-orange-600'
                        }`}>
                          {athlete.status.charAt(0).toUpperCase() + athlete.status.slice(1)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Analytics */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Team Analytics</h2>
                <BarChart3 className="h-5 w-5 text-gray-400" />
              </div>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {performanceInsights.map((insight, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg">
                    <div className={`p-2 rounded-lg w-fit mb-2 ${
                      insight.color === 'green' ? 'bg-green-100' :
                      insight.color === 'blue' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      <insight.icon className={`h-4 w-4 ${
                        insight.color === 'green' ? 'text-green-600' :
                        insight.color === 'blue' ? 'text-blue-600' : 'text-purple-600'
                      }`} />
                    </div>
                    <div className="text-sm font-medium text-gray-900 mb-1">{insight.title}</div>
                    <div className="text-xs text-gray-600">{insight.insight}</div>
                  </div>
                ))}
              </div>
              <div className="h-48 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Advanced Analytics Dashboard</p>
                  <p className="text-sm text-gray-500 mt-1">Performance trends and predictive insights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Injury Alerts */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Injury Prevention</h2>
                <div className="flex items-center space-x-1">
                  <Shield className="h-4 w-4 text-orange-600" />
                  <span className="text-sm text-orange-600 font-medium">2 Alerts</span>
                </div>
              </div>
              <div className="space-y-4">
                {injuryAlerts.map((alert, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    alert.severity === 'high' ? 'bg-red-50 border-red-500' : 'bg-yellow-50 border-yellow-500'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{alert.athlete}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        alert.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-700 mb-1">{alert.type}</div>
                    <div className="text-xs text-gray-600 mb-2">{alert.description}</div>
                    <div className="text-xs text-blue-600 font-medium">{alert.recommendation}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                    <div className={`p-2 rounded-lg ${
                      event.type === 'competition' ? 'bg-red-100' :
                      event.type === 'evaluation' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {event.type === 'competition' ? (
                        <Award className={`h-4 w-4 ${
                          event.type === 'competition' ? 'text-red-600' :
                          event.type === 'evaluation' ? 'text-blue-600' : 'text-green-600'
                        }`} />
                      ) : event.type === 'evaluation' ? (
                        <Target className="h-4 w-4 text-blue-600" />
                      ) : (
                        <Activity className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{event.event}</div>
                      <div className="text-sm text-gray-600">{event.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{event.athletes}</div>
                      <div className="text-xs text-gray-500">athletes</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Brain className="h-5 w-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-purple-900">AI Insights</h3>
              </div>
              <div className="space-y-3">
                <div className="text-sm text-purple-800">
                  <strong>Performance Prediction:</strong> 3 athletes likely to achieve personal bests this month
                </div>
                <div className="text-sm text-purple-800">
                  <strong>Training Optimization:</strong> Recommend 20% more recovery time for sprint group
                </div>
                <div className="text-sm text-purple-800">
                  <strong>Talent Identification:</strong> 2 new prospects showing exceptional potential
                </div>
              </div>
              <button className="mt-4 text-xs bg-purple-600 text-white px-3 py-1 rounded-full hover:bg-purple-700 transition-colors">
                View Detailed Analysis
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                  <UserCheck className="h-5 w-5 text-blue-600 mb-2" />
                  <div className="text-sm font-medium text-gray-900">New Assessment</div>
                </button>
                <button className="p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                  <Calendar className="h-5 w-5 text-green-600 mb-2" />
                  <div className="text-sm font-medium text-gray-900">Schedule Training</div>
                </button>
                <button className="p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                  <Bell className="h-5 w-5 text-orange-600 mb-2" />
                  <div className="text-sm font-medium text-gray-900">Send Alert</div>
                </button>
                <button className="p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                  <BarChart3 className="h-5 w-5 text-purple-600 mb-2" />
                  <div className="text-sm font-medium text-gray-900">Generate Report</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;