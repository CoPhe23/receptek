import React from 'react'
import { FaHome } from "react-icons/fa";
import { useNavigate } from 'react-router';
import { Recipiecard } from '../components/Recipiecard';
import { useState } from 'react';
import { useEffect } from 'react';
import { readRecipies } from '../mybackend';

export const Recipies = () => {

    const [recipies, setRecipies] = useState([]);
  const navigate = useNavigate()
    console.log(recipies);
    
  
  useEffect(()=>{
    readRecipies(setRecipies)

  },[])
  return (
    <div style={{minHeight:'100vh', backgroundColor:'lightyellow', position:'relative'}}>
      <div style={{textAlign:'center'}}>Receptek...</div>
      <FaHome onClick={()=>navigate("/")} style={{position:'absolute', top:'5px', left:'5px'}}/>
        {recipies && recipies.length > 0 && recipies.map(obj=><Recipiecard key={obj.id} {...obj}/>)}
      <button  onClick={()=>navigate("/addnew")} style={{position:'absolute', bottom:'5px', right:'5px'}}>Új recept hozzáadása</button>
    </div>
  )
}