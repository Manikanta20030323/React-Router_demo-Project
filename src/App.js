import "./App.css";
import Navbar from "./Components/Navbar";
import Content from "./Components/Content"; 
import { Route, Routes } from "react-router-dom";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import NotFound from "./Components/NotFound";

function App() {
  return <div className="Wrapper">
  <div className="container">
     <Navbar />
  </div>
   
    
      <Routes>
      <Route path="/" element={<Content/>}>
        <Route index element={<h1>Welcome to the Home Page</h1>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
        
      </Routes>
   
  </div>;
}

export default App;
