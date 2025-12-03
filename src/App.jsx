// import React from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Home from './project/Home'
// import SQL from './project/SQL'
// import WebTech from './project/WebTech'
// import Java from './project/Java'
// import AdvanceJava from './project/AdvanceJava'
// import Paython from './project/Paython'
// import TrainerLogin from './project/TrainerLogin'
// import TrainerRegistration from './project/TrainerRegistration'
// import StudentForm from './project/StudentForm'
// import Testing from './project/Testing'
// import NavBar from './project/NavBar'
// import './App.css'




// const App = () => {
//   return (
//    <BrowserRouter>
//    <NavBar/>
//    <Routes>
//     <Route path='/' element={<Home/>}/>
//      <Route path='/sql' element={<SQL/>}/>
//       <Route path='/webtech' element={<WebTech/>}/>
//        <Route path='/Java' element={<Java/>}/>
//         <Route path='/AdvanceJava' element={<AdvanceJava/>}/>
//          <Route path='/Paython' element={<Paython/>}/>
//           <Route path='/testing' element={<Testing/>}/>
//            <Route path='/TrainerLogin' element={<TrainerLogin/>}/>
//              <Route path='/TrainerRegistration' element={<TrainerRegistration/>}/>
//                <Route path='/StudentForm' element={<StudentForm/>}/>
//    </Routes>
//    </BrowserRouter>
//   )
// }

// export default App


import React from 'react'
import StudentRoute from './project/StudentRoute'
import './App.css'
// import "bootstrap/dist/css/bootstrap.min.css";
import './form.css'  // (we will create this file)


const App = () => {
  return (
    <div>
      <StudentRoute/>
    </div>
  )
}

export default App