import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { blue } from '@mui/material/colors';
import logo from '../assets/logo.png'
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';
function Header() {

    const about="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews."
    return (
        <Box sx={{ flexGrow: 1,position:'fixed',width:'100%',top:'0' }}>
            <AppBar position="static" sx={{ backgroundColor: 'black' }}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                    >
                        <img src={logo} width={40} alt="" />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                      <Link className='text-light text-decoration-none fw-bold' to={'/'}> rBuilder</Link>
                    </Typography>
                    <Tooltip title={about}>
                        <Button sx={{fontWeight:'bold'}} color="inherit">ABOUT US</Button>

                    </Tooltip>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header