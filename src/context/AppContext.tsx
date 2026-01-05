import { createContext, useContext, useState, ReactNode } from 'react';
import { Skill } from '../data/mockData';

interface AppState {
  uploadedCV: File | null;
  detectedSkills: Skill[];
  selectedCareer: string | null;
  careerProgress: number;
}

interface AppContextType extends AppState {
  setUploadedCV: (file: File | null) => void;
  setDetectedSkills: (skills: Skill[]) => void;
  setSelectedCareer: (career: string | null) => void;
  setCareerProgress: (progress: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [uploadedCV, setUploadedCV] = useState<File | null>(null);
  const [detectedSkills, setDetectedSkills] = useState<Skill[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [careerProgress, setCareerProgress] = useState(0);

  return (
    <AppContext.Provider
      value={{
        uploadedCV,
        setUploadedCV,
        detectedSkills,
        setDetectedSkills,
        selectedCareer,
        setSelectedCareer,
        careerProgress,
        setCareerProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
