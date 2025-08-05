import React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import Footerxs from './Footerxs';
import Footer1 from './Footer';

const Footer = () => {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md')); // 

  return (
    <>
      {isMdUp ? <Footer1 /> : <Footerxs />}
    </>
  );
};

export default Footer;
