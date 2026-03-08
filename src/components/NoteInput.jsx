import React, { useContext, useEffect, useRef, useState } from 'react'
import { NotesContext } from '../context/NotesContext';

const NoteInput = () => {
 const {addNote} =useContext(NotesContext)
 const [note,setNote]=useState("");
 const inputRef=useRef(null);
 useEffect(()=>{
    inputRef.current.focus();
 },[])
 const handleNote=()=>{
    if(note.trim()==="") return;
    addNote(note)
    setNote("")
 }
    return (
    <>
        <input ref={inputRef} type="text" placeholder='Enter note' value={note} onChange={(e)=>setNote(e.target.value)}/>
        <button onClick={handleNote}>Add Note</button>

    </>
  )
}

export default NoteInput