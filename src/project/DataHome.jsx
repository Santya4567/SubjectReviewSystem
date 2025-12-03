
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const DataHome = () => {
  const [data, setdata] = useState([]);
  const [loader, setloader] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5001/student").then((val) => {
      console.log(val.data);
      setdata(val.data);
      setloader(false);
    });
  }, []);

  if (loader) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  function handledelete(id) {
    let agree = confirm("Are you sure you want to delete this?");
    if (agree) {
      axios.delete("http://localhost:5001/student/" + id).then(() => {
        window.location.reload();
      });
    }
  }

  function handleLogout() {
    sessionStorage.setItem("isTrainer", "false");
    window.location.href = "/trainerlogin";
  }

  return (
    <>
 
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold ">Student Records</h2>

          <div>
            <Link to={"/datacreate"} className="btn btn-success me-2">
              Add Student +
            </Link>
            <button onClick={handleLogout} className="btn btn-danger">
              Logout
            </button>
          </div>
        </div>

        <div className="card shadow-lg p-3">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-primary">
              <tr className="text-center">
                <th>Profile</th>
                <th>Name</th>
                <th>Email</th>
                <th>Qualification</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data?.map((v, i) => (
                <tr key={i} className="text-center">
                  <td>
                    {v.image ? (
                      <img
                        src={v.image}
                        alt="profile"
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "10px",
                          objectFit: "cover",
                          border: "2px solid #ddd",
                        }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td className="fw-semibold">{v.name}</td>
                  <td>{v.email}</td>
                  <td>{v.qualification}</td>

                  <td>
                    <Link
                      to={`/dataread/${v.id}`}
                      className="btn btn-secondary btn-sm me-1"
                    >
                      Read
                    </Link>

                    <Link
                      to={`/dataupdate/${v.id}`}
                      className="btn btn-info btn-sm me-2 text-white"
                    >
                      Update
                    </Link>

                    <button
                      onClick={() => handledelete(v.id)}
                      className="btn btn-danger btn-sm ms-3"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default DataHome;
