import React, { useState } from 'react';
import { Box, Typography, Grid, useMediaQuery, Card, Button, } from "@mui/material";
import compassion from "../../ASSETS/IMAGES/icon1.png";
import sustainability from "../../ASSETS/IMAGES/icon2.png";
import inclusivity from "../../ASSETS/IMAGES/icon3.png";
import empowerment from"../../ASSETS/IMAGES/icon4.png";
import partnership from "../../ASSETS/IMAGES/icon5.png";
import integrity from "../../ASSETS/IMAGES/icon6.png";

const valuesData = [
  {
    title: "1. Compassion",
    description:
      "We believe in the power of empathy and care, guiding our efforts to alleviate suffering and improve the lives of vulnerable populations globally.",
    image: compassion,
  },
  {
    title: "2. Sustainability",
    description:
      "We are committed to promoting long-term solutions that foster self-sufficiency, environmental stewardship, and the sustainable development of communities.",
    image: sustainability,
  },
  {
    title: "3. Inclusivity",
    description:
      "We ensure that our programs are accessible and inclusive, respecting the dignity and diversity of all individuals, regardless of their background, gender, or abilities.",
    image: inclusivity,
  },
  {
    title: "4. Empowerment",
    description:
      "We strive to empower individuals and communities, particularly women, orphans, and marginalized groups, by providing them with the tools and resources to thrive and lead self-sufficient lives.",
    image: empowerment,
  },
  {
    title: "5. Partnership",
    description:
      "Collaboration is at the heart of our approach, as we work closely with national and international organizations, governments, and communities to maximize our impact and achieve shared goals.",
    image: partnership,
  },
  {
    title: "6. Integrity",
    description:
      "We uphold transparency, accountability, and ethical responsibility in all our efforts. Our work is built on trust, and we are committed to maintaining the highest standards in governance, operations, and financial stewardship.",
    image: integrity,
  },
];

const OurValues = () => {
  const isXs = useMediaQuery("(max-width:600px)");
  const [showAll, setShowAll] = useState(false);

  const visibleValues = isXs && !showAll ? valuesData.slice(0, 3) : valuesData;

  return (
    <Box sx={{ padding: '2rem 0rem' }}>
      <Typography variant="h4" sx={{ color: '#1EC164', fontWeight: 'bold', mb: 4 ,textAlign:'left',mt:4, ml:{xs:2,md:14}}}>
        Our <span style={{ color: 'red' }}>Values</span>
      </Typography>

      <Grid container spacing={0} sx={{   mb:2}}  >
        {visibleValues.map((value, index)=> (
          <Grid item xs={12} sm={6} key={index} sx={{   mb:4}}>
             <Card
        sx={{
          background: 'linear-gradient(to bottom right, rgba(255,255,255,0.1), rgba(255,255,255,0))',
          borderRadius: '0px',
          padding: '1rem',
          height: '100%',
          boxShadow: 'none',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        
        }}
      >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 0,
                textAlign: 'left',
                flexDirection: 'row-reverse',
                ml:{xs:0,md:10}, // الصورة تبقى يمين
              }}
            >
              <Box
                component="img"
                src={value.image}
                alt={value.title}
                sx={{ width: 100, height: 100, mt: '6px' , mr:{xs:0,md:8}}}
              />
              <Box>
                <Typography  sx={{ fontWeight: 'bold', color: 'white', mb: 1  ,fontSize: { xs: '16px', md: '22px' },
}}>
                  {value.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white',mr:{xs:0,md:7},fontSize: { xs: '14px', md: '18px' },
 }}>
                  {value.description}
                </Typography>
              </Box>
            </Box>
            </Card>
          </Grid>
          
        ))}
      </Grid>
      {isXs && (
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Button
            variant="contained"
            onClick={() => setShowAll(!showAll)}
            sx={{
              borderRadius: '10px',
              background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%)`,
              padding: '0.6rem 1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              color: 'white',
              fontWeight: 'bold',
            }}
          >
            {showAll ? 'Show Less' : 'Show More'}
          </Button>
        </Box>
      )}
    </Box>
  
  );
};

export default OurValues;