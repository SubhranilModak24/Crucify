'use client';

import React from 'react';

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

export default function Slider({ value, min, max, step = 1, onChange, className = '' }: SliderProps) {
  const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={`group relative flex items-center h-5 cursor-pointer ${className}`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
      />
      <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-primary group-hover:bg-primary-dark transition-colors"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div 
        className="absolute top-1/2 w-3 h-3 bg-white rounded-full shadow-md transition-[opacity,width,height] opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:h-4 z-10 pointer-events-none"
        style={{ 
          left: `${percentage}%`,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </div>
  );
}
