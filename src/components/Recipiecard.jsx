import React from 'react'
import {MdDeleteForever} from "react-icons/md"
import { deleteRecipie } from '../mybackend'
import { FaPen } from 'react-icons/fa'
import { useNavigate } from 'react-router'

export const Recipiecard = ({id,name,steps,ingredients,imgUrl,deleteUrl}) => {
  const navigate = useNavigate()
  return (
    <div>
      <h1>{name}</h1>
      <img src={imgUrl} alt={name} style={{width:'100px'}} />
        <MdDeleteForever size={30} onClick={()=>deleteRecipie(id,deleteUrl)}/>
        <FaPen onClick={()=>navigate(`/edit/${id}`)}/>
    </div>
  )
}


