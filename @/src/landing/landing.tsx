import { useNavigate } from "react-router-dom";
import logo from "../assets/seedling-svgrepo-com.svg";
import tomato from "../assets/tomato-svgrepo-com.svg";
import ocra from "../assets/1428764201.svg"
import brinjal from "../assets/1545354686.svg"
import cucumber from "../assets/cucumber.png"
import ginger from "../assets/GingerVeg-monsterbrain.svg"
import potato from "../assets/potato.svg"
import cabbage from "../assets/Fresh Green Cabbage Head.png"
import cauli from "../assets/Fresh Cauliflower with Green Leaves.png"
import beet from "../assets/Photorealistic Beetroot with Lush Greens.png"
import onion from "../assets/Realistic Red Onion Cutout.png"
import beans from "../assets/Fresh Green Bean Pile on Transparent Background.png"
import carrot from "../assets/Fresh Carrot Bunch with Lush Greens.png"




function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col bg-white text-gray-900">
      <header className="mx-auto mt-4 w-[90vw] max-w-6xl min-h-16 px-4 py-2 rounded-xl border border-amber-200 shadow-lg grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="SOIL2SELL logo" className="h-9 w-9" />
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-green-600 whitespace-nowrap">
            SOIL2SELL
          </span>
        </div>

        <div className="flex items-center justify-center w-full">
          <div className="w-full max-w-md">
            <input
              type="search"
              placeholder="Search..."
              aria-label="Search"
              className="w-full rounded border-2 border-green-500 px-3 py-1.5 text-sm shadow-2xs transition-transform focus:border-green-600 focus:ring-2 focus:ring-green-500/30 focus:outline-0 hover:scale-[1.02]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="px-3.5 py-1.5 text-sm font-medium bg-black text-amber-50 rounded hover:bg-gray-800 whitespace-nowrap cursor-pointer"
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="px-3.5 py-1.5 text-sm font-medium bg-green-600 text-amber-50 rounded hover:bg-green-700 whitespace-nowrap cursor-pointer"
          >
            Sign-in
          </button>
        </div>
      </header>

   <main className="flex items-center justify-center mt-5">
  <div className="min-h-[100vh] w-[90vw] max-w-6xl rounded grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-rows-3 gap-4 p-2 bg-white">

   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
   <img
  src={tomato}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>

   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
      <img
  src={ocra}
  alt="Tomato"
  className="hover:scale-110 hover:-rotate-10 transition-transform "
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
   <img
  src={brinjal}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-10 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
     <img
  src={cucumber}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>

   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
     <img
  src={ginger}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
     <img
  src={cabbage}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
      <img
  src={cauli}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
      <img
  src={beet}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>

   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
   <img
  src={potato}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
      <img
  src={onion}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
       <img
  src={beans}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>


   <div className="p-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl shadow-sm">
 
        <img
  src={carrot}
  alt="Tomato"
  className="hover:scale-110 hover:rotate-5 transition-transform"
/>
   </div>



  </div>
</main>


      <footer className="flex items-center justify-center mt-5">
        <div className="min-h-[20vh] w-[90vw]  bg-linear-to-r from-green-600 to-green-500 rounded-2xl shadow-2xl">hi</div>
      </footer>
    </div>
  );
}

export default Landing;
