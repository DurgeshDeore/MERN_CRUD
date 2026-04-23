//client/src/Update.jsx
import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate} from 'react-router-dom'
import axios from 'axios'
import { useFlash } from './NotificationContext';

function Update() {
  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const navigate = useNavigate()
  const { flash } = useFlash();

  const {id} = useParams()
  useEffect(() => {
    axios.get("http://localhost:3001/getUser/"+id)
      .then((result) => {
        setName(result.data.name)
        setEmail(result.data.email)
      })
      .catch((err) => lash("Unable to load!", "danger"))
  }, [id])

  const Submit = (e) =>{
    e.preventDefault()
    axios.put("http://localhost:3001/update/"+id, {name, email})
    .then((result) => {
        flash("User updated successfully!", "success");
        navigate('/read')
    })
    .catch((err) => flash("Error!", "danger"))
  }
  return (
   <>
   <div className="d-flex vh-100 justify-content-center align-items-center">
        <div className="w-50 bg-white rounded p-4 shadow-sm">
            <form onSubmit={Submit}>
                <h2 className="mb-4 text-secondary">Update User</h2>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control form-control-sm" value={name} 
                    required
                    onChange={(e) => setName(e.target.value)}/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control form-control-sm" value={email} 
                    required
                    onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-info btn-sm text-white px-4">Update</button>
                    <Link to="/read" className="btn btn-outline-secondary btn-sm">Cancel</Link>
                </div>
            </form>
        </div>
    </div>
   </>
  )
}

export default Update
