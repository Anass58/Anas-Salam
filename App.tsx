import React, { useState, useMemo, useCallback } from 'react';
import { healthData, establishmentsData, governorateKeys } from './constants';
import type { ChartType, HealthData, DataItem } from './types';
import Header from './components/Header';
import Controls from './components/Controls';
import ChartCard from './components/ChartCard';
import TableCard from './components/TableCard';
import SummaryCards from './components/SummaryCards';
import EstablishmentsSummaryCards from './components/EstablishmentsSummaryCards';
import DownloadInstructions from './components/DownloadInstructions';
import Message from './components/Message';
import Tabs from './components/Tabs';

type ViewType = 'indicators' | 'establishments';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('indicators');
  const [selectedGov, setSelectedGov] = useState<string>(governorateKeys[0]);
  const [selectedGov2, setSelectedGov2] = useState<string>('none');
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const activeData: HealthData = view === 'indicators' ? healthData : establishmentsData;

  const selectedGovData = useMemo(() => activeData[selectedGov], [activeData, selectedGov]);
  const selectedGov2Data = useMemo(() => selectedGov2 !== 'none' ? activeData[selectedGov2] : null, [activeData, selectedGov2]);

  // Data for charts and tables, without the total row for establishments view
  const getDisplayData = (govData: { data: DataItem[] } | null) => {
    if (view === 'establishments' && govData) {
      return govData.data.filter(d => d.indicator !== 'إجمالي المنشآت');
    }
    return govData?.data ?? [];
  };

  const displayData = useMemo(() => getDisplayData(selectedGovData), [view, selectedGovData]);
  const displayData2 = useMemo(() => getDisplayData(selectedGov2Data), [view, selectedGov2Data]);

  const showMessage = useCallback((text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  }, []);

  const handleGov1Change = (gov: string) => {
    if (gov === selectedGov2) {
      setSelectedGov2('none');
    }
    setSelectedGov(gov);
  };
  
  const viewConfig = {
    indicators: {
      title: "مقارنة المؤشرات الصحية للمحافظات",
      subtitle: "معدلات لكل 10,000 من السكان (2022 - 2023)",
      summary: <SummaryCards />,
      tableTitlePrefix: "التفاصيل الإحصائية - "
    },
    establishments: {
      title: "مقارنة المنشآت الصحية العامة والخاصة",
      subtitle: "عدد المنشآت لكل محافظة (2022 - 2023)",
      summary: <EstablishmentsSummaryCards data={selectedGovData?.data ?? []} />,
      tableTitlePrefix: "التفاصيل - "
    }
  };
  
  const currentConfig = viewConfig[view];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 min-h-screen p-3 sm:p-6">
      <div className="max-w-7xl mx-auto" id="app-container">
        
        <Header title={currentConfig.title} subtitle={currentConfig.subtitle} />

        <Tabs activeView={view} onViewChange={setView} />

        {message && <Message text={message.text} type={message.type} />}

        <Controls
          governorates={governorateKeys}
          selectedGov={selectedGov}
          onGovChange={handleGov1Change}
          selectedGov2={selectedGov2}
          onGov2Change={setSelectedGov2}
          selectedChartType={chartType}
          onChartTypeChange={setChartType}
        />

        <ChartCard
          governorateName={selectedGovData.name}
          governorateData={displayData}
          governorate2Name={selectedGov2Data?.name}
          governorate2Data={displayData2}
          chartType={chartType}
          onDownloadFeedback={showMessage}
          yAxisLabel={view === 'indicators' ? 'المعدل لكل 10,000' : 'عدد المنشآت'}
          view={view}
        />

        <TableCard
          governorateName={selectedGovData.name}
          governorateData={displayData}
          governorate2Name={selectedGov2Data?.name}
          governorate2Data={displayData2}
          onDownloadFeedback={showMessage}
          tableTitlePrefix={currentConfig.tableTitlePrefix}
          view={view}
        />

        {currentConfig.summary}
        
        <DownloadInstructions />
      </div>
    </div>
  );
};

export default App;
