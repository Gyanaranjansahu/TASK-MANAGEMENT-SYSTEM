// utility/costume.js

import {
  signup,
  login,
  create,
  getAllTask,
  updateTask,
  deleteTask,
  statusUpdate,
  UpdateUserProfile,
  DeleteProfile,
  LogoutUser
} from "../service/api.js";

export default function useLogic() {
  async function Handle_signup(user) {
    return await signup(user);
  }

  async function Handle_Login(user) {
    return await login(user);
  }

  async function PostTask(datas) {
    return await create(datas);
  }

  async function Handle_GetAllTask() {
    return await getAllTask();
  }

  async function Handle_UpdateTask(taskId, newdata) {
    return await updateTask(taskId, newdata);
  }

  async function Handle_DeleteTask(taskId) {
    return await deleteTask(taskId);
  }

  async function statusUpdate_Handler(taskId,status){
    return await statusUpdate(taskId,status)
  }


  async function Handle_updateProfile(name,profile){
    return await UpdateUserProfile(name,profile)
  }
  async function Handle_DeleteProfile() {
  return await DeleteProfile();
}

async function Handle_Logout() {
  return await LogoutUser();
}
  return {
    Handle_signup,
    Handle_Login,
    PostTask,
    Handle_GetAllTask,
    Handle_UpdateTask,
    Handle_DeleteTask,
    statusUpdate_Handler,
    Handle_updateProfile,
    Handle_DeleteProfile,
    Handle_Logout
  };
}