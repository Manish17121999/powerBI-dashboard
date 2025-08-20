
import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, LineChart } from 'recharts';
import { useData } from '../../contexts/DataContext';
import Slicer from '../ui/Slicer';

const getHealthBandColor = (band: 'Good' | 'Average' | 'Poor') => {
    switch(band) {
        case 'Good': return 'bg-green-500';
        case 'Average': return 'bg-yellow-500';
        case 'Poor': return 'bg-red-500';
        default: return 'bg-gray-700';
    }
}

const MentalHealth: React.FC = () => {
    const { filteredData, filters, setFilters, uniqueCountries } = useData();

    const countryVsHealthBand = useMemo(() => {
        const data = filteredData.reduce((acc, student) => {
            if (!acc[student.country]) {
                acc[student.country] = { Good: 0, Average: 0, Poor: 0, total: 0 };
            }
            acc[student.country][student.healthBand]++;
            acc[student.country].total++;
            return acc;
        }, {} as Record<string, { Good: number; Average: number; Poor: number; total: number }>);
        
        return Object.entries(data).map(([country, bands]) => ({ country, ...bands }));
    }, [filteredData]);
    
    const addictionVsMentalHealth = useMemo(() => {
        return filteredData.map(d => ({
            x: d.addictedScore,
            y: d.mentalHealthScore
        }));
    }, [filteredData]);

    const sleepVsAge = useMemo(() => {
         const groupedData = filteredData.reduce((acc, d) => {
            if (!acc[d.age]) {
                acc[d.age] = { totalSleep: 0, count: 0 };
            }
            acc[d.age].totalSleep += d.sleepHours;
            acc[d.age].count += 1;
            return acc;
        }, {} as Record<number, { totalSleep: number; count: number }>);
        
        return Object.entries(groupedData)
            .map(([age, data]) => ({
                age: parseInt(age),
                'Avg Sleep Hours': (data.totalSleep / data.count).toFixed(2),
            }))
            .sort((a, b) => a.age - b.age);
    }, [filteredData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Mental Health & Lifestyle</h1>

            <div className="bg-brand-surface p-4 rounded-xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Slicer
                        label="Gender"
                        value={filters.gender}
                        onChange={(e) => setFilters(f => ({ ...f, gender: e.target.value }))}
                        options={[
                            { value: 'all', label: 'All Genders' },
                            { value: 'Male', label: 'Male' },
                            { value: 'Female', label: 'Female' },
                        ]}
                    />
                     <Slicer
                        label="Country"
                        value={filters.country}
                        onChange={(e) => setFilters(f => ({...f, country: e.target.value}))}
                        options={[{value: 'all', label: 'All Countries'}, ...uniqueCountries.map(c => ({value: c, label: c}))]}
                     />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <div className="bg-brand-surface p-6 rounded-xl shadow-lg lg:col-span-2">
                    <h2 className="text-lg font-semibold mb-4">Country vs Health Band</h2>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-600">
                                    <th className="p-2">Country</th>
                                    <th className="p-2 text-center">Good</th>
                                    <th className="p-2 text-center">Average</th>
                                    <th className="p-2 text-center">Poor</th>
                                </tr>
                            </thead>
                            <tbody>
                                {countryVsHealthBand.map(({country, Good, Average, Poor, total}) => (
                                    <tr key={country} className="border-b border-gray-700 hover:bg-gray-700">
                                        <td className="p-2 font-medium">{country}</td>
                                        <td className="p-2 text-center"><div className={`${getHealthBandColor('Good')} text-white rounded px-2 py-1 inline-block`}>{((Good/total)*100).toFixed(0)}%</div></td>
                                        <td className="p-2 text-center"><div className={`${getHealthBandColor('Average')} text-black rounded px-2 py-1 inline-block`}>{((Average/total)*100).toFixed(0)}%</div></td>
                                        <td className="p-2 text-center"><div className={`${getHealthBandColor('Poor')} text-white rounded px-2 py-1 inline-block`}>{((Poor/total)*100).toFixed(0)}%</div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Addicted Score vs Mental Health Score</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <ScatterChart>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis type="number" dataKey="x" name="Addicted Score" unit="" stroke="#a0aec0" />
                            <YAxis type="number" dataKey="y" name="Mental Health Score" unit="" stroke="#a0aec0" />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                             <Legend />
                            <Scatter name="Students" data={addictionVsMentalHealth} fill="#4299e1" />
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Sleep Hours vs Age</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={sleepVsAge}>
                             <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="age" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: 'none' }} />
                            <Legend />
                            <Line type="monotone" dataKey="Avg Sleep Hours" stroke="#9f7aea" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default MentalHealth;
