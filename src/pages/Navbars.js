// import React from 'react'
// import Nav from 'react-bootstrap/Nav';

// function Navbar() {
//   return (
//     <Nav variant="underline" defaultActiveKey="/home"  className="text-white">
//       <Nav.Item>
//         <Nav.Link href="/"  className="text-white">Home</Nav.Link>
//       </Nav.Item>
//       <Nav.Item>
//         <Nav.Link href="/about" className="text-white">About</Nav.Link>
//       </Nav.Item>
//       <Nav.Item>
//         <Nav.Link href="/contact" className="text-white">Contact</Nav.Link>
//       </Nav.Item>
//     </Nav>
//   );
// }

// export default Navbar;



import { Link } from "react-router-dom"; 
function Navbars() { 
return ( 
<nav className="navbar navbar-dark bg-dark navbar-expand-lg"> <div className="container"> 
<Link className="navbar-brand" to="/">InternSite</Link> 
<ul className="navbar-nav ms-auto"> 
<li className="nav-item"> 
<Link className="nav-link" to="/">Home</Link> 
</li> 
<li className="nav-item"> 
<Link className="nav-link" to="/learn">Learn</Link> </li> 
<li className="nav-item"> 
<Link className="nav-link" to="/about">About</Link> </li> 
<li className="nav-item"> 
<Link className="nav-link" to="/contact">Contact</Link> </li> 
</ul> 
</div> 
</nav> 
); 
} 
export default Navbars;
