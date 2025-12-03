
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const DataUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [value, setValue] = useState({
    name: "",
    contact: "",
    email: "",
    gender: "",
    address: "",
    qualification: "",
    certifications: "",
    projectTitle: "",
    Percentage: "",
    skills: [],
    react: "",
    webTech: "",
    java: "",
    python: "",
    sql: "",
    testing: "",
    image: "",
  });

  const [imagePreview, setImagePreview] = useState("");

  // Load existing data
  useEffect(() => {
    axios.get("http://localhost:5001/student/" + id).then((v) => {
      setValue(v.data);
      setImagePreview(v.data.image);
    });
  }, [id]);


  // Image Update
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const localImage = URL.createObjectURL(file);
    setImagePreview(localImage);
    setValue({ ...value, image: localImage });
  };


  // For checkbox skill update
  const handleSkillChange = (skill) => {
    const updatedSkills = value.skills.includes(skill)
      ? value.skills.filter((s) => s !== skill)
      : [...value.skills, skill];

    setValue({ ...value, skills: updatedSkills });
  };


  // Submit Update
  function handle(e) {
    e.preventDefault();

    axios.put("http://localhost:5001/student/" + id, value).then(() => {
      navigate("/datahome");
    });
  }

  return (
    <>
      {/* Bootstrap */}
      {/* <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
      /> */}

      {/* Custom Modern Design */}
      <style>{`
        .card-custom {
          border-radius: 15px;
          border: none;
          background: #ffffff;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        img {
          border-radius: 10px;
          border: 2px solid #ddd;
        }
      `}</style>

      <div className="container mt-5">
        <div className="card card-custom p-4 mx-auto" style={{ maxWidth: "650px" }}>
          <h2 className="text-center  mb-4">Update Student Details</h2>

          <form onSubmit={handle}>

            {/* IMAGE PREVIEW */}
            <div className="text-center mb-3">
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{ width: "130px" }}
                  className="mb-3"
                />
              )}
              <input
                type="file"
                className="form-control"
                onChange={handleImageChange}
              />
            </div>

            {/* NAME */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={value.name}
                onChange={(e) => setValue({ ...value, name: e.target.value })}
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={value.email}
                onChange={(e) => setValue({ ...value, email: e.target.value })}
              />
            </div>

            {/* CONTACT */}
            <div className="mb-3">
              <label className="form-label">Mobile</label>
              <input
                type="text"
                className="form-control"
                value={value.contact}
                onChange={(e) => setValue({ ...value, contact: e.target.value })}
              />
            </div>

            {/* GENDER */}
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select
                className="form-control"
                value={value.gender}
                onChange={(e) => setValue({ ...value, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* ADDRESS */}
            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                rows="2"
                value={value.address}
                onChange={(e) => setValue({ ...value, address: e.target.value })}
              ></textarea>
            </div>

            {/* QUALIFICATION */}
            <div className="mb-3">
              <label className="form-label">Qualification</label>
              <select
                className="form-control"
                value={value.qualification}
                onChange={(e) =>
                  setValue({ ...value, qualification: e.target.value })
                }
              >
                <option value="">Select Degree</option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="M.Sc">M.Sc</option>
                <option value="BCA">BCA</option>
                <option value="B.Com">B.Com</option>
                <option value="MCA">MCA</option>
              </select>
            </div>

            {/* CERTIFICATIONS */}
            <div className="mb-3">
              <label className="form-label">Certifications</label>
              <input
                type="text"
                className="form-control"
                value={value.certifications}
                onChange={(e) =>
                  setValue({ ...value, certifications: e.target.value })
                }
              />
            </div>

            {/* PROJECT TITLE */}
            <div className="mb-3">
              <label className="form-label">Project Title</label>
              <input
                type="text"
                className="form-control"
                value={value.projectTitle}
                onChange={(e) =>
                  setValue({ ...value, projectTitle: e.target.value })
                }
              />
            </div>

            {/* PERCENTAGE */}
            <div className="mb-3">
              <label className="form-label">Percentage</label>
              <input
                type="text"
                className="form-control"
                value={value.Percentage}
                onChange={(e) =>
                  setValue({ ...value, Percentage: e.target.value })
                }
              />
            </div>

          
            <label className="form-label fw-bold">Skills</label>
            <div className="d-flex gap-3 flex-wrap mb-3">
              {["Java", "SQL", "WebTech", "Testing", "Python"].map((skill) => (
                <label key={skill}>
                  <input
                    type="checkbox"
                    checked={value.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    className="me-1"
                  />
                  {skill}
                </label>
              ))}
            </div>

            
            {["react", "webTech", "java", "python", "sql", "testing"].map(
              (field) => (
                <div className="mb-3" key={field}>
                  <label className="form-label text-capitalize">
                    {field} Rating
                  </label>
                  <select
                    className="form-select"
                    value={value[field]}
                    onChange={(e) =>
                      setValue({ ...value, [field]: e.target.value })
                    }
                  >
                    <option value="">Select Rating</option>
                    <option value="1*">1*</option>
                    <option value="1">1</option>
                    <option value="2*">2*</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                </div>
              )
            )}

           
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-success px-4 me-2">
                Update
              </button>
              <Link to="/datahome" className="btn btn-secondary px-4">
                Back
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default DataUpdate;
