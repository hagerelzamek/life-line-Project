import React from 'react';
import { Box, Typography, Grid, Card, CardContent, useMediaQuery, Divider } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import PaidIcon from '@mui/icons-material/Paid';
import Diversity3Icon from '@mui/icons-material/Diversity3';
import CampaignIcon from '@mui/icons-material/Campaign';

const workData = [
  {
    title: 'Humanitarian Relief:',
    description:
      'Providing emergency aid, including food, medical assistance, shelter, and clean water.',
    icon: <HomeIcon sx={{ fontSize: {xs:30,md:40}, color: '#219D80',backgroundColor:'white' ,borderRadius:'50%' ,padding:'0.3rem'}} />,
    bg: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%),
                  linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
                  h:{xs:'90%',md:'100%'}
  },
  {
    title: 'Community Development:',
    description:
      'Supporting sustainable projects that enhance education, healthcare, and economic opportunities.',
    icon: <PaidIcon sx={{ fontSize: {xs:30,md:40}, color: '#219D80',backgroundColor:'white' ,borderRadius:'50%',padding:'0.3rem'}} />,
    bg: 'rgba(255, 255, 255, 0.1)',
    h:{xs:'90%',md:'80%'}
  },
  {
    title: 'Settlement and Integration:',
    description:
      'Helping refugees and newcomers build successful lives through mentorship, skills training, and support programs.',
    icon: <Diversity3Icon sx={{ fontSize: {xs:30,md:40}, color: '#219D80',backgroundColor:'white' ,borderRadius:'50%',padding:'0.3rem' }} />,
    bg: 'rgba(255, 255, 255, 0.1)',
    h:{xs:'90%',md:'80%'}
  },
  {
    title: 'Advocacy and Awareness:',
    description:
      'Raising awareness about social justice issues and advocating for vulnerable populations worldwide.',
    icon: <CampaignIcon sx={{ fontSize: {xs:30,md:40}, color: '#219D80',backgroundColor:'white' ,borderRadius:'50%',padding:'0.3rem' }} />,
    bg: 'rgba(255, 255, 255, 0.1)',
    h:{xs:'90%',md:'80%'}
  },
];

const OurWork = () => {
  const isXs = useMediaQuery('(max-width:600px)');

  return (
    <>
    <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", marginTop: "2rem", display: { xs: 'flex', md: 'flex' } }} />

    <Box sx={{ margin: isXs ? '2rem 1rem' : '4rem 8rem' }}>
      <Typography
        variant="h4"
        sx={{
          color: '#1EC164',
          fontWeight: 'bold',
          marginBottom: '2rem',
          textAlign: isXs ? 'left' : 'left',
        }}
      >
        Our <span style={{ color: 'red' }}>Work</span>
      </Typography>

      <Grid container spacing={3}>
        {workData.map((item, index) => (
          <Grid item xs={6} md={3} key={index}>
            <Card
              sx={{
                background: item.bg,
                borderRadius: '20px',
                padding:{xs:'1rem 0.7rem',md: '2rem 1rem'},
                height: item.h,
                color: 'white',
                textAlign: isXs ? 'left' : 'left',
              }}
            >
              <Box>{item.icon}</Box>
              <Typography  sx={{ fontWeight: 'bold', mt: 1,fontSize:{xs:'13px',md:'20px'} }}>
                {item.title}
              </Typography>
              <Typography  sx={{ mt: 1 ,fontSize:{xs:'10px',md:'18px'}}}>
                {item.description}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box></>
  );
};

export default OurWork;