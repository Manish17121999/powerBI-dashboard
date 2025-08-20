
export interface StudentData {
  studentId: number;
  age: number;
  gender: 'Male' | 'Female';
  academicLevel: 'High School' | 'Undergraduate' | 'Graduate';
  country: string;
  sleepHours: number;
  mentalHealthScore: number;
  relationshipStatus: 'Single' | 'In Relationship' | 'Complicated';
  conflicts: number;
  addictedScore: number;
  avgDailyUsageHours: number;
  mostUsedPlatform: 'Instagram' | 'TikTok' | 'Twitter' | 'Facebook' | 'Snapchat';
  affectsAcademicPerformance: 'Yes' | 'No';
  // Calculated columns
  healthBand: 'Good' | 'Average' | 'Poor';
  conflictLevel: 'High' | 'Medium' | 'Low';
}
