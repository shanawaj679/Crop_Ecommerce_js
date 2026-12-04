import axios from "axios"
import {useState} from "react"
 

function Login (){
const [email,setemail]=useState<string>("");
const [password,setpassword]=useState<string>("");
const [data,setdata]=useState<string>("");

async function login(){
    try{
       const response = await axios.post("",{

       })
        setdata(response.data)
    }
    
    catch(err){
        console.log(err)
    }
}

return <>
<div className="bg-green-500 w-full min-h-[100vh] flex items-center justify-center">

<div className="min-h-[50vh] min-w-[40vw] bg-white shadow-2xl rounded-3xl" >
    
    <div className="m-5">
        
        <div className="text-3xl text-green-800 font-bold ">WELCOME BACK</div>
        <div className="mt-3 text-2xl">From Farmer to youre door steps  </div>
        <div className="mt-2 text-amber-900">.fresh .orgaic .natural</div>

        <div className="">
            <div>Email :</div>
            <div><input value={email} onChange={(e)=>{setemail(e.target.value)}} type="email" placeholder="email" className="mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40" /></div>
        </div>
        <div className="">
               <div > Password :</div>
               <div> <input value={password} onChange={(e)=>{setpassword(e.target.value)}} type="password" placeholder="password"  className="mb-2.5 mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40"/></div>
        </div>
     <div className="w-full flex items-end flex-col  ">
        <div className=""></div>
         <aside className="text-green-800">forgot pasword ?</aside>
        </div>
        

        <div className="mt-5 min-h-[3vh] w-full bg-green-500 rounded flex items-center justify-center shadow-2xl active:scale-90 hover:shadow-fuchsia-400">
            <button type="submit" onClick={login}> Login</button>
        </div>

        <div>{data}</div>
    </div>
     </div>

    
</div>

</>
}
export default Login;