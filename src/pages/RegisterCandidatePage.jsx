import React, {
  useState
} from "react";

import DashboardLayout from
"../layouts/DashboardLayout";

import {
  UserPlus,
  Mail,
  Phone,
  BriefcaseBusiness,
  Upload
} from "lucide-react";

import {
  createAspirante,
  guardarDocumentoLocal
} from "../services/aspirantesService";

const RegisterCandidatePage = () => {

  const [form,
  setForm] =
  useState({

    nombres: "",
    apellidos: "",
    email: "",
    telefono: "",
    cargoAplicado: ""

  });

  const [documento,
  setDocumento] =
  useState(null);

  const [loading,
  setLoading] =
  useState(false);

  const handleChange = e => {

    setForm({

      ...form,

      [e.target.name]:
      e.target.value

    });
  };

  const handleSubmit =
  async e => {

    e.preventDefault();

    try {

      setLoading(true);

      const creado =
        await createAspirante(form);

      if (documento) {
        await guardarDocumentoLocal(
          creado.id,
          documento
        );
      }

      alert(
        "Aspirante registrado correctamente"
      );

      setForm({
        nombres: "",
        apellidos: "",
        email: "",
        telefono: "",
        cargoAplicado: ""
      });

      setDocumento(null);

    } catch (error) {

      console.error(error);

      alert(
        "Error registrando aspirante"
      );

    } finally {

      setLoading(false);

    }
  };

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
          Registrar Aspirante
        </h1>

        <p className="
          text-[#6B7280]
          text-lg
        ">
          Registro de candidatos
          para el proceso de selección.
        </p>

      </div>

      {/* CONTENT */}

      <div className="
        grid
        grid-cols-1
        xl:grid-cols-3
        gap-8
      ">

        {/* INFO */}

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

            <UserPlus size={32} />

          </div>

          <h2 className="
            text-3xl
            font-black
            mb-4
          ">
            Nuevo aspirante
          </h2>

          <p className="
            text-[#6B7280]
            leading-relaxed
          ">
            Registra candidatos
            y centraliza el proceso
            de reclutamiento desde
            una única plataforma.
          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="
            xl:col-span-2

            card
            p-8
          "
        >

          <div className="
            grid
            md:grid-cols-2
            gap-6
          ">

            {/* NOMBRES */}

            <div>

              <label className="
                block
                mb-3
                text-sm
                text-[#6B7280]
              ">
                Nombres
              </label>

              <input
                type="text"
                name="nombres"
                value={form.nombres}
                onChange={handleChange}
                required
                className="
                  w-full

                  bg-[#F9FAFB]

                  border
                  border-[#E5E7EB]

                  rounded-2xl

                  px-4
                  py-4

                  text-[#111827]

                  focus:border-[#EA0145]

                  transition
                "
              />

            </div>

            {/* APELLIDOS */}

            <div>

              <label className="
                block
                mb-3
                text-sm
                text-[#6B7280]
              ">
                Apellidos
              </label>

              <input
                type="text"
                name="apellidos"
                value={form.apellidos}
                onChange={handleChange}
                required
                className="
                  w-full

                  bg-[#F9FAFB]

                  border
                  border-[#E5E7EB]

                  rounded-2xl

                  px-4
                  py-4

                  text-[#111827]

                  focus:border-[#EA0145]

                  transition
                "
              />

            </div>

            {/* EMAIL */}

            <div>

              <label className="
                block
                mb-3
                text-sm
                text-[#6B7280]
              ">
                Correo electrónico
              </label>

              <div className="relative">

                <Mail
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
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="
                    w-full

                    bg-[#F9FAFB]

                    border
                    border-[#E5E7EB]

                    rounded-2xl

                    pl-12
                    pr-4
                    py-4

                    text-[#111827]

                    focus:border-[#EA0145]

                    transition
                  "
                />

              </div>

            </div>

            {/* TELEFONO */}

            <div>

              <label className="
                block
                mb-3
                text-sm
                text-[#6B7280]
              ">
                Teléfono
              </label>

              <div className="relative">

                <Phone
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
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  required
                  className="
                    w-full

                    bg-[#F9FAFB]

                    border
                    border-[#E5E7EB]

                    rounded-2xl

                    pl-12
                    pr-4
                    py-4

                    text-[#111827]

                    focus:border-[#EA0145]

                    transition
                  "
                />

              </div>

            </div>

          </div>

          {/* CARGO */}

          <div className="
            mt-6
          ">

            <label className="
              block
              mb-3
              text-sm
              text-[#6B7280]
            ">
              Cargo aplicado
            </label>

            <div className="relative">

              <BriefcaseBusiness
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
                name="cargoAplicado"
                value={form.cargoAplicado}
                onChange={handleChange}
                required
                className="
                  w-full

                  bg-[#F9FAFB]

                  border
                  border-[#E5E7EB]

                  rounded-2xl

                  pl-12
                  pr-4
                  py-4

                  text-[#111827]

                  focus:border-[#EA0145]

                  transition
                "
              />

            </div>

          </div>

          {/* DOCUMENTO */}
          <div className="mt-6">
            <label className="block mb-3 text-sm text-[#6B7280]">
              Documento (CV, certificación, etc.)
            </label>
            <div className="relative">
              <Upload size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={e => setDocumento(e.target.files[0] || null)}
                className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl pl-12 pr-4 py-4 text-[#111827] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#EA0145]/10 file:text-[#EA0145] file:font-semibold hover:file:bg-[#EA0145]/20 transition"
              />
            </div>
            {documento && (
              <p className="mt-2 text-xs text-[#6B7280]">
                {documento.name} ({(documento.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
              mt-8

              px-8
              py-4

              rounded-2xl

              bg-gradient-to-r
              from-[#EA0145]
              to-[#6C1D5F]
              text-white

              font-bold

              hover:opacity-90

              transition
            "
          >

            {
              loading
                ? "Registrando..."
                : "Registrar aspirante"
            }

          </button>

        </form>

      </div>

    </DashboardLayout>

  );
};

export default RegisterCandidatePage;