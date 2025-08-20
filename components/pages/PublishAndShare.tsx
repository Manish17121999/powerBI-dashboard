
import React from 'react';
import { useData } from '../../contexts/DataContext';

const PublishAndShare: React.FC = () => {
    const { rawData } = useData();

    const downloadCSV = () => {
        if (rawData.length === 0) return;
        const headers = Object.keys(rawData[0]).join(',');
        const rows = rawData.map(row => 
            Object.values(row).map(value => 
                typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value
            ).join(',')
        );
        const csvContent = [headers, ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'student_social_media_data.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };
    
    const downloadPBIX = () => {
        const fileContent = `This is a placeholder file for the Power BI report.

This web application is a simulation of a Power BI dashboard and cannot generate a native .pbix file. A .pbix file is a complex format created by the Microsoft Power BI Desktop application.

You can, however, download the full dataset used in this dashboard as a .csv file using the "Download Data as .csv" button. You could then import this CSV into your own Power BI Desktop to build the report from scratch.

Thank you for using the Student Social Media Insights Dashboard!
`;
        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'Student_Social_Media_Insights.pbix.txt');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Publish, Share & Download</h1>
            <p className="text-brand-text-secondary">This section simulates features available in the Power BI Service, adapting them for a web application context.</p>
            
            <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-semibold mb-2">Download Report Files</h2>
                <p className="text-sm text-brand-text-secondary mb-4">In Power BI, you would publish a `.pbix` file. Here, you can download the underlying data or a placeholder file.</p>
                <div className="flex space-x-4">
                    <button onClick={downloadPBIX} className="px-4 py-2 rounded-lg font-semibold bg-brand-primary text-white hover:bg-blue-600 transition">
                        Download .pbix (Simulated)
                    </button>
                    <button onClick={downloadCSV} className="px-4 py-2 rounded-lg font-semibold bg-brand-secondary text-white hover:bg-purple-600 transition">
                        Download Data as .csv
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold mb-2">Publishing & Workspace</h2>
                    <p className="text-sm text-brand-text-secondary mb-4">In Power BI, you publish reports to a Workspace to share with colleagues. You can assign roles like Viewer or Contributor.</p>
                    <div className="space-y-2">
                        <p><strong>Workspace:</strong> Student Social Media Insights</p>
                        <p><strong>Status:</strong> <span className="text-green-400">Published</span></p>
                        <button disabled className="w-full mt-2 px-4 py-2 rounded-lg font-semibold bg-gray-600 text-gray-400 cursor-not-allowed">Manage Access (Disabled)</button>
                    </div>
                </div>

                <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold mb-2">Scheduled Refresh</h2>
                    <p className="text-sm text-brand-text-secondary mb-4">To keep data current, Power BI can schedule automatic data refreshes from sources like OneDrive. If the file is local, a Data Gateway is needed.</p>
                    <div className="space-y-2">
                        <p><strong>Data Source:</strong> Synthetic Web App Data</p>
                        <p><strong>Refresh Status:</strong> <span className="text-yellow-400">Live (No Refresh Needed)</span></p>
                        <button disabled className="w-full mt-2 px-4 py-2 rounded-lg font-semibold bg-gray-600 text-gray-400 cursor-not-allowed">Configure Schedule (Disabled)</button>
                    </div>
                </div>
            </div>
            
            <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-semibold mb-2">Row-Level Security (RLS)</h2>
                <p className="text-sm text-brand-text-secondary mb-4">RLS restricts data access for given users. For example, a role could be created where users can only see data for their specific country. In this simulation, you can use the filters on the other pages to achieve a similar effect.</p>
                 <div className="space-y-2 p-4 border border-gray-600 rounded-lg">
                    <p className="font-mono text-sm"><strong>Example RLS Rule:</strong></p>
                    <code className="block bg-gray-900 p-2 rounded text-xs text-green-300">[Country] = "India"</code>
                    <p className="text-xs text-brand-text-secondary">This DAX expression would filter the dataset for users assigned to the 'India' role.</p>
                </div>
                <button disabled className="w-full mt-4 px-4 py-2 rounded-lg font-semibold bg-gray-600 text-gray-400 cursor-not-allowed">Manage Roles in Power BI (Disabled)</button>
            </div>
        </div>
    );
};

export default PublishAndShare;