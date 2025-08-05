import logo from './logo.svg';
import './App.css';
import Navbar from './COMPONENTS/NAVBAR/Navbar';
// import BackgroundImageComponent from './COMPONENTS/HEADER/Header';
import Header from './COMPONENTS/HEADER/Header';
// import ProjectSection from './COMPONENTS/PROJECTS/Projects';
import ProjectSection from './COMPONENTS/PROJECTS/Projects';
import StatsCard from './COMPONENTS/YEARSOF/StaticCard';
import Team from './COMPONENTS/TEAM/Team';
import LatestNews from './COMPONENTS/NEWS/LatestNews';
import Footer from './COMPONENTS/FOOTER/Footer';
import MiniFooter from './COMPONENTS/MINI-FOOTER/MiniFooter';
import { BrowserRouter, Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import AboutPage from './COMPONENTS/PAGES/AboutPage';
import HomePage from './COMPONENTS/PAGES/HomePage';
import ContactPage from './COMPONENTS/PAGES/ContactPage';
import bg from '../src/ASSETS/IMAGES/bg.webp'
import { Box } from '@mui/material';

function App() {
  return (
    <div style={{}}className="App">
      <Box
  sx={{
    backgroundImage:  `url(${bg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
        <BrowserRouter>
      
      
      
<Routes>
<Route path='/' element={<HomePage />} />

<Route path='/About' element={<AboutPage />} />

<Route path='/Contact' element={<ContactPage />} />
      {/* <ProjectHeader></ProjectHeader> */}
      {/* <ProjectHeader></ProjectHeader> */}
      
{/* <ProjectSection></ProjectSection>   */}
 {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
       </Routes>
      </BrowserRouter>
      </Box>
    </div>
  );
}

export default App;
