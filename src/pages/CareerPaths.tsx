import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Bug, BarChart3, ArrowRight } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { mockCareerPaths } from '../data/mockData';

const iconMap = {
  code: Code,
  bug: Bug,
  chart: BarChart3,
};

export function CareerPaths() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Explore <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Career Paths</span>
          </h1>
          <p className="text-lg text-gray-600">
            Choose a career that matches your interests and goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {mockCareerPaths.map((career, index) => {
            const Icon = iconMap[career.icon as keyof typeof iconMap] || Code;
            return (
              <motion.div
                key={career.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="flex-1">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{career.title}</h3>
                    <p className="text-gray-600 mb-4">{career.description}</p>

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Average Salary</span>
                        <span className="font-semibold text-gray-700">{career.averageSalary}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Demand Level</span>
                        <span className={`font-semibold ${
                          career.demandLevel === 'High' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {career.demandLevel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate(`/career/${career.id}`)}
                  >
                    View Roadmap <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Not sure which path to choose?</h3>
            <p className="text-gray-600 mb-4">Upload your CV to get personalized recommendations</p>
            <Button onClick={() => navigate('/upload')}>Upload CV</Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
