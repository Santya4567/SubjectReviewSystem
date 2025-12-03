// import React, { lazy, Suspense } from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import NavBar from './NavBar'
// import Home from './Home'
// import SQL from './SQL'
// import WebTech from './WebTech'
// import Java from './Java'
// import Paython from './Paython'
// import Testing from './Testing'
// import TrainerLogin from './TrainerLogin'
// import TrainerRegistration from './TrainerRegistration'
// import Reacts from './Reacts'
// import DataCreate from './DataCreate'
// import DataHome from './DataHome'
// import DataUpdate from './DataUpdate'
// import DataRead from'./DataRead'
// import StudentDetails from './StudentDetails'
// import Protected from './Protected'


// const NavBar=lazy(()=> import("./NavBar"));
// const Home=lazy(()=> import("./Home"));
// const SQL=lazy(()=> import("./SQL"));
// const WebTech=lazy(()=> import("./WebTech"));
// const Java=lazy(()=> import ("./Java"));
// const Paython=lazy(()=> import("./Paython"));
// const Testing=lazy(()=> import("./Testing"));
// const TrainerLogin=lazy(()=> import("./TrainerLogin"));
// const TrainerRegistration=lazy(()=> import("./TrainerRegistration"));
// const Reacts=lazy(()=> import("./Reacts"));
// const DataCreate=lazy(()=> import("./DataCreate"));
// const DataHome=lazy(()=> import("./DataHome"));
// const DataUpdate=lazy(()=> import("./DataUpdate"));
// const DataRead=lazy(()=> import("./DataRead"));
// const StudentDetails=lazy(()=> import("./StudentDetails"));
// const Protected=lazy(()=> import("./Protected"));


// const StudentRoute = () => {
//   return (
//     <BrowserRouter>
//      <Suspense fallback={<div className="loader">loader</div>}>
//    <NavBar/>
//    <Routes>
//     <Route path='/' element={<Home/>}/>
//      <Route path='/sql' element={<SQL/>}/>
//       <Route path='/webtech' element={<WebTech/>}/>
//          <Route path='/Java' element={<Java/>}/>
//          <Route path='/Paython' element={<Paython/>}/>
//           <Route path='/testing' element={<Testing/>}/>
//           <Route path='/reacts' element={<Reacts/>}/>
//            <Route path='/TrainerLogin' element={<TrainerLogin/>}/>
//             <Route path='/TrainerRegistration' element={<TrainerRegistration/>}/>
//             <Route path='/studentdetails/:id' element={<StudentDetails/>}/>
//             <Route path='/datacreate' element={<Protected Comp={DataCreate}/>}/>
//             <Route path='/datahome' element={<Protected Comp={DataHome}/>}/>
//             <Route path='/dataUpdate/:id' element={<Protected Comp={DataUpdate}/>}/>
//             <Route path='/dataread/:id' element={<Protected Comp={DataRead}/>}/>
//    </Routes>
//    </Suspense>
//    </BrowserRouter>
//   )
// }

// export default StudentRoute




//!-----------------
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

const NavBar = lazy(() => import("./NavBar"));
const Home = lazy(() => import("./Home"));
const SQL = lazy(() => import("./SQL"));
const WebTech = lazy(() => import("./WebTech"));
const Java = lazy(() => import("./Java"));
const Paython = lazy(() => import("./Paython"));
const Testing = lazy(() => import("./Testing"));
const TrainerLogin = lazy(() => import("./TrainerLogin"));
const TrainerRegistration = lazy(() => import("./TrainerRegistration"));
const Reacts = lazy(() => import("./Reacts"));
const DataCreate = lazy(() => import("./DataCreate"));
const DataHome = lazy(() => import("./DataHome"));
const DataUpdate = lazy(() => import("./DataUpdate"));
const DataRead = lazy(() => import("./DataRead"));
const StudentDetails = lazy(() => import("./StudentDetails"));
const Protected = lazy(() => import("./Protected"));

// FIXED Loader Component
const Loader = () => (
  <div className="loader-wrapper">
    <div className="loader"></div>
  </div>
);

const StudentRoute = () => {
  return (
    <BrowserRouter>

      {/* NavBar Loader */}
      <Suspense fallback={<Loader />}>
        <NavBar />
      </Suspense>

      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<Loader />}>
              <Home />
            </Suspense>
          }
        />

        <Route
          path="/sql"
          element={
            <Suspense fallback={<Loader />}>
              <SQL />
            </Suspense>
          }
        />

        <Route
          path="/webtech"
          element={
            <Suspense fallback={<Loader />}>
              <WebTech />
            </Suspense>
          }
        />

        <Route
          path="/Java"
          element={
            <Suspense fallback={<Loader />}>
              <Java />
            </Suspense>
          }
        />

        <Route
          path="/Paython"
          element={
            <Suspense fallback={<Loader />}>
              <Paython />
            </Suspense>
          }
        />

        <Route
          path="/testing"
          element={
            <Suspense fallback={<Loader />}>
              <Testing />
            </Suspense>
          }
        />

        <Route
          path="/reacts"
          element={
            <Suspense fallback={<Loader />}>
              <Reacts />
            </Suspense>
          }
        />

        <Route
          path="/TrainerLogin"
          element={
            <Suspense fallback={<Loader />}>
              <TrainerLogin />
            </Suspense>
          }
        />

        <Route
          path="/TrainerRegistration"
          element={
            <Suspense fallback={<Loader />}>
              <TrainerRegistration />
            </Suspense>
          }
        />

        <Route
          path="/studentdetails/:id"
          element={
            <Suspense fallback={<Loader />}>
              <StudentDetails />
            </Suspense>
          }
        />

        <Route
          path="/datacreate"
          element={
            <Suspense fallback={<Loader />}>
              <Protected Comp={DataCreate} />
            </Suspense>
          }
        />

        <Route
          path="/datahome"
          element={
            <Suspense fallback={<Loader />}>
              <Protected Comp={DataHome} />
            </Suspense>
          }
        />

        <Route
          path="/dataUpdate/:id"
          element={
            <Suspense fallback={<Loader />}>
              <Protected Comp={DataUpdate} />
            </Suspense>
          }
        />

        <Route
          path="/dataread/:id"
          element={
            <Suspense fallback={<Loader />}>
              <Protected Comp={DataRead} />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default StudentRoute;
