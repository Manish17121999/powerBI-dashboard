
import React from 'react';

interface CardProps {
  title: string;
  value: string | number;
  description?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, value, description, children }) => {
  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-lg flex flex-col">
      <h3 className="text-sm font-medium text-brand-text-secondary uppercase tracking-wider">{title}</h3>
      <p className="text-3xl font-bold text-white mt-2">{value}</p>
      {description && <p className="text-xs text-brand-text-secondary mt-1">{description}</p>}
      {children}
    </div>
  );
};

export default Card;
