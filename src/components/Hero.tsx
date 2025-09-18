import React from 'react';
import { Play, TrendingUp, Users, Shield, Award, Target, Brain } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced video analysis for talent identification',
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Scientific metrics and progress monitoring',
    },
    {
      icon: Users,
      title: 'Inclusive Platform',
      description: 'Bridging gaps for rural and remote athletes',
    },
    {
      icon: Shield,
      title: 'Injury Prevention',
      description: 'AI-driven alerts and risk assessment',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Athletes Registered' },
    { number: '500+', label: 'Coaches Active' },
    { number: '25+', label: 'Sports Covered' },
    { number: '95%', label: 'Accuracy Rate' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <Award className="h-12 w-12 text-blue-600" />
            <Target className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              {' '}
              Sports Talent{' '}
            </span>
            Ecosystem
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Democratizing talent discovery and empowering athletes across India with scientific performance tracking, AI-driven analysis,
            and inclusive sports development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setActiveTab('athlete')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center space-x-2"
            >
              <Play className="h-5 w-5" />
              <span>Start Your Journey</span>
            </button>
            <button
              onClick={() => alert('Demo coming soon!')}
              className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
            >
              Watch Demo
            </button>
          </div>
        </div>

        {/* Demo Video Section */}
        <section className="max-w-4xl mx-auto py-12 px-4">
          <h2 className="text-3xl font-semibold text-center mb-6">Demo Video</h2>
          <video
            src="/videos/SportsTech_AI_Video_Storyboard.mp4"
            controls
            className="w-full rounded-lg shadow-lg"
          >
            Your browser does not support the video tag.
          </video>
        </section>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bridging Gaps in India's Sports Ecosystem</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform addresses key challenges in rural and remote areas with advanced technology and inclusive design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-blue-600 p-3 rounded-xl w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Problem Statement Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Transforming Sports Development in India</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-4">Key Challenges We Address:</h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Lack of accessible, standardized talent identification tools</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Fragmented monitoring limiting progress tracking at scale</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Infrastructure gaps and socio-economic barriers</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>Limited exposure to competitive events and scientific coaching</span>
                </li>
              </ul>
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-4">Our Solution:</h3>
              <p className="text-white/90 leading-relaxed">
                An integrated digital platform that democratizes talent discovery through AI-powered video analysis, provides scientific performance tracking,
                and fosters inclusive sports development with gamification and community engagement features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
