import { Link, NavLink } from "react-router";

const NavBar = () => {
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-10 border-b border-slate-200 bg-white"
    >
      <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-3 px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-slate-900"
        >
          <img src="/logo.png" width="50" alt="AniSekai logo" />
          AniSekai
        </Link>

        <div
          id="nav-menu"
          className="ml-auto flex w-auto flex-row items-center gap-2"
        >
          <NavLink
            to="/sales/new"
            className="rounded-full bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
          >
            Create sale
          </NavLink>
          <NavLink
            to="/sales"
            className="rounded-full bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
          >
            Sales
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
