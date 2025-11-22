import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="shadow-md">
      <div className="max-w-7xl mx-auto py-4 flex items-center justify-between">
        <h1 className="text-3xl font-medium ">ShirtNet</h1>
        <ul className="flex items-center gap-4">
          <NavLink className='text-lg font-medium' to={'/'}>Home</NavLink>
          <NavLink className='text-lg font-medium' to={'/cart'}>Cart</NavLink>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
