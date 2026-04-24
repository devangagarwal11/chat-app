import React from "react";
import { useForm } from "react-hook-form"
import axios from "axios"
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Signup = () => {

  const {authUser,setAuthUser}=useAuth()

    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const password=watch("password","")
  const ConfirmPassword=watch("ConfirmPassword","")

  const validatePasswordMatch=(value)=>{
    return value===password || "Passwords and Confirm password do not match"
  }

  // as we submit form we get data entered in input fields into console as we have used handle submit function
  const onSubmit = async (data) => {
    console.log(data)
    const userInfo={
         name: data.name,
         email: data.email,
         password: data.password,
         confirmPassword: data.ConfirmPassword
    }

    await axios.post("http://localhost:5002/user/signup",userInfo,{
  withCredentials: true
}).then((response)=>{
        console.log(response.data)
        if(response.data){
            toast.success("Signup success! You can now login")
        }

        localStorage.setItem("messenger", JSON.stringify(response.data))
        setAuthUser(response.data)
    }).catch((error)=>{
        if(error.response){
            toast.error("Error: "+error.response.data.error)
        }
    })
}

  return (
    <>
      <div>
        <div className="flex h-screen items-center justify-center">
          <form onSubmit={handleSubmit(onSubmit)}
            className="border border-black px-8 py-3 rounded-md space-y-3 w-96"
          >
            <h1 className="text-blue-600 font-bold text-2xl">Messenger</h1>
            <h1 className="text-2xl items-center">
              Create a new{" "}
              <span className="text-blue-600 font-semibold">Account</span>
            </h1>
            <h2>It's free and always will be</h2>

            {/* username */}
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </g>
              </svg>
              <input
                type="text"
                {...register("name", { required: true })}
                required
                placeholder="Username"
                pattern="[A-Za-z][A-Za-z0-9\-]*"
                minlength="3"
                maxlength="30"
                title="Only letters, numbers or dash"
              />
            </label>
            {errors.name && <span className="text-red-600">This field is required</span>}

            {/* email */}
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" {...register("email", { required: true })} placeholder="mail@site.com" required />
              
            </label>
            {errors.email && <span className="text-red-600">This field is required</span>}

            {/* password */}
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                  <circle
                    cx="16.5"
                    cy="7.5"
                    r=".5"
                    fill="currentColor"
                  ></circle>
                </g>
              </svg>
              <input
                type="password"
                required
                {...register("password", { required: true })}
                placeholder="Password"
                minlength="8"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
              />
              
            </label>
            {errors.password && <span className="text-red-600">This field is required</span>}

            {/*confirm password */}
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                  <circle
                    cx="16.5"
                    cy="7.5"
                    r=".5"
                    fill="currentColor"
                  ></circle>
                </g>
              </svg>
              <input
                type="password"
                required
                {...register("ConfirmPassword", { required: true, validate: validatePasswordMatch })}
                placeholder="Confirm Password"
                minlength="8"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
              />
              
            </label>
            {errors.ConfirmPassword && <span className="text-red-600">{errors.ConfirmPassword.message}</span>}

            {/* text and button */}
            <div className="flex justify-between">
              <input
                type="submit"
                value="Signup"
                className="text-white bg-blue-600 w-full rounded-lg py-2"
              />
            </div>

            <p>
              Have any account?{" "}
              <Link to={"/login"} className="text-blue-500 underline cursor-pointer ml-1">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Signup;
