// src/styles.js
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  }

  body {
    background-color: #050505;
    background-image: radial-gradient(circle at 50% 50%, #1a1a1a 0%, #000000 100%);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #e0e0e0;
    overflow-x: hidden;
  }

  h1 {
    font-size: 3rem;
    margin: 20px 0;
  }

  ::-webkit-scrollbar {
    height: 8px;
    width: 8px;
  }

  ::-webkit-scrollbar-thumb {
    background: #00f3ff;
    border-radius: 4px;
    box-shadow: 0 0 10px #00f3ff;
  }

  ::-webkit-scrollbar-track {
    background: #111;
  }
`;