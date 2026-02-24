// src/components/Header.js
import React from "react";
import styled from "styled-components";

const HeaderContainer = styled.div`
  width: 100%;
  padding: 16px 32px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid #ff00ff;
  box-shadow: 0 0 20px rgba(255, 0, 255, 0.3);
  z-index: 100;
`;

const Title = styled.h1`
  color: #fff;
  font-weight: 800;
  font-size: 3rem;
  text-transform: uppercase;
  letter-spacing: 6px;
  text-shadow: 
    0 0 5px #fff,
    0 0 10px #fff,
    0 0 20px #ff00ff,
    0 0 40px #ff00ff;
  animation: flicker 2s infinite alternate;

  @keyframes flicker {
    0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
      text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #ff00ff, 0 0 40px #ff00ff;
    }
    20%, 24%, 55% {
      text-shadow: none;
      opacity: 0.5;
    }
  }
`;

const Header = () => (
  <HeaderContainer>
    <Title>Trello Lite 🌈</Title>
  </HeaderContainer>
);

export default Header;