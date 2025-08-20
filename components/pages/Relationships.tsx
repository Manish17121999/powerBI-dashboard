
import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useData } from '../../contexts/DataContext';
import Slicer from '../ui/Slicer';
import StudentProfileModal from './StudentProfileModal';
import { StudentData } from '../../types';

const COLORS = ['#4299e1', '#9f7aea', '#ed8936'];

const Relationships: React.FC = () => {
    const { filteredData, filters, setFilters, uniqueCountries, uniqueAcademicLevels } = useData();
    const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);

    const conflictByRelationship = useMemo(() => {
        const data = filteredData.reduce((acc, d) => {
            if (!acc[d.relationshipStatus]) {
                acc[d.relationshipStatus] = { High: 0, Medium: 0, Low: 0 };
            }
            acc[d.relationshipStatus][d.conflictLevel]++;
            return acc;
        }, {} as Record<string, { High: number, Medium: number, Low: number }>);
        
        return Object.entries(data).map(([status, counts]) => ({ name: status, ...counts }));
    }, [filteredData]);

    const relationshipDistribution = useMemo(() => {
        const counts = filteredData.reduce((acc, d) => {
            acc[d.relationshipStatus] = (acc[d.relationshipStatus] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [filteredData]);

    const studentAddictionScores = useMemo(() => {
        return filteredData.slice(0, 100); // Limit for performance
    }, [filteredData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Relationships & Conflicts</h1>

            <div className="bg-brand-surface p-4 rounded-xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Slicer
                        label="Country"
                        value={filters.country}
                        onChange={(e) => setFilters(f => ({ ...f, country: e.target.value }))}
                        options={[{ value: 'all', label: 'All Countries' }, ...uniqueCountries.map(c => ({ value: c, label: c }))]}
                    />
                    <Slicer
                        label="Academic Level"
                        value={filters.academicLevel}
                        onChange={(e) => setFilters(f => ({ ...f, academicLevel: e.target.value }))}
                        options={[{ value: 'all', label: 'All Levels' }, ...uniqueAcademicLevels.map(c => ({ value: c, label: c }))]}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Conflict Level by Relationship Status</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={conflictByRelationship}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="Low" stackId="a" fill="#48bb78" />
                            <Bar dataKey="Medium" stackId="a" fill="#ed8936" />
                            <Bar dataKey="High" stackId="a" fill="#f56565" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Relationship Status Distribution</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={relationshipDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {relationshipDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg col-span-1 lg:col-span-2">
                    <h2 className="text-lg font-semibold mb-4">Student Addiction Scores (Sample)</h2>
                    <p className="text-xs text-brand-text-secondary mb-2">Click a student row to see their profile (Drill-through).</p>
                    <div className="overflow-auto max-h-96">
                        <table className="w-full text-left">
                            <thead className="sticky top-0 bg-brand-surface">
                                <tr className="border-b border-gray-600">
                                    <th className="p-2">ID</th>
                                    <th className="p-2">Gender</th>
                                    <th className="p-2">Country</th>
                                    <th className="p-2">Addiction Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentAddictionScores.map(student => (
                                    <tr key={student.studentId} onClick={() => setSelectedStudent(student)} className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer">
                                        <td className="p-2 font-medium">{student.studentId}</td>
                                        <td className="p-2">{student.gender}</td>
                                        <td className="p-2">{student.country}</td>
                                        <td className="p-2 font-bold">{student.addictedScore}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {selectedStudent && <StudentProfileModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />}
        </div>
    );
};

export default Relationships;
