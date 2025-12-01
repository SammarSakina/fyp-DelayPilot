import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import NavigationBar from './NavigationBar';

const PageContainer = styled.div`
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
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  font-family: 'Inter', sans-serif;
`;

const Panels = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: 1200px) {
    flex-direction: column;
  }
`;

const PanelCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const ControlPanel = styled(PanelCard)`
  flex: 0 0 420px; /* fixed control panel width to keep layout stable */
  min-width: 360px;
  padding: 20px;
`;

const ResultPanel = styled(PanelCard)`
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 260px; /* reserve space so width/height don't shift on first run */
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #333333;
`;

const TextInput = styled.input`
  padding: 12px 14px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #1A4B8F;
    box-shadow: 0 0 0 3px rgba(26, 75, 143, 0.1);
  }

  &::placeholder {
    color: #9ca3af; /* gray */
  }
`;

const Select = styled.select`
  padding: 12px 14px;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: #fff;
  color: #333333;

  &:focus {
    border-color: #1A4B8F;
    box-shadow: 0 0 0 3px rgba(26, 75, 143, 0.1);
  }

  /* Grey-out placeholder when value is empty and select is required */
  &:invalid {
    color: #9ca3af;
  }

  option { color: #333333; }
  option[value=""] {
    color: #9ca3af;
  }
`;

const Range = styled.input`
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  border-radius: 999px;
  background: #fde7cc; /* light orange track */
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #F57C00; /* orange */
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }

  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #F57C00;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }

  &::-moz-range-track {
    height: 6px;
    border-radius: 999px;
    background: #fde7cc;
  }

  &::-ms-fill-lower { background: #F57C00; }
  &::-ms-fill-upper { background: #fde7cc; }
`;

const Inline = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const HelperText = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

const Button = styled.button`
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  ${props => props.primary ? `
    background: #1A4B8F;
    color: white;
    &:hover { background: #0f3a73; }
  ` : `
    background: #f1f3f4;
    color: #333333;
    &:hover { background: #e1e5e9; }
  `}

  &:disabled {
    background: #cbd5e1 !important;
    color: #94a3b8 !important;
    cursor: not-allowed;
  }
`;

const KPICards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const KPICard = styled.div`
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
`;

const KPIValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #333333;
`;

const KPILabel = styled.div`
  font-size: 12px;
  color: #666666;
  font-weight: 600;
  text-transform: uppercase;
`;

const ConnectedFlightsRow = styled.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 6px;
`;

const ConnectedCard = styled.div`
  min-width: 220px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 10px;
  padding: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

const ConnectedTitle = styled.div`
  font-weight: 700;
  color: #1A4B8F;
  margin-bottom: 6px;
`;

const DelayBadge = styled.span`
  padding: 6px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
  color: ${props => props.severity === 'high' ? '#991B1B' : props.severity === 'moderate' ? '#92400E' : '#166534'};
  background: ${props => props.severity === 'high' ? '#FEE2E2' : props.severity === 'moderate' ? '#FEF3C7' : '#DCFCE7'};
`;

const Message = styled.div`
  font-size: 13px;
  color: #6b7280;
  margin-top: 6px;
`;

const flightsMock = [
  { id: 1, flightNo: 'LH4421', direction: 'outbound', status: 'On-Time' },
  { id: 2, flightNo: 'AF1825', direction: 'inbound', status: 'Minor Delay' },
  { id: 3, flightNo: 'BA952', direction: 'outbound', status: 'Major Delay' },
  { id: 4, flightNo: 'KL1856', direction: 'outbound', status: 'On-Time' },
  { id: 5, flightNo: 'EW7823', direction: 'inbound', status: 'Minor Delay' },
  { id: 6, flightNo: 'OS123', direction: 'inbound', status: 'Cancelled' },
  { id: 7, flightNo: 'LX456', direction: 'inbound', status: 'On-Time' },
  { id: 8, flightNo: 'SN789', direction: 'inbound', status: 'Major Delay' },
  { id: 9, flightNo: 'UA9012', direction: 'not_started', status: 'On-Time' },
];

const SimulationPage = ({ userRole = 'APOC', onLogout, activeTab, onTabChange }) => {
  const [selectedFlightId, setSelectedFlightId] = useState('');
  const [weather, setWeather] = useState('');
  const [traffic, setTraffic] = useState(2); // 0..4 => Low..High
  const [timeAdjust, setTimeAdjust] = useState(0);
  const [depAdjust, setDepAdjust] = useState(0);
  const [arrAdjust, setArrAdjust] = useState(0);
  const [results, setResults] = useState(null);

  const selectedFlight = useMemo(() => flightsMock.find(f => String(f.id) === String(selectedFlightId)), [selectedFlightId]);

  const disableSimulation = useMemo(() => {
    if (!selectedFlight) return false;
    return selectedFlight.status === 'Cancelled' || selectedFlight.status === 'Landed';
  }, [selectedFlight]);

  const trafficLabel = ['Low', 'Low-Mid', 'Medium', 'Mid-High', 'High'][traffic] || 'Medium';

  const getIsOutbound = selectedFlight && selectedFlight.direction === 'outbound';
  const getIsInbound = selectedFlight && selectedFlight.direction === 'inbound';
  const getIsNotStarted = selectedFlight && selectedFlight.direction === 'not_started';

  const handleRun = () => {
    // Mock simulation logic using simple heuristics
    const base = 5;
    const weatherImpact = {
      Clear: 0,
      Rain: 8,
      Fog: 12,
      Thunderstorm: 25,
      Snow: 18,
    }[weather] || 4;

    const trafficImpact = traffic * 5; // 0..20
    const effectiveAdjust = getIsOutbound ? depAdjust : getIsInbound ? arrAdjust : Math.max(depAdjust, arrAdjust);
    const timeImpact = Math.max(0, Math.min(30, Math.abs(Number(effectiveAdjust))));
    const predictedDelay = Math.min(120, base + weatherImpact + trafficImpact + Math.floor(timeImpact / 2));
    const delayProbability = Math.min(99, 40 + traffic * 10 + (weatherImpact > 10 ? 20 : 0));

    const affectedFlightsCount = Math.max(0, Math.floor(predictedDelay / 15));
    const connected = Array.from({ length: affectedFlightsCount }).map((_, i) => {
      const added = Math.max(5, Math.min(45, Math.floor(predictedDelay / (i + 2))));
      const severity = added >= 25 ? 'high' : added >= 12 ? 'moderate' : 'minor';
      return { id: i + 1, flightNo: `CN${i + 1}${(selectedFlight?.flightNo || 'NA').slice(0,2)}`, addedDelay: added, severity };
    });

    setResults({ predictedDelay, delayProbability, affectedFlightsCount, connected });
  };

  const handleReset = () => {
    setWeather('Clear');
    setTraffic(2);
    setTimeAdjust(0);
    setDepAdjust(0);
    setArrAdjust(0);
    setSelectedFlightId('');
    setResults(null);
  };

  return (
    <PageContainer>
      <NavigationBar userRole={userRole} onLogout={onLogout} activeTab={activeTab} onTabChange={onTabChange} />
      <MainContent>
        <ContentArea>
          <PageHeader>
            <Title>Flight Delay Simulation Tool</Title>
          </PageHeader>

          <Panels>
            <ControlPanel>
              <FieldGroup>
                <Label>Flight</Label>
                <Select value={selectedFlightId} onChange={(e) => setSelectedFlightId(e.target.value)} required>
                  <option value="" disabled>Select a flight...</option>
                  {flightsMock.map(f => (
                    <option key={f.id} value={f.id}>{f.flightNo} • {f.direction} • {f.status}</option>
                  ))}
                </Select>
              </FieldGroup>

              <FieldGroup>
                <Label>Weather Condition</Label>
                <Select value={weather} onChange={(e) => setWeather(e.target.value)} required>
                  <option value="" disabled>Select weather...</option>
                  <option>Clear</option>
                  <option>Rain</option>
                  <option>Fog</option>
                  <option>Thunderstorm</option>
                  <option>Snow</option>
                </Select>
              </FieldGroup>

              <FieldGroup>
                <Label>Traffic Load: {trafficLabel}</Label>
                <Range type="range" min={0} max={4} step={1} value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} />
                <HelperText>Low to High airport congestion</HelperText>
              </FieldGroup>

              <FieldGroup>
                <Label>Departure Time Adjustment (min)</Label>
                <Inline>
                  <TextInput
                    type="number"
                    value={depAdjust}
                    onChange={(e) => setDepAdjust(Number(e.target.value))}
                    placeholder="e.g. 10 (minutes)"
                    disabled={disableSimulation || (!!selectedFlight && selectedFlight.direction === 'inbound')}
                    list="depTimeOptions"
                  />
                </Inline>
                <datalist id="depTimeOptions">
                  <option value="5" />
                  <option value="10" />
                  <option value="15" />
                  <option value="20" />
                  <option value="30" />
                  <option value="45" />
                  <option value="60" />
                </datalist>
              </FieldGroup>

              <FieldGroup>
                <Label>Arrival Time Adjustment (min)</Label>
                <Inline>
                  <TextInput
                    type="number"
                    value={arrAdjust}
                    onChange={(e) => setArrAdjust(Number(e.target.value))}
                    placeholder="e.g. 10 (minutes)"
                    disabled={disableSimulation || (!!selectedFlight && selectedFlight.direction === 'outbound')}
                    list="arrTimeOptions"
                  />
                </Inline>
                <datalist id="arrTimeOptions">
                  <option value="5" />
                  <option value="10" />
                  <option value="15" />
                  <option value="20" />
                  <option value="30" />
                  <option value="45" />
                  <option value="60" />
                </datalist>
                {disableSimulation && (
                  <Message>Simulation not applicable – flight already completed or cancelled.</Message>
                )}
              </FieldGroup>

              <Actions>
                <Button primary onClick={handleRun} disabled={!selectedFlight || disableSimulation}>Run Simulation</Button>
                <Button onClick={handleReset}>Reset Inputs</Button>
              </Actions>
            </ControlPanel>

            <ResultPanel>
              {results ? (
                <>
                  <KPICards>
                    <KPICard>
                      <KPIValue>{results.predictedDelay} min</KPIValue>
                      <KPILabel>Predicted Delay</KPILabel>
                    </KPICard>
                    <KPICard>
                      <KPIValue>{results.delayProbability}%</KPIValue>
                      <KPILabel>Delay Probability</KPILabel>
                    </KPICard>
                    <KPICard>
                      <KPIValue>{results.affectedFlightsCount}</KPIValue>
                      <KPILabel>Affected Flights</KPILabel>
                    </KPICard>
                  </KPICards>

                  <div style={{ fontWeight: 700, color: '#333333', marginTop: 4, marginBottom: 4 }}>Connected Flights Impact</div>
                  {results.connected.length === 0 ? (
                    <Message>No connected flights impacted.</Message>
                  ) : (
                    <ConnectedFlightsRow>
                      {results.connected.map(cf => (
                        <ConnectedCard key={cf.id}>
                          <ConnectedTitle>{cf.flightNo}</ConnectedTitle>
                          <DelayBadge severity={cf.severity}>+{cf.addedDelay} min</DelayBadge>
                        </ConnectedCard>
                      ))}
                    </ConnectedFlightsRow>
                  )}
                </>
              ) : (
                <Message>Run a simulation to see predicted delay and connected flight impact.</Message>
              )}
            </ResultPanel>
          </Panels>
        </ContentArea>
      </MainContent>
    </PageContainer>
  );
};

export default SimulationPage;


