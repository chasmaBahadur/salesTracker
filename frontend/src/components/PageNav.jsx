import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, NavLink, useNavigate } from "react-router";
import { logoutUser } from "../api/loginApi";

const NavBar = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.setQueryData(["authUser"], null);
      navigate("/", { replace: true });
    },
  });

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-10 border-b border-slate-200 bg-white"
    >
      <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-3 px-4 py-3">
        <Link
          to="/dashboard"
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
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-center text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-indigo-800 hover:bg-indigo-900"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`
            }
          >
            Create sale
          </NavLink>
          <NavLink
            to="/sales"
            end
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-center text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-indigo-800 hover:bg-indigo-900"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`
            }
          >
            Sales
          </NavLink>
          <button
            type="button"
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="rounded-full border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
          >
            {logoutMutation.isPending ? "Logging out..." : "Log out"}
          </button>
          {logoutMutation.isError && (
            <p role="alert" className="text-sm text-red-600">
              {logoutMutation.error.response?.data?.message ||
                "Could not log out. Please try again."}
            </p>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
