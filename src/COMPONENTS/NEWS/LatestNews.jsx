import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActionArea, Divider, Button, Pagination } from '@mui/material';
import projectData from '../../ASSETS/DATA/latest.json';

const LatestNews = () => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 2;
  const [expandedCards, setExpandedCards] = useState({});

  const handleChange = (event, value) => {
    setPage(value);
  };

  const toggleShow = (index) => {
    setExpandedCards(prevState => ({
      ...prevState,
      [index]: !prevState[index]
    }));
  };

  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProjects = projectData.slice(startIndex, endIndex);

  return (
    <>
      <Box sx={{ width: '100%', margin: '0rem', marginTop: { xs: '2rem', md: '-18rem' } }}>
        <Typography sx={{ color: 'rgba(30, 193, 100, 1)', fontSize: { xs: '35px', md: '50px' }, textAlign: { xs: 'left', md: 'left' }, padding: { xs: '0rem 1rem', md: '0rem 8rem' } }} fontWeight="bold" gutterBottom>
          Latest <span style={{ color: 'red' }}>News </span>
        </Typography>
        <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", marginBottom: "3rem", display: { xs: 'none', md: 'flex' } }} />
      </Box>

      <Box
        sx={{
          position: "relative",
          width: "100%",
          padding: { xs: '0rem 1rem', md: "0rem 0rem" },
          color: "white",
          marginTop: { xs: '2rem', md: '6rem' }
        }}
      >
        <Box sx={{ flexGrow: 1, margin: { xs: '0rem 0rem', md: '0rem 0rem' }, width: '100%', position: "relative", zIndex: 10 }}>
          <Grid container spacing={6}>
            {paginatedProjects.map((project, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'row', md: 'column' },
                    alignItems: { xs: 'flex-start', md: 'center' },
                    justifyContent: 'flex-start',
                    gap: 2,
                  }}
                >
                  <Box sx={{
                    border: '2px solid white',
                    borderRadius: '20px',
                    padding: '6px',
                    width: { xs: '120px', md: '300px' },
                    height: { xs: '120px', md: '300px' },
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}>
                    <CardMedia
                      component="img"
                      image={require(`../../ASSETS/IMAGES/${project.image}`)}
                      alt={project.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '12px'
                      }}
                    />
                  </Box>
                  <Box sx={{ flex: 1 ,width:'40%',textAlign:'left',marginRight:'2rem'}}>
                    <Typography sx={{ fontWeight: 'bold', fontSize: { xs: '16px', md: '20px' }, display: 'flex', alignItems: 'left', gap: 1,marginBottom:{xs:'1rem',md:'0rem'} }}>
                      <span style={{ color: 'red', fontSize: '24px' }}>•</span> {project.title}
                    </Typography>
                                        <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", my: 1,display:{xs:'none',md:'flex'} }} />
                    
                    <Typography variant="body2" sx={{ mt: 1, fontSize: '14px',alignItems: 'left', }}>
                      {expandedCards[index] ? project.description : `${project.description.slice(0, 120)}...`}
                    </Typography>
                    <Button
                      onClick={() => toggleShow(index)}
                      sx={{
                        width: {xs:'100px',md: '140px'},
                        height: {xs:'40px',md: '48px'},
                        fontSize:{xs:'0.6rem',md: '0.8rem'},
                        padding: '2px 3px',
                        mt: 2,
                        alignItems: 'left',
                        background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%)`,
                        borderRadius: '10px',
                        textTransform: 'uppercase',
                        fontWeight: 'bold',
                        border: '1px solid rgba(255, 255, 255, 0.5)',
                        color: 'white',
                        '&:hover': { background: '#0D6633' }
                      }}
                      variant="contained"
                    >
                      {expandedCards[index] ? 'Read Less' : 'Read More'}
                    </Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
            <Pagination
              count={Math.ceil(projectData.length / itemsPerPage)}
              page={page}
              onChange={handleChange}
              sx={{
                '& .MuiPaginationItem-root': {
                  color: 'white',
                  fontSize: '1.5rem',
                  border: 'none',
                },
                '& .MuiPaginationItem-previousNext': {
                  color: 'white',
                },
                '& .Mui-selected': {
                  backgroundColor: 'transparent !important',
                  fontWeight: 'bold',
                }
              }}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default LatestNews;
