import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    const navigate = useNavigate();

    const Submit = (e) => {
        e.preventDefault();

        axios.post("https://mern-crud-backend-ecru.vercel.app/createUser",
         {
            name,
            email,
            age: Number(age)
        })
            .then(() => navigate("/"))
            .catch(err => console.log(err));
    };

    return (
        <div className="page-wrapper">
            <div className="form-card">

                <h2>Add User</h2>

                <form onSubmit={Submit}>

                    <div>
                        <label>Name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Age</label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter Age"
                            value={age}
                            onChange={e => setAge(e.target.value)}
                            required
                            min="1"
                        />
                    </div>

                    <button type="submit" className="btn btn-success">
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
}

export default CreateUser;