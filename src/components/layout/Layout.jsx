import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-red-600 selection:text-white">
      <Navbar />
      
      <main className="grow">
        <Outlet />
      </main>
      <Footer />

    </div>
  );
};

export default Layout;