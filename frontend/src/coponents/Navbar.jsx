import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

import {
  useLogoutMutation,
} from "../features/api/apiSlice.js";

import {
  clearCredentials,
} from "../features/auth/authSlice.js";


const Navbar = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [logout, { isLoading }] =
    useLogoutMutation();

  const user = useSelector(
    (state) => state.auth.user
  );


  // =========================
  // LOGOUT
  // =========================

const handleLogout = async () => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out from your account.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, Logout",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });

  // User clicked Cancel
  if (!result.isConfirmed) {
    return;
  }

  try {
    await logout().unwrap();

    dispatch(clearCredentials());

    setMobileMenu(false);

    await Swal.fire({
      title: "Logged Out!",
      text: "You have been logged out successfully.",
      icon: "success",
      timer: 500,
      showConfirmButton: false,
      timerProgressBar: true,
    });

    // 2 seconds ke baad login page
    navigate("/login", {
      replace: true,
    });

  } catch (error) {

    console.error(
      "Logout error:",
      error
    );

    dispatch(clearCredentials());

    navigate("/login", {
      replace: true,
    });
  }
};


  // =========================
  // NAV LINK STYLE
  // =========================

  const getNavLinkClass = ({
    isActive,
  }) => {

    return `
      rounded-lg px-3 py-2 text-sm font-medium transition
      ${
        isActive
          ? "bg-blue-50 text-blue-600"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      }
    `;
  };


  return (
    <nav className="border-b bg-white">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex h-16 items-center justify-between">


          {/* =========================
              LOGO
          ========================= */}

          <button
            type="button"
            onClick={() => navigate("/contacts")}
            className="text-xl font-bold text-blue-600"
          >
            RENGY CRM
          </button>


          {/* =========================
              DESKTOP NAVIGATION
          ========================= */}

          <div className="hidden items-center gap-2 md:flex">

            <NavLink
              to="/contacts"
              className={getNavLinkClass}
            >
              Contacts
            </NavLink>

            <NavLink
              to="/activities"
              className={getNavLinkClass}
            >
              Activity Logs
            </NavLink>

          </div>


          {/* =========================
              USER + LOGOUT
          ========================= */}

          <div className="hidden items-center gap-4 md:flex">

            <div className="text-right">

              <p className="text-sm font-semibold text-gray-900">
                {user?.name || "User"}
              </p>

              <p className="text-xs text-gray-500">
                {user?.role || "User"}
              </p>

            </div>


            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoading}
              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading
                ? "Logging out..."
                : "Logout"}
            </button>

          </div>


          {/* =========================
              MOBILE BUTTON
          ========================= */}

          <button
            type="button"
            onClick={() =>
              setMobileMenu((prev) => !prev)
            }
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            {mobileMenu ? "✕" : "☰"}
          </button>

        </div>


        {/* =========================
            MOBILE MENU
        ========================= */}

        {mobileMenu && (

          <div className="border-t py-4 md:hidden">

            <div className="flex flex-col gap-2">

              <NavLink
                to="/contacts"
                onClick={() =>
                  setMobileMenu(false)
                }
                className={getNavLinkClass}
              >
                Contacts
              </NavLink>


              <NavLink
                to="/activities"
                onClick={() =>
                  setMobileMenu(false)
                }
                className={getNavLinkClass}
              >
                Activity Logs
              </NavLink>

            </div>


            {/* Mobile User */}

            <div className="mt-4 border-t pt-4">

              <div className="mb-3">

                <p className="text-sm font-semibold text-gray-900">
                  {user?.name || "User"}
                </p>

                <p className="text-xs text-gray-500">
                  {user?.role || "User"}
                </p>

              </div>


              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoading}
                className="w-full rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                {isLoading
                  ? "Logging out..."
                  : "Logout"}
              </button>

            </div>

          </div>

        )}

      </div>

    </nav>
  );
};

export default Navbar;