import React from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActionArea, Divider, Button } from '@mui/material';
import bg2 from '../../ASSETS/IMAGES/bg2.webp';
import projectData from '../../ASSETS/DATA/projects.json';

const ProjectSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        padding: { xs: '1rem', md: '2rem' },
        color: "white",
      }}
    >
      {/* Background Image */}
      <Box
        component="img"
        src={bg2}
        alt="Current Project Banner"
        sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "1600px",
          zIndex: 0,
          display:{xs:'none',sm:'flex',md:'flex'}
        }}
      />

      {/* Section Title and Description */}
      <Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'row', sm: 'column' },
    alignItems: 'flex-start',
    gap: 2,
    margin:{xs:'0rem 0rem',md:'0rem 4rem'},
  }}
>      <Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'row', sm: 'row' },
    alignItems: { xs: 'center', sm: 'flex-start' },
    gap: 1,
    textAlign: { xs: 'left', sm: 'center' },
    marginTop:{xs:'2rem',md:'2rem'}
  }}
>
  <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'lightgreen',fontSize:{xs:'1.2rem',md:'2.5rem'} }}>
    Current
  </Typography>
  <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'red' ,fontSize:{xs:'1.2rem',md:'2.5rem'}}}>
    Projects
  </Typography>
</Box>
        <Typography 
          variant="body1"
          textAlign="left"
          sx={{ maxWidth: '420px', mb: 4, fontSize: { xs: '0.6rem', md: '1rem' },marginTop:{xs:'1rem',md:'0rem'} ,marginRight:{xs:'2rem',md:'0rem'}}}
        >
          We believe in the power of empathy and care, guiding our efforts to alleviate suffering and improve the lives of vulnerable populations globally.
        </Typography>
      </Box>

      {/* Projects Grid */}
      <Box sx={{ flexGrow: 1, margin:{xs:'0rem 0rem',md:'0rem 1rem'}, position: "relative", zIndex: 10 , width: {xs:'90%',md:'90%'},}}>
        <Grid container spacing={3} justifyContent="center">
          {projectData.map((project, index) => (
            <Grid item xs={6} sm={6} md={4} key={index} display="flex" justifyContent="center">
              <Card 
                sx={{ 
                  maxWidth: {xs:250,md:350},
                  width: '100%',
                  backgroundColor: 'transparent',
                  boxShadow: "none",
                  overflow: "hidden"
                }}
              >
                <CardActionArea sx={{ borderRadius: '20px' }}>
                  <Box
                    sx={{
                      border: `2px solid ${index === 0 ? 'rgba(30, 193, 100, 1)' : index === 1 ? 'rgba(223, 36, 59, 1)' : 'rgba(30, 193, 100, 1)'}`,
                      borderRadius: "25px",
                      padding: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <CardMedia
                      component="img"
                      sx={{ objectFit: "cover", borderRadius: "18px", height: {
                        xs: 180,   // أصغر ارتفاع على الموبايل
                        sm: 300,   // متوسط على التابلت
                        md: 350  } }}
                     
                      image={require(`../../ASSETS/IMAGES/${project.image}`)}
                      alt={project.title}
                    />
                  </Box>
                  <CardContent>
                    <Typography
                      gutterBottom
                      sx={{ color: 'white', textAlign: 'left', fontWeight: 'bold', fontSize: { xs: '1rem', md: '1rem' } }}
                      component="div"
                    >
                      <span style={{ color: 'rgba(30, 193, 100, 1)' }}>{project.title.split(' ')[0]}</span> {project.title.split(' ').slice(1).join(' ')}
                    </Typography>

                    <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", my: 1 }} />

                    <Typography variant="body2" sx={{ color: 'white', textAlign: 'left', fontSize: { xs: '0.8rem', md: '1rem' } }}>
                      {project.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Load More Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            href="https://www.zeffy.com/embed/donation-form/be-the-lifeline-donate-to-where-its-needed-most?modal=true"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              borderRadius: '10px',
              background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%)`,
              padding: { xs: '0.5rem 1rem', md: '0.6rem 2rem' },
              border: '1px solid rgba(255, 255, 255, 0.5)',
              fontSize: { xs: '0.8rem', md: '1rem' }
            }}
            variant="contained"
          >
            Load More
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectSection;
