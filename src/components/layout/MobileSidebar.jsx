import React from "react";

import {
  X,
  LayoutDashboard,
  Users,
  UserPlus,
  Settings
} from "lucide-react";

import {
  NavLink
} from "react-router-dom";

const MobileSidebar = ({
  open,
  setOpen
}) => {

  const linkClass = `
    flex
    items-center
    gap-4

    px-5
    py-4

    rounded-2xl

    text-white/60

    hover:bg-white/15
    hover:text-white

    transition
  `;

  return (

    <>

      {/* OVERLAY */}

      <div
        onClick={() => setOpen(false)}
        className={`
          fixed
          inset-0
          bg-black/60
          z-40
          transition-all

          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* SIDEBAR */}

      <aside className={`
        fixed
        top-0
        left-0

        w-[280px]
        h-screen

        bg-gradient-to-b
        from-[#EA0145]
        to-[#6C1D5F]

        shadow-xl

        z-50

        p-6

        transition-transform
        duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }
      `}>

        {/* HEADER */}

        <div className="
          flex
          items-center
          justify-between
          mb-12
        ">

          <div>

            <h1 className="
              text-3xl
              font-black
            ">
              CESDE
            </h1>

            <p className="
              text-white/60
              mt-2
              text-sm
            ">
              Reclutamiento
            </p>

          </div>

          <button
            onClick={() => setOpen(false)}
            className="
              w-11
              h-11

              rounded-xl

              bg-white/15

              border
              border-white/20

              flex
              items-center
              justify-center
            "
          >

            <X size={20} />

          </button>

        </div>

        {/* NAV */}

        <nav className="
          space-y-2
        ">

          <NavLink
            to="/analitica"
            className={linkClass}
            onClick={() => setOpen(false)}
          >

            <LayoutDashboard size={20} />

            Analítica

          </NavLink>

          <NavLink
            to="/aspirantes"
            className={linkClass}
            onClick={() => setOpen(false)}
          >

            <Users size={20} />

            Aspirantes

          </NavLink>

          <NavLink
            to="/registrar"
            className={linkClass}
            onClick={() => setOpen(false)}
          >

            <UserPlus size={20} />

            Registrar

          </NavLink>

          <NavLink
            to="/admin"
            className={linkClass}
            onClick={() => setOpen(false)}
          >

            <Settings size={20} />

            Administración

          </NavLink>

        </nav>

      </aside>

    </>

  );
};

export default MobileSidebar;