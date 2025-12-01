import React, { useState } from 'react';
import styled from 'styled-components';

const AlertsContainer = styled.div`
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  max-height: 600px;

  @media (max-width: 1200px) {
    width: 100%;
    max-height: 400px;
  }

  @media (max-width: 768px) {
    max-height: 300px;
  }
`;

const AlertsHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #e1e5e9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #f8f9fa;
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const AlertsTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AlertIcon = styled.div`
  width: 24px;
  height: 24px;
  background: #e74c3c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #666666;
  cursor: pointer;
  font-size: 18px;
  transition: transform 0.2s ease;
  transform: ${props => props.collapsed ? 'rotate(180deg)' : 'rotate(0deg)'};

  &:hover {
    color: #333333;
  }
`;

const AlertsContent = styled.div`
  flex: 1;
  overflow-y: auto;
  display: ${props => props.collapsed ? 'none' : 'flex'};
  flex-direction: column;
`;

const AlertCard = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid #f1f3f4;
  border-left: 4px solid ${props => {
    switch(props.severity) {
      case 'moderate': return '#f39c12';
      case 'high': return '#e74c3c';
      default: return '#95a5a6';
    }
  }};
  transition: background 0.2s ease;

  &:hover {
    background: #f8f9fa;
  }

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;

const AlertHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const AlertFlight = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1A4B8F;
`;

const AlertTime = styled.div`
  font-size: 12px;
  color: #666666;
`;

const AlertMessage = styled.div`
  font-size: 13px;
  color: #333333;
  line-height: 1.4;
  margin-bottom: 12px;
`;

const AlertActions = styled.div`
  display: flex;
  gap: 8px;
`;

const AlertButton = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${props => props.primary ? `
    background: #1A4B8F;
    color: white;

    &:hover {
      background: #0f3a73;
    }
  ` : `
    background: #f1f3f4;
    color: #666666;

    &:hover {
      background: #e1e5e9;
      color: #333333;
    }
  `}
`;

const EmptyState = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: #666666;
  font-size: 14px;
`;

const AlertsPanel = () => {
  const [collapsed, setCollapsed] = useState(false);

  // Mock alerts data - in real app this would come from API
  const alerts = [
    {
      id: 1,
      flightNo: 'AA1234',
      severity: 'high',
      message: 'Potential cause: Weather - Thunderstorms in departure area. Estimated delay: 45 minutes.',
      time: '2 min ago'
    },
    {
      id: 2,
      flightNo: 'DL5678',
      severity: 'moderate',
      message: 'Potential cause: Congestion in airspace - Ground crew shortage causing boarding delays. Expected delay: 15 minutes.',
      time: '8 min ago'
    },
    {
      id: 3,
      flightNo: 'UA9012',
      severity: 'high',
      message: 'Potential cause: Reactionary delay - Late inbound flight. Estimated delay: 60+ minutes.',
      time: '12 min ago'
    }
  ];

  const handleDismiss = (alertId) => {
    console.log(`Dismissing alert ${alertId}`);
  };

  const handleAddToBoard = (flightNo) => {
    console.log(`Adding flight ${flightNo} to mitigation board`);
  };

  return (
    <AlertsContainer>
      <AlertsHeader onClick={() => setCollapsed(!collapsed)}>
        <AlertsTitle>
          <AlertIcon>⚠</AlertIcon>
          Active Alerts
        </AlertsTitle>
        <ToggleButton collapsed={collapsed}>▼</ToggleButton>
      </AlertsHeader>
      
      <AlertsContent collapsed={collapsed}>
        {alerts.length === 0 ? (
          <EmptyState>
            No active alerts at this time.
          </EmptyState>
        ) : (
          alerts.map(alert => (
            <AlertCard key={alert.id} severity={alert.severity}>
              <AlertHeader>
                <AlertFlight>{alert.flightNo}</AlertFlight>
                <AlertTime>{alert.time}</AlertTime>
              </AlertHeader>
              
              <AlertMessage>
                {alert.message}
              </AlertMessage>
              
              <AlertActions>
                <AlertButton onClick={() => handleDismiss(alert.id)}>
                  Dismiss
                </AlertButton>
                <AlertButton 
                  primary 
                  onClick={() => handleAddToBoard(alert.flightNo)}
                >
                  Add to Board
                </AlertButton>
              </AlertActions>
            </AlertCard>
          ))
        )}
      </AlertsContent>
    </AlertsContainer>
  );
};

export default AlertsPanel;
