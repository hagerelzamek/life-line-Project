import React, { useState } from 'react';
import { Box, Typography, Grid, Button, useMediaQuery } from '@mui/material';
import whowe from '../../ASSETS/IMAGES/whocon.webp';

const WhoWeAre = () => {
  const isXs = useMediaQuery('(max-width:600px)');
  const [expanded, setExpanded] = useState(false);

  return (
    <Box sx={{ flexGrow: 1, margin: isXs ? '2rem 1rem' : '4rem', width: '90%' }}>
      <Grid container spacing={4} alignItems="center" direction={isXs ? 'row' : 'row'}>
        {/* Left Side Image */}
        <Grid item xs={6} md={6}>
           <Box
                              sx={{
                                border: `2px solid white`,
                                borderRadius: "25px",
                                padding: "4px",
                                overflow: "hidden",
                                maxWidth: '450px',
                                margin: isXs ? '2rem 0rem 4rem 0rem' : '0 8rem',
                              }}
                            >
          <Box
            component="img"
            src={whowe}
            alt="Lifeline Aid"
            sx={{
              width: '100%',
              borderRadius: '20px',
              maxWidth: '450px',
              display: 'block',
              margin: isXs ? '0rem auto' : '0 0rem',

            }}
          /></Box>
        </Grid>

        {/* Right Side Content */}
        <Grid item xs={6} md={6}>
          <Box>
          <Typography
              
              sx={{ color: 'white', fontWeight: 'bold', textAlign: isXs ? 'left' : 'left' ,marginBottom:{xs:'0.5rem',md:'1rem'},fontSize: {xs:'0.7rem',md:'1.5rem'},}}
            >
             Who We Are
            </Typography>
            <Typography
  variant="h5"
  sx={{
    color: 'white',
    fontWeight: 'bold',
    textAlign: isXs ? 'left' : 'left',
    fontSize: {xs:'0.8rem',md:'2.5rem'},
    lineHeight: 1.2,
  }}
>
<Box component="span" sx={{ color: '#1EC164' }}>
    Lifeline
  </Box>{' '}
  Aid
  <br />
  International
</Typography>
            <Box
              sx={{
                width:{xs:'150px',md: '280px'},
                height: '3px',
                backgroundColor: 'white',
                margin: isXs ? '0.5rem 0rem' : '0.5rem 0',
              }}
            />
            <Typography
              variant="body1"
              sx={{
                color: 'white',
                textAlign: 'left',
                fontSize: { xs: '8px', md: '22px' },
                marginBottom: '2rem',
              }}
            >
              Lifeline Aid International is a Canadian non-profit organization committed to delivering humanitarian assistance to communities in crisis. Founded on the principles of compassion, dignity, and empowerment, we work to support refugees, newcomers, youth, and women by providing essential resources, training, and settlement services. Beyond Canada, our mission extends globally to offer life-saving aid and sustainable solutions to vulnerable populations affected by conflict, poverty, and disaster.
              {/* {expanded
                ? `Lifeline Aid International is a Canadian non-profit organization committed to delivering humanitarian assistance to communities in crisis. Founded on the principles of compassion, dignity, and empowerment, we work to support refugees, newcomers, youth, and women by providing essential resources, training, and settlement services. Beyond Canada, our mission extends globally to offer life-saving aid and sustainable solutions to vulnerable populations affected by conflict, poverty, and disaster.`
                : `Lifeline Aid International is a Canadian non-profit organization committed to delivering humanitarian assistance to communities in crisis. Founded on the principles of compassion, dignity, and empowerment, we work to support refugees, newcomers, youth, and women...`} */}
            </Typography>

            <Box sx={{ textAlign: isXs ? 'left' : 'left' }}>
            {/* <Button
                onClick={() => setExpanded(prev => !prev)}
                sx={{
                  width: { xs: '100px', md: '140px' },
                  height: { xs: '40px', md: '48px' },
                  fontSize: { xs: '0.6rem', md: '0.8rem' },
                  padding: '1px 2px',
                  mt: -2,
                  mb:2,
                  // display:{md:'none',xs:'flex'},
                  alignItems: 'left',
                  background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%)`,
                  borderRadius: '10px',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  color: 'white',
                  '&:hover': { background: '#0D6633' },
                }}
                variant="contained"
              >
                {expanded ? 'Read Less' : 'Read More'}
              </Button> */}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WhoWeAre;
