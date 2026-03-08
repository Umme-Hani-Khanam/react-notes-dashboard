import React, { useContext, useMemo } from 'react'
import { NotesContext } from '../context/NotesContext'

const NotesCount = () => {
 const {notes}=useContext(NotesContext)
 const totalNotes=useMemo(()=>{
    return notes.length;
 },[notes])
    return (
    <h4>Total Notes :{totalNotes}</h4>
  )
}

export default NotesCount