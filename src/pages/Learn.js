function Learn() { 
return ( 
<div className="container my-5"> 
{/* Page Title */} 
<h2 className="mb-3">Learning Modules</h2> 
<p className="text-muted"> 
Explore the frontend topics covered in our internship program. </p> 
{/* Modules Cards */} 
<div className="row mt-4"> 
<div className="col-md-4"> 
<div className="card h-100"> 
<div className="card-body"> 
<h5 className="card-title">HTML Basics</h5> 
<p className="card-text"> 
Learn structure, elements, forms, tables and semantic HTML. </p> 
<span className="badge bg-success">Completed</span> </div> 
</div> 
</div> 
<div className="col-md-4"> 
<div className="card h-100"> 
<div className="card-body"> 
<h5 className="card-title">Bootstrap</h5> 
<p className="card-text"> 
Grid system, components, utilities and responsiveness. 
</p> 
<span className="badge bg-warning text-dark">In Progress</span> </div> 
</div> 
</div> 
<div className="col-md-4"> 
<div className="card h-100"> 
<div className="card-body"> 
<h5 className="card-title">React Basics</h5> 
<p className="card-text"> 
Components, props, state and React Router.
</p> 
<span className="badge bg-info">Upcoming</span> 
</div> 
</div> 
</div> 
</div> 
{/* Weekly Plan */} 
<h4 className="mt-5">Weekly Learning Plan</h4> 
<table className="table table-striped mt-3"> 
<thead className="table-dark"> 
<tr> 
<th>Week</th> 
<th>Topics</th> 
<th>Status</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>Week 1</td> 
<td>HTML, Forms, Tables</td> 
<td> 
<span className="badge bg-success">Completed</span> </td> 
</tr> 
<tr> 
<td>Week 2</td> 
<td>Bootstrap Grid & Components</td> 
<td> 
<span className="badge bg-warning text-dark">In Progress</span> </td> 
</tr> 
<tr> 
<td>Week 3</td> 
<td>React Basics & Routing</td> 
<td> 
<span className="badge bg-secondary">Upcoming</span> </td> 
</tr> 
</tbody> 
</table> 
{/* Call to Action */}
<div className="alert alert-primary mt-4"> 
Start learning by exploring each module step by step �� </div> 
</div> 
); 
} 
export default Learn; 
