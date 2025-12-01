import React from 'react';
import styled from 'styled-components';

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
`;

const TableHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #e1e5e9;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const TableTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin: 0;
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
  font-size: 12px;
  font-weight: 600;
  color: #666666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #e1e5e9;

  @media (max-width: 768px) {
    padding: 12px 16px;
    font-size: 11px;
  }
`;

const TableBody = styled.tbody``;

const TableRow = styled.tr`
  border-bottom: 1px solid #f1f3f4;
  transition: background 0.2s ease;

  &:hover {
    background: #f8f9fa;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.td`
  padding: 16px 20px;
  font-size: 13px;
  color: #333333;
  vertical-align: middle;

  @media (max-width: 768px) {
    padding: 12px 16px;
    font-size: 12px;
  }
`;

const StatusPill = styled.span`
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => {
    switch(props.status) {
      case 'on-time': return '#DCFCE7';
      case 'moderate': return '#FEF3C7';
      case 'high': return '#FEE2E2';
      default: return '#F3F4F6';
    }
  }};
  color: ${props => {
    switch(props.status) {
      case 'on-time': return '#166534';
      case 'moderate': return '#92400E';
      case 'high': return '#991B1B';
      default: return '#6B7280';
    }
  }};
`;

const DelayValue = styled.span`
  font-weight: 600;
  color: ${props => {
    if (props.value === 0) return '#00A86B';
    if (props.value <= 15) return '#f39c12';
    return '#e74c3c';
  }};
`;

const AirlineLogo = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #1A4B8F;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  margin-right: 8px;
`;

const AirlineInfo = styled.div`
  display: flex;
  align-items: center;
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

const FlightNumber = styled.span`
  font-weight: 600;
  color: #1A4B8F;
`;

const FlightsTable = ({ refreshKey, onRefresh }) => {
  // European airlines operating at Munich Airport (MUC)
  const flights = [
    {
      id: 1,
      flightNo: 'LH4421',
      airline: 'Lufthansa',
      arrivalAirport: 'Munich (MUC)',
      destinationAirport: 'Frankfurt (FRA)',
      predictedDelay: 0,
      status: 'on-time'
    },
    {
      id: 2,
      flightNo: 'AF1825',
      airline: 'Air France',
      arrivalAirport: 'Munich (MUC)',
      destinationAirport: 'Paris (CDG)',
      predictedDelay: 15,
      status: 'moderate'
    },
    {
      id: 3,
      flightNo: 'BA952',
      airline: 'British Airways',
      arrivalAirport: 'Munich (MUC)',
      destinationAirport: 'London (LHR)',
      predictedDelay: 42,
      status: 'high'
    },
    {
      id: 4,
      flightNo: 'KL1856',
      airline: 'KLM Royal Dutch',
      arrivalAirport: 'Amsterdam (AMS)',
      destinationAirport: 'Munich (MUC)',
      predictedDelay: 0,
      status: 'on-time'
    },
    {
      id: 5,
      flightNo: 'EW7823',
      airline: 'Eurowings',
      arrivalAirport: 'Munich (MUC)',
      destinationAirport: 'Vienna (VIE)',
      predictedDelay: 12,
      status: 'moderate'
    }
  ];

  const getStatusText = (status) => {
    switch(status) {
      case 'on-time': return 'On Time';
      case 'moderate': return 'Minor Delay';
      case 'high': return 'Major Delay';
      default: return 'Unknown';
    }
  };

  const getAirlineCode = (airline) => {
    return airline.split(' ').map(word => word.charAt(0)).join('').substring(0, 2);
  };

  return (
    <TableContainer>
      <TableHeader>
        <TableTitle>Recent Flights</TableTitle>
      </TableHeader>
      
      <Table>
        <TableHead>
          <tr>
            <TableHeaderCell>Flight No</TableHeaderCell>
            <TableHeaderCell>Airline</TableHeaderCell>
            <TableHeaderCell>Arrival Airport</TableHeaderCell>
            <TableHeaderCell>Destination Airport</TableHeaderCell>
            <TableHeaderCell>Predicted Delay</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
          </tr>
        </TableHead>
        <TableBody>
          {flights.map(flight => (
            <TableRow key={flight.id}>
              <TableCell>
                <FlightNumber>{flight.flightNo}</FlightNumber>
              </TableCell>
              <TableCell>
                <AirlineInfo>
                  <AirlineLogo>{getAirlineCode(flight.airline)}</AirlineLogo>
                  {flight.airline}
                </AirlineInfo>
              </TableCell>
              <TableCell>{flight.arrivalAirport}</TableCell>
              <TableCell>{flight.destinationAirport}</TableCell>
              <TableCell>
                <DelayValue value={flight.predictedDelay}>
                  {flight.predictedDelay === 0 ? 'On Time' : `${flight.predictedDelay} min`}
                </DelayValue>
              </TableCell>
              <TableCell>
                <StatusPill status={flight.status}>
                  {getStatusText(flight.status)}
                </StatusPill>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default FlightsTable;
