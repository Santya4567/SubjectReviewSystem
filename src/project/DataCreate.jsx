
import React, { useState } from "react";
import axios from "axios";
import { Link, NavLink, useNavigate } from "react-router-dom";


const DataCreate = () => {
 
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    gender: "",
    qualification: "",
    achievement: "",
    certifications: "",
    projectTitle: "",
    Percentage:"",
    webTech:"",
    sql:"",
    react:"",
    java:"",
    testing:"",
    python:"",
  });
 const navigate =useNavigate();
  const [skills, setSkills] = useState([]);
  const [image, setImage] = useState(null);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSkillChange = (skill) => {
    setSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(URL.createObjectURL(file));
  };

  

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalData = {
      ...form,
      skills,
      image,
    };

    axios
      .post("http://localhost:5001/student", finalData)
      .then(() => alert("Student Saved Successfully!"))
      .catch(() => alert("Error saving student."));

      navigate("/datahome")
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow-lg">
        <h2 className="text-center mb-4 ">Student Registration</h2>

        <form onSubmit={handleSubmit}>
          
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Name</label>
              <input 
                type="text" 
                name="name"
                className="form-control" 
                onChange={handleChange} 
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                className="form-control" 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

         
         
  

  

         
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Gender</label>
              <select 
                name="gender"
                className="form-control"
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Qualification</label>
              <select 
                name="qualification"
                className="form-control"
                onChange={handleChange}>
            <option value="">Select Degree</option>
            <option value="B.Tech">B.Tech</option>
            <option value="B.Sc">B.Sc</option>
            <option value="M.Sc">M.Sc</option>
            <option value="BCA">BCA</option>
            <option value="B.Com">B.Com</option>
            <option value="MCA">MCA</option>
              </select>
            </div>


          </div>

        
          <div className="mb-3">
            <label>Achievements</label>
            <input 
              type="text"
              name="achievement"
              className="form-control"
              onChange={handleChange}
            />
          </div>

         
          <div className="mb-3">
            <label>Skills</label>
            <div className="d-flex gap-3 flex-wrap">
              {["Java", "SQL", "WebTech", "Testing", "Python"].map((skill) => (
                <label key={skill}>
                  <input
                    type="checkbox"
                    onChange={() => handleSkillChange(skill)}
                    className="me-1"
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          
          <div className="mb-3">
            <label>Address</label>
            <textarea 
              name="address" 
              className="form-control" 
              rows="2"
              onChange={handleChange}
            />
          </div>
      
         
          <div className="mb-3">
            <label>Certifications</label>
            <input 
              type="text"
              name="certifications"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          
          <div className="mb-3">
            <label>Project Title</label>
            <input 
              type="text"
              name="projectTitle"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Percentage</label>
            <textarea 
              name="Percentage"
              className="form-control"
              rows="2"
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="mb-3">
            <label>Contact Number</label>
            <input 
              type="text"
              name="contact"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Upload Image</label>
            <input 
              type="file" 
              className="form-control" 
              onChange={handleImage}
            />
            {image && (
              <img 
                src={image} 
                alt="Preview" 
                className="mt-3"
                style={{ width: "120px", borderRadius: "10px" }}
              />
            )}
          </div>

         
        {["react", "webTech", "java", "python", "sql", "testing"].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label text-capitalize">{field}</label>
            <select
              className="form-select"
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            >
              <option value="">Select Rating</option>
              <option value="1*">1*</option>
              <option value="1">1</option>
              <option value="2*">2*</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
        ))}

             
              <div className="text-center mt-4">
                <button type="submit" className="btn btn-success px-4 me-2">
                  Submit
                </button>
                <Link to="/datahome" className="btn btn-secondary px-4">
                  Back
                </Link>
                </div>
        </form>
      </div>
    </div>
  );
};

export default DataCreate;