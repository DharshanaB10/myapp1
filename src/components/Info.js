import { useState } from "react";

function Info(props)
{
   
    const [sname, setName]=useState('')
    const [sdept, setDept]=useState('')
    const [sid, setid]=useState('')
    const [edit, setEdit]=useState(false)
  
     function nameHandler(event)
    {
        //console.log(event.target.value);
        setName(event.target.value)
    }
    function deptHandler(event)
    {
        //console.log(event.target.value);
        setDept(event.target.value)
    }

    console.log(props.students);

    //detete function
    function deleteStud(id)
    {
      props.deleteStud(id)
    }

    //edit function
      function editStud(s)
    {
      setEdit(true);
      setid(s.id)
      setName (s.studentName)
      setDept(s.department)
      
    }

   
    function updateStudent(event)
    {
        event.preventDefault()
        const student={
            id:sid,
        studentName:sname,
        department:sdept
    }
        console.log(student);
        props.updateStudent(student)
        setEdit(false)
        
    }
    return (
        <div>
        <h1>Student Detais</h1>
        <table>
           <thead>
                <tr><th>---ID---</th><th>----NAME----</th><th>----DEPT----</th>
                <th>---Actions---</th></tr>
            </thead>
            <tbody>
                {
                   props.students.map( s=>{
                        return(
                            <tr key={s.id}><td>{s.id}</td><td>{s.studentName}</td><td>{s.department}</td>
                            <td><button onClick={()=>{deleteStud(s.id)}}>Del</button>
                            <button onClick={()=>editStud(s)}>Edit</button>
                            </td></tr>
                        )
                   })
                }
        </tbody>
        </table>
        <hr></hr>
        {
        edit &&<form onSubmit={updateStudent}>
            Name:<input type="text" onChange={nameHandler} value={sname}></input> <br></br>
            Department:<input type="text" onChange={deptHandler} value={sdept}></input><br></br>
            <button type="submit">Submit</button>
        </form>
}
        </div>






     );
}


export default Info;