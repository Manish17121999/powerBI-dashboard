import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../../contexts/DataContext';
import Slicer from '../ui/Slicer';

const AcademicImpact: React.FC = () => {
    const { filteredData, filters, setFilters } = useData();

    const usageVsAcademicLevel = useMemo(() => {
        const data = filteredData.reduce((acc, d) => {
            if (!acc[d.academicLevel]) {
                acc[d.academicLevel] = { totalUsage: 0, count: 0 };
            }
            acc[d.academicLevel].totalUsage += d.avgDailyUsageHours;
            acc[d.academicLevel].count++;
            return acc;
        }, {} as Record<string, { totalUsage: number; count: number }>);
        
        return Object.entries(data).map(([level, { totalUsage, count }]) => ({
            name: level,
            'Avg Daily Usage (hrs)': (totalUsage / count).toFixed(2),
        }));
    }, [filteredData]);

    const impactByPlatform = useMemo(() => {
        const data = filteredData.reduce((acc, d) => {
            if (!acc[d.mostUsedPlatform]) {
                acc[d.mostUsedPlatform] = { Yes: 0, No: 0 };
            }
            acc[d.mostUsedPlatform][d.affectsAcademicPerformance]++;
            return acc;
        }, {} as Record<string, { Yes: number; No: number }>);
        
        return Object.entries(data).map(([platform, counts]) => ({
            name: platform,
            ...counts
        }));
    }, [filteredData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Academic Impact</h1>

            <div className="bg-brand-surface p-4 rounded-xl shadow-lg">
                <Slicer
                    label="Age Range"
                    type="range"
                    value={filters.ageRange}
                    onChange={() => {}}
                    onRangeChange={(newRange) => setFilters(f => ({ ...f, ageRange: newRange }))}
                    min={18}
                    max={25}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Avg Daily Usage vs Academic Level</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={usageVsAcademicLevel} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis type="number" stroke="#a0aec0" />
                            <YAxis type="category" dataKey="name" width={100} stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="Avg Daily Usage (hrs)" fill="#4299e1" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Academic Performance Impact by Platform</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={impactByPlatform}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="Yes" stackId="a" fill="#ed8936" name="Impacts Performance" />
                            <Bar dataKey="No" stackId="a" fill="#48bb78" name="No Impact" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AcademicImpact;