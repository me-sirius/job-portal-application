import React, { useState, useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

const RecruiterLogin = () => {
  const { setShowRecruiterLogin } = useContext(AppContext);

  const [state, setState] = useState('Login');
  const [signupStep, setSignupStep] = useState(1);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [logo, setLogo] = useState(null);

  // Disable scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    // Re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state === 'Login') {
      // Add login logic here
      console.log('Login:', { email, password });
    } else {
      if (signupStep === 1) {
        setSignupStep(2);
      } else {
        if (!logo) return;
        // Add signup logic here
        console.log('Sign up:', { name, companyName, email, password, logo });
      }
    }
  };

  const handleClose = () => {
    document.body.style.overflow = 'unset'; // Re-enable scrolling
    setShowRecruiterLogin(false);
  };

  const toggleState = () => {
    setState(state === 'Login' ? 'Sign Up' : 'Login');
    setSignupStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blurry background */}
      <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-md" onClick={handleClose}></div>
      {/* Modal content */}
      <div className="relative max-w-sm w-full mx-auto bg-white rounded-2xl shadow-lg p-10 min-h-[420px] z-10 flex flex-col">
        {/* Close button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <h1 className="text-3xl font-medium text-center mb-2">
          Recruiter {state}
        </h1>
        <p className="text-center text-gray-500">
          {state === 'Login' 
            ? 'Welcome back! Please sign in to continue' 
            : signupStep === 1
              ? 'Create your recruiter account to get started'
              : 'Upload your company logo to finish registration'
          }
        </p>
        
        {/* Push content to bottom */}
        <div className="mt-3">
          {state === 'Sign Up' && signupStep === 2 ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center justify-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Company Logo</h3>
                
                {/* Custom file upload area */}
                <div className="relative w-full">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => setLogo(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="logo-upload"
                  />
                  <label 
                    htmlFor="logo-upload"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                  >
                    {logo ? (
                      <div className="flex flex-col items-center">
                        <img src={URL.createObjectURL(logo)} alt="Logo preview" className="h-16 w-16 object-contain rounded-lg mb-2" />
                        <span className="text-sm text-blue-600 font-medium">{logo.name}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <svg className="w-10 h-10 text-blue-400 mb-2" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 18a4.6 4.4 0 0 1 0 -9 5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1" />
                          <polyline points="9,15 12,12 15,15" />
                          <path d="M12 12v9" />
                        </svg>
                        <span className="text-blue-600 font-medium">Choose file</span>
                        <span className="text-gray-500 text-xs mt-1">Upload your company logo</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className={`w-full py-3 rounded-full font-semibold text-lg transition ${
                  logo 
                    ? 'bg-blue-500 text-white hover:bg-blue-600' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!logo}
              >
                Create account
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {state === 'Sign Up' && (
                <>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-400">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-400">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l8-4v18" />
                        <path d="M19 21V11l-6-4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={companyName}
                      onChange={e => setCompanyName(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </>
              )}
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-400">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
                    <path d="M16 5l-6 5-6-5" />
                  </svg>
                </span>
                <input
                  type="email"
                  placeholder="Email id"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-400">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 17v-1a4 4 0 00-8 0v1" />
                    <circle cx="8" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              {/* Show forgot password only in Login mode */}
              {state === 'Login' && (
                <div className="flex justify-between items-center">
                  <a href="#" className="text-blue-500 text-sm hover:underline">Forgot password?</a>
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-full font-semibold text-lg hover:bg-blue-600 transition"
              >
                {state === 'Sign Up' ? 'Next' : 'Login'}
              </button>
            </form>
          )}
          <p className="text-center text-gray-500 mt-6">
            {state === 'Login' ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={toggleState}
              type="button"
              className="text-blue-500 font-semibold hover:underline"
            >
              {state === 'Login' ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RecruiterLogin