import { use, useEffect, useRef } from "react";

const RefForm = () => {
    const nameRef=useRef(null);
    const EmailRef=useRef(null);
    const passwordRef=useRef(null);
    useEffect (()=>{
        nameRef.focus
    })
    const handleSubmit=e=>{
        e.preventDefault();
        console.log(nameRef.current.value);
        console.log(EmailRef.current.value);
        console.log(passwordRef.current.value);
    }
  return (
    <div>
       <form onSubmit={handleSubmit}>
        <input
        ref={nameRef}
         type='text' name='name'/>
        <br></br>
        <input
        ref={EmailRef}
        defaultValue={'nur940@gmail.com'}
         type='email' name='email'/>
        <br/>
        <input
       ref={passwordRef}
         type='password' name='password'
            required
         />
        <br/>
        {/* <button>Submit</button> */}
        <input type='submit' value={"Submit"}/>
        
      </form>
    </div>
  )
}

export default RefForm
