import { useState } from "react";

function Application(props) {
    const [sid, setid] = useState('');
    const [sname, setName] = useState('');
    const [sdept, setDept] = useState('');

    function idHandler(event) {
        setid(event.target.value);
    }

    function nameHandler(event) {
        setName(event.target.value);
    }

    function deptHandler(event) {
        setDept(event.target.value);
    }

    function saveStudent(event) {
        event.preventDefault();

        const student = {
            id: sid,
            studentName: sname,
            department: sdept
        };

        props.saveStudent(student);

        setid('');
        setName('');
        setDept('');
    }

    return (
        <div>
            <h1>Application Form</h1>

            <form onSubmit={saveStudent}>
                Id:
                <input
                    type="text"
                    onChange={idHandler}
                    value={sid}
                />
                <br />

                Name:
                <input
                    type="text"
                    onChange={nameHandler}
                    value={sname}
                />
                <br />

                Department:
                <input
                    type="text"
                    onChange={deptHandler}
                    value={sdept}
                />
                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Application;