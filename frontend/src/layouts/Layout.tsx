import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AuthProvider from "../contexts/auth/AuthProvider";
import VerificationLink from "../components/VerificationLink";

const Layout = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-[#f6f7f3] text-[#17211e] dark:bg-[#141c18] dark:text-gray-100">
        <Navbar needsLogIn={true} />
        <div className="relative flex flex-1 flex-col">
          <VerificationLink />
          <Outlet />
        </div>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default Layout;
