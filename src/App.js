import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import { useEffect, useState } from 'react';
import axios from 'axios';
function App() {
  const [students, setStudents]=useState([])
 
  useEffect(()=>{
    getStudents()
  }, [])

  const getStudents=async ()=>{
    const res=await axios.get("http://localhost:5222/api/student")
    //console.log(res.data);
    setStudents(res.data);
  }
 
  const saveStudent=async (student)=>{
        const res=await axios.post("http://localhost:5222/api/student", student);
        console.log(res);
        getStudents();
       
  }
  async function deleteStud(id){
        const res=await axios.delete(`http://localhost:5222/api/student/${id}`);
        console.log(res);
        getStudents();
    }

  const updateStudent=async (s)=>{
        const res=await axios.put(`http://localhost:5222/api/student/${s.id}`,s);
        console.log(res);
        getStudents();
    }

 //console.log(students); 
  return (
    <Header students={students} saveStudent={saveStudent} deleteStud={deleteStud} updateStudent={updateStudent}></Header>
  );
}

export default App;