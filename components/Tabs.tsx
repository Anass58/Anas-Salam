import React from 'react';

type ViewType = 'indicators' | 'establishments';

interface TabsProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeView, onViewChange }) => {
  const getTabClasses = (view: ViewType) => {
    const baseClasses = "flex-1 text-center py-3 px-4 font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500";
    if (activeView === view) {
      return `${baseClasses} bg-white text-blue-600 shadow-md`;
    }
    return `${baseClasses} bg-transparent text-gray-500 hover:bg-white/60`;
  };

  return (
    <div className="bg-gray-200/70 rounded-xl shadow-inner p-1.5 mb-4 sm:mb-6 flex gap-2">
      <button
        onClick={() => onViewChange('indicators')}
        className={getTabClasses('indicators')}
        aria-pressed={activeView === 'indicators'}
      >
        المؤشرات الصحية
      </button>
      <button
        onClick={() => onViewChange('establishments')}
        className={getTabClasses('establishments')}
        aria-pressed={activeView === 'establishments'}
      >
        المنشآت الصحية
      </button>
    </div>
  );
};

export default Tabs;
