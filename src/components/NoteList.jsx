


import React, {  useContext, useState } from 'react'
import { NotesContext } from '../context/NotesContext'

const NoteList = () => {
    const {notes}=useContext(NotesContext)
    const[selectedIndex,setSelectedIndex]=useState(null)
  return (
    <ul>
        {notes.map((note,index)=>(
            <li key={index} onClick={()=>setSelectedIndex(index)} style={{
                background:selectedIndex===index?"yellow":"transparent",padding:"5px"
            }} >{note}</li>
        ))}
    </ul>
  )
}

export default NoteList