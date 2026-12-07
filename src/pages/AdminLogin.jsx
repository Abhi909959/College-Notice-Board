import { useNavigate } from "react-router-dom";
 import { useState } from "react";

const Login = () => {
  

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    

    if (email === "admin@gmail.com" && password === "1234") {

      localStorage.setItem("admin", true);

      navigate("/admin");

    } else {
      alert("Invalid Login");
    }

  };

  return (
     
    <div className="flex justify-center items-center h-screen">

      <div className="bg-white p-8 shadow-lg rounded w-96">
        {/* <h2 className="text-2xl font-bold mb-5">Select Login Type</h2>
        <button onClick={()=>
          navigate("/student")} className="text-2xl font-bold mb-6 text-center"> Student Login</button>
        
        <button onClick={() => navigate("/admin-login")}
        className="text-2xl font-bold mb-6 text-center">
          Admin Login
        </button> */}
        <h1 className="text-xl m-2 p-2 text-color-blue">Admin Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-2 mb-4"
          onChange={(e)=>setEmail(e.target.value)}
        /> 

         <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-4"
          onChange={(e)=>setPassword(e.target.value)}
        /> 

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full p-2 rounded"
        >
          Login
        </button>
        {/* <br></br>
        
        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full p-2 rounded space-x-2.5"
        >
          Back
        </button> */}
         

      </div>

    </div>
  );
};

export default Login;