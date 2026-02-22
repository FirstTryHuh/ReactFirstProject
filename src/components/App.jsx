import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
import { useState } from "react";

//2. Implement the delete note functionality.
//- Callback from the Note component to trigger a delete function.
//- Use the filter function to filter out the item that needs deletion.
//- Pass a id over to the Note component, pass it back to the App when deleting.

//This is the end result you're aiming for:
//https://pogqj.csb.app/

function App() {
  const [NoteList,SetList]=useState([]);
  const [Notes,SetNote]=useState({
    title:"",
    content:"",
  })
  return (
    <div>
      <video autoPlay muted loop id="background-video">
        <source src="../../public/9629254-hd_1920_1080_24fps.mp4" type="video/mp4" />
      </video>
      <Header />
      <CreateArea
      SetList={SetList}
      SetNote={SetNote}
      Note={Notes}
      />
      {NoteList.map((item,index)=><Note
      id={index}
      key={index}
      title={item.title}
      content={item.content}
      SetList={SetList}
      />)}
      <Footer />
    </div>
  );
}

export default App;
