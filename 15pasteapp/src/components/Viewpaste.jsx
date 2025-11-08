
import React, { useState } from 'react';
import {  useSelector } from 'react-redux';

import { useParams} from 'react-router-dom';


const Viewpaste = () => {
  //for getting paste.id in view button
const {id}=useParams();
const [title, setTitle] = useState('');
const allPastes=useSelector((state)=>state.paste.pastes);
const paste = allPastes?.find((p) => String(p._id) === String(id));

//for getting specific paste

console.log("URL ID:", id);
  console.log("All Pastes:", allPastes);
  console.log("Found Paste:", paste);


// If paste not yet loaded or doesn't exist
if (!paste) {
    return <div className="p-4 text-gray-500">Loading or paste not found...</div>;
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-1 rounded-2xl mt-2 w-[66%] pl-4"
          type="text"
          placeholder="Enter title here"
          value={paste.title}
          disabled//can't male changes to input field
          onChange={(e) => setTitle(e.target.value)}
        />

       
      </div>

      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4 w-full border border-gray-300"
          value={paste.content}
          placeholder="Enter content here"
          disabled//can't male changes to textarea
          
          rows={20}
        />
      </div>
    </div>
  )
}

export default Viewpaste
