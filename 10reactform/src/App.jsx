
import './App.css'
import { useForm} from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm();

//function
 async function onSubmit(data){
    //api call ko simulate krte h
    await new Promise((resolve)=>setTimeout(resolve,5000));
    console.log("submitting the form",data);
  }

  return (
   <form onSubmit={handleSubmit(onSubmit)}>
    <div>
      <label>First Name:</label>
      <input className={errors.firstname ? 'input-error' : ""}
       {...register('firstname',
        {
          required:true,
          minLength:{value:3,message:'min len atleast 3'},
          maxLength:{value:6,message:"max length atmost 6"}
          })}/>
          {/*linking the form with the field*/}
          {errors.firstname && <p className='error-msg'>
            {errors.firstname.message}</p>}
    </div>
    <br/>
     <div>
      <label>Middle Name:</label>
       <input className={errors.firstname ? 'input-error' : ""}
      {...register('middlename')}/>
    </div>
    <br/>
     <div>
      <label>Last Name:</label>
      <input 
       className={errors.firstname ? 'input-error' : ""}
      {...register('lastname',{
        pattern:{
          value:/^[A-Za-z]+$/i,
          message:"last name is not as per the rules" 
        }
      }

      )}/>
      {errors.lastname && <p className='error-msg'>{errors.lastname.message}</p>}
    </div>
    <br/>
    <input type='submit' disabled={isSubmitting} 
    value={isSubmitting ? "submitting" :"submit"}/>
   </form>
  )
}

export default App
