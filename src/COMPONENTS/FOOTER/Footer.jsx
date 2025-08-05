import React from "react";
import { Box, Typography, Grid, TextField, Button, Card, Divider } from "@mui/material";
import { Email, Language, Phone, Facebook, Instagram, YouTube, X } from "@mui/icons-material";
import lifelineLogo from "../../ASSETS/IMAGES/footlogo.webp"; // Replace with your actual logo

const data = [
    { 
      type: "icons", 
      icons: [Facebook, Instagram, YouTube, X] // Icons for first grid item
    },
    { 
      type: "text", 
      description: "© Life Line Aid International Canada. All rights reserved" 
    },
    { 
      type: "text", 
      description: "Powered by Hekaya Studio" 
    }
  ];
const footerCards = [
  {
    title: "",
    content: (
      <>
        <img src={lifelineLogo} alt="Lifeline Aid" style={{ width: "350px", maxWidth: "500px", marginRight: "8rem" }} />
        {/* <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
          <Phone sx={{ color: "white", marginRight: "8px" }} /> +1 (226) 606-4864
        </Typography>
        <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
          <Email sx={{ color: "white", marginRight: "8px" }} /> info@lifelineaid.ca
        </Typography>
        <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
          <Language sx={{ color: "white", marginRight: "8px" }} /> www.lifelineaid.ca
        </Typography> */}
      </>
    ),padding:"1rem -1rem",r:'0px'
  },
  {
    title: "Emergencies" ,
    items: ["Palestine", "Sudan", "Yemen", "Nigeria"],
    padding:"1rem 3rem",r:'50px'
  },
  {
    title: "Resources",
    items: ["Islamic Calendar", "Zakat Calculator", "Prayer Times", "Contact Us"],
    bgColor: "rgba(255, 255, 255, 0.1)",
    padding:"1rem 3rem",r:'50px'
    },
  {
    title: "What We Do",
    items: [
      "Emergency Appeal",
      "Orphan Sponsorship",
      "Food Security",
      "Clean Water Supply",
      "Healthcare Aid",
      "Kids Education",
      "Empowering Women",
    ],
    bgColor: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%),
                  linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
    padding:"1rem 3rem",r:'50px'
  },
];

