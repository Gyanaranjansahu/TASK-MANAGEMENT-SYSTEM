import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import "react-toastify/dist/ReactToastify.css";
import { lazy } from "react";
import Loading from './pages/Loading.jsx';
import {ToastContainer} from "react-toastify"
import PrivateRoute from './private/privateRoute.jsx';
import Settings from './dashboard/Setting.jsx';
// import EditProfile from './dashboard/Edit.jsx';
import DashboardHome from './dashboard/DashboardHome.jsx';
import AddTask from './dashboard/AddTask.jsx';
import AllTasks from './dashboard/AllTask.jsx';
import Completed from './dashboard/Completed.jsx';
import EditTask from './dashboard/EditTask.jsx';
export const Home = lazy(() => import("./pages/Home"));
export const About = lazy(() => import("./pages/About"));
export const Features = lazy(() => import("./pages/Feature"));
export const Contact = lazy(() => import("./pages/Contact"));
export const Signup = lazy(() => import("./pages/signup.jsx"));
export const Login = lazy(() => import("./pages/Login"));
export  const Dashboard=lazy(()=>import ("./pages/Dashboard.jsx"))
// export const FileUpload = lazy(() => import("./pages/file.jsx"));
const App = () => {
  return (
    <div>
     <Suspense fallback={<Loading/>}>
       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/features' element={<Features />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/dashboard' element={<PrivateRoute><Dashboard/></PrivateRoute>}>
        <Route index element={<DashboardHome/>}/>
        <Route path='add' element={<AddTask/>}/>
        <Route path='tasks' element={<AllTasks/>}/>
        <Route path='completed' element={<Completed/>}/>
        <Route path='setting' element={<Settings/>}/>
        <Route path='editTask/:id' element={<EditTask/>}/>
        </Route>

  {/* <Route path='/file' element={<FileUpload />} /> */}
      </Routes>
     </Suspense>
<ToastContainer
 position="top-right"
  autoClose={4000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="light"
/>
     
    </div>
  )
}

export default App
