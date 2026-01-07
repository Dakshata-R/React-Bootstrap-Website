// import './App.css';
// import Header from './components/Header';
// import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <>
//       <Header/>
//       <BrowserRouter>
//         <Routes>
//           <Route path='/' element={<Home/>} />
//           <Route path='/about' element={<About/>} />
//           <Route path='/contact' element={<Contact/>} />
//         </Routes>
//       </BrowserRouter>
//     </>

//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import Navbars from "./pages/Navbars"; 
import Footers from "./pages/Footers"; 
import Home from "./pages/Home"; 
import Learn from "./pages/Learn"; 
import About from "./pages/About"; 
import Contact from "./pages/Contact"; 
function App() { 
return ( 
  <>

<BrowserRouter> 
<Navbars /> 
<Routes> 
<Route path="/" element={<Home />} /> 
<Route path="/learn" element={<Learn />} /> 
<Route path="/about" element={<About />} /> 
<Route path="/contact" element={<Contact />} /> </Routes> 
<Footers /> 
</BrowserRouter> 
</>
); 
} 
export default App; 
