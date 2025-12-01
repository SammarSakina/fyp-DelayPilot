import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import NavigationBar from './NavigationBar';
import AlertsPanel from './AlertsPanel';

const FlightsContainer = styled.div`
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

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  font-family: 'Inter', sans-serif;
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
`;

const FilterBar = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;
  }
`;

const SearchBox = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 12px 16px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  font-size: 14px;
  background: #ffffff;
  color: #333333;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #1A4B8F;
    box-shadow: 0 0 0 3px rgba(26, 75, 143, 0.1);
  }

  &::placeholder {
    color: #999999;
  }
`;

const FilterSelect = styled.select`
  padding: 12px 16px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  font-size: 14px;
  background: #ffffff;
  color: #333333;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;

  &:focus {
    outline: none;
    border-color: #1A4B8F;
    box-shadow: 0 0 0 3px rgba(26, 75, 143, 0.1);
  }
`;

const TimeToggleContainer = styled.div`
  display: flex;
  background: #f1f3f4;
  border-radius: 8px;
  padding: 2px;
`;

const TimeToggleButton = styled.button`
  padding: 8px 16px;
  border: none;
  background: ${props => props.active ? '#1A4B8F' : 'transparent'};
  color: ${props => props.active ? 'white' : '#666666'};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    color: ${props => props.active ? 'white' : '#1A4B8F'};
  }
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
  flex: 1;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background: #f8f9fa;
`;

const TableHeaderCell = styled.th`
  padding: 16px 20px;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  font-family: 'Inter', sans-serif;
  border-bottom: 1px solid #e1e5e9;

  @media (max-width: 768px) {
    padding: 12px 16px;
    font-size: 14px;
  }
`;

const TableBody = styled.tbody``;

const TableRow = styled.tr`
  border-bottom: 1px solid #f1f3f4;
  transition: background 0.2s ease;
  cursor: pointer;

  &:hover {
    background: rgba(26, 75, 143, 0.05);
  }

  &:nth-child(even) {
    background: #FAFBFD;
  }

  &:nth-child(even):hover {
    background: rgba(26, 75, 143, 0.05);
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.td`
  padding: 16px 20px;
  font-size: 14px;
  color: #333333;
  vertical-align: middle;
  font-family: 'Inter', sans-serif;

  @media (max-width: 768px) {
    padding: 12px 16px;
    font-size: 13px;
  }
`;

const FlightNumber = styled.span`
  font-weight: 600;
  color: #1A4B8F;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const AirlineInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

// Removed circular airline logo to simplify Airline column UI

const RouteInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  white-space: nowrap;
`;

const TimeInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const ScheduledTime = styled.span`
  font-weight: 500;
  color: #333333;
`;

const ActualTime = styled.span`
  font-size: 13px;
  color: #666666;
`;

const DelayBar = styled.div``;

const DelayIndicator = styled.div``;

const DelayValue = styled.span`
  font-weight: 600;
  color: ${props => {
    if (props.value === 0) return '#00A86B';
    if (props.value <= 15) return '#f39c12';
    return '#e74c3c';
  }};
`;

const CauseTag = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => {
    switch(props.cause) {
      case 'Weather': return '#E3F2FD';
      case 'Congestion': return '#FFEBEE';
      case 'Reactionary': return '#F3E5F5';
      default: return '#F5F5F5';
    }
  }};
  color: ${props => {
    switch(props.cause) {
      case 'Weather': return '#1976D2';
      case 'Congestion': return '#D32F2F';
      case 'Reactionary': return '#7B1FA2';
      default: return '#666666';
    }
  }};
`;

const StatusBadge = styled.span`
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  background: ${props => {
    switch(props.status) {
      case 'On-Time': return '#DCFCE7';
      case 'Delayed': return '#FEF3C7';
      case 'Minor Delay': return '#FEF3C7';
      case 'Major Delay': return '#FEE2E2';
      case 'Cancelled': return '#F3F4F6';
      default: return '#F3F4F6';
    }
  }};
  color: ${props => {
    switch(props.status) {
      case 'On-Time': return '#166534';
      case 'Delayed': return '#92400E';
      case 'Minor Delay': return '#92400E';
      case 'Major Delay': return '#991B1B';
      case 'Cancelled': return '#6B7280';
      default: return '#6B7280';
    }
  }};
`;

const ChevronIcon = styled.span`
  color: #999999;
  font-size: 16px;
`;

