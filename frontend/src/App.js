import { ThemeProvider } from "styled-components";
import { useState } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js'
import Navbar from "./components/Navbar";
import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import HeroSection from "./components/HeroSection";
// import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import TeamMembers from "./components/TeamMembers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ProjectDetails from "./components/ProjectDetails";
import Admin from "./components/Admin";
import AdminDashboard from "./components/AdminDashboard";
import Authentication from "./components/Authentication";
import UserDashboard from "./components/UserDashboard";
import Blog from "./components/Blog";
import styled, { keyframes } from "styled-components";

const move = keyframes`
  0% { transform: translateY(0) translateX(0) scale(1); }
  50% { transform: translateY(-20px) translateX(20px) scale(1.1); }
  100% { transform: translateY(0) translateX(0) scale(1); }
`;

const BackgroundAnimation = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
`;

const Blob = styled.div`
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: ${move} 10s infinite alternate;
`;

const Blob1 = styled(Blob)`
  top: -100px;
  left: -100px;
  background: ${({ theme }) => theme.primary};
`;

const Blob2 = styled(Blob)`
  top: 40%;
  right: -100px;
  background: #ff00cc;
  animation-duration: 15s;
`;

const Blob3 = styled(Blob)`
  bottom: -100px;
  left: 20%;
  background: #00c2ff;
  animation-duration: 12s;
`;

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
  position: relative;
`

const Wrapper = styled.div`
  background: linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%);
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%,30% 98%, 0 100%);
`
const NavbarWrapper = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/admin/dashboard') || location.pathname.startsWith('/user/dashboard');
  return isDashboard ? null : <Navbar />;
};

function App() {
  const [darkMode] = useState(true);
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <Router>
        <NavbarWrapper />
        <Body>
          <BackgroundAnimation>
            <Blob1 />
            <Blob2 />
            <Blob3 />
          </BackgroundAnimation>
          <Routes>
            <Route
              path="/admin"
              element={<Admin />}
            />
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />
            <Route
              path="/registration"
              element={<Authentication />}
            />
            <Route
              path="/blogs"
              element={
                <>
                  <Blog />
                  <Footer />
                </>
              }
            />
            <Route
              path="/user/dashboard"
              element={<UserDashboard />}
            />
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <Wrapper>
                    <Skills />
                    <Experience />
                  </Wrapper>
                  <Projects openModal={openModal} setOpenModal={setOpenModal} />
                  <TeamMembers />
                  <Wrapper>
                    <Education />
                    <Contact />
                  </Wrapper>
                  <Footer />
                  {openModal.state &&
                    <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
                  }
                </>
              }
            />
          </Routes>
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
