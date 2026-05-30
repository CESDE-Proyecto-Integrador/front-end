import React from "react";

import {
  Search,
  Bell,
  Menu
} from "lucide-react";

const Topbar = ({ setOpen }) => {

  return (

    <>

      {/* GRADIENT ACCENT STRIP */}

      <div className="
        sticky
        top-0
        z-50
        h-1
        bg-gradient-to-r
        from-[#EA0145]
        via-[#00A3E0]
        to-[#6C1D5F]
      " />

      <header className="
        sticky
        top-1
        z-40

        bg-white/95
        backdrop-blur-md

        border-b
        border-[#E5E7EB]

        px-6
        lg:px-8
        py-5

        flex
        items-center
        justify-between
      gap-6
    ">

      {/* LEFT */}

      <div className="
        flex
        items-center
        gap-4
        flex-1
      ">

        {/* MOBILE MENU */}

        <button
          onClick={() => setOpen(true)}
          className="
            lg:hidden

            w-11
            h-11

            rounded-xl

            bg-[#F9FAFB]

            border
            border-[#E5E7EB]

            flex
            items-center
            justify-center
          "
        >

          <Menu size={20} />

        </button>

        {/* SEARCH */}

        <div className="
          relative
          w-full
          max-w-[420px]
        ">

          <Search
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-[#6B7280]
            "
          />

          <input
            type="text"
            placeholder="Buscar aspirantes..."
            className="
              w-full

              bg-[#F9FAFB]

              border
              border-[#E5E7EB]

              rounded-2xl

              py-3
              pl-12
              pr-4

              text-[#111827]
              placeholder:text-[#6B7280]

              focus:border-[#EA0145]
              focus:ring-0
              focus:outline-none

              transition
            "
          />

        </div>

      </div>

      {/* RIGHT */}

      <div className="
        flex
        items-center
        gap-4
      ">

        {/* NOTIFICATIONS */}

        <button className="
          relative

          w-11
          h-11

          rounded-xl

          bg-[#F9FAFB]

          border
          border-[#E5E7EB]

          flex
          items-center
          justify-center

          hover:border-[#EA0145]
          transition
        ">

          <Bell size={18} />

          {/* DOT */}

          <span className="
            absolute
            top-2
            right-2

            w-2.5
            h-2.5

            rounded-full
            bg-[#EA0145]
          " />

        </button>

        {/* USER */}

        <div className="
          hidden
          md:flex

          items-center
          gap-3

          bg-[#F9FAFB]

          border
          border-[#E5E7EB]

          rounded-2xl

          px-4
          py-2
        ">

          {/* AVATAR */}

          <div className="
            w-11
            h-11

            rounded-xl

            bg-gradient-to-br
            from-[#EA0145]
            to-[#EA0145]
          " />

          {/* INFO */}

          <div>

            <p className="
              font-semibold
              text-sm
            ">
              Reclutador
            </p>

            <p className="
              text-[#6B7280]
              text-xs
            ">
              Gestión Humana
            </p>

          </div>

        </div>

      </div>

    </header>

    </>

  );
};

export default Topbar;