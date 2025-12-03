import axios from 'axios';
import gsap from 'gsap';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const StudentDetails = () => {
  const { id } = useParams();
  const [data, setdata] = useState({});
  const mainRef=useRef();

  useEffect(() => {
    axios
      .get("http://localhost:5001/student/" + id)
      .then((v) => setdata(v.data))
      .catch((err) => console.log(err));
  }, [id]);

    useEffect(()=>{
 const ctx =gsap.context(()=>{
  const t2 = gsap.timeline();
  
  t2.from(".heading",{
         y: 20,
        opacity: 0,
        duration: 0.8,
        delay:0.3,
        scale: 0.2
  })
 },mainRef)
   return () => ctx.revert();
  },[])

  return (
    <div className="container mt-5" ref={mainRef}>
      <div className="card shadow-lg p-4 heading">

        {/* Image */}
        {data.image && (
          <div className="text-center mb-4">
            <img
              src={data.image}
              alt="Student"
              className="rounded-circle img-thumbnail"
              style={{ width: "180px", height: "180px", objectFit: "cover" }}
            />
          </div>
        )}

        <h2 className="text-center mb-3">{data.name}</h2>
        <h5 className="text-center text-muted mb-4">Student Profile</h5>

        {/* Two Equal Columns */}
        <div className="row d-flex">
          
          {/* LEFT COLUMN */}
          <div className="col-md-6 equal-col">
            <ul className="list-group mb-3">
              <li className="list-group-item"><strong>Email: </strong> {data.email}</li>
              <li className="list-group-item"><strong>Contact: </strong> {data.contact}</li>
              <li className="list-group-item"><strong>Gender: </strong> {data.gender}</li>
              <li className="list-group-item"><strong>Address: </strong> {data.address}</li>
             </ul>

                 <ul className="list-group mb-3 pt-2">
               <li className="list-group-item"><strong>Qualification: </strong> {data.qualification}</li>
               <li className="list-group-item"><strong>Percentage: </strong> {data.Percentage}</li>
              <li className="list-group-item"><strong>Achievement: </strong> {data.achievement}</li>
              <li className="list-group-item"><strong>Certifications: </strong> {data.certifications}</li>
            </ul>

          


          </div>

          {/* RIGHT COLUMN */}
          <div className="col-md-6 equal-col">
           <ul className="list-group mb-3">
              <li className="list-group-item">
                <strong>Skills:</strong>
                <ul className="mt-2">
                  {data.skills?.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </li>
            </ul>

            <ul className="list-group">
              <li className="list-group-item"><strong>Java Rating: </strong> {data.java}</li>
              <li className="list-group-item"><strong>Python Rating: </strong> {data.python}</li>
              <li className="list-group-item"><strong>SQL Rating: </strong> {data.sql}</li>
              <li className="list-group-item"><strong>WebTech Rating: </strong> {data.webTech}</li>
              <li className="list-group-item"><strong>React Rating: </strong> {data.react}</li>
              <li className="list-group-item"><strong>Testing Rating: </strong> {data.testing}</li>
            </ul>
          </div>

        </div>

                    {/* BUTTONS */}
          <div className="d-flex justify-content-between mt-4">
            <Link to="/" className="btn btn-secondary px-4">
              Back
            </Link>
          </div>


      </div>
    </div>
  );
};

export default StudentDetails;
