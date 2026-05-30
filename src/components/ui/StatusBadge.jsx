import React from "react";

const StatusBadge = ({
  status
}) => {

  return (

    <span className={`
      px-4
      py-2

      rounded-full

      text-xs
      font-semibold

      ${
        status === "PRESELECCIONADO"

          ? "bg-[#EA0145]/10 text-[#EA0145]"

          : status === "EN_REVISION"

          ? "bg-[#00A3E0]/10 text-[#00A3E0]"

          : status === "RECHAZADO"

          ? "bg-red-500/10 text-red-400"

          : "bg-[#FFB81C]/10 text-[#FFB81C]"
      }
    `}>

      {status.replace("_", " ")}

    </span>

  );
};

export default StatusBadge;