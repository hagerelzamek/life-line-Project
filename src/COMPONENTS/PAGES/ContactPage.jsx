
import Footer from "../FOOTER/Footer";
import HeaderPages from "../Header-Pages/HeaderPages";
import MiniFooter from "../MINI-FOOTER/MiniFooter";
import Navbar from "../NAVBAR/Navbar";
import  header2  from "../../ASSETS/IMAGES/conheader.webp";
import Contact from "../CONTACT/Contact";
import ContactForm from "../CONTACT/Send";
import Footer1 from "../FOOTER/Footermd";

function ContactPage() {
 
    return (
      <div className="App">
       <Navbar/>
        <HeaderPages headerImg={header2}></HeaderPages>
        <Contact></Contact>
        <ContactForm></ContactForm>
<Footer1/>
     <MiniFooter></MiniFooter>
       
  
      </div>
    );
  }
  
  export default ContactPage;
  