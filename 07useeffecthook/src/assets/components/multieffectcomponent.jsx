import React, { useEffect ,useState} from 'react';

function Multieffectcomponent ()  {
    const [count,setCount]=useState(0);
    const[seconds,setSeconds]=useState(0);
//it will change when count changes
    useEffect(()=>{
        console.log('count changed',count);
    },[count]);

    //run on first render
   useEffect(()=>{
    const intervalId=setInterval(()=>{
        console.log("interval started");
        setSeconds(prevSeconds=>prevSeconds+1);
    },1000);

    return()=>{console.log("time to stop");
        clearInterval(intervalId);
    }
        
   },[]);

  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>increement COUNT</button>
      <h2>seconds:{seconds}</h2>
    </div>
  );
}

export default Multieffectcomponent
