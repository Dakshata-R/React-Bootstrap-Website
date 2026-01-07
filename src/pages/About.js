import { Link } from "react-router-dom";
function About() { 
return ( 
<div className="container my-5"> 
{/* Breadcrumb */} 
<nav className="mb-3"> 
<Link to="/" className="text-decoration-none">Home</Link> <span className="text-muted"> / About</span> 
</nav> 
{/* Title */} 
<h2>About Our Internship Program</h2> 
<p className="text-muted"> 
This page demonstrates how Bootstrap components can be used to build structured and responsive layouts. 
</p> 
{/* Info Cards */} 
<div className="row my-4"> 
<div className="col-md-6"> 
<div className="card p-3"> 
<h5>Frontend Focus</h5> 
<p className="mb-0"> 
Interns learn HTML, Bootstrap, responsiveness and UI components. </p> 
</div> 
</div> 
<div className="col-md-6"> 
<div className="card p-3"> 
<h5>Hands-on Learning</h5> 
<p className="mb-0"> 
Practical approach with real UI layouts and components. 
</p> 
</div> 
</div> 
</div> 
{/* Practice & Progress */} 
<div className="row my-4"> 
<div className="col-md-8"> 
<h5>What Interns Will Practice</h5> 
<table className="table table-bordered mt-2"> 
<thead className="table-dark">
<tr> 
<th>Topic</th> 
<th>Status</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>Bootstrap Grid</td> 
<td> 
<span className="badge bg-success">Completed</span> </td> 
</tr> 
<tr> 
<td>Components</td> 
<td> 
<span className="badge bg-warning text-dark">In Progress</span> </td> 
</tr> 
<tr> 
<td>Responsive Layout</td> 
<td> 
<span className="badge bg-info">Upcoming</span> 
</td> 
</tr> 
</tbody> 
</table> 
</div> 
<div className="col-md-4"> 
<h5>Learning Progress</h5> 
<label className="mt-2">HTML</label> 
<div className="progress mb-3"> 
<div className="progress-bar bg-success" style={{ width: "80%" }}> 80% 
</div> 
</div> 
<label>Bootstrap</label> 
<div className="progress"> 
<div className="progress-bar bg-info" style={{ width: "60%" }}> 60% 
</div> 
</div>
</div> 
</div> 
{/* Tabs */} 
<ul className="nav nav-tabs mt-4"> 
<li className="nav-item"> 
<button className="nav-link active">Mission</button> </li> 
<li className="nav-item"> 
<button className="nav-link">Vision</button> 
</li> 
</ul> 
<div className="border p-3"> 
Our mission is to train interns with practical frontend skills. </div> 
{/* FAQ */} 
<h5 className="mt-5">Frequently Asked Questions</h5> 
<div className="accordion mt-2" id="faq"> 
<div className="accordion-item"> 
<h2 className="accordion-header"> 
<button 
className="accordion-button" 
data-bs-toggle="collapse" 
data-bs-target="#q1" 
> 
Do we write custom CSS? 
</button> 
</h2> 
<div id="q1" className="accordion-collapse collapse show"> <div className="accordion-body"> 
No. We use only Bootstrap utility classes. 
</div> 
</div> 
</div> 
</div> 
</div> 
); 
} 
export default About;
