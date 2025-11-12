import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { Chart } from 'chart.js';
import type { DataItem, EstablishmentIndicatorData, ChartType } from '../types';
import { FileIcon, SpinnerIcon } from './Icons';

// Explicitly declare html2canvas and Chart on the window object
declare global {
  interface Window {
    html2canvas: any;
    Chart: typeof Chart;
  }
}

interface ChartCardProps {
  governorateName: string;
  governorateData: DataItem[];
  governorate2Name?: string;
  governorate2Data?: DataItem[];
  chartType: ChartType;
  onDownloadFeedback: (text: string, type: 'success' | 'error') => void;
  yAxisLabel: string;
  view: 'indicators' | 'establishments';
}

function isEstablishmentDataArray(data: DataItem[]): data is EstablishmentIndicatorData[] {
  return data.length > 0 && (data[0] as EstablishmentIndicatorData).public2022 !== undefined;
}


const ChartCard: React.FC<ChartCardProps> = ({ governorateName, governorateData, governorate2Name, governorate2Data, chartType, onDownloadFeedback, yAxisLabel, view }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !window.Chart || !governorateData) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const labels = governorateData.map(item => item.indicator);
    const isMobile = window.innerWidth < 640;
    const fontSize = isMobile ? 12 : 14;

    let datasets: any[] = [];

    // Common properties for datasets
    const getCommonProps = (color: 'blue' | 'green' | 'purple' | 'orange' | 'red') => {
        const colors = {
            blue: { bg: 'rgba(59, 130, 246, 0.8)', border: 'rgb(59, 130, 246)', bgLine: 'rgba(59, 130, 246, 0.1)', bgRadar: 'rgba(59, 130, 246, 0.2)' },
            green: { bg: 'rgba(16, 185, 129, 0.8)', border: 'rgb(16, 185, 129)', bgLine: 'rgba(16, 185, 129, 0.1)', bgRadar: 'rgba(16, 185, 129, 0.2)' },
            purple: { bg: 'rgba(147, 51, 234, 0.8)', border: 'rgb(147, 51, 234)', bgLine: 'rgba(147, 51, 234, 0.1)', bgRadar: 'rgba(147, 51, 234, 0.2)' },
            orange: { bg: 'rgba(249, 115, 22, 0.8)', border: 'rgb(249, 115, 22)', bgLine: 'rgba(249, 115, 22, 0.1)', bgRadar: 'rgba(249, 115, 22, 0.2)' },
            red: { bg: 'rgba(239, 68, 68, 0.8)', border: 'rgb(239, 68, 68)', bgLine: 'rgba(239, 68, 68, 0.1)', bgRadar: 'rgba(239, 68, 68, 0.2)' },
        };
        const selected = colors[color];
        return {
            backgroundColor: chartType === 'line' ? selected.bgLine : chartType === 'radar' ? selected.bgRadar : selected.bg,
            borderColor: selected.border,
            borderWidth: isMobile ? 2 : 3,
            fill: chartType !== 'bar',
            tension: 0.1,
        };
    };

    if (view === 'establishments' && isEstablishmentDataArray(governorateData)) {
      if (governorate2Data && governorate2Name && isEstablishmentDataArray(governorate2Data)) {
        // ESTABLISHMENTS - COMPARISON VIEW (Simplified to 2023)
        datasets = [
          { label: `${governorateName} عامة 2023`, data: governorateData.map(item => item.public2023), ...getCommonProps('blue') },
          { label: `${governorateName} خاصة 2023`, data: governorateData.map(item => item.private2023), ...getCommonProps('green') },
          { label: `${governorate2Name} عامة 2023`, data: governorate2Data.map(item => item.public2023), ...getCommonProps('orange') },
          { label: `${governorate2Name} خاصة 2023`, data: governorate2Data.map(item => item.private2023), ...getCommonProps('red') },
        ];
      } else {
        // ESTABLISHMENTS - SINGLE VIEW (Detailed)
        datasets = [
          { label: 'عامة 2022', data: governorateData.map(item => item.public2022), ...getCommonProps('blue') },
          { label: 'عامة 2023', data: governorateData.map(item => item.public2023), ...getCommonProps('green') },
          { label: 'خاصة 2022', data: governorateData.map(item => item.private2022), ...getCommonProps('purple') },
          { label: 'خاصة 2023', data: governorateData.map(item => item.private2023), ...getCommonProps('orange') },
        ];
      }
    } else {
      // INDICATORS VIEW
      datasets = [
        { label: `${governorateName} 2022`, data: governorateData.map(item => (item as any)['2022']), ...getCommonProps('blue') },
        { label: `${governorateName} 2023`, data: governorateData.map(item => (item as any)['2023']), ...getCommonProps('green') },
      ];
      if (governorate2Data && governorate2Name) {
        datasets.push(
          { label: `${governorate2Name} 2022`, data: governorate2Data.map(item => (item as any)['2022']), ...getCommonProps('orange') },
          { label: `${governorate2Name} 2023`, data: governorate2Data.map(item => (item as any)['2023']), ...getCommonProps('red') }
        );
      }
    }

    const config: any = {
      type: chartType,
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: isMobile ? 'bottom' : 'top',
            labels: { font: { family: 'Tahoma', size: fontSize }, boxWidth: isMobile ? 10 : 20 }
          },
          tooltip: {
            callbacks: {
              label: (context: any) => {
                const value = yAxisLabel.includes('10,000') ? context.parsed.y.toFixed(1) : context.parsed.y;
                return `${context.dataset.label}: ${value}`;
              }
            },
            titleFont: { size: fontSize, family: 'Tahoma' },
            bodyFont: { size: fontSize, family: 'Tahoma' }
          }
        },
        scales: chartType === 'radar' ? { r: { pointLabels: { font: { size: fontSize, family: 'Tahoma' } } } } : {
          y: {
            beginAtZero: true,
            title: { display: true, text: yAxisLabel, font: { family: 'Tahoma', size: fontSize } },
            ticks: { font: { size: fontSize, family: 'Tahoma' } }
          },
          x: {
            ticks: { font: { family: 'Tahoma', size: fontSize }, maxRotation: isMobile ? 45 : 0 }
          }
        }
      }
    };

    chartInstanceRef.current = new window.Chart(ctx, config);

  }, [governorateName, governorateData, governorate2Name, governorate2Data, chartType, yAxisLabel, view]);

  const handleDownload = useCallback(async () => {
    if (!chartContainerRef.current || isDownloading) return;
    setIsDownloading(true);
    const filename = governorate2Name 
      ? `مقارنة-${governorateName}-و-${governorate2Name}-${Date.now()}.png`
      : `مخطط-${governorateName}-${Date.now()}.png`;

    try {
      const canvas = await window.html2canvas(chartContainerRef.current, {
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
      onDownloadFeedback('✅ تم تحميل المخطط بنجاح!', 'success');
    } catch (error) {
      console.error("Download failed:", error);
      onDownloadFeedback('❌ فشل تحميل المخطط. جرب الطرق البديلة', 'error');
    } finally {
      setIsDownloading(false);
    }
  }, [governorateName, governorate2Name, isDownloading, onDownloadFeedback]);

  const title = governorate2Name ? `مقارنة: ${governorateName} و ${governorate2Name}` : `محافظة ${governorateName}`;

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 text-center sm:text-right">
          {title}
        </h2>
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-102"
        >
          {isDownloading ? <SpinnerIcon /> : <FileIcon />}
          <span>{isDownloading ? 'جاري التحميل...' : 'حفظ المخطط كصورة'}</span>
        </button>
      </div>
      
      <div ref={chartContainerRef} className="bg-white p-2 sm:p-4 border-2 border-gray-200 rounded-lg">
        <div className="h-64 sm:h-80 md:h-96">
          <canvas ref={canvasRef}></canvas>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
