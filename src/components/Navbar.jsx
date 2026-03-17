import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold text-blue-600">
          College Notice Board
        </h1>

        <div className="space-x-6 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/notices" className="hover:text-blue-600">Notices</Link>
          <Link to="/login" className="hover:text-blue-600">Login</Link>
        </div>

      </div>
    </div>
  );
};

export default Navbar;