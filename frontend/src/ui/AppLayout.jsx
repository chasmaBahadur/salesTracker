import { Outlet } from "react-router";
import PageNav from "../components/PageNav";
import Footer from "../components/Footer";

const AppLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <PageNav />
      <main className="flex-1 py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
