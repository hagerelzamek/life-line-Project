import React from 'react';
import { Box, Typography, Grid, useMediaQuery, Divider } from '@mui/material';
import GppGoodIcon  from '@mui/icons-material/GppGood';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
const data = [
  {
    icon: <GppGoodIcon  sx={{ color: '#1EC164', fontSize:{xs:30,md: 50 },mt:{xs:1,md: 0 } }} />,
    title: 'Our Mission',
    description:
      'Lifeline Aid International Mission Is To Provide Hope, Relief, And Sustainable Support To Communities In Need, Ensuring That Every Individual Has The Opportunity To Rebuild Their Lives With Dignity And Security. We Strive To Bridge Gaps In Humanitarian Aid By Delivering Critical Assistance, Promoting Education And Empowerment, And Advocating For The Rights And Well-Being Of Marginalized Populations.',
  },
  {
    icon: <RemoveRedEyeIcon sx={{ color: '#1EC164', fontSize:{xs:30,md: 50 },mt:{xs:1,md: 0 } }} />,
    title: 'Our Vision',
    description:
      'Lifeline Aid International Envision A World Where Every Individual, Regardless Of Their Circumstances, Has Access To The Basic Necessities Of Life, Opportunities For Growth, And A Future Filled With Hope. Through Strategic Partnerships, Innovative Programs, And Dedicated Volunteers, We Aim To Create Lasting Change In The Lives Of Those Who Need It Most.',
  },
];

const MissionVision = () => {
  const isXs = useMediaQuery('(max-width:600px)');

  return (
    <>
    <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", marginBottom: "1rem", display: { xs: 'flex', md: 'flex' } }} />

    <Box sx={{ flexGrow: 1, padding: isXs ? '1rem 1rem' : '4rem 8rem' }}>
      <Grid container spacing={4} direction={isXs ? 'row' : 'row'}>
        {data.map((item, index) => (
          <Grid key={index} item xs={6} md={6}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: isXs ? 'center' : 'flex-start' }}>
             
             

              <Typography
               
                sx={{ color: '#1EC164', fontWeight: 'bold', mt: 1, mb: 1, textAlign: isXs ? 'left' : 'left',display:'flex' , fontSize: isXs ? '19px' : '25px', }}
              > <Box>{item.icon} </Box>
              <Box sx={{marginLeft:{xs:'0.3rem',md:'1rem'},marginTop:{xs:'0.5rem',md:'0.5rem'}}}
              >{item.title}</Box>
               
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'white', fontSize: isXs ? '8px' : '18px', textAlign: isXs ? 'left' : 'left',marginLeft:'3rem' }}
              >
                {item.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box></>
  );
};

export default MissionVision;
