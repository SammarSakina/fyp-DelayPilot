import React from 'react';
import styled from 'styled-components';

const ActionsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 24px 0;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    padding: 20px 0;
  }
`;

const ActionButton = styled.button`
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 180px;
  justify-content: center;

  ${props => {
    switch(props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #1A4B8F 0%, #2E7D8F 100%);
          color: white;
          border: none;
          box-shadow: 0 4px 16px rgba(26, 75, 143, 0.3);

          &:hover {
            background: linear-gradient(135deg, #0f3a73 0%, #1A4B8F 100%);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(26, 75, 143, 0.4);
          }
        `;
      case 'secondary':
        return `
          background: #f1f3f4;
          color: #666666;
          border: none;

          &:hover {
            background: #e1e5e9;
            color: #333333;
            transform: translateY(-1px);
          }
        `;
      case 'outlined':
        return `
          background: transparent;
          color: #1A4B8F;
          border: 2px solid #1A4B8F;

          &:hover {
            background: #1A4B8F;
            color: white;
            transform: translateY(-1px);
          }
        `;
      default:
        return '';
    }
  }}

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 16px 24px;
  }
`;

const ButtonIcon = styled.span`
  font-size: 18px;
`;

const QuickActions = () => {
  const handleRunSimulation = () => {
    console.log('Running simulation...');
  };

  const handleViewMitigationBoard = () => {
    console.log('Opening mitigation board...');
  };

  const handleViewAllFlights = () => {
    console.log('Opening all flights view...');
  };

  return (
    <ActionsContainer>
      <ActionButton variant="primary" onClick={handleRunSimulation}>
        Run Simulation
      </ActionButton>
      
      <ActionButton variant="secondary" onClick={handleViewMitigationBoard}>
        View Mitigation Board
      </ActionButton>
      
      <ActionButton variant="outlined" onClick={handleViewAllFlights}>
        View All Flights
      </ActionButton>
    </ActionsContainer>
  );
};

export default QuickActions;
