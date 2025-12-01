import React from 'react';
import styled from 'styled-components';

const Panel = styled.div`
  width: 300px;
  background: linear-gradient(180deg, #EAF1FB, #ffffff);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  margin-right: -8px;

  @media (max-width: 1200px) {
    width: 100%;
    margin-right: 0;
  }
`;

const Header = styled.div`
  padding: 14px 16px 8px 16px;
  border-bottom: 1px solid #e1e5e9;
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #1A4B8F;
  margin: 0 0 6px 0;
`;

const Sub = styled.div`
  font-size: 12px;
  color: #166534;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  background: #16a34a;
  border-radius: 50%;
  display: inline-block;
`;

const Content = styled.div`
  padding: 12px 16px 16px 16px;
  display: flex;
  flex-direction: column;
`;

const RowCard = styled.div`
  background: #fff;
  border-radius: 10px;
  border: 1px solid rgba(0,0,0,0.06);
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);

  & + & {
    margin-top: 10px;
  }
`;

const Icon = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #EAF1FB;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1A4B8F;
  font-size: 14px;
`;

const Label = styled.div`
  font-size: 12px;
  color: #666;
`;

const Value = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #333;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: #333;
`;

const WeatherPanel = () => {
  const weather = {
    tempC: 14,
    humidity: 70,
    windKph: 16,
    windDir: 'NW',
    visibilityKm: 9,
    pressureHpa: 1016,
    condition: 'Partly Cloudy',
    cloudCoverage: 45,
    dewPointC: 9
  };

  return (
    <Panel>
      <Header>
        <Title>Current Weather – Munich Airport</Title>
        <Sub><Dot /> Updated just now</Sub>
      </Header>
      <Content>
        <RowCard>
          <Left>
            <Icon>☀</Icon>
            <Label>Temperature</Label>
          </Left>
          <Right>
            <Value>{weather.tempC}</Value>
            <span>°C</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>💧</Icon>
            <Label>Humidity</Label>
          </Left>
          <Right>
            <Value>{weather.humidity}</Value>
            <span>%</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>➤</Icon>
            <Label>Wind</Label>
          </Left>
          <Right>
            <Value>{weather.windKph}</Value>
            <span>km/h</span>
            <span>{weather.windDir}</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>👁</Icon>
            <Label>Visibility</Label>
          </Left>
          <Right>
            <Value>{weather.visibilityKm}</Value>
            <span>km</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>📈</Icon>
            <Label>Pressure</Label>
          </Left>
          <Right>
            <Value>{weather.pressureHpa}</Value>
            <span>hPa</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>☁</Icon>
            <Label>Condition</Label>
          </Left>
          <Right>
            <Value>{weather.condition}</Value>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>🌥</Icon>
            <Label>Cloud Coverage</Label>
          </Left>
          <Right>
            <Value>{weather.cloudCoverage}</Value>
            <span>%</span>
          </Right>
        </RowCard>
        <RowCard>
          <Left>
            <Icon>🌡</Icon>
            <Label>Dew Point</Label>
          </Left>
          <Right>
            <Value>{weather.dewPointC}</Value>
            <span>°C</span>
          </Right>
        </RowCard>
      </Content>
    </Panel>
  );
};

export default WeatherPanel;


