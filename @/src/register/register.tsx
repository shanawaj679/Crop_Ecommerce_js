import {useNavigate} from "react-router-dom"
import {useState} from "react";
import axios from "axios"

function Register(){

  const [name,setname]=useState<string>("");
    const [email,setemail]=useState<string>("");
      const [password,setpassword]=useState<string>("");
        const [confirmpassword,setconfirmpassword]=useState<string>("");
          const [role,setrole]=useState<string>("");
            const [data,setdata]=useState<string>("");

  const navigate = useNavigate();




  async function create_account(){
    try{
      console.log(name,email,password,confirmpassword,role);
          const response = await axios.post("https://crop-ecommerce-backend.onrender.com/api/register",{
            name,
            email,
            password,
            confirmpassword,
            role
          },
        {
          withCredentials:true
        })
        setdata(response.data.message)
         if (response.status === 200) {
      navigate("/");
    }
    }
    catch(err){
      console.log(err)

    }
  }
  return <>
  <div className="min-w-full min-h-[100vh] bg-green-500 flex items-center justify-center border-2 border-green-500 shadow-2xl">
   <div className="min-h-[70vh] w-[30vw] bg-white rounded-2xl shadow-2xl">
    <div className="m-5">
          <div className="text-3xl font-bold text-green-900">SOIL2SELL</div>
           <aside className="text-2xl">from Farmers to youre doors </aside> 
              <aside className="text-sm"> .fresh  .organic   .no pesticed  </aside>
    </div>
<div className="m-5 ">
    <div className="mt-2">
      <div>Name:</div>
      <div><input value={name} onChange={(e)=>{setname(e.target.value)}} type="text" placeholder="Name" className=" mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40"/></div>
    </div>

     <div className="mt-2">
      <div>Email:</div>
      <div><input value={email} onChange={(e)=>{setemail(e.target.value)}} type="email" placeholder="email" className="mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40"/></div>
    </div>

     <div className="mt-2">
      <div>Password:</div>
      <div><input type="password" value={password} onChange={(e)=>{setpassword(e.target.value)}}  placeholder="password" className="mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40"/></div>
    </div>

     <div className="mt-2">
      <div>confirm password:</div>
      <div><input type="password" value={confirmpassword} onChange={(e)=>{setconfirmpassword(e.target.value)}} placeholder="password" className="mt-1.5 min-h-[4vh] border-2 border-green-400 shadow-2xl rounded w-full hover:border-green-700  transition-transform focus:shadow-fuchsia-400/40"/></div>
    </div>

     <div className="mt-2 ">
      <div>Role:</div>
      <div><input type="radio" name="role" value="Admin" checked={role==="Admin"} onChange={(e)=>{setrole(e.target.value)}}/>Admin</div>
      <div><input type="radio" name="role" value="Farmer" checked={role==="Farmer"} onChange={(e)=>{setrole(e.target.value)}} />Farmer</div>
      <div><input type="radio" name="role" value="User" checked={role==="User"} onChange={(e)=>{setrole(e.target.value)}} />User</div> 
    </div>
  </div>  

  <div className="m-5 ">

    <button type="submit" className="w-full h-[3vh] bg-green-500 rounded shadow-2xl hover:shadow-fuchsia-600 active:scale-90 transition-transform" onClick={create_account}>Creat Account</button>

    </div> 

<div>
  <div className="m-5">
  <label>already have an account, </label> <label className="text-green-700" onClick={()=>{navigate("/login")}}>click here to login!</label>
  </div>
</div>

<div>{data}</div>

</div>
  </div>
  </>
}
export default Register