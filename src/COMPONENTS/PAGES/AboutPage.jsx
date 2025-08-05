
import Footer from '../FOOTER/Footermd';
import HeaderPages from "../Header-Pages/HeaderPages";
import MiniFooter from "../MINI-FOOTER/MiniFooter";
import Navbar from "../NAVBAR/Navbar";
import  header1  from "../../ASSETS/IMAGES/headerabout.webp";
import WhoWeAre from "../ABOUT/WhoWeAre";
import MissionVision from '../ABOUT/M&V';
import OurWork from '../ABOUT/OurWork';
import OurValues from '../ABOUT/Values';
import MasonryImageList from '../ABOUT/Gallery';

function AboutPage() {
 
    return (
      <div className="App">
       <Navbar/>
        <HeaderPages headerImg={header1}></HeaderPages>
        <WhoWeAre></WhoWeAre>
        <MissionVision></MissionVision>
        <OurWork></OurWork>
        <OurValues></OurValues>
        {/* <MasonryImageList></MasonryImageList> */}
        <Footer></Footer>
        <MiniFooter></MiniFooter>
       
  
      </div>
    );
  }
  
  export default AboutPage;
  