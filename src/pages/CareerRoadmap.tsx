import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Lock, ExternalLink, ArrowLeft } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { mockRoadmaps } from '../data/mockData';

export function CareerRoadmap() {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const { setSelectedCareer, setCareerProgress } = useApp();

  const roadmap = role ? mockRoadmaps[role] : null;

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16 flex items-center justify-center">
        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Roadmap Not Found</h2>
          <Button onClick={() => navigate('/career')}>Back to Career Paths</Button>
        </Card>
      </div>
    );
  }

  const handleSelectCareer = () => {
    if (role) {
      setSelectedCareer(roadmap.role);
      const completedSteps = roadmap.steps.filter(s => s.status === 'completed').length;
      const progress = Math.round((completedSteps / roadmap.steps.length) * 100);
      setCareerProgress(progress);
      navigate('/dashboard');
    }
  };

  const statusIcons = {
    completed: CheckCircle,
    'in-progress': Clock,
    locked: Lock,
  };

  const statusColors = {
    completed: 'text-green-500 bg-green-100',
    'in-progress': 'text-blue-500 bg-blue-100',
    locked: 'text-gray-400 bg-gray-100',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/career')}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Career Paths
        </Button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {roadmap.role}
            </span>
            {' '}Roadmap
          </h1>
          <p className="text-lg text-gray-600">
            Your step-by-step guide to becoming a {roadmap.role}
          </p>
        </motion.div>

        <div className="space-y-6 mb-8">
          {roadmap.steps.map((step, index) => {
            const StatusIcon = statusIcons[step.status];
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${statusColors[step.status]}`}>
                      <StatusIcon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                          <p className="text-sm text-gray-500">{step.duration}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                          step.status === 'completed' ? 'bg-green-100 text-green-700' :
                          step.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {step.status.replace('-', ' ')}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">{step.description}</p>

                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Learning Resources:</h4>
                        <div className="space-y-2">
                          {step.resources.map((resource, idx) => (
                            <a
                              key={idx}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>{resource.title}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start This Journey?</h3>
            <p className="mb-6">
              Track your progress and stay motivated on your path to becoming a {roadmap.role}
            </p>
            <Button variant="secondary" size="lg" onClick={handleSelectCareer}>
              Start This Path
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
