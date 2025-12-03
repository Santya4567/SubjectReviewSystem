
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const DataRead = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5001/student/" + id)
      .then((v) => {
        setData(v.data);
        console.log(v.data)
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  return (
    <>

      <style>{`
        .card {
          border-radius: 15px;
          border: none;
          background: #ffffff;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .label-box {
          padding: 10px;
          background: #f8f9fa;
          border-radius: 10px;
          border: 1px solid #e2e2e2;
          margin-bottom: 12px;
        }
        img {
          width: 130px;
          border-radius: 10px;
          border: 2px solid #ddd;
        }
      `}</style>

      <div className="container mt-5">
        <div className="card p-4 mx-auto" style={{ maxWidth: "600px" }}>
          <h2 className="text-center mb-4">Student Details</h2>

     
          {data.image && (
            <div className="text-center mb-3">
              <img src={data.image} alt="Student" />
            </div>
          )}

         
          <div className="label-box">
            <strong>Name:</strong> {data.name}
          </div>

         
          <div className="label-box">
            <strong>Email:</strong> {data.email}
          </div>

         
          <div className="label-box">
            <strong>Contact:</strong> {data.contact}
          </div>

         
          <div className="label-box">
            <strong>Gender:</strong> {data.gender}
          </div>

        
          <div className="label-box">
            <strong>Address:</strong> {data.address}
          </div>

        
          <div className="label-box">
            <strong>Qualification:</strong> {data.qualification}
          </div>

        
          <div className="label-box">
            <strong>Certifications:</strong> {data.certifications}
          </div>

         
          <div className="label-box">
            <strong>Project Title:</strong> {data.projectTitle}
          </div>

        
          <div className="label-box">
            <strong>Percentage:</strong> {data.Percentage}
          </div>

          <div className="label-box">
            <strong>Skills:</strong>{" "}
            {data.skills && data.skills.length > 0
              ? data.skills.join(", ")
              : "No skills added"}
          </div>

          <div className="label-box">
            <strong>React Rating:</strong> {data.react}
          </div>

          <div className="label-box">
            <strong>WebTech Rating:</strong> {data.webTech}
          </div>

          <div className="label-box">
            <strong>Java Rating:</strong> {data.java}
          </div>

          <div className="label-box">
            <strong>Python Rating:</strong> {data.python}
          </div>

          <div className="label-box">
            <strong>SQL Rating:</strong> {data.sql}
          </div>

          <div className="label-box">
            <strong>Testing Rating:</strong> {data.testing}
          </div>

        
          <div className="d-flex justify-content-between mt-4">
            <Link to={`/dataupdate/${id}`} className="btn btn-warning px-4">
              Edit
            </Link>
            <Link to="/datahome" className="btn btn-secondary px-4">
              Back
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default DataRead;


