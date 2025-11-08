import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams,setSearchParams] = useSearchParams();

  const pasteId = searchParams.get("pasteId");
  const allPastes=useSelector((state)=>state.paste.pastes);//we want all the pastes
  const dispatch=useDispatch();
 //now for editing the paste
  useEffect(()=>{
      if(pasteId){//sare pastes me jis paste ko edit krna h vo find kro
        const paste=allPastes.find((p)=>p._id===pasteId);
 if(paste){
        setTitle(paste.title);//update the title
        setValue(paste.content);//update the content
      }
    }
    },[pasteId,allPastes])

  function createPaste(){//create the paste and sent to slice
    //craete the paste
    const paste={
        title:title,
        content:value,
        _id:pasteId||Date.now().toString(36),
        createdAt:new Date().toISOString(),
    }

   
    
    //storing to local storage
    if(pasteId){
        //update
        dispatch(updateToPastes(paste));
    }
    else{
        //create
        dispatch(addToPastes(paste));
    }
    //after creation or updation
    setTitle('');
    setValue('');
    setSearchParams({});


  }

  

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-1 rounded-2xl mt-2 w-[66%] pl-4"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createPaste} className="p-2 rounded-2xl mt-2">
          {pasteId ? "Update my paste" : "Create my paste"}
        </button>
      </div>

      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4 w-full border border-gray-300"
          value={value}
          placeholder="Enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
