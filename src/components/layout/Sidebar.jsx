import React from "react";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  BarChart3,
  Settings
} from "lucide-react";

import {
  NavLink
} from "react-router-dom";

const Sidebar = () => {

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

    <aside className="
      fixed
      top-0
      left-0
      w-[280px]
      h-screen
      bg-gradient-to-b
      from-[#EA0145]
      to-[#6C1D5F]
      p-6
      shadow-xl
    ">

      {/* LOGO */}

      <div className="mb-12">

        <h1 className="
          text-3xl
          font-black
        ">
          CESDE
        </h1>

        <p className="
          text-white/60
          mt-2
        ">
          Reclutamiento
        </p>

      </div>

      {/* NAV */}

      <nav className="
        space-y-2
      ">

        <NavLink
          to="/analitica"
          className={linkClass}
        >

          <LayoutDashboard size={20} />

          Analítica

        </NavLink>

        <NavLink
          to="/aspirantes"
          className={linkClass}
        >

          <Users size={20} />

          Aspirantes

        </NavLink>

        <NavLink
          to="/registrar"
          className={linkClass}
        >

          <UserPlus size={20} />

          Registrar

        </NavLink>

        <NavLink
          to="/admin"
          className={linkClass}
        >

          <Settings size={20} />

          Administración

        </NavLink>

      </nav>

    </aside>

  );
};

export default Sidebar;