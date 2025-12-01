import React, { useState } from 'react';
import styled from 'styled-components';
import NavigationBar from './NavigationBar';
import KPICards from './KPICards';
import FlightsTable from './FlightsTable';
import WeatherPanel from './WeatherPanel';
import VisualAnalytics from './VisualAnalytics';
import QuickActions from './QuickActions';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background-color: #F7F9FB;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.div`
  display: flex;
  flex: 1;
  gap: 24px;
  padding: 20px;
  max-width: 1680px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 1200px) {
    flex-direction: column;
    gap: 20px;
  }

  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`;

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

const Dashboard = ({ userRole = 'APOC', onLogout, activeTab, onTabChange }) => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    console.log('Refreshing all metrics...');
  };

  return (
    <DashboardContainer>
      <NavigationBar userRole={userRole} onLogout={onLogout} activeTab={activeTab} onTabChange={onTabChange} />
      <MainContent>
        <ContentArea>
          <KPICards refreshKey={refreshKey} onRefresh={handleRefresh} />
          <VisualAnalytics />
          <FlightsTable refreshKey={refreshKey} onRefresh={handleRefresh} />
          <QuickActions />
        </ContentArea>
        <WeatherPanel />
      </MainContent>
    </DashboardContainer>
  );
};

export default Dashboard;
