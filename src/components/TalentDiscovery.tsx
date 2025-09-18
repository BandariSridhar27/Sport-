import React, { useState } from 'react';
import { 
  Camera, Upload, Play, Brain, Zap, Target, 
  CheckCircle, AlertCircle, TrendingUp, Award,
  Video, BarChart3, User, Star, Eye, Clock
} from 'lucide-react';

const TalentDiscovery: React.FC = () => {
  const [activeTab, setActiveTab] = useState('upload');
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'complete'>('idle');

  const analysisResults = {
    overallScore: 87,
    strengths: ['Exceptional speed', 'Good coordination', 'Natural agility'],
    improvements: ['Core stability', 'Endurance building'],
    recommendations: [
      'Focus on sprint training techniques',
      'Incorporate plyometric exercises',
      'Consider track and field specialization'
    ],
    metrics: [
      { name: 'Speed Index', value: 92, category: 'excellent' },
      { name: 'Agility Score', value: 85, category: 'good' },
      { name: 'Balance', value: 78, category: 'average' },
      { name: 'Coordination', value: 88, category: 'good' }
    ]
  };

  const recentAnalyses = [
    {
      id: 1,
      athlete: 'Ravi Kumar',
      location: 'Jharkhand',
      sport: 'Cricket',
      score: 89,
      date: '2025-01-08',
      status: 'promising'
    },
    {
      id: 2,
      athlete: 'Meera Singh',
      location: 'Rajasthan',
      sport: 'Athletics',
      score: 94,
      date: '2025-01-07',
      status: 'exceptional'
    },
    {
      id: 3,
      athlete: 'Arjun Patel',
      location: 'Gujarat',
      sport: 'Football',
      score: 82,
      date: '2025-01-06',
      status: 'developing'
    }
  ];

  const talentStats = [
    { label: 'Talents Discovered', value: '2,847', icon: User, color: 'blue' },
    { label: 'Rural Athletes', value: '1,892', icon: Target, color: 'green' },
    { label: 'Success Rate', value: '94%', icon: TrendingUp, color: 'purple' },
    { label: 'Sports Covered', value: '25+', icon: Award, color: 'orange' }
  ];

  const handleVideoUpload = () => {
    setUploadStatus('uploading');
    setTimeout(() => setUploadStatus('analyzing'), 2000);
    setTimeout(() => setUploadStatus('complete'), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered Talent Discovery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Democratizing sports talent identification through advanced video analysis and machine learning
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {talentStats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className={`p-3 rounded-full w-fit mx-auto mb-4 ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'green' ? 'bg-green-100' :
                stat.color === 'purple' ? 'bg-purple-100' : 'bg-orange-100'
              }`}>
                <stat.icon className={`h-6 w-6 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'purple' ? 'text-purple-600' : 'text-orange-600'
                }`} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video Upload & Analysis */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <Brain className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-900">Video Analysis Platform</h2>
              </div>

              {/* Tab Navigation */}
              <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'upload' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Upload Video
                </button>
                <button
                  onClick={() => setActiveTab('live')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'live' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Live Analysis
                </button>
              </div>

              {/* Upload Tab */}
              {activeTab === 'upload' && (
                <div className="space-y-6">
                  {uploadStatus === 'idle' && (
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Training Video</h3>
                      <p className="text-gray-600 mb-6">
                        Support for basic fitness movements, running, jumping, and sport-specific actions
                      </p>
                      <button 
                        onClick={handleVideoUpload}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Choose Video File
                      </button>
                      <p className="text-sm text-gray-500 mt-2">MP4, MOV up to 100MB</p>
                    </div>
                  )}

                  {uploadStatus === 'uploading' && (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
                      <p className="text-lg font-medium text-gray-900">Uploading video...</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                        <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'analyzing' && (
                    <div className="text-center py-8">
                      <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4 animate-pulse" />
                      <p className="text-lg font-medium text-gray-900">AI Analysis in Progress...</p>
                      <p className="text-gray-600 mt-2">Analyzing movement patterns, biomechanics, and performance metrics</p>
                    </div>
                  )}

                  {uploadStatus === 'complete' && (
                    <div className="space-y-6">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="font-medium text-green-900">Analysis Complete</span>
                        </div>
                      </div>
                      
                      {/* Analysis Results */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold text-gray-900">Performance Metrics</h3>
                          {analysisResults.metrics.map((metric, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-700">{metric.name}</span>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold">{metric.value}</span>
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  metric.category === 'excellent' ? 'bg-green-100 text-green-700' :
                                  metric.category === 'good' ? 'bg-blue-100 text-blue-700' :
                                  'bg-yellow-100 text-yellow-700'
                                }`}>
                                  {metric.category}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Overall Score</h3>
                            <div className="text-center">
                              <div className="text-4xl font-bold text-blue-600 mb-2">{analysisResults.overallScore}</div>
                              <div className="text-gray-600">Talent Potential Score</div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Key Strengths</h4>
                            <ul className="space-y-1">
                              {analysisResults.strengths.map((strength, index) => (
                                <li key={index} className="text-sm text-green-700 flex items-center space-x-2">
                                  <CheckCircle className="h-3 w-3" />
                                  <span>{strength}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">AI Recommendations</h4>
                        <ul className="space-y-1">
                          {analysisResults.recommendations.map((rec, index) => (
                            <li key={index} className="text-sm text-blue-800">• {rec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Live Analysis Tab */}
              {activeTab === 'live' && (
                <div className="text-center py-12">
                  <Camera className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Live Video Analysis</h3>
                  <p className="text-gray-600 mb-6">
                    Real-time movement analysis using your device camera
                  </p>
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center space-x-2 mx-auto">
                    <Video className="h-5 w-5" />
                    <span>Start Camera</span>
                  </button>
                  <p className="text-sm text-gray-500 mt-4">Requires camera permission</p>
                </div>
              )}
            </div>

            {/* How It Works */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">How AI Analysis Works</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                    <Video className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">1. Video Capture</h3>
                  <p className="text-sm text-gray-600">
                    Upload videos of basic movements, sports skills, or fitness assessments
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-4 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                    <Brain className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">2. AI Analysis</h3>
                  <p className="text-sm text-gray-600">
                    Advanced algorithms analyze biomechanics, form, and performance patterns
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-4 bg-green-100 rounded-full w-fit mx-auto mb-4">
                    <Target className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">3. Talent Score</h3>
                  <p className="text-sm text-gray-600">
                    Get detailed insights, strengths, and personalized development recommendations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Analyses */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Discoveries</h2>
                <Eye className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentAnalyses.map((analysis) => (
                  <div key={analysis.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {analysis.athlete.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 truncate">{analysis.athlete}</div>
                      <div className="text-sm text-gray-600">{analysis.location} • {analysis.sport}</div>
                      <div className="text-xs text-gray-500">{analysis.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600">{analysis.score}</div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        analysis.status === 'exceptional' ? 'bg-green-100 text-green-700' :
                        analysis.status === 'promising' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {analysis.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Statistics */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
              <div className="flex items-center space-x-3 mb-4">
                <Award className="h-6 w-6 text-green-600" />
                <h3 className="font-semibold text-green-900">Platform Impact</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Athletes Assessed</span>
                  <span className="font-semibold text-green-900">2,847</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Rural Coverage</span>
                  <span className="font-semibold text-green-900">67%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Success Stories</span>
                  <span className="font-semibold text-green-900">89</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Coaches Trained</span>
                  <span className="font-semibold text-green-900">234</span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl text-white text-center">
              <Star className="h-8 w-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Discover Hidden Talent</h3>
              <p className="text-sm opacity-90 mb-4">
                Help us build an inclusive sports ecosystem by identifying and nurturing talent from every corner of India.
              </p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TalentDiscovery;