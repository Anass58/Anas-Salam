import React from 'react';
import type { DataItem, EstablishmentIndicatorData } from '../types';

interface EstablishmentsSummaryCardsProps {
    data: DataItem[];
}

function isEstablishmentTotalsData(item: DataItem): item is EstablishmentIndicatorData {
    return (item as EstablishmentIndicatorData).public2023 !== undefined && item.indicator === 'إجمالي المنشآت';
}

const EstablishmentsSummaryCards: React.FC<EstablishmentsSummaryCardsProps> = ({ data }) => {
    const totalsData = data.find(isEstablishmentTotalsData);

    const publicTotal2023 = totalsData ? totalsData.public2023 : 0;
    const privateTotal2023 = totalsData ? totalsData.private2023 : 0;
    const total2023 = publicTotal2023 + privateTotal2023;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">إجمالي المنشآت 2023</div>
        <div className="text-2xl sm:text-3xl font-bold">{total2023.toLocaleString()}</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">منشأة صحية</div>
      </div>
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">المنشآت العامة 2023</div>
        <div className="text-2xl sm:text-3xl font-bold">{publicTotal2023.toLocaleString()}</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">منشأة صحية عامة</div>
      </div>
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">المنشآت الخاصة 2023</div>
        <div className="text-2xl sm:text-3xl font-bold">{privateTotal2023.toLocaleString()}</div>
        <div className="text-xs mt-1 sm:mt-2 opacity-90">منشأة صحية خاصة</div>
      </div>
    </div>
  );
};

export default EstablishmentsSummaryCards;
