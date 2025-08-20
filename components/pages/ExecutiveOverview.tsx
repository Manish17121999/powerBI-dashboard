
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useData } from '../../contexts/DataContext';
import Card from '../ui/Card';

const COLORS = ['#4299e1', '#9f7aea', '#ed8936', '#48bb78', '#f56565'];

const ExecutiveOverview: React.FC = () => {
    const { filteredData } = useData();

    const kpis = useMemo(() => {
        if (filteredData.length === 0) {
            return { totalStudents: 0, avgUsage: '0.0', pctAffected: '0.0', avgSleep: '0.0' };
        }
        const totalStudents = filteredData.length;
        const avgUsage = (filteredData.reduce((acc, d) => acc + d.avgDailyUsageHours, 0) / totalStudents).toFixed(1);
        const affectedCount = filteredData.filter(d => d.affectsAcademicPerformance === 'Yes').length;
        const pctAffected = ((affectedCount / totalStudents) * 100).toFixed(1);
        const avgSleep = (filteredData.reduce((acc, d) => acc + d.sleepHours, 0) / totalStudents).toFixed(1);
        return { totalStudents, avgUsage, pctAffected, avgSleep };
    }, [filteredData]);

    const addictionByAcademicLevel = useMemo(() => {
        const groupedData = filteredData.reduce((acc, d) => {
            if (!acc[d.academicLevel]) {
                acc[d.academicLevel] = { totalScore: 0, count: 0 };
            }
            acc[d.academicLevel].totalScore += d.addictedScore;
            acc[d.academicLevel].count += 1;
            return acc;
        }, {} as Record<string, { totalScore: number; count: number }>);

        return Object.entries(groupedData).map(([level, data]) => ({
            name: level,
            'Avg Addiction Score': (data.totalScore / data.count).toFixed(2),
        }));
    }, [filteredData]);

    const usageByAge = useMemo(() => {
        const groupedData = filteredData.reduce((acc, d) => {
            if (!acc[d.age]) {
                acc[d.age] = { totalUsage: 0, count: 0 };
            }
            acc[d.age].totalUsage += d.avgDailyUsageHours;
            acc[d.age].count += 1;
            return acc;
        }, {} as Record<number, { totalUsage: number; count: number }>);
        
        return Object.entries(groupedData)
            .map(([age, data]) => ({
                age: parseInt(age),
                'Avg Usage Hours': (data.totalUsage / data.count).toFixed(2),
            }))
            .sort((a, b) => a.age - b.age);
    }, [filteredData]);

    const genderDistribution = useMemo(() => {
        const counts = filteredData.reduce((acc, d) => {
            acc[d.gender] = (acc[d.gender] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [filteredData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Executive Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card title="Total Students" value={kpis.totalStudents} />
                <Card title="Average Daily Usage" value={`${kpis.avgUsage} hrs`} />
                <Card title="% Affected Academically" value={`${kpis.pctAffected}%`} />
                <Card title="Average Sleep" value={`${kpis.avgSleep} hrs`} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Addiction Score by Academic Level</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={addictionByAcademicLevel}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="Avg Addiction Score" fill="#4299e1" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Avg Usage Hours by Age</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={usageByAge}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="age" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Line type="monotone" dataKey="Avg Usage Hours" stroke="#9f7aea" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                 <div className="bg-brand-surface p-6 rounded-xl shadow-lg col-span-1 lg:col-span-2">
                    <h2 className="text-lg font-semibold mb-4">Gender Distribution</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={genderDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label>
                                {genderDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default ExecutiveOverview;
