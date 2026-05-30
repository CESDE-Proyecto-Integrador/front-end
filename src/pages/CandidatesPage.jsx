import React, {
  useEffect,
  useState
} from "react";

import DashboardLayout from
"../layouts/DashboardLayout";

import {
  Search,
  Eye
} from "lucide-react";

import {
  getAspirantes,
  updateEstado,
  obtenerDocumentoLocal
} from "../services/aspirantesService";

import StatusBadge from
"../components/ui/StatusBadge";

const CandidatesPage = () => {

  const [candidates,
  setCandidates] =
  useState([]);

  const [search,
  setSearch] =
  useState("");

  useEffect(() => {
    loadCandidates();
  }, []);

  const handleViewDocument = (id) => {
    const doc = obtenerDocumentoLocal(id);
    if (doc) {
      const win = window.open();
      win.document.write(
        `<iframe src="${doc.data}" frameborder="0" style="width:100%;height:100%;position:fixed;top:0;left:0;"></iframe>`
      );
    }
  };

  const handleAdvance = async (id) => {
  try {
    await updateEstado(id, "ADVANCE");
    await loadCandidates();
  } catch (error) {
    console.error(error);
  }
};

const handleReject = async (id) => {
  try {
    await updateEstado(
      id,
      "REJECT",
      "No cumple requisitos"
    );

    await loadCandidates();

  } catch (error) {
    console.error(error);
  }
};

  const loadCandidates =
  async () => {

    try {

      const data =
        await getAspirantes();

      setCandidates(data);

    } catch (error) {

      console.error(error);

    }
  };

  const filtered =
    candidates.filter(candidate =>

      `${candidate.nombres} ${candidate.apellidos}`
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

    );

  return (

    <DashboardLayout>

      {/* HEADER */}

      <div className="
        flex
        flex-col
        xl:flex-row

        xl:items-center
        xl:justify-between

        gap-6

        mb-10
      ">

        <div>

          <h1 className="
            text-4xl
            font-black
            mb-3
          ">
            Aspirantes
          </h1>

          <p className="
text-[#6B7280]
            text-lg
          ">
            Gestión del proceso
            de reclutamiento.
          </p>

        </div>

        {/* SEARCH */}

        <div className="
          relative
          w-full
          xl:w-[350px]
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
            placeholder="Buscar aspirante..."
            value={search}
            onChange={e =>
              setSearch(e.target.value)
            }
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

              focus:outline-none
              focus:border-[#EA0145]
            "
          />

        </div>

      </div>

      {/* TABLE */}

      <div className="
        card
        overflow-x-auto
      ">

        <table className="
          w-full
          border-collapse
        ">

          <thead>

            <tr className="
              border-b
              border-[#E5E7EB]
            ">

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Aspirante
              </th>

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Cargo
              </th>

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Estado
              </th>

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Correo
              </th>

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Documento
              </th>

              <th className="
                text-left
                p-5
                text-[#6B7280]
              ">
                Acciones
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map(candidate => (

              <tr
                key={candidate.id}
                className="
                  border-b
                  border-[#E5E7EB]
                  hover:bg-[#F9FAFB]
                "
              >

                <td className="p-5">

                  <div>

                    <p className="
                      font-semibold
                      mb-1
                    ">
                      {candidate.nombres}
                      {" "}
                      {candidate.apellidos}
                    </p>

                    <p className="
                      text-sm
                      text-[#6B7280]
                    ">
                      {candidate.telefono}
                    </p>

                  </div>

                </td>

                <td className="
                  p-5
                  text-[#6B7280]
                ">
                  {candidate.cargoAplicado}
                </td>

                <td className="p-5">

                  <StatusBadge
                    status={candidate.estado}
                  />

                </td>

                <td className="
                  p-5
                  text-[#6B7280]
                ">
                  {candidate.email}
                </td>

                <td className="p-5">
                  {obtenerDocumentoLocal(candidate.id) ? (
                    <button
                      onClick={() => handleViewDocument(candidate.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EA0145]/10 text-[#EA0145] text-sm font-semibold hover:bg-[#EA0145]/20 transition"
                    >
                      <Eye size={15} />
                      Ver CV
                    </button>
                  ) : (
                    <span className="text-sm text-[#9CA3AF]">Sin adjunto</span>
                  )}
                </td>

                <td className="p-5">

              <div className="flex gap-2">

                <button
                  onClick={() =>
                    handleAdvance(candidate.id)
                  }
                  className="
                    px-3
                    py-2

                    rounded-lg

                    bg-green-500
                    text-white

                    text-sm
                    font-semibold

                    hover:bg-green-600
                  "
                >
                  Avanzar
                </button>

                <button
                  onClick={() =>
                    handleReject(candidate.id)
                  }
                  className="
                    px-3
                    py-2

                    rounded-lg

                    bg-red-500
                    text-white

                    text-sm
                    font-semibold

                    hover:bg-red-600
                  "
                >
                  Rechazar
                </button>

              </div>

            </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  );
};

export default CandidatesPage;