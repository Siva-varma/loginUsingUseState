import React from 'react'

const Login = ({setToggle}) => {
  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className="card bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className='w-full text-center text-3xl font-bold mb-2'>Welcome Back</h1>
          <p className='text-center text-gray-500 text-sm mb-3'>Please enter your credentials to login.</p>
          <form  className='space-y-5 mb-4'>
            <div>
              <label htmlFor="email" className='font-semibold text-sm'>Email</label>
              <input type="email" id="email" placeholder='Email' className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none'/>
            </div>
            <div>
              <label htmlFor="password" className='font-semibold text-sm'>Password</label>
              <input type="password" id="password" placeholder='Password' className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none'/>
            </div>
            <button className='w-full bg-black text-white py-2 rounded-lg mt-2 hover:opacity-75 active:scale-95'>Login</button>
            <p className='text-center text-sm '>Don't have an account? <a onClick={()=> setToggle(false)} className='font-semibold hover:underline hover:cursor-pointer'>Sign up</a></p>
          </form>
      </div>
    </div>
  )
}

export default Login