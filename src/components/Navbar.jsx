// import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  // const [open, setOpen] = useState(false);
  return (
    <div className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-3xl font-bold text-blue-600">
          College Notice Board
        </h1>

        <div className="space-x-6 font-medium">
          <Link to="/" className="text-2xl hover:text-blue-600">Home</Link>
          <Link to="/notices" className="text-2xl hover:text-blue-600">Notice</Link>
           <Link to="/login" className="text-2xl hover:text-blue-600">Admin Login</Link> 

          {/* <div className="retative">
            <button onClick={() => setOpen(!open)}
             className=" hover:text-blue-600">
              Login
            </button>
            {open &&(
            <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-2 w-40">
              <Link to ="/student" className="block px-4 py-2 hover:bg-gray-100"
              onClick={() =>setOpen(false)}>Student Login</Link>
                    <Link to ="/AdminLogin" className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() =>setOpen(false)}>Admin Login</Link>
            </div>
            )}
          </div> */}


        </div>

      </div>
    </div>
  );
};

export default Navbar;