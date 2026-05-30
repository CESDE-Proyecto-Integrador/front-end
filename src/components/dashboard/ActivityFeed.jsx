import React from "react";

const activities = [

  {
    title:
      "Nuevo aspirante registrado",

    time:
      "Hace 5 minutos"
  },

  {
    title:
      "Estado actualizado a PRESELECCIONADO",

    time:
      "Hace 30 minutos"
  },

  {
    title:
      "Reporte exportado correctamente",

    time:
      "Hace 1 hora"
  }

];

const ActivityFeed = () => {

  return (

    <div className="
      card
      p-6
    ">

      <h2 className="
        text-2xl
        font-bold
        mb-8
      ">
        Actividad reciente
      </h2>

      <div className="
        space-y-6
      ">

        {activities.map(
          (activity, index) => (

          <div
            key={index}
            className="
              border-b
              border-[#E5E7EB]
              pb-4
            "
          >

            <p className="
              font-medium
              mb-2
            ">
              {activity.title}
            </p>

            <p className="
              text-[#6B7280]
              text-sm
            ">
              {activity.time}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
};

export default ActivityFeed;