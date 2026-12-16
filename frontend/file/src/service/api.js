import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL||"http://localhost:5000" || "https://task-management-system-lake-beta.vercel.app"}/user`,
  withCredentials: true,
});
export async function signup(detail) {
  try {
    const { name, email, password, profile } = detail;

    const collect = new FormData();

    collect.append("name", name);
    collect.append("email", email);
    collect.append("password", password);

    if (profile) {
      collect.append("profile", profile);
    }

    const { data } = await api.post("/register", collect);

    toast.success(data.message, { position: "top-center" });

    return true;
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Signup failed",
      { position: "top-center" }
    );

    return false;
  }
}

export async function login(details){
  const {email,password}=details
  const {data}=await api.post("/login",{email,password})
  toast.success(data.message,{position:"top-center"})
  return data
}

export async function getUser(){
  return await api.get("/getprofile")
}


export async function create(datas){
try {
  console.log(datas);
  
  let{title,description,priority,status,dueDate}=datas


  
    let {data}= await api.post("/createTask",datas)
    await getAllTask()
  console.log(data);

} catch (error) {
  console.log(error);
  
}
}



export async function getAllTask(){
 
    return await api.get("/getAllTask")
} 

export async function deleteTask(taskId){
  // Axios expects DELETE request-body data inside the config's `data` property.
  const { data } = await api.delete("/removeTask", { data: { taskId } });
  await getAllTask()
  toast.success(data.message, { position: "top-center" });
  return data;
}


export async function updateTask(taskId, newdata) {
  const {
    title,
    description,
    priority,
    dueDate,
    status,
  } = newdata;

  try {
    const { data } = await api.patch("/updateTask", {
      taskId,
      title,
      description,
      priority,
      dueDate,
      status,
    });

    await getAllTask();

    console.log(data)
     toast.success(data.message, { position: "top-center" });
    return data.task;

  } catch (error) {
    console.log(error.response?.data?.message || error.message);
    return null;
  }
}


export async function statusUpdate(taskId,status){

try {
   let {data}= await api.patch("/status",{taskId,status})
   await getAllTask()
     toast.success(data.message,{position:"top-center"})
  //  console.log(data.message);
} catch (error) {
  
}

}

export async function getsuccessTask(){
  return await api.get("/completedTask")

}

export async function UpdateUserProfile(name, profile) {
  try {
    const update = new FormData();

    update.append("name", name);

    if (profile) {
      update.append("profile", profile);
    }

    const { data } = await api.patch("/updateProfile", update);

    console.log(data);
         toast.success(data.message,{position:"top-center"})

    return data;

  } catch (error) {
    console.log(error.response?.data?.message || error.message);
    return null;
  }
}

// Delete Profile
export async function DeleteProfile() {
  try {
    const { data } = await api.delete("/deleteProfile");

    toast.success(data.message, { position: "top-center" });

    return data;
  } catch (error) {
    console.log(error.response?.data?.message || error.message);
    toast.error(error.response?.data?.message || "Something went wrong");
    return null;
  }
}

// Logout
export async function LogoutUser() {
  try {
    const { data } = await api.post("/logout");

    toast.success(data.message, { position: "top-center" });

    return data;
  } catch (error) {
    console.log(error.response?.data?.message || error.message);
    toast.error(error.response?.data?.message || "Logout failed");
    return null;
  }
}