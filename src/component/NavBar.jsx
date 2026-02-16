import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            STUDENT DETAILS
          </Typography>
          <Link to='ad'>
          <Button color="inherit">ADD DETAILS</Button>
          </Link>&nbsp; &nbsp;
          <Link to='vi'>
          <Button color="inherit">VIEW DETAILS</Button></Link>
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default NavBar