const Footer1 = () => {
  return (
    <>
    <Divider sx={{ width: "100%", height: "1px", backgroundColor: "white;", marginBottom: "3rem", marginTop: "8rem"}} />
    <Grid item xs={2} sm={6} md={3}>
    <Grid container spacing={0} sx={{ marginTop: '2rem' ,width:'90%'}}>


        {footerCards.map((card, index) => (
           <Grid item xs={12} sm={6} md={3}>
           <Card sx={{
             padding:card.padding ,
             background: card.bgColor || "transparent",
             textAlign: "left",
                display:'inline-block',
            //    alignItems: "flex-start",
               textAlign:'left',
               alignItems:'left',
               justifyContent:'left',
               boxShadow: "none",
               border:card.cardborder || "0px solid transparent",
               borderRadius:card.r,
               marginBottom: "0.5rem"
           }}>
             {card.title && (
               <Typography variant="h6" sx={{ color:'white', fontWeight: "bold", textDecoration: "underline", marginBottom: "0rem" ,fontSize:'25px', margin:'1rem 0rem' }}>
                 {card.title}
               </Typography>
             )}
             {card.content ||
               card.items?.map((item, i) => (
                 <Typography key={i} sx={{ color: "white", marginBottom: "0.4rem" ,fontSize:'18px' }}>
                   {item}
                 </Typography>
               ))}
           </Card>
         </Grid>
          
        ))}

      {/* Social Icons & Contact Form */}
      {/* <Box sx={{ maxWidth: "1200px", margin: "auto", marginTop: "3rem", backgroundColor: "rgba(255, 255, 255, 0.1)", padding: "1rem", borderRadius: "10px" }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <Typography variant="h6">Contact Us</Typography>
          </Grid>
          <Grid item xs={12} sm={2}>
            <TextField variant="standard" placeholder="Name" fullWidth InputProps={{ disableUnderline: true, sx: { backgroundColor: "white", borderRadius: "5px", padding: "5px" } }} />
          </Grid>
          <Grid item xs={12} sm={2}>
            <TextField variant="standard" placeholder="Email" fullWidth InputProps={{ disableUnderline: true, sx: { backgroundColor: "white", borderRadius: "5px", padding: "5px" } }} />
          </Grid>
          <Grid item xs={12} sm={2}>
            <Button variant="contained" sx={{ backgroundColor: "#1EC164", color: "black", borderRadius: "5px" }}>
              Send
            </Button>
          </Grid>
        </Grid> */}

        {/* Social Icons */}
        {/* <Box sx={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1rem" }}>
          <Facebook sx={{ fontSize: 28, cursor: "pointer" }} />
          <Instagram sx={{ fontSize: 28, cursor: "pointer" }} />
          <YouTube sx={{ fontSize: 28, cursor: "pointer" }} />
        </Box> */}
      {/* </Box> */}

      {/* Footer Copyright & Donate Section */}
      {/* <Box sx={{ textAlign: "center", marginTop: "2rem" }}>
        <Typography fontSize="14px">© Life Line Aid International Canada. All rights reserved</Typography>
        <Typography fontSize="14px">Powered by Hekaya Studio</Typography>
      </Box> */}

      {/* Donate Button */}
      {/* <Box sx={{ textAlign: "center", marginTop: "2rem", padding: "1rem", backgroundColor: "#1EC164", color: "black" }}>
        <Typography variant="h5" fontWeight="bold">
          Donate for the LIFE
        </Typography>
        <Button variant="contained" sx={{ backgroundColor: "white", color: "black", marginTop: "10px" }}>
          DONATE NOW ⬇
        </Button>
      </Box> */}
    </Grid>
   
    <Grid container spacing={2}>
  <Grid item xs={12} sm={6} md={4}>
  <Box sx={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center', margin: { xs: '1rem 6rem', md: '-3rem 6rem' } }}>
  <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
    <Phone sx={{ color: "white", marginRight: "8px" }} />
    <a href="tel:+15146471353" style={{ color: 'white', textDecoration: 'none' }}>+1 (514) 647-1353</a>
  </Typography>

  <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
    <Email sx={{ color: "white", marginRight: "8px" }} />
    <a href="mailto:info@lifelineaid.ca" style={{ color: 'white', textDecoration: 'none' }}>info@lifelineaid.ca</a>
  </Typography>

  <Typography display="flex" alignItems="center" sx={{ color: "white", marginBottom: "0.4rem" }}>
    <Language sx={{ color: "white", marginRight: "8px" }} />
    <a href="https://www.lifelineaid.ca" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>
      www.lifelineaid.ca
    </a>
  </Typography>
</Box>
  </Grid>

  <Grid item xs={12} sm={6} md={8}>
        <Grid sx={{ marginTop: '1rem' }} container spacing={0} alignItems="center">
          <Card
            sx={{
              margin:{xs:'1rem 2.5rem',md:'0rem 0rem'},
              padding: "1rem 0rem",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: "50px",
              width: "80%",
              display:'flex',
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  width: "100%",
                  textAlign: { xs: "center", md: "left" },
                }}
            >
              <Typography variant="h6" sx={{ color: "white", marginTop: '0.7rem', marginRight: '3rem' }}>
                Contact Us
              </Typography>
              <TextField
                variant="standard"
                placeholder="Name"
                fullWidth
                sx={{ flex: "1", maxWidth: "200px" }}
                InputProps={{ sx: { color: 'white', backgroundColor: "transparent", borderRadius: "5px", padding: "5px" } }}
              />
              <TextField
                variant="standard"
                placeholder="Email"
                fullWidth
                sx={{ flex: "1", maxWidth: "200px" }}
                InputProps={{ sx: { color: 'white', backgroundColor: "transparent", borderRadius: "5px", padding: "5px" } }}
              />
              <Button
                href="https://www.zeffy.com/embed/donation-form/be-the-lifeline-donate-to-where-its-needed-most?modal=true"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  marginLeft:{xs:'0rem',sm: '2rem',md: '2rem'},
                  borderRadius: '50px',
                  background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%), linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
                  padding: '0.6rem 1rem',
                  border: '1px solid rgba(255, 255, 255, 0.5)'
                }}
                variant="contained"
              >
                Send
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid sx={{ marginRight: '0rem' }} container spacing={{ xs: 2, md: 0 }} columns={{ xs: 4, sm: 8, md: 12 }}>
          {data.map((item, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              {item.type === "icons" ? (
                <Box sx={{ gap: "3rem", ml: { xs: 0, md: 0 }, mt: '1rem' }}>
                  {item.icons.map((Icon, i) => (
                    <Icon key={i} sx={{ color: 'white', fontSize: 18, cursor: "pointer",gap: "3rem",padding:'0rem 7px' }} />
                  ))}
                </Box>
              ) : (
                <Typography sx={{ color: 'white', fontSize: 11, ml: { xs: 2, md: 4 }, mt: '1rem' }} variant="body2">
                  {item.description}
                </Typography>
              )}
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
     </Grid>
  
    </>
  );
};

export default Footer1;
