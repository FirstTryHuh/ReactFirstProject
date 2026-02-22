import React from "react";
import { useState } from "react";

function CreateArea(props) {
  function TakeNote(event){
    const value=event.target.value;
    const name=event.target.name;
    props.SetNote((prev)=>{return {
      ...prev,
      [name]:value,
    }});
  }
  function addNote(event){
    props.SetList(prev=>[...prev,props.Note]);
    event.preventDefault();
  }

  const [styl,SetStyl]=useState(false)
  const [hover,SetHover]=useState(false)

  return (
    <div>
      <form onBlur={(()=>SetStyl(false))} onSubmit={addNote}>
        <input 
        onClick={(()=>SetStyl(true))} 
        onChange={TakeNote} 
        name="title" 
        placeholder={styl?"Title":"Take a note"} />
        {styl?<textarea onChange={TakeNote} name="content" placeholder="Take a note..." rows="3" />:null}
        <button 
        className={hover?"btn-hover":null}
        onMouseOver={(()=>{SetHover(true)})} 
        onMouseLeave={(()=>{SetHover(false)})}  
        type="submit">+</button>
      </form>
    </div>
  );
}

export default CreateArea;
