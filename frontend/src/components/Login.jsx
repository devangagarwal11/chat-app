import React from "react";
import { useForm } from "react-hook-form"
import axios from "axios"
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {

  const {authUser,setAuthUser}=useAuth()
  
      const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()

  const onSubmit = async (data) => {
    console.log(data);
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    await axios
      .post("http://localhost:5002/user/login", userInfo,{
  withCredentials: true
})
      .then((response) => {
        console.log(response.data);
        if (response.data) {
          toast.success("Login success! You can now login");
        }

        localStorage.setItem("messenger", JSON.stringify(response.data));
        setAuthUser(response.data)
      })
      .catch((error) => {
        if (error.response) {
          toast.error("Error: " + error.response.data.message);
        }
      });
  };

  return (
    <>
      <div>
        <div className="flex h-screen items-center justify-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="border border-black px-8 py-3 rounded-md space-y-3 w-96"
          >
            <h1 className="text-blue-600 font-bold text-2xl">Messenger</h1>
            <h1 className="text-2xl items-center">
              Login to your{" "}
              <span className="text-blue-600 font-semibold">Account</span>
            </h1>
            <h2>It's free and always will be</h2>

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

            {/* text and button */}
            <div className="flex justify-between">
              <input
                type="submit"
                value="Login"
                className="text-white bg-blue-600 w-full rounded-lg py-2"
              />
            </div>

            <p>
              Don't have an account?{" "}
              <Link to={"/signup"} className="text-blue-500 underline cursor-pointer ml-1">
                Signup
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
