import { createContext, useCallback, useEffect, useState } from "react";
import { getUser } from "../service/api.js";
import { getAllTask ,getsuccessTask} from "../service/api.js";
export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [load, setLoad] = useState(true);
  const[profile,setProfile]=useState([])
  const [user, setUser] = useState(null);
// get all task
const[task,setTask]=useState([])
const[taskLoad,setTaskLoad]=useState(true)

const[successtask,setSuccessTask]=useState([])
const[successTaskLoad,setSuccessTaskLoad]=useState(true)

  const refreshUser = useCallback(async () => {
    setLoad(true);
    try {
      const { data } = await getUser();
      setUser(data.user);
      return data.user;
    } catch (error) {
      setUser(null);
      if (error.response?.status === 400 || error.response?.status === 401) {
        return null;
      }
      throw error;
    } finally {
      setLoad(false);
    }
  }, []);

  const getTask=useCallback(async()=>{
try {
  setTaskLoad(true)
  let {data}=await getAllTask()

  console.log(data.task);
  setTask(data.task)
  
} catch (error) {
  
}
finally{
  setTaskLoad(false)
}
  },[])
// console.log(task);

const allsuccessTAsk=useCallback(async()=>{
  try {
    setSuccessTaskLoad(true)
    let {data}=await getsuccessTask()
    console.log(data?.find);
    setSuccessTask(data?.find)
  } catch (error) {
    
  }
  finally{
    setSuccessTaskLoad(false)
  }
},[])

// console.log(successtask);

  useEffect(() => {
    refreshUser().catch((error) => {
      console.error("Failed to load profile", error);
    });
    getTask()
    allsuccessTAsk()
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        load,
        profile,
        refreshUser,
        task,
        taskLoad,
        successtask,
        successTaskLoad,
         allsuccessTAsk,
         getTask,
         setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}