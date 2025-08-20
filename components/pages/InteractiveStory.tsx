import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useData } from '../../contexts/DataContext';

type View = 'Gender' | 'Academic Level';
const COLORS = ['#4299e1', '#9f7aea', '#ed8936', '#48bb78', '#f56565'];

const InteractiveStory: React.FC = () => {
    const [view, setView] = useState<View>('Gender');
    const { filteredData } = useData();

    const genderViewData = useMemo(() => {
        const usage = filteredData.reduce((acc, d) => {
            if (!acc[d.gender]) acc[d.gender] = { total: 0, count: 0 };
            acc[d.gender].total += d.avgDailyUsageHours;
            acc[d.gender].count++;
            return acc;
        }, {} as Record<string, { total: number; count: number }>);
        const avgUsageByGender = Object.entries(usage).map(([name, data]) => ({ name, 'Avg Usage (hrs)': (data.total / data.count).toFixed(2) }));

        const platform = filteredData.reduce((acc, d) => {
            acc[d.mostUsedPlatform] = (acc[d.mostUsedPlatform] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        const platformByGender = Object.entries(platform).map(([name, value]) => ({ name, value }));

        return { avgUsageByGender, platformByGender };
    }, [filteredData]);

     const academicLevelViewData = useMemo(() => {
        const usage = filteredData.reduce((acc, d) => {
            if (!acc[d.academicLevel]) acc[d.academicLevel] = { total: 0, count: 0 };
            acc[d.academicLevel].total += d.avgDailyUsageHours;
            acc[d.academicLevel].count++;
            return acc;
        }, {} as Record<string, { total: number; count: number }>);
        const avgUsageByLevel = Object.entries(usage).map(([name, data]) => ({ name, 'Avg Usage (hrs)': (data.total / data.count).toFixed(2) }));

        const platform = filteredData.reduce((acc, d) => {
            acc[d.mostUsedPlatform] = (acc[d.mostUsedPlatform] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        const platformByLevel = Object.entries(platform).map(([name, value]) => ({ name, value }));
        
        return { avgUsageByLevel, platformByLevel };
    }, [filteredData]);


    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Interactive Story View</h1>
            <p className="text-brand-text-secondary">Simulating Power BI bookmarks to switch between different analytical views.</p>
            
            <div className="bg-brand-surface p-4 rounded-xl flex space-x-2">
                <button onClick={() => setView('Gender')} className={`px-4 py-2 rounded-lg font-semibold transition ${view === 'Gender' ? 'bg-brand-primary text-white' : 'bg-gray-600 hover:bg-gray-500'}`}>Gender View</button>
                <button onClick={() => setView('Academic Level')} className={`px-4 py-2 rounded-lg font-semibold transition ${view === 'Academic Level' ? 'bg-brand-primary text-white' : 'bg-gray-600 hover:bg-gray-500'}`}>Academic Level View</button>
            </div>

            {view === 'Gender' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                    <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">Avg Daily Usage by Gender</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={genderViewData.avgUsageByGender}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#a0aec0" />
                                <YAxis stroke="#a0aec0" />
                                <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                                <Bar dataKey="Avg Usage (hrs)" fill="#4299e1" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                     <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">Most Used Platform</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={genderViewData.platformByGender} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} label>
                                    {genderViewData.platformByGender.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                                <Legend/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {view === 'Academic Level' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                    <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">Avg Daily Usage by Academic Level</h2>
                        <ResponsiveContainer width="100%" height={300}>
                             <BarChart data={academicLevelViewData.avgUsageByLevel}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#a0aec0" />
                                <YAxis stroke="#a0aec0" />
                                <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                                <Bar dataKey="Avg Usage (hrs)" fill="#9f7aea" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                     <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">Most Used Platform</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={academicLevelViewData.platformByLevel} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                    {academicLevelViewData.platformByLevel.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InteractiveStory;