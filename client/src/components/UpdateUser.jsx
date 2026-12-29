import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function UpdateUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    useEffect(() => {
        axios.get(`http://https://mern-crud-backend-ecru.vercel.app/getUser/${id}`)
            .then(result => {
                setName(result.data.name);
                setEmail(result.data.email);
                setAge(result.data.age);
            })
            .catch(err => console.log(err));
    }, [id]);

    const Update = (e) => {
        e.preventDefault();

        axios.put(`http://https://mern-crud-backend-ecru.vercel.app/updateUser/${id}`, {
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

                <h2>Update User</h2>

                <form onSubmit={Update}>

                    <div>
                        <label>Name</label>
                        <input
                            type="text"
                            className="form-control"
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
                            value={age}
                            onChange={e => setAge(e.target.value)}
                            required
                            min="1"
                        />
                    </div>

                    <button type="submit" className="btn btn-success">
                        Update
                    </button>

                </form>
            </div>
        </div>
    );
}

export default UpdateUser;