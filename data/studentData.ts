
import { StudentData } from '../types';

const COUNTRIES = ['USA', 'India', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Brazil', 'South Korea', 'Japan', 'Mexico', 'Spain', 'China', 'Russia', 'Nigeria'];
const GENDERS: ('Male' | 'Female')[] = ['Male', 'Female'];
const ACADEMIC_LEVELS: ('High School' | 'Undergraduate' | 'Graduate')[] = ['High School', 'Undergraduate', 'Graduate'];
const RELATIONSHIP_STATUSES: ('Single' | 'In Relationship' | 'Complicated')[] = ['Single', 'In Relationship', 'Complicated'];
const PLATFORMS: ('Instagram' | 'TikTok' | 'Twitter' | 'Facebook' | 'Snapchat')[] = ['Instagram', 'TikTok', 'Twitter', 'Facebook', 'Snapchat'];
const AFFECTS_ACADEMICS: ('Yes' | 'No')[] = ['Yes', 'No'];

const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomFloat = (min: number, max: number, decimals: number): number => {
    const str = (Math.random() * (max - min) + min).toFixed(decimals);
    return parseFloat(str);
};

export const generateStudentData = (count: number): StudentData[] => {
    const data: StudentData[] = [];
    for (let i = 1; i <= count; i++) {
        const student: Omit<StudentData, 'healthBand' | 'conflictLevel'> = {
            studentId: i,
            age: getRandomInt(18, 25),
            gender: getRandom(GENDERS),
            academicLevel: getRandom(ACADEMIC_LEVELS),
            country: getRandom(COUNTRIES),
            sleepHours: getRandomFloat(4, 9, 1),
            mentalHealthScore: getRandomInt(1, 10),
            relationshipStatus: getRandom(RELATIONSHIP_STATUSES),
            conflicts: getRandomInt(0, 10),
            addictedScore: getRandomInt(1, 10),
            avgDailyUsageHours: getRandomFloat(1, 8, 1),
            mostUsedPlatform: getRandom(PLATFORMS),
            affectsAcademicPerformance: getRandom(AFFECTS_ACADEMICS)
        };
        
        // Add calculated columns
        const healthBand = student.mentalHealthScore >= 7 ? 'Good' : student.mentalHealthScore >= 4 ? 'Average' : 'Poor';
        const conflictLevel = student.conflicts > 5 ? 'High' : student.conflicts > 2 ? 'Medium' : 'Low';
        
        data.push({ ...student, healthBand, conflictLevel });
    }
    return data;
};

export const studentData = generateStudentData(500);
