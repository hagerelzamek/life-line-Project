import * as React from 'react';
import { AppBar, Box, Toolbar, IconButton, Container, Button,  Switch} from '@mui/material';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import logo from '../../ASSETS/IMAGES/LOGO.png';
import { useMediaQuery } from "@mui/material";
import { Link } from 'react-router-dom';
import bg from '../../ASSETS/IMAGES/bg.webp'
const pages = [
 
  { label: 'About Us', path: '/about' },
  { label: 'Emergency Appeals', path: '/about' },
  { label: 'Our Work', path: '/about' },
  { label: 'Campaigns', path: '/about' },
  { label: 'Contact', path: '/contact' },
];


const icons = [
  { icon: <FacebookIcon /> },
  { icon: <XIcon /> },
  
];

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(6px)',
    '&.Mui-checked': {
      color: 'black',
      transform: 'translateX(22px)',
      '& .MuiSwitch-thumb:before': {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          'black',
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#aab4be',
        ...theme.applyStyles('dark', {
          backgroundColor: '#8796A5',
        }),
      },
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: 'yellow',
    width: 32,
    height: 32,
    '&::before': {
      content: "''",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        'black',
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#003892',
    }),
  },
  '& .MuiSwitch-track': {
    opacity: 1,
    backgroundColor: '#aab4be',
    borderRadius: 20 / 2,
    ...theme.applyStyles('dark', {
      backgroundColor: '#8796A5',
    }),
  },
}));

function Navbar() {
  const isSmallScreen = useMediaQuery("(max-width:424px)");
const isMediumScreen = useMediaQuery("(min-width:900px) and (max-width:1490px)");

  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
const [drawerOpen, setDrawerOpen] = React.useState(false);

const handleDrawerToggle = () => {
  setDrawerOpen(!drawerOpen);
};
  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(90deg, #0E9247 0%, #042C15 100%)' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{marginLeft:isSmallScreen?'0rem':isMediumScreen?'0rem':{xs:'0rem',md: '6rem' }, cursor: 'pointer'}} onClick={() => window.location.href = '/'}>
          <img src={logo} style={{ height: '58px', width:{xs:'80%' ,md:'100%'}, marginLeft:{xs:'1rem',md: '4rem' }}} alt="Logo" /></Box>
          
          {/* Mobile Menu Button */}
         {/* Drawer for mobile */}
           <IconButton
    color="inherit"
    aria-label="open drawer"
    edge="end"
    onClick={handleDrawerToggle}
    sx={{marginLeft:'4rem', display: { md: 'none' } }}
  >
    <MenuIcon />
  </IconButton>
<Drawer
  anchor="right"
  open={drawerOpen}
  onClose={handleDrawerToggle}
   PaperProps={{
    sx: {
       backgroundImage: `url(${bg})`,
      color: 'white', 
    },
  }}
   BackdropProps={{
    sx: {
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(0, 0, 0, 0.3)', 
    },
  }}
>
    <Box sx={{marginLeft:isSmallScreen?'0rem':isMediumScreen?'0rem':{xs:'0rem',md: '6rem' }, cursor: 'pointer',marginTop:'1rem'}} onClick={() => window.location.href = '/'}>
          <img src={logo} style={{ height: '50px', width:{xs:'60%' ,md:'100%'}, marginTop:'0rem'}} alt="Logo" /></Box>
  <Box
    sx={{ width: 250 , }}
    role="presentation"
    onClick={handleDrawerToggle}
    onKeyDown={handleDrawerToggle}
  >
    <List>
      {pages.map((page) => (
        <ListItem key={page.label} disablePadding>
          <ListItemButton component={Link} to={page.path}  onClick={handleDrawerToggle}>
            <ListItemText sx={{textAlign:'center'}} primary={page.label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  </Box>
</Drawer>

          
          {/* Desktop Navigation */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center',marginRight:'3rem' }}>
            {pages.map((page) => (
              <Button key={page.label}
              component={Link}
              to={page.path}
               sx={{
                my: 2,
                color: 'white',
                display: 'block',
                textTransform: 'capitalize',
                position: 'relative',
                '&:hover::after': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '3px',
                  background: 'linear-gradient(90deg, rgba(255, 255, 255, 1), rgba(0, 255, 17, 0.5))',
                },
              }}>{page.label}</Button>
            ))}
          </Box>
          
          {/* Social Icons */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, marginRight: '12rem' }}>
            {icons.map((item, index) => (
              <IconButton key={index} sx={{ color: 'white', marginRight: '0rem' }}>{item.icon}</IconButton>
            ))}
          </Box>
          
          {/* Theme Switch */}
          {/* <MaterialUISwitch sx={{display:isMediumScreen?'none' :{ xs: 'none', md: 'flex' },}} /> */}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
