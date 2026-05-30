import React from "react";

import {
  ArrowRight,
  Users,
  BarChart3,
  UserPlus
} from "lucide-react";

import {
  Link
} from "react-router-dom";

const LandingPage = () => {

  return (

    <div className="
      min-h-screen
      text-[#111827]
    ">

      {/* NAVBAR */}

      <header className="
        border-b
        border-[#E5E7EB]
        bg-white
      ">

        <div className="
          max-w-7xl
          mx-auto

          px-6
          lg:px-8

          py-5

          flex
          items-center
          justify-between
        ">

          {/* LOGO */}

          <div>

            <h1 className="
              text-3xl
              font-black
            ">
              CESDE
            </h1>

            <p className="
              text-[#6B7280]
              text-sm
              mt-1
            ">
              Gestión de Reclutamiento
            </p>

          </div>

          {/* MENU */}

          <nav className="
            hidden
            md:flex

            items-center
            gap-8

            text-[#6B7280]
          ">

            <a href="#inicio">
              Inicio
            </a>

            <a href="#modulos">
              Módulos
            </a>

            <a href="#analitica">
              Analítica
            </a>

          </nav>

          {/* BUTTON */}

          <Link
            to="/analitica"
            className="
              px-6
              py-3

              rounded-2xl

              bg-gradient-to-r
              from-[#EA0145]
              to-[#6C1D5F]
              text-white

              font-bold
            "
          >

            Ingresar

          </Link>

        </div>

      </header>

      {/* HERO */}

      <section className="
        max-w-7xl
        mx-auto

        px-6
        lg:px-8

        py-24
      ">

        <div className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-16
          items-center
        ">

          {/* LEFT */}

          <div>

            <div className="
              inline-flex
              items-center
              gap-2

              px-4
              py-2

              rounded-full

              bg-[#EA0145]/10
              text-[#EA0145]

              text-sm
              font-semibold

              mb-8
            ">

              Plataforma empresarial

            </div>

            <h1 className="
              text-6xl
              font-black
              leading-tight
              mb-8
              bg-gradient-to-r
              from-[#EA0145]
              to-[#6C1D5F]
              bg-clip-text
              text-transparent
            ">

              Sistema de
              Reclutamiento
              y Analítica
              de Talento

            </h1>

            <p className="
              text-[#6B7280]
              text-xl
              leading-relaxed
              mb-10
              max-w-2xl
            ">

              Centraliza el registro,
              seguimiento y análisis
              de aspirantes desde
              una plataforma moderna
              orientada a procesos
              empresariales.

            </p>

            {/* BUTTONS */}

            <div className="
              flex
              flex-wrap
              gap-4
            ">

              <Link
                to="/registrar"
                className="
                  px-8
                  py-4

                  rounded-2xl

                  bg-gradient-to-r
                  from-[#EA0145]
                  to-[#6C1D5F]
                  text-white

                  font-bold

                  flex
                  items-center
                  gap-3
                "
              >

                Registrar aspirante

                <ArrowRight size={20} />

              </Link>

              <Link
                to="/analitica"
                className="
                  px-8
                  py-4

                  rounded-2xl

                  border
                  border-[#E5E7EB]

                  bg-[#F9FAFB]
                  text-[#111827]

                  font-semibold
                "
              >

                Ver analítica

              </Link>

            </div>

          </div>

          {/* RIGHT */}

          <div className="
            grid
            gap-6
          ">

            {/* CARD */}

            <div className="
              card
              p-6
            ">

              <div className="
                flex
                items-center
                justify-between
              ">

                <div>

                  <p className="
                    text-[#6B7280]
                    mb-2
                  ">
                    Aspirantes
                  </p>

                  <h2 className="
                    text-5xl
                    font-black
                  ">
                    248
                  </h2>

                </div>

                <div className="
                  w-16
                  h-16

                  rounded-2xl

                  bg-[#EA0145]/10
                  text-[#EA0145]

                  flex
                  items-center
                  justify-center
                ">

                  <Users size={28} />

                </div>

              </div>

            </div>

            {/* CARD */}

            <div className="
              card
              p-6
            ">

              <div className="
                flex
                items-center
                justify-between
              ">

                <div>

                  <p className="
                    text-[#6B7280]
                    mb-2
                  ">
                    Procesos activos
                  </p>

                  <h2 className="
                    text-5xl
                    font-black
                  ">
                    18
                  </h2>

                </div>

                <div className="
                  w-16
                  h-16

                  rounded-2xl

                  bg-[#00A3E0]/10
                  text-[#00A3E0]

                  flex
                  items-center
                  justify-center
                ">

                  <BarChart3 size={28} />

                </div>

              </div>

            </div>

            {/* CARD */}

            <div className="
              card
              p-6
            ">

              <div className="
                flex
                items-center
                justify-between
              ">

                <div>

                  <p className="
                    text-[#6B7280]
                    mb-2
                  ">
                    Registros recientes
                  </p>

                  <h2 className="
                    text-5xl
                    font-black
                  ">
                    32
                  </h2>

                </div>

                <div className="
                  w-16
                  h-16

                  rounded-2xl

                  bg-[#FFB81C]/10
                  text-[#FFB81C]

                  flex
                  items-center
                  justify-center
                ">

                  <UserPlus size={28} />

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>

  );
};

export default LandingPage;