const MinimizedAlertsPanel = styled.div`
  width: 250px;
  background: linear-gradient(180deg, #FDECEC, #ffffff);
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

const MinimizedAlertsHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid #e1e5e9;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MinimizedAlertsTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const MinimizedAlertIcon = styled.div`
  width: 20px;
  height: 20px;
  background: #e74c3c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 10px;
`;

const MinimizedAlertsContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px;
`;

const MinimizedAlertCard = styled.div`
  padding: 12px;
  border-bottom: 1px solid #f1f3f4;
  border-left: 3px solid ${props => {
    switch(props.severity) {
      case 'moderate': return '#f39c12';
      case 'high': return '#e74c3c';
      default: return '#95a5a6';
    }
  }};
  margin-bottom: 8px;
  border-radius: 0 4px 4px 0;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }
`;

const MinimizedAlertFlight = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #1A4B8F;
  margin-bottom: 4px;
`;

const MinimizedAlertMessage = styled.div`
  font-size: 11px;
  color: #333333;
  line-height: 1.3;
`;

const DetailDrawer = styled.div`
  position: fixed;
  top: 64px;
  right: ${props => props.isOpen ? '0' : '-400px'};
  width: 400px;
  height: calc(100vh - 64px);
  background: white;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  border-left: 1px solid rgba(0, 0, 0, 0.05);
  transition: right 0.3s ease;
  z-index: 1000;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 100%;
    right: ${props => props.isOpen ? '0' : '-100%'};
  }
`;

const DrawerHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid #e1e5e9;
`;

const DrawerTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 8px 0;
`;

const DrawerSubtitle = styled.p`
  font-size: 14px;
  color: #666666;
  margin: 0;
`;

const DrawerContent = styled.div`
  flex: 1;
  padding: 24px;
  overflow-y: auto;
`;

const DrawerSection = styled.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 12px 0;
`;

const PropagationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const PropagationItem = styled.div`
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid #1A4B8F;
`;

const PropagationFlight = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1A4B8F;
  margin-bottom: 4px;
`;

const PropagationDelay = styled.div`
  font-size: 13px;
  color: #666666;
`;

const CauseBreakdown = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CauseItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CauseBar = styled.div`
  flex: 1;
  height: 8px;
  background: #f1f3f4;
  border-radius: 4px;
  overflow: hidden;
`;

const CauseFill = styled.div`
  height: 100%;
  background: ${props => {
    switch(props.cause) {
      case 'Weather': return '#1976D2';
      case 'Congestion': return '#D32F2F';
      case 'Reactionary': return '#7B1FA2';
      default: return '#666666';
    }
  }};
  width: ${props => props.percentage}%;
  transition: width 0.3s ease;
`;

const CauseLabel = styled.div`
  font-size: 14px;
  color: #333333;
  min-width: 100px;
`;

const CausePercentage = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  min-width: 40px;
`;

const DrawerFooter = styled.div`
  padding: 24px;
  border-top: 1px solid #e1e5e9;
  display: flex;
  gap: 12px;
`;

