// client/src/App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Create from './Create'
import Read from './Read'
import Update from './Update'
import NotFound from './NotFound' 
import { NotificationProvider } from './NotificationContext';
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <div className="bg-light min-vh-100">
      <NotificationProvider>
        <BrowserRouter>
          {/* Simple Navigation Bar */}
          <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
            <div className="container">
              <Link className="navbar-brand fw-bold" to="/read">UserMgr</Link>
              <div className="navbar-nav">
                <Link className="nav-link" to="/read">Home</Link>
                <Link className="nav-link" to="/create">Add User</Link>
              </div>
            </div>
          </nav>

          <div className="container">
            <Routes>
              <Route path='/' element={<Read />} />
              <Route path='/read' element={<Read />} />
              <Route path='/create' element={<Create />} />    
              <Route path='/update/:id' element={<Update />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </NotificationProvider>
    </div>
  )
}

export default App