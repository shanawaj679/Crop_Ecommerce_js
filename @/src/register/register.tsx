import {motion} from "framer-motion"
import axios from "axios";
import {useState} from "react";


function Register(){

    

const [name,setName]=useState<string>("");
const [email,setEmail]=useState<string>("");
const [password,setPassword]=useState<string>("");
const [confirmpassword,setconfirmPassword]=useState<string>("");
const [role,setRole]=useState<string>("");
const [data,setData]=useState<string>("");



async function register(){
    try{
         const response = await axios.post("https://crop-ecommerce-backend.onrender.com/api/register",
            {name,
             email,
             password,
             confirmpassword,
             role
            },
            {withCredentials:true},
         )

         setData(response.data);
    }
    catch(err){
       console.log(err)

    }
}

    return <>
    
   
<div className="min-h-screen w-full bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 flex items-center justify-center p-5">

  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 md:p-10"
  >


    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-green-800">
        Join Soil2Sell
      </h1>
      <p className="text-gray-500 mt-2">
        Create your account and grow with us.
      </p>
    </div>


    <form className="space-y-5">


      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Full Name
        </label>
        <input
          type="text"
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
        
            value={name}
           onChange={(e)=>{setName(e.target.value)}}
        />
      </div>


      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
       
            value={email}
          onChange={(e)=>{setEmail(e.target.value)}}
       />
      </div>


      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Password
        </label>
        <input
          type="password"
          placeholder="Create a password"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
       
            value={password}
          onChange={(e)=>{setPassword(e.target.value)}}
       />
      </div>


      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Confirm Password
        </label>
        <input
          type="password"
          placeholder="Confirm your password"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
       
                value={confirmpassword}
              onChange={(e)=>{setconfirmPassword(e.target.value)}}
       />
      </div>


      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          I want to register as
        </label>

        <div className="grid grid-cols-3 gap-3">

          {["Admin", "Farmer", "User"].map((role) => (
            <label
              key={role}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 p-3 cursor-pointer hover:border-green-600 hover:bg-green-50 transition"
            >
              <input
                type="radio"
                name="role"
                value={role.toLowerCase()}
                className="accent-green-700"
                
               
                onChange={(e)=>{setRole(e.target.value)}}
              />
              <span className="text-sm font-medium text-gray-700">
                {role}
              </span>
            </label>
          ))}

        </div>
      </div>

   
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="w-full rounded-xl bg-green-700 py-3.5 text-white font-bold text-lg shadow-lg shadow-green-700/20 hover:bg-green-800 transition"


        onClick={register}
      >
        Create Account
      </motion.button>

    </form>


    <p className="text-center text-sm text-gray-500 mt-6">
      Already have an account?
      <a href="/login" className="text-green-700 font-semibold ml-1 hover:underline">
        Login
      </a>
    </p>

    <div>{data}</div>

  </motion.div>
</div>

    
    </>
}

export default Register;
