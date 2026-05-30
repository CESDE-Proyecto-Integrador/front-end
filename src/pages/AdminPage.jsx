import React from "react";

import DashboardLayout from
"../layouts/DashboardLayout";

import {
  Download,
  FileSpreadsheet,
  Settings,
  Database
} from "lucide-react";

const AdminPage = () => {

  return (

    <DashboardLayout>

      {/* HEADER */}

      <div className="
        mb-10
      ">

        <h1 className="
          text-4xl
          font-black
          mb-3
        ">
          Administración
        </h1>

        <p className="
          text-[#6B7280]
          text-lg
        ">
          Configuración y gestión
          del sistema de reclutamiento.
        </p>

      </div>

      {/* GRID */}

      <div className="
        grid
        grid-cols-1
        xl:grid-cols-2
        gap-6
      ">

        {/* EXPORT */}

        <div className="
          card
          p-8
        ">

          <div className="
            w-16
            h-16

            rounded-2xl

            bg-[#EA0145]/10
            text-[#EA0145]

            flex
            items-center
            justify-center

            mb-6
          ">

            <Download size={30} />

          </div>

          <h2 className="
            text-2xl
            font-bold
            mb-4
          ">
            Exportar CSV
          </h2>

          <p className="
            text-[#6B7280]
            mb-8
            leading-relaxed
          ">
            Descarga la información
            consolidada de aspirantes
            y estados del proceso.
          </p>

          <button className="
            px-6
            py-4

            rounded-2xl

            bg-gradient-to-r
            from-[#EA0145]
            to-[#6C1D5F]
            text-white

            font-bold

            hover:opacity-90

            transition
          ">

            Exportar reporte

          </button>

        </div>

        {/* SETTINGS */}

        <div className="
          card
          p-8
        ">

          <div className="
            w-16
            h-16

            rounded-2xl

            bg-[#EA0145]/10
            text-[#EA0145]

            flex
            items-center
            justify-center

            mb-6
          ">

            <Settings size={30} />

          </div>

          <h2 className="
            text-2xl
            font-bold
            mb-4
          ">
            Configuración
          </h2>

          <div className="
            space-y-4
          ">

            <div className="
              bg-[#F9FAFB]

              border
              border-[#E5E7EB]

              rounded-2xl

              p-5
            ">

              <div className="
                flex
                items-center
                gap-3
                mb-3
              ">

                <Database size={18} />

                <p className="
                  font-semibold
                ">
                  Estado del sistema
                </p>

              </div>

              <span className="
                text-[#EA0145]
                font-bold
              ">
                Operativo
              </span>

            </div>

            <div className="
              bg-[#F9FAFB]

              border
              border-[#E5E7EB]

              rounded-2xl

              p-5
            ">

              <div className="
                flex
                items-center
                gap-3
                mb-3
              ">

                <FileSpreadsheet
                  size={18}
                />

                <p className="
                  font-semibold
                ">
                  Reportes generados
                </p>

              </div>

              <span className="
                text-[#111827]
                font-bold
              ">
                12 reportes
              </span>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
};

export default AdminPage;