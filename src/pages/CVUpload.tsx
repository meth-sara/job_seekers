import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';
import { mockSkills } from '../data/mockData';

export function CVUpload() {
  const navigate = useNavigate();
  const { setUploadedCV, setDetectedSkills } = useApp();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showSkills, setShowSkills] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.doc') || file.name.endsWith('.docx'))) {
      setUploadedFile(file);
      setUploadedCV(file);
      setTimeout(() => {
        setDetectedSkills(mockSkills);
        setShowSkills(true);
      }, 1500);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadedCV(file);
      setTimeout(() => {
        setDetectedSkills(mockSkills);
        setShowSkills(true);
      }, 1500);
    }
  };

  const handleAnalyze = () => {
    navigate('/analysis');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Upload Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">CV</span>
          </h1>
          <p className="text-lg text-gray-600">
            Let us analyze your skills and find the perfect career match
          </p>
        </motion.div>

        <Card>
          {!uploadedFile ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                isDragging
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Drag & Drop Your CV Here
              </h3>
              <p className="text-gray-500 mb-6">or</p>
              <label className="cursor-pointer">
                <Button variant="outline">Browse Files</Button>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleFileInput}
                />
              </label>
              <p className="text-sm text-gray-400 mt-4">Supported formats: PDF, DOC, DOCX</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">CV Uploaded Successfully!</h3>
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
                <FileText className="w-5 h-5" />
                <span>{uploadedFile.name}</span>
              </div>

              {showSkills ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
                    <h4 className="font-semibold text-gray-700 mb-4">Detected Skills:</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {mockSkills.map((skill, index) => (
                        <motion.span
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
                        >
                          {skill.name}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  <Button onClick={handleAnalyze}>Analyze Skills</Button>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-blue-600">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                  <span>Analyzing your CV...</span>
                </div>
              )}
            </motion.div>
          )}
        </Card>
      </div>
    </div>
  );
}
