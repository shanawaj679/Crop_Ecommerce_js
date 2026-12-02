import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./landing/landing";
import Login from "./login/Login";
import Register from "./register/register"

function App() {
  return (

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />}/>
        
      </Routes>

  );
}

export default App;
