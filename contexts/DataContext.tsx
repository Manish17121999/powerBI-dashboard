
import React, { createContext, useContext, useState, useMemo } from 'react';
import { studentData as rawData } from '../data/studentData';
import { StudentData } from '../types';

interface Filters {
    gender: string | 'all';
    country: string | 'all';
    academicLevel: string | 'all';
    ageRange: [number, number];
}

interface DataContextType {
    filteredData: StudentData[];
    rawData: StudentData[];
    filters: Filters;
    setFilters: React.Dispatch<React.SetStateAction<Filters>>;
    uniqueCountries: string[];
    uniqueAcademicLevels: string[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [filters, setFilters] = useState<Filters>({
        gender: 'all',
        country: 'all',
        academicLevel: 'all',
        ageRange: [18, 25],
    });

    const filteredData = useMemo(() => {
        return rawData.filter(d => {
            const genderMatch = filters.gender === 'all' || d.gender === filters.gender;
            const countryMatch = filters.country === 'all' || d.country === filters.country;
            const academicLevelMatch = filters.academicLevel === 'all' || d.academicLevel === filters.academicLevel;
            const ageMatch = d.age >= filters.ageRange[0] && d.age <= filters.ageRange[1];
            return genderMatch && countryMatch && academicLevelMatch && ageMatch;
        });
    }, [filters]);
    
    const uniqueCountries = useMemo(() => Array.from(new Set(rawData.map(d => d.country))).sort(), []);
    const uniqueAcademicLevels = useMemo(() => Array.from(new Set(rawData.map(d => d.academicLevel))), []);

    const value = {
        filteredData,
        rawData,
        filters,
        setFilters,
        uniqueCountries,
        uniqueAcademicLevels,
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
