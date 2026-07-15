// import axios from 'axios'
// import React, { useState } from 'react'
// import { backendUrl } from '../App'
// import { toast } from 'react-toastify'

// const Login = ({setToken}) => {

//     const [email,setEmail] = useState('')
//     const [password,setPassword] = useState('')

//     const onSubmitHandler = async (e) => {
//         try {
//             e.preventDefault();
//             const response = await axios.post(backendUrl + '/api/user/admin',{email,password})
//             if (response.data.success) {
//                 setToken(response.data.token)
//             } else {
//                 toast.error(response.data.message)
//             }
             
//         } catch (error) {
//             console.log(error);
//             toast.error(error.message)
//         }
//     }

//   return (
//     <div className='min-h-screen flex items-center justify-center w-full bg-rose-50'>
//     <div className='bg-rose-100 shadow-lg border border-rose-200 px-8 py-6 max-w-md'>
//             <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>
//             <form onSubmit={onSubmitHandler}>
//                 <div className='mb-3 min-w-72'>
//                     <p className='text-sm font-medium text-gray-700 mb-2'>Email Address</p>
//                     <input onChange={(e)=>setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="email" placeholder='your@email.com' required />
//                 </div>
//                 <div className='mb-3 min-w-72'>
//                     <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
//                     <input onChange={(e)=>setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Enter your password' required />
//                 </div>
//                 <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black' type="submit"> Login </button>
//             </form>
//         </div>
//     </div>
//   )
// }

// export default Login
import axios from 'axios'
import React, { useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin', { email, password })
            if (response.data.success) {
                setToken(response.data.token)
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    return (
        <div className='relative min-h-screen flex items-center justify-center w-full bg-rose-50 overflow-hidden'>

            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(22px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes blobDrift {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(12px, -16px) scale(1.06); }
                }
                .login-card {
                    animation: fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
                }
                .login-field {
                    opacity: 0;
                    animation: fadeUp 0.6s ease-out forwards;
                }
                .login-field-1 { animation-delay: 0.12s; }
                .login-field-2 { animation-delay: 0.22s; }
                .login-field-3 { animation-delay: 0.32s; }
                .login-blob-1 { animation: blobDrift 9s ease-in-out infinite; }
                .login-blob-2 { animation: blobDrift 11s ease-in-out infinite reverse; }
                .login-input {
                    transition: border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
                }
                .login-input:focus {
                    border-color: #2b2622;
                    box-shadow: 0 0 0 3px rgba(43, 38, 34, 0.1);
                    background-color: #fff;
                }
                .login-button {
                    transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
                }
                .login-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.35);
                    background-color: #2b2622;
                }
                .login-button:active {
                    transform: translateY(0);
                }
            `}</style>

            {/* ambient background accents, tuned to sit within bg-rose-50 */}
            <div className='login-blob-1 absolute w-72 h-72 rounded-full bg-rose-200/50 blur-3xl -top-16 -left-16'></div>
            <div className='login-blob-2 absolute w-56 h-56 rounded-full bg-rose-200/40 blur-3xl -bottom-10 -right-10'></div>

            <div className='login-card relative z-10 bg-white/70 backdrop-blur-sm shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] border border-rose-200/70 rounded-xl px-8 py-8 max-w-md w-full mx-4'>

                <div className='login-field login-field-1 mb-6 text-center'>
                    <h1 className='text-2xl font-bold text-black tracking-tight'>Admin Panel</h1>
                    <p className='text-sm text-gray-500 mt-1'>Admin login portal to manage store</p>
                </div>

                <form onSubmit={onSubmitHandler}>
                    <div className='login-field login-field-2 mb-4 min-w-72'>
                        <p className='text-sm font-medium text-black mb-2'>Email Address</p>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            className='login-input rounded-md w-full px-3 py-2 border border-rose-200 bg-white outline-none text-black placeholder:text-gray-400'
                            type="email"
                            placeholder='Enter your Email'
                            required
                        />
                    </div>
                    <div className='login-field login-field-2 mb-5 min-w-72'>
                        <p className='text-sm font-medium text-black mb-2'>Password</p>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            className='login-input rounded-md w-full px-3 py-2 border border-rose-200 bg-white outline-none text-black placeholder:text-gray-400'
                            type="password"
                            placeholder='Enter your password'
                            required
                        />
                    </div>
                    <button
                        className='login-field login-field-3 login-button mt-2 w-full py-2 px-4 rounded-md text-white bg-black'
                        type="submit"
                    > Login </button>
                </form>
            </div>
        </div>
    )
}

export default Login