import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';


const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);//selecting the paste
  const [searchTerm, setsearchTerm] = useState('');//kya search kr rhe h vo track kr liya
  const dispatch = useDispatch();

  const filteredData = pastes.filter(//paste ko filter kr rhe from the search
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
 function handleDelete(pasteId){
  dispatch(removeFromPastes(pasteId));
 }


  //console.log(pastes)
  return (
    <div>
      <input
        className='p-2 rounded-2xl min-w-[600px] mt-5'
        type='search'
        placeholder='search here'
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
      />
      {/* creating card component based on filter data */}

      <div className='flex flex-col gap-5 mt-5'>
        {
          filteredData.length > 0 && filteredData.map((paste) => {
            return (
              <div className='border' key={paste?._id }>
                <div >
                  {paste.title}
                </div>
                <div>
                  {paste.content}
                </div>
                <div className='flex flex-row gap-4 place-content-evenly'>
                  <button>
                    <a href={`/?pasteId=${paste._id}`}>
                      edit
                    </a>
                  
                  </button>
                  <Link to={`/pastes/${paste._id}`}>
  <button>view</button>
</Link>
                 <button onClick={()=>handleDelete(paste?._id)}> {/* (paste?._id) agr id null h to error throw nhi krega */}
                    delete
                  </button>
                  <button onClick={()=>{
                    navigator.clipboard.writeText(paste?.content)
                    toast.success("copied to clipboard")
                  }

                  }>
                    copy
                  </button>
                  <button>
                    share
                  </button>
                </div>
                <div>
                  {paste.createdAt}
                  </div>
              </div>

            )
          })
        }
      </div>
    </div>
  )
}

export default Paste
