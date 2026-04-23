//client/src/Create.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { useFlash } from './NotificationContext';
function Create() {
    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const navigate = useNavigate()
    const { flash } = useFlash();

    const Submit = (e) => {
        e.preventDefault()  
        axios.post("http://localhost:3001/create", {name, email})
        .then((result) => {
            flash("User created successfully!", "success");
            navigate('/read')
        })
        .catch((err) => flash("Error !", "danger"))
    }

  return (
   <>
    <div className="d-flex vh-100 justify-content-center align-items-center">
        <div className="w-50 bg-white rounded p-4 shadow-sm">
            <form action="" onSubmit={Submit}>
                <h2 className="mb-4 text-secondary">Add User</h2>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control form-control-sm" placeholder="Enter Name" 
                        required
                        onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control form-control-sm" placeholder="Enter Email" required 
                        onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className="d-flex gap-2">
                        <button className="btn btn-success btn-sm px-4">Submit</button>
                        <Link to="/read" className="btn btn-outline-secondary btn-sm">Back</Link>
                    </div>
            </form>
        </div>
    </div>
   </>
  )
}

export default Create
