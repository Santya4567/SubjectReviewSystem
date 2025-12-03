import axios from 'axios'
import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const WebTech = () => {
  const [data, setdata] = useState([])
  const navigate = useNavigate()
  const mainRef=useRef();

  useEffect(() => {
    axios.get("http://localhost:5001/student")
      .then((v) => setdata(v.data))
  }, [])


      useEffect(()=>{
 const ctx =gsap.context(()=>{
  const t2 = gsap.timeline();
  
  t2.from(".heading",{
         y: 20,
        opacity: 0,
        duration: 1,
        delay:0.5,
        scale: 0.2
  })
 },mainRef)
   return () => ctx.revert();
  },[])

  return (
    <div className="container mt-4" ref={mainRef}>
      <h3 className="mb-3 heading">Student WebTech Ratings</h3>

      <table className="table table-bordered table-striped heading">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>WebTech Rating</th>
            <th>More Details</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.webTech}</td>
              <td>
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/studentDetails/${a.id}`)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default WebTech
