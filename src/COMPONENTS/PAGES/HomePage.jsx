import Navbar from '../NAVBAR/Navbar';
// import BackgroundImageComponent from './COMPONENTS/HEADER/Header';
import Header from '../HEADER/Header';
// import ProjectSection from './COMPONENTS/PROJECTS/Projects';
import ProjectSection from '../PROJECTS/Projects';
import StatsCard from '../YEARSOF/StaticCard';
import Team from '../TEAM/Team';
import LatestNews from '../NEWS/LatestNews';
import MiniFooter from '../MINI-FOOTER/MiniFooter';
import Footer from '../FOOTER/Footermd';
function HomePage() {
 
    return (
      <div className="App">
      <Navbar></Navbar>
      <Header></Header> 
<ProjectSection></ProjectSection>
{/* <StatsCard></StatsCard> */}
<Team></Team>
<LatestNews></LatestNews>
<Footer/>
<MiniFooter></MiniFooter>
       
  
      </div>
    );
  }
  
  export default HomePage;
  