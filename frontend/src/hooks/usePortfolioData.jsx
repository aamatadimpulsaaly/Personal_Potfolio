import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { portfolioApi } from '../services/api';
import * as fallback from '../data/resumeData';

const PortfolioDataContext = createContext(null);

const INITIAL_DATA = {
  personalInfo: fallback.PERSONAL_INFO,
  aboutHighlights: fallback.ABOUT_HIGHLIGHTS,
  technicalInterests: fallback.TECHNICAL_INTERESTS,
  education: fallback.EDUCATION,
  skillCategories: fallback.SKILL_CATEGORIES,
  professionalSkills: fallback.PROFESSIONAL_SKILLS,
  languages: fallback.LANGUAGES,
  services: fallback.SERVICES,
  internships: fallback.INTERNSHIPS,
  certifications: fallback.CERTIFICATIONS,
  hackathons: fallback.HACKATHONS,
};

export const PortfolioDataProvider = ({ children }) => {
  const [data, setData] = useState(INITIAL_DATA);
  const [source, setSource] = useState('fallback');
  const [loading, setLoading] = useState(true);

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await portfolioApi.get();
      const remote = res.data?.data;
      if (remote?.personalInfo) {
        setData({ ...INITIAL_DATA, ...remote });
        setSource('database');
      }
    } catch {
      setSource('fallback');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  const value = useMemo(() => ({ ...data, source, loading, refreshPortfolio }), [data, source, loading, refreshPortfolio]);
  return <PortfolioDataContext.Provider value={value}>{children}</PortfolioDataContext.Provider>;
};

export const usePortfolioData = () => {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) throw new Error('usePortfolioData must be used inside PortfolioDataProvider');
  return ctx;
};
