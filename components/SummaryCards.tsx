
import React from 'react';

const SummaryCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">إجمالي المؤشرات</div>
        <div className="text-2xl sm:text-3xl font-bold">4</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">مؤشرات صحية أساسية</div>
      </div>
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">المحافظات المشمولة</div>
        <div className="text-2xl sm:text-3xl font-bold">6</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">محافظات رئيسية</div>
      </div>
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">فترة المقارنة</div>
        <div className="text-2xl sm:text-3xl font-bold">2022-2023</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">سنتان متتاليتان</div>
      </div>
    </div>
  );
};

export default SummaryCards;
