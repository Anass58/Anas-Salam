
import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-800 mb-1 sm:mb-2">
        {title}
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-center text-gray-600">
        {subtitle}
      </p>
    </div>
  );
};

export default Header;