import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';
import { mockSkills } from '../data/mockData';

export function SkillAnalysis() {
  const navigate = useNavigate();
  const { detectedSkills } = useApp();
  const skills = detectedSkills.length > 0 ? detectedSkills : mockSkills;

  const radarData = skills.map(skill => ({
    skill: skill.name,
    value: skill.proficiency,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skill Profile</span>
          </h1>
          <p className="text-lg text-gray-600">
            Based on your CV analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Skill Proficiency</h2>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">{skill.name}</span>
                    <span className="text-sm font-semibold text-blue-600">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Skill Radar</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-500 text-center mt-4">
              Visual representation of your skill strengths
            </p>
          </Card>
        </div>

        <Card className="mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-blue-600 mb-2">{skills.length}</p>
              <p className="text-gray-600">Total Skills</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-600 mb-2">
                {Math.round(skills.reduce((acc, s) => acc + s.proficiency, 0) / skills.length)}%
              </p>
              <p className="text-gray-600">Average Proficiency</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-pink-600 mb-2">
                {skills.filter(s => s.proficiency >= 70).length}
              </p>
              <p className="text-gray-600">Strong Skills</p>
            </div>
          </div>
        </Card>

        <div className="text-center">
          <Button size="lg" onClick={() => navigate('/jobs')}>
            View Job Matches
          </Button>
        </div>
      </div>
    </div>
  );
}
