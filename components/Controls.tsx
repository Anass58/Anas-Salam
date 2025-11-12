
import React from 'react';
import type { ChartType } from '../types';

interface ControlsProps {
  governorates: string[];
  selectedGov: string;
  onGovChange: (gov: string) => void;
  selectedGov2: string;
  onGov2Change: (gov: string) => void;
  selectedChartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
}

const Controls: React.FC<ControlsProps> = ({
  governorates,
  selectedGov,
  onGovChange,
  selectedGov2,
  onGov2Change,
  selectedChartType,
  onChartTypeChange,
}) => {
  const availableGovsForComparison = governorates.filter(g => g !== selectedGov);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">اختر المحافظة الرئيسية:</label>
          <select
            id="governorate-select"
            value={selectedGov}
            onChange={(e) => onGovChange(e.target.value)}
            className="w-full p-2 sm:p-3 border-2 border-gray-300 rounded-lg text-base sm:text-lg focus:border-blue-500 focus:outline-none"
            aria-label="Select primary governorate"
          >
            {governorates.map((gov) => (
              <option key={gov} value={gov}>{gov}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">اختر محافظة للمقارنة:</label>
          <select
            id="governorate-select-2"
            value={selectedGov2}
            onChange={(e) => onGov2Change(e.target.value)}
            className="w-full p-2 sm:p-3 border-2 border-gray-300 rounded-lg text-base sm:text-lg focus:border-blue-500 focus:outline-none"
            aria-label="Select comparison governorate"
          >
            <option value="none">-- لا يوجد --</option>
            {availableGovsForComparison.map((gov) => (
              <option key={gov} value={gov}>{gov}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 lg:col-span-1">
          <label className="block text-sm font-bold text-gray-700 mb-2">نوع المخطط:</label>
          <select
            id="chart-type-select"
            value={selectedChartType}
            onChange={(e) => onChartTypeChange(e.target.value as ChartType)}
            className="w-full p-2 sm:p-3 border-2 border-gray-300 rounded-lg text-base sm:text-lg focus:border-blue-500 focus:outline-none"
            aria-label="Select chart type"
          >
            <option value="bar">مخطط أعمدة</option>
            <option value="line">مخطط خطي</option>
            <option value="radar">مخطط راداري</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Controls;
