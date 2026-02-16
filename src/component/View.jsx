import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
const View = () => {
  
  const Navigate=useNavigate()
    var[stu,setStu]=useState([])
    useEffect(() => {
      axios.get("http://localhost:3004/v")
      .then((a)=>{
        setStu(a.data)
        console.log(stu)
      })
      },[])
      const FunDelete=(id)=>{
        console.log(id)
        axios.delete('http://localhost:3004/remove/'+id)
        .then((a)=>{
         alert(a.data)
        })
      }
      const FunUpdate=(i)=>{
        Navigate("/ad",{state:{i}})

      }
  return (
    <div>
          <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>NAME</TableCell>
            <TableCell>AGE</TableCell>
            <TableCell >DEPARTMENT</TableCell>
            <TableCell >MARK</TableCell>
            <TableCell >DELETE DATA</TableCell>
            <TableCell >UPDATE DATA</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stu.map((i)=>(
  
            <TableRow>
              <TableCell >{i.Name}</TableCell>
              <TableCell >{i.Age}</TableCell>
              <TableCell >{i.Department}</TableCell>
              <TableCell >{i.Mark}</TableCell>
              <TableCell ><Button variant='outlined' color="error" onClick={()=>{FunDelete(i._id)}}>DELELE</Button></TableCell>
              <TableCell ><Button variant='outlined' color="success" onClick={()=>{FunUpdate(i)}}>UPDATE</Button></TableCell>

            </TableRow>
          
                  ))}
                
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  )
}

export default View