const DrawerButton = styled.button`
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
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

  &:disabled {
    background: #cbd5e1 !important;
    color: #94a3b8 !important;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

const FlightsPage = ({ userRole = 'APOC', onLogout, activeTab, onTabChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [airlineFilter, setAirlineFilter] = useState('All');
  const [destinationFilter, setDestinationFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('Today');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Mock flight data with realistic European airline flights
  const flights = [
    {
      id: 1,
      flightNo: 'LH4421',
      airline: 'Lufthansa',
      route: 'MUC → FRA',
      scheduledTime: '14:30',
      actualTime: '14:32',
      predictedDelay: 2,
      delayDuration: '2 min',
      likelyCause: 'Weather',
      status: 'On-Time'
    },
    {
      id: 2,
      flightNo: 'AF1825',
      airline: 'Air France',
      route: 'CDG → MUC',
      scheduledTime: '15:45',
      actualTime: '16:00',
      predictedDelay: 15,
      delayDuration: '15 min',
      likelyCause: 'ATC',
      status: 'Delayed'
    },
    {
      id: 3,
      flightNo: 'BA952',
      airline: 'British Airways',
      route: 'LHR → MUC',
      scheduledTime: '16:20',
      actualTime: '17:02',
      predictedDelay: 42,
      delayDuration: '42 min',
      likelyCause: 'Reactionary',
      status: 'Major Delay'
    },
    {
      id: 4,
      flightNo: 'KL1856',
      airline: 'KLM Royal Dutch',
      route: 'AMS → MUC',
      scheduledTime: '17:10',
      actualTime: '17:10',
      predictedDelay: 0,
      delayDuration: 'On Time',
      likelyCause: 'Weather',
      status: 'On-Time'
    },
    {
      id: 5,
      flightNo: 'EW7823',
      airline: 'Eurowings',
      route: 'VIE → MUC',
      scheduledTime: '17:35',
      actualTime: '17:47',
      predictedDelay: 12,
      delayDuration: '12 min',
      likelyCause: 'Congestion',
      status: 'Minor Delay'
    },
    {
      id: 6,
      flightNo: 'OS123',
      airline: 'Austrian Airlines',
      route: 'VIE → MUC',
      scheduledTime: '18:00',
      actualTime: 'Cancelled',
      predictedDelay: 0,
      delayDuration: 'N/A',
      likelyCause: 'Weather',
      status: 'Cancelled'
    },
    {
      id: 7,
      flightNo: 'LX456',
      airline: 'Swiss International',
      route: 'ZUR → MUC',
      scheduledTime: '18:30',
      actualTime: '18:45',
      predictedDelay: 15,
      delayDuration: '15 min',
      likelyCause: 'Congestion',
      status: 'Minor Delay'
    },
    {
      id: 8,
      flightNo: 'SN789',
      airline: 'Brussels Airlines',
      route: 'BRU → MUC',
      scheduledTime: '19:15',
      actualTime: '20:30',
      predictedDelay: 75,
      delayDuration: '75 min',
      likelyCause: 'Reactionary',
      status: 'Major Delay'
    }
  ];

  // Shared alerts list (same as dashboard notifications)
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

  const filteredFlights = useMemo(() => {
    return flights.filter(flight => {
      const matchesSearch = flight.flightNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           flight.airline.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || flight.status === statusFilter;
      const matchesAirline = airlineFilter === 'All' || flight.airline === airlineFilter;
      const matchesDestination = destinationFilter === 'All' || flight.route.includes(destinationFilter);
      
      return matchesSearch && matchesStatus && matchesAirline && matchesDestination;
    });
  }, [searchTerm, statusFilter, airlineFilter, destinationFilter]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    console.log('Refreshing flight data...');
  };

  const handleFlightClick = (flight) => {
    setSelectedFlight(flight);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedFlight(null);
  };

  const handleAddToMitigation = () => {
    console.log(`Adding ${selectedFlight?.flightNo} to mitigation board`);
    handleCloseDrawer();
  };

  const getAirlineCode = (airline) => {
    return airline.split(' ').map(word => word.charAt(0)).join('').substring(0, 2);
  };

  return (
    <FlightsContainer>
      <NavigationBar userRole={userRole} onLogout={onLogout} activeTab={activeTab} onTabChange={onTabChange} />
      <MainContent>
        <ContentArea>
          <PageHeader>
            <PageTitle>Flights Overview</PageTitle>
            <RefreshButton onClick={handleRefresh} title="Refresh flight data">
              ↻
            </RefreshButton>
          </PageHeader>

          <FilterBar>
            <SearchBox
              type="text"
              placeholder="Search by flight number or airline..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <FilterSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="On-Time">On-Time</option>
              <option value="Minor Delay">Minor Delay</option>
              <option value="Major Delay">Major Delay</option>
              <option value="Cancelled">Cancelled</option>
            </FilterSelect>

            <FilterSelect
              value={airlineFilter}
              onChange={(e) => setAirlineFilter(e.target.value)}
            >
              <option value="All">All Airlines</option>
              <option value="Lufthansa">Lufthansa</option>
              <option value="Air France">Air France</option>
              <option value="British Airways">British Airways</option>
              <option value="KLM Royal Dutch">KLM Royal Dutch</option>
              <option value="Eurowings">Eurowings</option>
              <option value="Austrian Airlines">Austrian Airlines</option>
              <option value="Swiss International">Swiss International</option>
              <option value="Brussels Airlines">Brussels Airlines</option>
            </FilterSelect>

            <FilterSelect
              value={destinationFilter}
              onChange={(e) => setDestinationFilter(e.target.value)}
            >
              <option value="All">All ARR/DEP</option>
              <option value="MUC">Munich (MUC)</option>
              <option value="FRA">Frankfurt (FRA)</option>
              <option value="CDG">Paris (CDG)</option>
              <option value="LHR">London (LHR)</option>
              <option value="AMS">Amsterdam (AMS)</option>
              <option value="VIE">Vienna (VIE)</option>
              <option value="ZUR">Zurich (ZUR)</option>
              <option value="BRU">Brussels (BRU)</option>
            </FilterSelect>

            <TimeToggleContainer>
              <TimeToggleButton
                active={timeFilter === 'Today'}
                onClick={() => setTimeFilter('Today')}
              >
                Today
              </TimeToggleButton>
              <TimeToggleButton
                active={timeFilter === 'Week'}
                onClick={() => setTimeFilter('Week')}
              >
                Week
              </TimeToggleButton>
              <TimeToggleButton
                active={timeFilter === 'All'}
                onClick={() => setTimeFilter('All')}
              >
                All
              </TimeToggleButton>
            </TimeToggleContainer>
          </FilterBar>

          <TableContainer>
            <Table>
              <TableHead>
                <tr>
                  <TableHeaderCell>Flight No.</TableHeaderCell>
                  <TableHeaderCell>Airline</TableHeaderCell>
                  <TableHeaderCell>Route</TableHeaderCell>
                  <TableHeaderCell>Scheduled Time</TableHeaderCell>
                  <TableHeaderCell>Actual/Predicted Time</TableHeaderCell>
                  <TableHeaderCell>Predicted Delay</TableHeaderCell>
                  <TableHeaderCell>Likely Cause</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell></TableHeaderCell>
                </tr>
              </TableHead>
              <TableBody>
                {filteredFlights.map(flight => (
                  <TableRow key={flight.id} onClick={() => handleFlightClick(flight)}>
                    <TableCell>
                      <FlightNumber>{flight.flightNo}</FlightNumber>
                    </TableCell>
                    <TableCell>
                      <AirlineInfo>
                        {flight.airline}
                      </AirlineInfo>
                    </TableCell>
                  <TableCell>
                    <RouteInfo>{flight.route}</RouteInfo>
                  </TableCell>
                    <TableCell>
                      <ScheduledTime>{flight.scheduledTime}</ScheduledTime>
                    </TableCell>
                    <TableCell>
                      <TimeInfo>
                        <ActualTime>{flight.actualTime}</ActualTime>
                      </TimeInfo>
                    </TableCell>
                  <TableCell>
                    <DelayValue value={flight.predictedDelay}>
                      {flight.status === 'On-Time' ? '--' : (flight.predictedDelay === 0 ? '--' : `${flight.predictedDelay} min`)}
                    </DelayValue>
                  </TableCell>
                    <TableCell>
                      {(() => {
                        if (flight.status === 'On-Time') return '--';
                        const normalizeCause = (c) => {
                          if (!c) return '--';
                          const v = c.toLowerCase();
                          if (v.includes('weather')) return 'Weather';
                          if (v.includes('congestion') || v.includes('atc')) return 'Congestion';
                          return 'Reactionary';
                        };
                        const normalized = normalizeCause(flight.likelyCause);
                        return <CauseTag cause={normalized}>{normalized}</CauseTag>;
                      })()}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={flight.status}>
                        {flight.status}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <ChevronIcon>›</ChevronIcon>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </ContentArea>

        <MinimizedAlertsPanel>
          <MinimizedAlertsHeader>
            <MinimizedAlertsTitle>
              <MinimizedAlertIcon>⚠</MinimizedAlertIcon>
              Active Alerts
            </MinimizedAlertsTitle>
          </MinimizedAlertsHeader>
          <MinimizedAlertsContent>
            {alerts.map(alert => (
              <MinimizedAlertCard key={alert.id} severity={alert.severity}>
                <MinimizedAlertFlight>{alert.flightNo}</MinimizedAlertFlight>
                <MinimizedAlertMessage>
                  {alert.message}
                </MinimizedAlertMessage>
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button
                    style={{ padding: '6px 12px', borderRadius: 6, border: 'none', background: '#f1f3f4', color: '#333333', cursor: 'pointer' }}
                    onClick={(e) => { e.stopPropagation(); console.log(`Dismissing alert ${alert.id}`); }}
                  >
                    Dismiss
                  </button>
                  <button
                    style={{ padding: '6px 12px', borderRadius: 6, border: 'none', background: '#1A4B8F', color: '#fff', cursor: 'pointer' }}
                    onClick={(e) => { e.stopPropagation(); console.log(`Adding flight ${alert.flightNo} to mitigation board`); }}
                  >
                    Add to Board
                  </button>
                </div>
              </MinimizedAlertCard>
            ))}
          </MinimizedAlertsContent>
        </MinimizedAlertsPanel>
      </MainContent>

      <DetailDrawer isOpen={drawerOpen}>
        {selectedFlight && (
          <>
            <DrawerHeader>
              <DrawerTitle>{selectedFlight.flightNo}</DrawerTitle>
              <DrawerSubtitle>{selectedFlight.route} • {selectedFlight.airline}</DrawerSubtitle>
            </DrawerHeader>

            <DrawerContent>
              <DrawerSection>
                <SectionTitle>Predicted Delay & Status</SectionTitle>
                <p style={{ margin: 0, fontSize: '14px', color: '#666666' }}>
                  Delay: {selectedFlight.status === 'On-Time' ? '--' : (selectedFlight.predictedDelay === 0 ? 'On Time' : `${selectedFlight.predictedDelay} minutes`)}
                </p>
                <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: '#666666' }}>
                  Status: {selectedFlight.status}
                </p>
              </DrawerSection>

              <DrawerSection>
                <SectionTitle>Propagation Impact</SectionTitle>
                {selectedFlight.flightNo === 'BA952' ? (
                  <PropagationList>
                    <PropagationItem>
                      <PropagationFlight>Impacts Flight LH305</PropagationFlight>
                      <PropagationDelay>+22 min delay</PropagationDelay>
                    </PropagationItem>
                    <PropagationItem>
                      <PropagationFlight>Impacts Flight AF1825</PropagationFlight>
                      <PropagationDelay>+15 min delay</PropagationDelay>
                    </PropagationItem>
                  </PropagationList>
                ) : selectedFlight.flightNo === 'SN789' ? (
                  <PropagationList>
                    <PropagationItem>
                      <PropagationFlight>Impacts Flight EW7823</PropagationFlight>
                      <PropagationDelay>+8 min delay</PropagationDelay>
                    </PropagationItem>
                  </PropagationList>
                ) : (
                  <p style={{ margin: 0, fontSize: '14px', color: '#666666' }}>
                    No propagation detected
                  </p>
                )}
              </DrawerSection>

              <DrawerSection>
                <SectionTitle>Cause Breakdown</SectionTitle>
                <CauseBreakdown>
                  {selectedFlight.status === 'On-Time' ? (
                    <p style={{ margin: 0, fontSize: '14px', color: '#666666' }}>No cause identified</p>
                  ) : (
                    (() => {
                      const normalizeCause = (c) => {
                        if (!c) return 'Reactionary';
                        const v = c.toLowerCase();
                        if (v.includes('weather')) return 'Weather';
                        if (v.includes('congestion') || v.includes('atc')) return 'Congestion';
                        return 'Reactionary';
                      };
                      const primary = normalizeCause(selectedFlight.likelyCause);
                      const secondary = primary === 'Weather' ? 'Reactionary' : 'Weather';
                      return (
                        <>
                          <CauseItem>
                            <CauseLabel>{primary}</CauseLabel>
                            <CauseBar>
                              <CauseFill cause={primary} percentage={70} />
                            </CauseBar>
                            <CausePercentage>70%</CausePercentage>
                          </CauseItem>
                          <CauseItem>
                            <CauseLabel>{secondary}</CauseLabel>
                            <CauseBar>
                              <CauseFill cause={secondary} percentage={30} />
                            </CauseBar>
                            <CausePercentage>30%</CausePercentage>
                          </CauseItem>
                        </>
                      );
                    })()
                  )}
                </CauseBreakdown>
              </DrawerSection>
            </DrawerContent>

            <DrawerFooter>
              <DrawerButton
                primary
                onClick={handleAddToMitigation}
                disabled={!['Delayed', 'Minor Delay', 'Major Delay'].includes(selectedFlight.status)}
                title={['Delayed', 'Minor Delay', 'Major Delay'].includes(selectedFlight.status) ? 'Add to Mitigation Board' : 'Only delayed flights can be added'}
              >
                Add to Mitigation Board
              </DrawerButton>
              <DrawerButton onClick={handleCloseDrawer}>
                Close
              </DrawerButton>
            </DrawerFooter>
          </>
        )}
      </DetailDrawer>

      {/* Backdrop for drawer */}
      {drawerOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 999,
          }}
          onClick={handleCloseDrawer}
        />
      )}
    </FlightsContainer>
  );
};

export default FlightsPage;
