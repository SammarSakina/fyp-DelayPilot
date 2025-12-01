import React from 'react';
import styled from 'styled-components';
import { Line } from 'react-chartjs-2';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, ArcElement);

const Section = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: linear-gradient(180deg, #ffffff, #f9fbff);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 12px 0;
`;

const colors = {
  primary: '#1A4B8F',
  blue: '#6495ED',
  orange: '#F5A623',
  green: '#2ECC71',
  yellow: '#F4D03F',
  red: '#E74C3C',
  silver: '#c4aead',
};

const delayTrendData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  delayed: Math.max(0, Math.round(10 + 15 * Math.sin((i / 24) * Math.PI * 2) + (i % 5)))
}));

const causeData = [
  { name: 'Weather', value: 42 },
  { name: 'Propagated', value: 25 },
  { name: 'Congestion', value: 13 },
  { name: 'Other', value: 10 }
];

const VisualAnalytics = () => {
  const lineData = {
    labels: delayTrendData.map(d => d.hour),
    datasets: [
      {
        label: 'Delayed Flights',
        data: delayTrendData.map(d => d.delayed),
        borderColor: colors.blue,
        backgroundColor: 'rgba(26,75,143,0.1)',
        tension: 0.35,
        borderWidth: 3,
        pointRadius: 3,
        pointBorderWidth: 1,
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { intersect: false } },
    scales: {
      x: { ticks: { color: '#666', maxTicksLimit: 8 } },
      y: { ticks: { color: '#666' }, grid: { color: '#f1f3f4' } }
    }
  };

  const doughnutData = {
    labels: causeData.map(c => c.name),
    datasets: [
      {
        data: causeData.map(c => c.value),
        backgroundColor: [colors.blue, colors.orange, '#7B1FA2', colors.silver],
        borderWidth: 0,
        hoverOffset: 6,
      }
    ]
  };

  const doughnutOptions = {
    cutout: '60%',
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } },
    maintainAspectRatio: false,
    responsive: true
  };

  return (
    <Section>
      <Container>
        <Card>
          <Title>Delay Trend (Last 24 Hours)</Title>
          <div style={{ width: '100%', height: 260 }}>
            <Line data={lineData} options={lineOptions} />
          </div>
        </Card>
        <Card>
          <Title>Delay Cause Breakdown</Title>
          <div style={{ width: '100%', height: 260 }}>
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </Card>
      </Container>
    </Section>
  );
};

export default VisualAnalytics;


