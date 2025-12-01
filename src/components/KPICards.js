import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import KPIReportModal from './KPIReportModal';

const KPIContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const KPIRow = styled.div`
  display: flex;
  gap: 16px;
  flex: 1;

  @media (max-width: 1200px) {
    flex-wrap: wrap;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const RowHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px; /* equal vertical spacing */
  margin-left: 12px; /* spacing from last KPI card */
`;

const IconStack = styled.div`
  display: flex;
  flex-direction: row; /* icons on the same row */
  align-items: center;
  gap: 12px; /* spacing between icons */
`;

const ReportButton = styled.button`
  background: linear-gradient(180deg, #1A4B8F, #153a6e);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(26, 75, 143, 0.2);
`;

const BellButton = styled.button`
  background: #1A4B8F;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  box-shadow: 0 2px 8px rgba(26, 75, 143, 0.2);
`;

const Dot = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  background: #E74C3C;
  border-radius: 50%;
`;

const DropdownWrapper = styled.div`
  position: relative;
`;

const Dropdown = styled.div`
  position: absolute;
  right: 0;
  top: 8px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
  width: 300px;
  z-index: 50;
`;

const DropdownHeader = styled.div`
  padding: 10px 12px;
  border-bottom: 1px solid #f3f4f6;
  font-weight: 600;
  font-size: 13px;
  color: #333;
`;

const DropdownBody = styled.div`
  padding: 10px 12px;
  font-size: 12px;
  color: #333;
`;

const NoticeCard = styled.div`
  margin-bottom: 10px;
`;

const NoticeActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

const NoticeButton = styled.button`
  padding: 6px 10px;
  background: ${props => props.primary ? '#1A4B8F' : '#f1f3f4'};
  color: ${props => props.primary ? '#fff' : '#333'};
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
`;


const RefreshButton = styled.button`
  background: #1A4B8F;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(26, 75, 143, 0.2);

  &:hover {
    background: #0f3a73;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(26, 75, 143, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    align-self: flex-end;
  }
`;

const KPICard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  flex: 1;
  min-width: 180px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 1200px) {
    min-width: 160px;
  }

  @media (max-width: 768px) {
    min-width: auto;
    padding: 16px;
  }
`;

const KPITitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #666666;
  margin: 0 0 8px 0;
  text-transform: capitalize;
  letter-spacing: 0.3px;
`;

const KPIContent = styled.div`
  display: flex;
  align-items: left;
  gap: 12px;
  justify-content: center;
  flex-direction: column;
  text-align: center;
`;

const OnTimeContent = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: space-between;
  width: 100%;
`;

const OnTimeInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
`;

const OnTimeChart = styled.div`
  flex-shrink: 0;
`;

const CircularProgress = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: conic-gradient(${props => props.color || '#00A86B'} ${props => props.percentage * 3.6}deg, #e1e5e9 ${props => props.percentage * 3.6}deg);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::before {
    content: '';
    width: 40px;
    height: 40px;
    background: white;
    border-radius: 50%;
    position: absolute;
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;

    &::before {
      width: 32px;
      height: 32px;
    }
  }
`;

const PercentageText = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.color || '#00A86B'};
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const NumericValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #333333;
  margin-bottom: 1px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const TrendArrow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.up ? '#00A86B' : '#e74c3c'};
`;

const Badge = styled.div`
  background: ${props => props.color || '#e74c3c'};
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-left: auto;
`;

const HorizontalBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e1e5e9;
  border-radius: 4px;
  overflow: hidden;
  margin: 8px 0;
`;

const BarFill = styled.div`
  height: 100%;
  width: ${props => props.percentage}%;
  background: ${props => props.color || '#1A4B8F'};
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const BarLabel = styled.div`
  font-size: 12px;
  color: #666666;
  margin-top: 4px;
`;

const AlertIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${props => props.color || '#e74c3c'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  position: relative;

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 18px;
  }
`;

const AlertCount = styled.div`
  position: absolute;
  top: -4px;
  right: -4px;
  background: white;
  color: ${props => props.color || '#e74c3c'};
  border: 2px solid ${props => props.color || '#e74c3c'};
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
`;

