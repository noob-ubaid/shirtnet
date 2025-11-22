import { Outlet } from 'react-router';
import Navbar from '../conponents/Navbar/Navbar';

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
