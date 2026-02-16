import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var navigate= useNavigate()
  const location=useLocation()

  var[st,setSt]=useState({Name:"",Age:"",Department:"",Mark:""})

  
  
  const HandleInput=(e)=>{
   setSt({...st,[e.target.name]:e.target.value})
   console.log(st)
   
  }
if(location.state!==null){
 useEffect(()=>{
  setSt({...st,
   Name:location.state.i.Name,
   Age:location.state.i.Age,
   Department:location.state.i.Department,
   Mark:location.state.i.Department,
      
      
 })},[])
}

const FunAdd=(a)=>{
  if(location.state!==null){
    axios.put('http://localhost:3004/update/'+location.state.i._id,st)
    .then((res)=>{
      alert(res.data)
      navigate("/vi")
    })
  }else
    {
        axios.post('http://localhost:3004/add',st)
        .then((a)=>{
         alert(a.data)
         navigate("/vi")
        })
      }
    }

  return (
    <div>
      <br /><br /><br />
      <h3>ENTER STUDENT DETAILS</h3>
      <TextField name='Name' value={st.Name} onChange={HandleInput}  label="enter  name" variant="standard" /><br /><br />
      <TextField name='Age' value={st.Age} onChange={HandleInput} label="enter age" variant="standard" /><br /><br />
      <TextField name='Department' value={st.Department} onChange={HandleInput} label="enter department" variant="standard" /><br /><br />
      <TextField name='Mark' value={st.Mark} onChange={HandleInput} label="enter mark" variant="standard" /><br /><br />
      <Button variant="outlined" onClick={FunAdd}>ADD</Button>
    </div>
  )
}

export default Add
