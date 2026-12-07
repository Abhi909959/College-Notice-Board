import { useState } from "react";
import axios from "axios";

function StudentAuth() {
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await axios.post("/api/student-login",{
          email: form.email,
          password: form.password
        });

        if (res.data.success) {
          localStorage.setItem("student", JSON.stringify(res.data.user));
          alert("Login Success");
          window.location.href="/notices"
        } else {
          alert(res.data.message);
        }
      } else {
         const res = await axios.post("/api/student-signup", {
          name: form.name,
          email: form.email,
          password: form.password
         });
         alert(res.data.message);
        setIsLogin(true);
      }
    } catch (err) {
      console.log(err);
      alert("error aa gaya")
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-2xl mb-4">
        {isLogin ? "Student Login" : "Student Signup"}
      </h2>

      {!isLogin && (
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="border p-2 mb-2"
        />
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email:e.target.value.trim()})}
        className="border p-2 mb-2"
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password:e.target.value.trim()})}
        className="border p-2 mb-2"
      />

      <button onClick={handleSubmit} className="bg-blue-500 text-white p-2">
        {isLogin ? "Login" : "Signup"}
      </button>

      <p className="mt-3 cursor-pointer text-blue-600" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Create Account" : "Already have account?"}
      </p>
    </div>
  );
}

export default StudentAuth;