import {motion} from "framer-motion"
import login from "../login/Login"
import register from "../register/register"
import {useNavigate} from "react-router-dom"
import logo from ".././assets/seedling-svgrepo-com.svg"


function Landing(){

  const navigate = useNavigate();
  return <>
     <div className="flex items-center justify-center">
    <motion.header initial={{y:-15}}
                     whileInView={{y:0}}
                       transition={{duration:1}}
                         viewport={{once:true,amount:0.3}}

      className="min-w-[95vw] min-h-[10vh]  rounded  flex items-center justify-center   border-yellow-50"                   
                      > 
                     <div className="relative min-w-full grid grid-cols-3">
                         <div className="ml-4 h-18 w-18 flex flex-row  ">
                          <img src={logo} alt="plant-logo" className="" /> <label htmlFor="logo-name" className="text-2xl font-bold text-green-900">SOIL2SELL</label>
                         </div>



                         <div className="group relative flex h-12 w-full max-w-md items-center rounded-full border border-slate-200 bg-slate-50/80 px-4 shadow-sm transition-all duration-200 focus-within:border-indigo-500 focus-within:bg-white focus-within:shadow-md focus-within:ring-4 focus-within:ring-indigo-500/15">
  <svg
    className="mr-3 h-4 w-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-indigo-600"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>

  <input
    type="text"
    placeholder="Search anything..."
    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
  />

  <kbd className="ml-2 hidden shrink-0 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-400 shadow-2xs sm:inline-block">
    search
  </kbd>
</div>




                        <div>
  <button
    type="button"
    className="cursor-pointer rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-green-900 hover:shadow-md active:scale-[0.98] active:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/30"
     
     onClick={() => navigate("/register")}
    
 >
    Sign in
  </button>
</div>

                     </div>
                      
                      
                      </motion.header>
    </div>  
       


  </>
}
export default Landing;