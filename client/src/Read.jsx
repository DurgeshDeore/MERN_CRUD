//client/src/Read.jsx
import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useFlash } from './NotificationContext';

function Read() {
  const [users, setUsers] = useState([])
  const { flash } = useFlash();

  // const {id} = useParams()
  useEffect(() => {
    axios.get("http://localhost:3001/read")
      .then((result) => {
        setUsers(result.data)
      })
      .catch((err) => console.log(err))
  }, [])

  const handleDelete = (id) =>{
    axios.delete("http://localhost:3001/delete/"+id)
    .then((result) => {
      setUsers(users.filter(user => user._id !== id)) //instant remve
      flash("User deleted successfully!", "success");
    })
    .catch((err) => flash("Error !", "danger"))
  }
  return (
    <>
      <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-secondary">User Directory</h3>
        <Link to="/create" className="btn btn-primary btn-sm shadow-sm">Add User +</Link>
      </div>
      <div className="bg-white rounded shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="align-middle">
                <td className="px-4">{user.name}</td>
                <td className="px-4 text-muted">{user.email}</td>
                <td className="px-4 text-end">
                  <Link to={`/update/${user._id}`} className="btn btn-outline-info btn-sm me-2">Edit</Link>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(user._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </>
  )
}

export default Read