const KPIIcon = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  background: ${props => props.color || '#1A4B8F'};
  color: white;
`;

const KPIMetric = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  padding-top: 10px;
  align-items: bottom;
  justify-content: bottom;
  flex: 1;
  text-align: left;
`;

const KPINumber = styled.div`
  font-size: 29px;
  font-weight: 700;
  color: #333333;
  margin-top: 10px;
  margin-bottom: 1px;
  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const KPICards = ({ refreshKey, onRefresh }) => {
  const [reportOpen, setReportOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasNew, setHasNew] = useState(true);
  const dropdownRef = useRef(null);
  // Use the same alerts content as AlertsPanel (compact rendering)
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

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener('mousedown', onClickOutside);
    }
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [showNotifications]);
  // Real-world Munich Airport (MUC) daily flight data
  const kpiData = {
    totalFlights: { value: 1568 }, // Munich Airport averages ~1,568 flights per day
    delayedFlights: { value: 234 }, // Approximately 15% delay rate
    averageDelay: { value: 28 }, // Average delay around 28 minutes
    onTimePerformance: { value: 85.1 } // Munich Airport's typical OTP
  };

  return (
    <KPIContainer>
      <RowHeader>
        <KPIRow>
        <KPICard>
          <KPITitle>Total Flights Today</KPITitle>
          <KPIMetric>
            <KPINumber>{kpiData.totalFlights.value.toLocaleString()}</KPINumber>
          </KPIMetric>
        </KPICard>

        <KPICard>
          <KPITitle>Delayed Flights</KPITitle>
          <KPIMetric>
            <KPINumber>{kpiData.delayedFlights.value}</KPINumber>
          </KPIMetric>
        </KPICard>

        <KPICard>
          <KPITitle>Avg. Delay Duration</KPITitle>
          <KPIMetric>
            <KPINumber>{kpiData.averageDelay.value} min</KPINumber>
          </KPIMetric>
        </KPICard>

        <KPICard>
          <KPITitle>On-Time Performance</KPITitle>
          <KPIMetric>
            <KPINumber>{kpiData.onTimePerformance.value}%</KPINumber>
          </KPIMetric>
        </KPICard>
        </KPIRow>
        <Actions>
          <ReportButton onClick={() => setReportOpen(true)}>Generate KPI Report</ReportButton>
          <IconStack>
            <RefreshButton onClick={onRefresh} title="Refresh all metrics">↻</RefreshButton>
            <DropdownWrapper ref={dropdownRef}>
              <BellButton
                onClick={() => { setShowNotifications(!showNotifications); setHasNew(false); }}
                title="Notifications"
                aria-label="Notifications"
              >
                🔔
                {hasNew && <Dot />}
              </BellButton>
              {showNotifications && (
                <Dropdown>
                  <DropdownHeader>Notifications</DropdownHeader>
                  <DropdownBody>
                    {alerts.map(alert => (
                      <NoticeCard key={alert.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <div style={{ fontWeight: 600, color: '#1A4B8F' }}>{alert.flightNo}</div>
                          <div style={{ color: '#666' }}>{alert.time}</div>
                        </div>
                        <div style={{ lineHeight: 1.35 }}>{alert.message}</div>
                        <NoticeActions>
                          <NoticeButton onClick={() => handleDismiss(alert.id)}>Dismiss</NoticeButton>
                          <NoticeButton primary onClick={() => handleAddToBoard(alert.flightNo)}>Add to Board</NoticeButton>
                        </NoticeActions>
                      </NoticeCard>
                    ))}
                  </DropdownBody>
                </Dropdown>
              )}
            </DropdownWrapper>
          </IconStack>
        </Actions>
      </RowHeader>

      <KPIReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        kpiSource={{ kpis: {
          totalFlights: kpiData.totalFlights.value,
          delayedFlights: kpiData.delayedFlights.value,
          averageDelay: kpiData.averageDelay.value,
          onTimePerformance: kpiData.onTimePerformance.value
        }}}
      />
    </KPIContainer>
  );
};

export default KPICards;
