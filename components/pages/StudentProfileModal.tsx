
import React from 'react';
import { StudentData } from '../../types';

interface StudentProfileModalProps {
    student: StudentData;
    onClose: () => void;
}

const ProfileItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="py-2">
        <p className="text-sm text-brand-text-secondary">{label}</p>
        <p className="text-lg font-semibold">{value}</p>
    </div>
);

const StudentProfileModal: React.FC<StudentProfileModalProps> = ({ student, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50" onClick={onClose}>
            <div className="bg-brand-surface rounded-xl shadow-2xl p-8 w-full max-w-md m-4 transform transition-all" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Student Profile: ID #{student.studentId}</h2>
                    <button onClick={onClose} className="text-brand-text-secondary hover:text-white">&times;</button>
                </div>
                
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-gray-700 pt-4">
                    <ProfileItem label="Age" value={student.age} />
                    <ProfileItem label="Gender" value={student.gender} />
                    <ProfileItem label="Country" value={student.country} />
                    <ProfileItem label="Academic Level" value={student.academicLevel} />
                    <ProfileItem label="Sleep Hours" value={`${student.sleepHours} hrs/night`} />
                    <ProfileItem label="Usage Hours" value={`${student.avgDailyUsageHours} hrs/day`} />
                    <ProfileItem label="Addicted Score" value={student.addictedScore} />
                    <ProfileItem label="Most Used Platform" value={student.mostUsedPlatform} />
                    <ProfileItem label="Conflicts" value={student.conflicts} />
                    <ProfileItem label="Mental Health Rating" value={student.mentalHealthScore} />
                </div>
            </div>
        </div>
    );
};

export default StudentProfileModal;
