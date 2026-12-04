
import {useNavigate} from "react-router-dom"

function Landing(){

  const navigate = useNavigate();
  return <>
  
  <div className="min-h-[100vh] w-full flex items-center justify-center  flex-col ">

    <header className=" w-[80vw] min-h-[10vh] border-amber-2 shadow-2xl gap-1.5 grid grid-cols-[1fr_3fr_2fr] ">

      <div className="flex items-center justify-center"><div>
        
        </div> LOGO -SOIL2SELL</div>





      <div className="flex items-center justify-center">
        <div> 
          <input type="text" placeholder="search"  className="border-2 border-green-500 rounded shadow-2xs focus:outline-0 hover:scale-105 transition-transform "></input>
        </div>
      </div>






      <div className="flex items-center justify-center flex-col "> 
        <div className="h-[3vh] w-[4vw] bg-black text-amber-50 rounded flex items-center justify-center mt-1.5"><button onClick={()=>navigate("/register")}>register</button></div>
        <div className="h-[3vh] w-[4vw] bg-green-500 text-amber-50 rounded flex items-center justify-center mt-1.5"><button onClick={()=>navigate("/login")}>Sign-in</button></div>
         </div>




    </header>

    <main className="min-h-[70vh] w-full "></main>

    <footer className="min-h-[20vh] w-full "></footer>
  </div>
  </>
}
export default Landing;