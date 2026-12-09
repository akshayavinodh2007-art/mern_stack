import axios from 'axios'
import { useState } from 'react'

const allowedDomain = "https://jsonplaceholder.typicode.com"
const api = axios.create({
    baseURL: allowedDomain
})

//Domain Whitelisting

api.interceptors.request.use((config) => {
  const url = new URL(config.url,config.baseURL);
if (url.origin != allowedDomain){
  throw new Error("Request unallowed domain");
}
return config;
})

const Students = () => {
  const [students,setStudents]=useState([]);
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")

  //Get Students

  const getStudents =async()=>{
    try{
      const response = await api.get("/users");
      setStudents(response.data);
    }catch(error){
      console.error("Error Fetching students: ", error);
    }
  }

  //Add Students
  
  const addStudents= async()=>{
    try{
      const response = await api.post("/users",{name:name,email:email})
      setStudents([...students,response.data])
      setName("")
      setEmail("")
    }catch(error){
      console.error("Error adding student: ", error);
    }
  }

  //Update Students

  const updateStudents= async(id)=>{
    try{
      const response = await api.put(`/users/${id}`, {name:name, email:email})
      setStudents(students.map((s)=> s.id === id ? response.data : s))
    }catch(error){
      console.error("Error updating student: ", error);
    }
  }

  return (
    <div className="flex flex-col border-2 border-blue-900 p-4 m-4">
      <p className="text-lg font-bold text-blue-900 ml-3" >Students Data</p>
      <button className="m-4 rounded bg-blue-800 p-2 text-white" onClick={getStudents}>Get Students Details</button>
      <br/><br/>
      <input className="ml-3" type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)} />
      <input className="ml-3" type="text" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      <button className="m-4 rounded bg-blue-800 p-4 text-white" onClick={addStudents}>Add Student</button>
      <br/><br/>
      <ul>
        {students.map((s,index)=>(
          <li className="text-sm font-bold text-blue-900 ml-3 flex flex-col gap-3" key={index}>{s.name}:{s.email} 
          <br/>
            <button className="m-4 rounded bg-red-800 p-2 text-white" onClick={()=>setName(s.name) & setEmail(s.email)}>Edit</button>
            <button className="m-4 rounded bg-green-800 p-2 text-white" onClick={()=>updateStudents(s.id)}>Update Student</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Students