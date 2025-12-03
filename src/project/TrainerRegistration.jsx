import axios from 'axios';
import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const TrainerRegistration = () => {
  const navigate=useNavigate();
    const[data,setdata]=useState({
      username:"",
      email:"",
      contact:"",
      password:"",
      subject:"",

    })

    function handle(e){
   e.preventDefault();
    axios.post("http://localhost:5000/trainer", data).then((val)=>{
      console.log(val)
       navigate('/TrainerLogin')
    
    })
}
   




  return (
     <div className="container mt-4" style={{ maxWidth: "500px"}}>
    <div className="card shadow p-4" style={{backgroundColor: "white"}}>
      <h2 className="text-center fw-bold mb-4">Trainer Register </h2>

      <form className="d-flex flex-column " onSubmit={handle} >
        <label htmlFor="" className="form-label fw-semibold" >Name : </label>
        <input type="text" 
         className="form-control"   value={data.name} 
         required  placeholder="Enter your full name"
         onChange={(e)=> setdata ({...data, name: e.target.value})}  /><br />

        <label htmlFor="" className="form-label fw-semibold" >Email  </label>
        <input type="text" 
         className="form-control"   value={data.email} 
         required    placeholder="Enter your email"
         onChange={(e)=> setdata ({...data, email: e.target.value})}/><br />

        <label htmlFor="" className="form-label fw-semibold" >Mobile  </label>
        <input type="text"
         className="form-control"  value={data.contact}
          required   placeholder="Enter your mobile number"
         onChange={(e)=> setdata ({...data, contact: e.target.value})}/><br />

        <label htmlFor="" className="form-label fw-semibold" >Password  </label>
        <input type="text" 
         className="form-control" value={data.password} 
         required    placeholder="Enter your password"
         onChange={(e)=> setdata ({...data, password: e.target.value})}/><br />

        <label htmlFor="" className="form-label fw-semibold" >Subject  </label>
        <input type="text" 
         className="form-control"  value={data.subject} 
         required   placeholder="Enter your subject"
         onChange={(e)=> setdata ({...data, subject: e.target.value})}/><br />

           <div className=' ps-5'>
        <button type="submit" className="btn btn-success ms-3 me-5"  style={{ width: "100px"}}>Submit</button>
        <Link  to={'/'}  type="submit" className="btn btn-primary ms-5" style={{ width: "100px"}}>Back</Link>
        </div>

          <p className="text-center mt-3 fs-5">
            Already have an account?{" "}
            <Link to="/TrainerLogin" className="text-primary fw-bold">
              Login
            </Link>
          </p>

      </form>
    </div>
    </div>
  )
}

export default TrainerRegistration


//!------------
// import axios from 'axios';
// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// const TrainerRegistration = () => {
//   const navigate = useNavigate();

//   const [data, setdata] = useState({
//     name: "",
//     email: "",
//     contact: "",
//     password: "",
//     subject: "",
//   });

//   function handle(e) {
//     e.preventDefault();
//     axios.post("http://localhost:5000/trainer", data).then((val) => {
//       console.log(val);
//       navigate('/TrainerLogin');
//     });
//   }

//   return (
//     <div className="container mt-4" style={{ maxWidth: "500px" }}>
//       <div className="card shadow p-4">
//         <h2 className="text-center mb-4">Trainer Register</h2>

//         <form onSubmit={handle}>

//           {/* NAME */}
//           <label className="form-label">Name</label>
//           <input
//             type="text"
//             className="form-control"
//             value={data.name}
//             required
//             placeholder="Enter your full name"
//             onChange={(e) => setdata({ ...data, name: e.target.value })}
//           />
//           <br />

//           {/* EMAIL */}
//           <label className="form-label">Email</label>
//           <input
//             type="email"
//             className="form-control"
//             value={data.email}
//             required
//             placeholder="Enter your email"
//             onChange={(e) => setdata({ ...data, email: e.target.value })}
//           />
//           <br />

//           {/* MOBILE */}
//           <label className="form-label">Mobile</label>
//           <input
//             type="text"
//             className="form-control"
//             value={data.contact}
//             required
//             placeholder="Enter your mobile number"
//             onChange={(e) => setdata({ ...data, contact: e.target.value })}
//           />
//           <br />

//           {/* PASSWORD */}
//           <label className="form-label">Password</label>
//           <input
//             type="password"
//             className="form-control"
//             value={data.password}
//             required
//             placeholder="Enter your password"
//             onChange={(e) => setdata({ ...data, password: e.target.value })}
//           />
//           <br />

//           {/* SUBJECT */}
//           <label className="form-label">Subject</label>
//           <input
//             type="text"
//             className="form-control"
//             value={data.subject}
//             required
//             placeholder="Enter your subject"
//             onChange={(e) => setdata({ ...data, subject: e.target.value })}
//           />
//           <br />
//    {/* Buttons */}
//             <div className="d-flex justify-content-between mt-4">
//               <button
//                 type="submit"
//                 className="btn btn-success me-2 ms-4"
//                 style={{ width: "48%",  marginTop: "19px"}}
               
//               >
//                 Login
//               </button>

//               <Link
//                 to="/"
//                 className="btn btn-primary"
//                 style={{ width: "48%", height: "20%" }}
//               >
//                 Back
//               </Link>
//             </div>


//           {/* LOGIN LINK */}
          // <p className="text-center mt-3 fs-5">
          //   Already have an account?{" "}
          //   <Link to="/TrainerLogin" className="text-primary fw-bold">
          //     Login
          //   </Link>
          // </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default TrainerRegistration;




























