import { createContext, useEffect, useState } from "react";

export const NotesContext=createContext();
export const NotesProvider=({children})=>{
    const[notes,setNotes]=useState([]);
    useEffect(()=>{
        const savedNotes=JSON.parse(localStorage.getItem("notes"));
        if(savedNotes)
        {
            setNotes(savedNotes)
        }
    },[])
    useEffect(()=>{
        localStorage.setItem("notes",JSON.stringify(notes))
    },[notes])
    const addNote=(note)=>{
        setNotes((prev)=>[...prev,note])
    };
    return(
        <NotesContext.Provider value={{notes,addNote}}>
            {children}
        </NotesContext.Provider>
    )
}