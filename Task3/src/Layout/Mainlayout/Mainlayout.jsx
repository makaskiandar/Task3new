
import { Outlet } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

const MainLayout = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#FAFAFA]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;
