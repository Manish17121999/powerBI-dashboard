
import React from 'react';

interface SlicerProps {
    label: string;
    type?: 'select' | 'range';
    value: string | number | readonly string[] | [number, number];
    onChange: (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => void;
    onRangeChange?: (values: [number, number]) => void;
    options?: { value: string | number; label: string }[];
    min?: number;
    max?: number;
}

const Slicer: React.FC<SlicerProps> = ({ label, type = 'select', value, onChange, onRangeChange, options, min, max }) => {
    return (
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary mb-1">{label}</label>
            {type === 'select' && (
                <select 
                    value={value as string} 
                    onChange={onChange as (e: React.ChangeEvent<HTMLSelectElement>) => void}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm p-2 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                    {options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
            )}
             {type === 'range' && typeof value === 'object' && Array.isArray(value) && (
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-white">{min}</span>
                    <input
                        type="range"
                        min={min}
                        max={max}
                        value={value[0]}
                        onChange={(e) => onRangeChange && onRangeChange([Number(e.target.value), value[1]])}
                        className="w-full"
                    />
                    <input
                        type="range"
                        min={min}
                        max={max}
                        value={value[1]}
                        onChange={(e) => onRangeChange && onRangeChange([value[0], Number(e.target.value)])}
                        className="w-full"
                    />
                     <span className="text-sm text-white">{max}</span>
                     <div className="text-center text-white font-semibold">{`${value[0]} - ${value[1]}`}</div>
                </div>
            )}
        </div>
    );
};

export default Slicer;
