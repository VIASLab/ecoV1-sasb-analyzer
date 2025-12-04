import React from 'react';

interface LoaderProps {
  color: string;
}

export const Loader: React.FC<LoaderProps> = ({ color }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-8 space-y-4 animate-pulse"
      role="status"
      aria-live="assertive"
    >
      <div className="relative w-16 h-16" aria-hidden="true">
        <div
          className="absolute top-0 left-0 w-full h-full border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: `${color} transparent transparent transparent` }}
        ></div>
        <div
          className="absolute top-2 left-2 w-12 h-12 border-4 border-b-transparent rounded-full animate-spin reverse"
          style={{ borderColor: `transparent ${color} transparent transparent`, animationDirection: 'reverse', animationDuration: '1.5s' }}
        ></div>
      </div>
      <p className="text-sm font-medium" style={{ color }}>
        Procesando datos eficientemente...
      </p>
    </div>
  );
};
