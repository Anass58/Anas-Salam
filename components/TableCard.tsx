import React, { useRef, useState, useCallback } from 'react';
import type { DataItem, EstablishmentIndicatorData, IndicatorData } from '../types';
import { DownloadIcon, SpinnerIcon } from './Icons';

// Explicitly declare html2canvas on the window object
declare global {
  interface Window {
    html2canvas: any;
  }
}

interface TableCardProps {
  governorateName: string;
  governorateData: DataItem[];
  governorate2Name?: string;
  governorate2Data?: DataItem[];
  onDownloadFeedback: (text: string, type: 'success' | 'error') => void;
  tableTitlePrefix: string;
  view: 'indicators' | 'establishments';
}

// Type guard
function isEstablishmentData(item: DataItem): item is EstablishmentIndicatorData {
  return (item as EstablishmentIndicatorData).public2022 !== undefined;
}

const getChangeClass = (change: string) => {
  const value = parseFloat(change);
  if (value > 0) return 'text-green-600';
  if (value < 0) return 'text-red-600';
  return 'text-gray-600';
};

const formatValue = (value: number) => {
  return value % 1 !== 0 ? value.toFixed(1) : value.toLocaleString();
};

// --- INDICATORS TABLES ---
const IndicatorSingleTable: React.FC<{ data: IndicatorData[] }> = ({ data }) => (
  <table className="w-full text-center border-collapse">
    <thead className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
      <tr>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">المؤشر</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">2022</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">2023</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">التغيير</th>
      </tr>
    </thead>
    <tbody className="text-sm sm:text-base">
      {data.map((item) => (
        <tr key={item.indicator}>
          <td className="p-2 sm:p-4 font-bold text-gray-700 border-2 border-gray-300 text-sm sm:text-lg">{item.indicator}</td>
          <td className="p-2 sm:p-4 text-blue-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item['2022'])}</td>
          <td className="p-2 sm:p-4 text-green-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item['2023'])}</td>
          <td className={`p-2 sm:p-4 font-bold border-2 border-gray-300 text-sm sm:text-lg ${getChangeClass(item.change)}`}>{item.change}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const IndicatorComparisonTable: React.FC<{ gov1Data: IndicatorData[], gov2Data: IndicatorData[], gov1Name: string, gov2Name: string }> = ({ gov1Data, gov2Data, gov1Name, gov2Name }) => (
    <table className="w-full text-center border-collapse">
    <thead className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
      <tr>
        <th rowSpan={2} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold align-middle">المؤشر</th>
        <th colSpan={3} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold">{gov1Name}</th>
        <th colSpan={3} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold">{gov2Name}</th>
      </tr>
      <tr>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-blue-600">2022</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-green-600">2023</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-gray-600">التغيير</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-blue-600">2022</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-green-600">2023</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-gray-600">التغيير</th>
      </tr>
    </thead>
    <tbody className="text-sm sm:text-base">
      {gov1Data.map((item1) => {
        const item2 = gov2Data.find(d => d.indicator === item1.indicator);
        if (!item2) return null;
        return (
          <tr key={item1.indicator}>
            <td className="p-2 sm:p-3 font-bold text-gray-700 border-2 border-gray-300">{item1.indicator}</td>
            <td className="p-2 sm:p-3 text-blue-600 font-bold border-2 border-gray-300">{formatValue(item1['2022'])}</td>
            <td className="p-2 sm:p-3 text-green-600 font-bold border-2 border-gray-300">{formatValue(item1['2023'])}</td>
            <td className={`p-2 sm:p-3 font-bold border-2 border-gray-300 ${getChangeClass(item1.change)}`}>{item1.change}</td>
            <td className="p-2 sm:p-3 text-blue-600 font-bold border-2 border-gray-300">{formatValue(item2['2022'])}</td>
            <td className="p-2 sm:p-3 text-green-600 font-bold border-2 border-gray-300">{formatValue(item2['2023'])}</td>
            <td className={`p-2 sm:p-3 font-bold border-2 border-gray-300 ${getChangeClass(item2.change)}`}>{item2.change}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
);


// --- ESTABLISHMENTS TABLES ---
const EstablishmentSingleTable: React.FC<{ data: EstablishmentIndicatorData[] }> = ({ data }) => (
    <table className="w-full text-center border-collapse">
    <thead className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
      <tr>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">المنشأة</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">عامة 2022</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">عامة 2023</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">خاصة 2022</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">خاصة 2023</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">تغيير عامة</th>
        <th className="p-2 sm:p-4 border-2 border-white text-sm sm:text-lg font-bold">تغيير خاصة</th>
      </tr>
    </thead>
    <tbody className="text-sm sm:text-base">
      {data.map((item) => (
        <tr key={item.indicator}>
          <td className="p-2 sm:p-4 font-bold text-gray-700 border-2 border-gray-300 text-sm sm:text-lg">{item.indicator}</td>
          <td className="p-2 sm:p-4 text-blue-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item.public2022)}</td>
          <td className="p-2 sm:p-4 text-green-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item.public2023)}</td>
          <td className="p-2 sm:p-4 text-purple-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item.private2022)}</td>
          <td className="p-2 sm:p-4 text-orange-600 font-bold border-2 border-gray-300 text-sm sm:text-lg">{formatValue(item.private2023)}</td>
          <td className={`p-2 sm:p-4 font-bold border-2 border-gray-300 text-sm sm:text-lg ${getChangeClass(item.publicChange)}`}>{item.publicChange}</td>
          <td className={`p-2 sm:p-4 font-bold border-2 border-gray-300 text-sm sm:text-lg ${getChangeClass(item.privateChange)}`}>{item.privateChange}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const EstablishmentComparisonTable: React.FC<{ gov1Data: EstablishmentIndicatorData[], gov2Data: EstablishmentIndicatorData[], gov1Name: string, gov2Name: string }> = ({ gov1Data, gov2Data, gov1Name, gov2Name }) => (
    <table className="w-full text-center border-collapse">
    <thead className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
      <tr>
        <th rowSpan={2} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold align-middle">المنشأة</th>
        <th colSpan={2} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold">{gov1Name} (2023)</th>
        <th colSpan={2} className="p-2 sm:p-3 border-2 border-white text-sm sm:text-lg font-bold">{gov2Name} (2023)</th>
      </tr>
      <tr>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-blue-600">عامة</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-green-600">خاصة</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-blue-600">عامة</th>
        <th className="p-2 sm:p-3 border-2 border-white font-semibold bg-green-600">خاصة</th>
      </tr>
    </thead>
    <tbody className="text-sm sm:text-base">
      {gov1Data.map((item1) => {
        const item2 = gov2Data.find(d => d.indicator === item1.indicator);
        if (!item2) return null;
        return (
          <tr key={item1.indicator}>
            <td className="p-2 sm:p-3 font-bold text-gray-700 border-2 border-gray-300">{item1.indicator}</td>
            <td className="p-2 sm:p-3 text-blue-600 font-bold border-2 border-gray-300">{formatValue(item1.public2023)}</td>
            <td className="p-2 sm:p-3 text-green-600 font-bold border-2 border-gray-300">{formatValue(item1.private2023)}</td>
            <td className="p-2 sm:p-3 text-blue-600 font-bold border-2 border-gray-300">{formatValue(item2.public2023)}</td>
            <td className="p-2 sm:p-3 text-green-600 font-bold border-2 border-gray-300">{formatValue(item2.private2023)}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
);

const TableCard: React.FC<TableCardProps> = ({ governorateName, governorateData, governorate2Name, governorate2Data, onDownloadFeedback, tableTitlePrefix, view }) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const handleDownload = useCallback(async () => {
    if (!tableContainerRef.current || isDownloading) return;
    setIsDownloading(true);
    const filename = governorate2Name
      ? `مقارنة-جدول-${governorateName}-و-${governorate2Name}-${Date.now()}.png`
      : `جدول-${governorateName}-${Date.now()}.png`;

    try {
      const canvas = await window.html2canvas(tableContainerRef.current, {
        backgroundColor: '#ffffff',
        scale: window.devicePixelRatio || 2,
        useCORS: true,
        allowTaint: true,
        logging: false
      });
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL();
      link.click();
      onDownloadFeedback('✅ تم تحميل الجدول بنجاح!', 'success');
    } catch (error) {
      console.error("Download failed:", error);
      onDownloadFeedback('❌ فشل تحميل الجدول. جرب الطرق البديلة', 'error');
    } finally {
      setIsDownloading(false);
    }
  }, [governorateName, governorate2Name, isDownloading, onDownloadFeedback]);

  const isComparison = governorate2Name && governorate2Data && governorate2Data.length > 0;
  const title = isComparison ? `مقارنة: ${governorateName} و ${governorate2Name}` : `${tableTitlePrefix}${governorateName}`;
  const tableTitle = isComparison ? `مقارنة: ${governorateName} و ${governorate2Name}` : `محافظة ${governorateName}`;


  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 text-center sm:text-right">
          {title}
        </h3>
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-3 sm:px-4 py-2 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-102"
        >
          {isDownloading ? <SpinnerIcon /> : <DownloadIcon />}
          <span>{isDownloading ? 'جاري التحميل...' : 'حفظ الجدول كصورة'}</span>
        </button>
      </div>
      
      <div ref={tableContainerRef} className="bg-white p-3 sm:p-6 border-2 border-gray-200 rounded-lg">
         <div className="text-center mb-3 sm:mb-4">
            <h4 className="text-lg sm:text-xl font-bold text-gray-800">{tableTitle}</h4>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">مقارنة 2022 و 2023</p>
        </div>
        <div className="overflow-x-auto text-sm sm:text-base">
          {view === 'establishments' ? (
              isComparison ? <EstablishmentComparisonTable gov1Data={governorateData as EstablishmentIndicatorData[]} gov2Data={governorate2Data as EstablishmentIndicatorData[]} gov1Name={governorateName} gov2Name={governorate2Name} /> : <EstablishmentSingleTable data={governorateData as EstablishmentIndicatorData[]} />
          ) : (
              isComparison ? <IndicatorComparisonTable gov1Data={governorateData as IndicatorData[]} gov2Data={governorate2Data as IndicatorData[]} gov1Name={governorateName} gov2Name={governorate2Name} /> : <IndicatorSingleTable data={governorateData as IndicatorData[]} />
          )}
        </div>
        <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-600 text-center font-medium">
          { view === 'indicators' ? 'المعدلات محسوبة لكل 10,000 من السكان' : 'البيانات تشمل جميع المنشآت المرخصة'}
        </div>
      </div>
    </div>
  );
};

export default TableCard;
