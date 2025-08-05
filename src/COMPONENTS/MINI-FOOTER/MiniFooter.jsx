import { Box, Typography, Button } from "@mui/material";
import DownloadIcon from '@mui/icons-material/Download';


const MiniFooter = () => {
 
  return (
    <Box
    sx={{
       
        width: "100%",
        alignItems:{xs:'left',md: "center"},
       background:`linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%),
                  linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
                  marginTop:'2rem'
                
      }}
    >
    
      
        
      
     
        <Typography  fontWeight="bold" color="white" sx={{ textAlign: "center" ,padding:'1rem 2rem',fontSize:{xs:'18px',md:'44px',sm:'34px' }}}>
          Donate for the <span style={{ color: "white" }}>LIFE</span> <Button  href="https://www.zeffy.com/embed/donation-form/be-the-lifeline-donate-to-where-its-needed-most?modal=true"
              target="_blank"
              rel="noopener noreferrer" sx={{ borderRadius: '10px', background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%),
                  linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`, padding: '0.6rem 1rem',marginLeft:'1rem',border:'1px solid white' }} variant="contained">
              DONATE NOW <DownloadIcon sx={{ marginLeft: '0.5rem' }} />
            </Button>
        </Typography>
     

      
    </Box>
  );
};

export default MiniFooter;