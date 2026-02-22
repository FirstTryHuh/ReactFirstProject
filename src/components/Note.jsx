import React from "react";

function Note(props) {

  function DELT(){
    const ind=props.id;

    props.SetList((prev)=>{
    const right=prev.length-ind-1;
    return [...[...prev].splice(0,ind),
    ...[...prev].splice(ind+1,right)]
    })
  }
  return (
    <div className="note">
      <h1>{props.title}</h1>
      <p>{props.content}</p>
      <button onClick={DELT}>DELETE</button>
    </div>
  );
}

export default Note;
