import React from 'react'
//React.memo->wrap->component->component rerender tabhi hoga
//jb tk props ka value change nhi hoga tb tk again  re render nhi hoga 
const Childcomponent = React.memo((props)=>{
    console.log("child component got re-rendered again");
  return (
    <div>
      <button onClick={props.handleClick}>
      {props.buttonName}
      </button>
    </div>

  )
}
);

export default Childcomponent
