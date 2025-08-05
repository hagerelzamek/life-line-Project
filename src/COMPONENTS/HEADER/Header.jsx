import { Box, Typography, Paper, Button } from "@mui/material";
import header1 from '../../ASSETS/IMAGES/HEADER1.webp';
import header2 from '../../ASSETS/IMAGES/HEADER2.webp';
import lines from '../../ASSETS/IMAGES/LINES.webp';
import DownloadIcon from '@mui/icons-material/Download';
import { useMediaQuery } from "@mui/material";

const Header = () => {
  const isSmallScreen = useMediaQuery("(max-width:899px)");
  const isMediumScreen = useMediaQuery("(min-width:900px) and (max-width:1490px)");

  return (
    <Box
      sx={{
        position: "relative",
        width: { xs: "100%", md: "100%" },
        height: { xs: "264px", md: "900px" },
        display: "grid",
        gridTemplateColumns: { xs: "", md: "1fr 1fr" },
        alignItems: "center",
        background: isSmallScreen
      ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url(${header2})`
      : `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url(${header1})`,
        backgroundSize: { xs: "cover", md: "cover" },
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center top",
      }}
    >
      {/* Overlay Centered Card */}
      <Box
        sx={{
          position: { xs: "absolute", md: "relative" },
          top: { xs: "20%", md: "-20%" },
          left: { xs: "35%", md: "15%" },
          transform: { xs: "translate(-50%, -25%)", md: "none" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: { xs: "center", md: "flex-start" },
          zIndex: 2,
          px: { xs: 2, md: 0 },
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: { xs: '13px', md: "40px" },
            backgroundColor: "rgba(59, 52, 52, 0.35)",
            borderRadius: { xs: '30px', md: "55px" },
            border: "1px solid white",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
            width: { xs: '220px', sm: '300px', md: "520px" },
            textAlign: { xs: 'left', md: 'left' },
          }}
        >
          <Typography fontWeight="bold" color="white" sx={{ fontSize: isSmallScreen ? '15px' : isMediumScreen ? '30px' : { xs: '20px', md: '44px', sm: '34px' } }}>
            <span style={{ color: "white" }}>Be a </span> <span style={{ color: "rgba(30, 193, 100, 1)" }}>Lifeline</span>
          </Typography>
          <Typography variant="h3" fontWeight="bold" color="white" sx={{ fontSize: isSmallScreen ? '15px' : isMediumScreen ? '30px' : { xs: '20px', md: '44px', sm: '34px' } }}>
            <span style={{ color: "white" }}>This</span> <span style={{ color: "rgba(30, 193, 100, 1)" }}>Eid</span>
          </Typography>
          <Typography variant="body1" sx={{ marginY: 1, color: "white", textAlign: { xs: 'left', md: 'left' }, fontSize: isSmallScreen ? '9px' : isMediumScreen ? '16px' : { xs: '12px', md: '16px', sm: '18px' } }}>
This Eid al-Adha, let your Qurbani go further—reaching the most vulnerable in Gaza, Yemen, Somalia, and Sudan through Lifeline Aid International’s trusted and transparent channels.          </Typography>
          <Box sx={{ textAlign: { xs: 'center', md: 'left' }, marginTop:  { xs: '0rem', md: '1rem' }, }}>
            <Button
              href="https://www.zeffy.com/en-CA/ticketing/lifeline-qurbani-2025-hope-delivered-across-borders"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderRadius: { xs: '50px', md: '10px' },
                marginBottom: {xs:'0rem',md:'1rem'},
                background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%), linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
                padding: { xs: '0.2rem 1.1rem', md: '0.6rem 1rem' },
                border: '1px solid rgba(255, 255, 255, 0.5)',
                fontSize: { xs: '9px', md: '18px' }
              }}
              variant="contained"
            >
              DONATE QURBANI <DownloadIcon sx={{ marginLeft: '0.5rem', display: { xs: 'none', md: 'flex' } }} />
            </Button>
          </Box>
        </Paper>
      </Box>

      {/* Donate for LIFE bottom text */}
      <Box
        sx={{
          position: "absolute",
          bottom: isMediumScreen ? 80 : { xs: 10, md: 50 },
          left: "48%",
          transform: "translateX(-50%)",
          textAlign: "center",
          zIndex: 2,
          width: "100%",
          
        }}
      >
        <Typography fontWeight="bold" color="white" sx={{ fontSize: { xs: '15px', md: '44px', sm: '34px' }, }}>
          Lifeline Qurbani  <span style={{ color: "rgba(30, 193, 100, 1)" }}>2025</span>
          <Button
            href="https://www.zeffy.com/en-CA/ticketing/lifeline-qurbani-2025-hope-delivered-across-borders"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              borderRadius: { xs: '50px', md: '10px' },
              marginBottom: {xs:'0rem',md:'1rem'},
              background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%), linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
              padding: { xs: '0.2rem 1.1rem', md: '0.6rem 1rem' },
              border: '1px solid rgba(255, 255, 255, 0.5)',
              fontSize: { xs: '10px', md: '18px' },
              marginLeft:{xs:'1rem',md:'1rem'}
            }}
            variant="contained"
          >
            DONATE NOW <DownloadIcon sx={{ marginLeft: '0.5rem', display: { xs: 'none', md: 'flex' } }} />
          </Button>
        </Typography>
      </Box>

      {/* Decorative bottom lines */}
      <Box
        component="img"
        src={lines}
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default Header;