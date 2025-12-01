import React, { useState } from 'react';
import styled from 'styled-components';

const NavContainer = styled.nav`
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 56px;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: #1A4B8F;
  cursor: pointer;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const PlaneIcon = styled.div`
  width: 24px;
  height: 24px;
  background: #1A4B8F;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: bold;
`;

const NavTabs = styled.div`
  display: flex;
  gap: 8px;
  flex: 1;
  justify-content: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavTab = styled.button`
  padding: 8px 16px;
  background: none;
  border: none;
  color: ${props => props.active ? '#1A4B8F' : '#666666'};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: rgba(26, 75, 143, 0.1);
    color: #1A4B8F;
  }

  ${props => props.active && `
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 16px;
      right: 16px;
      height: 2px;
      background: #1A4B8F;
      border-radius: 1px;
    }
  `}
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(26, 75, 143, 0.1);
  }
`;

const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  background: #1A4B8F;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 600;
`;

const UserText = styled.div`
  font-size: 14px;
  color: #333333;
  font-weight: 500;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  min-width: 180px;
  z-index: 1000;
  display: ${props => props.show ? 'block' : 'none'};
`;

const DropdownItem = styled.button`
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  text-align: left;
  color: #333333;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(26, 75, 143, 0.1);
  }

  &:first-child {
    border-radius: 8px 8px 0 0;
  }

  &:last-child {
    border-radius: 0 0 8px 8px;
  }
`;

const NavigationBar = ({ userRole, onLogout, activeTab, onTabChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const tabs = userRole === 'Admin' 
    ? ['User Management', 'Settings']
    : ['Dashboard', 'Flights', 'Simulation', 'Mitigation Board'];

  const handleLogout = () => {
    console.log('Logging out...');
    setShowDropdown(false);
    if (onLogout) {
      onLogout();
    }
  };

  const handleChangePassword = () => {
    console.log('Opening change password modal...');
    setShowDropdown(false);
  };

  const handleProfile = () => {
    console.log('Opening profile page...');
    setShowDropdown(false);
  };

  return (
    <NavContainer>
      <Logo>
        <PlaneIcon>✈</PlaneIcon>
        DelayPilot
      </Logo>
      
      <NavTabs>
        {tabs.map(tab => (
          <NavTab
            key={tab}
            active={activeTab === tab}
            onClick={() => onTabChange && onTabChange(tab)}
          >
            {tab}
          </NavTab>
        ))}
      </NavTabs>

      <UserSection>
        <UserInfo onClick={() => setShowDropdown(!showDropdown)}>
          <UserAvatar>{userRole.charAt(0)}</UserAvatar>
          <UserText>Logged in as {userRole}</UserText>
        </UserInfo>
        
        <Dropdown show={showDropdown}>
          {userRole !== 'Admin' && (
            <DropdownItem onClick={handleProfile}>
              Profile
            </DropdownItem>
          )}
          <DropdownItem onClick={handleChangePassword}>
            Change Password
          </DropdownItem>
          <DropdownItem onClick={handleLogout}>
            Logout
          </DropdownItem>
        </Dropdown>
      </UserSection>
    </NavContainer>
  );
};

export default NavigationBar;
