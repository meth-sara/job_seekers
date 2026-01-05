import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Sparkles, Target, Map } from 'lucide-react';

export function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sparkles,
      title: 'Skill Analysis',
      description: 'Upload your CV and get instant skill assessment',
    },
    {
      icon: Target,
      title: 'Job Matching',
      description: 'Find jobs that match your unique skill set',
    },
    {
      icon: Map,
      title: 'Career Roadmaps',
      description: 'Get personalized learning paths for your dream career',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Find Your Career Path
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Based on Your Skills
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover the perfect career match by analyzing your skills and exploring personalized roadmaps
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/upload')}>
              Upload CV
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/career')}>
              Explore Career Paths
            </Button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card hover>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">Trusted by thousands of students and professionals</p>
          <div className="flex justify-center gap-8 text-gray-700">
            <div>
              <p className="text-3xl font-bold text-blue-600">10,000+</p>
              <p className="text-sm">CVs Analyzed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-600">500+</p>
              <p className="text-sm">Career Paths</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-pink-600">95%</p>
              <p className="text-sm">Success Rate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
