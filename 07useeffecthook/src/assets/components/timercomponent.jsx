
import React, { useState, useEffect } from 'react';
function Timercomponent() {

const [seconds, setSeconds ]= useState(0);

useEffect(() => {
const intervalid = setInterval(() => {
    console.log("setinterval start");
setSeconds (prevSeconds => prevSeconds + 1);
}, 1000);//increementing the seconds one by one

return () => {
    console.log("time to stop");
clearInterval(intervalid);//cleanup function
};
}, []);

//it will run only on first render

return (
<div>
<h1>Seconds: {seconds}</h1>
</div>
);
}
export default Timercomponent

