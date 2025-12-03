import React, { useEffect, useRef, useState } from "react";
import { IoMenu } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import { gsap } from "gsap";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const navbarRef = useRef(null); 

  function onclickMenu() {
    setOpen(!open);
  }

  function renderMenu() {
    if (open) {
      return (
        <div
          className="position-absolute bg-black p-3 rounded shadow"
          style={{ top: "60px", right: "20px", width: "170px", zIndex: 10 }}
        >
          <NavLink to="/TrainerLogin" className="dropdown-item">
            Trainer Login
          </NavLink>
          <NavLink to="/TrainerRegistration" className="dropdown-item">
            Trainer Register
          </NavLink>
        </div>
      );
    }
    return null;
  }


  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

  
      tl.from(".navAnimate", {
        y: -20,
        opacity: 0,
        duration: 1,

        delay:0.5
      });

     
      tl.from(".navItem", {
        y: -20,
        opacity: 0,
        duration: 1,
        stagger: 0.3
        
      }, "-=0.3"); 
    }, navbarRef);

    return () => ctx.revert();
  }, []);



  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3"  ref={navbarRef}>

      <div className="px-3 fs-5  navAnimate">
        <Logo />
      </div>

    
      <div className="navbar-nav d-flex ms-auto align-items-center">

   
        <NavLink to="/" className="text-white mx-3 navItem">Home</NavLink>
        <NavLink to="/sql" className="text-white mx-3 navItem">SQL</NavLink>
        <NavLink to="/Java" className="text-white mx-3 navItem">Java</NavLink>
        <NavLink to="/reacts" className="text-white mx-3 navItem">Reacts</NavLink>
        <NavLink to="/Paython" className="text-white mx-3 navItem">Paython</NavLink>
        <NavLink to="/testing" className="text-white mx-3 navItem">Testing</NavLink>
        <NavLink to="/webTech" className="text-white mx-3 navItem">WebTech</NavLink>

    
        <IoMenu
          onClick={onclickMenu}
          className="navItem"
          style={{ color: "white", fontSize: "32px", cursor: "pointer", marginLeft: "12px" }}
        />

        {renderMenu()}
      </div>
    </nav>
  );
};

export default NavBar;
