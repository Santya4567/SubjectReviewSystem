import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Protected = ({Comp}) => {
    const navigate = useNavigate();
    const[isloading, setisloading]=useState(true);

    useEffect(()=>{
        const checkAuth = () =>{
            const isTrainer = sessionStorage.getItem("isTrainer");

            if(isTrainer == "true"){
                setisloading(false)
            }else{
                navigate("/TrainerLogin")
            }
        }
        const timer = setTimeout(() => {
           checkAuth();
        }, 300); 

    return () => clearTimeout(timer); 
    } ,[navigate])

    if(isloading){
        return(
            <div className='loader'>

            </div>
        )
    }
  return(
   <div>
    <Comp/>
   </div>  
  )
    }

export default Protected