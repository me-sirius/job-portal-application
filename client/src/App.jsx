import React, {useContext} from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppContext } from './context/AppContext';
import Home from './pages/Home'
import ApplyJob from './pages/Apply_Job'
import AuthPage from './pages/AuthPage';
import AppliedJobs from './pages/AppliedJobs'
import RecruiterLogin from './components/RecruiterLogin';
import Dashboard from './pages/Dashboard';
import ManageJobs from './pages/ManageJobs';
import ViewApplications from './pages/ViewApplications';
import AddJob from './pages/AddJob';

const App = () => {
  const { showRecruiterLogin } = useContext(AppContext);
  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/applied-jobs" element={<AppliedJobs />} />
        <Route path="/dashboard" element={<Dashboard />} >
          <Route path="manage-jobs" element={<ManageJobs />} />
          <Route path="view-applications" element={<ViewApplications />} />
          <Route path="add-job" element={<AddJob />} />
        </Route>
        {/* Add other routes here */}
      </Routes>
    </div>
  )
}

export default App