import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';
//agr local storage me data h to lo vrna empty array
const initialState = {
  pastes:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes"))
  :[]
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
const paste=action.payload;//paste nikal liya
state.pastes.push(paste);//current paste ko add kiya list me
localStorage.setItem("pastes",JSON.stringify(state.pastes));//local storage me add kiya in key value pair
//creating the taoster=notification
toast("paste created successfully")
     
    },
    updateToPastes: (state,action) => {
        const paste=action.payload;
        const index=state.pastes.findIndex((item)=>
        item._id===paste._id);//checking index of paste in state array

        if(index>=0){
            state.pastes[index]=paste;//updating paste to state
            localStorage.
            setItem("pastes",JSON.stringify(state.pastes));//updating paste to local storage
            toast.success("paste updated");

        }



     
    },
    resetAllPastes: (state, action) => {
        state.pastes=[];
        localStorage.removeItem("pastes");
      
    },
    removeFromPastes:(state,action)=>{
        const pasteId=action.payload;
        console.log(pasteId);
        const index=state.pastes.findIndex((item)=>
        item._id===pasteId);//checking index of paste in state array

        if(index>=0){
            state.pastes.splice(index,1);//Removes 1 element from the array state.pastes
            localStorage.setItem("pastes",JSON.stringify(state.pastes));//updating paste to local storage
             //stringified because localStorage stores only strings.
            toast.success("paste deleted");

        }


        

    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes,updateToPastes ,resetAllPastes,removeFromPastes} = pasteSlice.actions

export default pasteSlice.reducer