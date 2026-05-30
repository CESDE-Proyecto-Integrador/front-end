import React from "react";

import {
  Mail,
  BriefcaseBusiness,
  Calendar
} from "lucide-react";

import StatusBadge from
"../ui/StatusBadge";

const CandidateCard = ({
  candidate
}) => {

  return (

    <div className="
      card
      hover-card

      p-6
    ">

      {/* TOP */}

      <div className="
        flex
        items-start
        justify-between
        mb-6
      ">

        <div className="
          flex
          items-center
          gap-4
        ">

          {/* AVATAR */}

          <div className="
            w-14
            h-14

            rounded-2xl

            bg-gradient-to-br
            from-[#EA0145]
            to-[#EA0145]
          " />

          {/* INFO */}

          <div>

            <h3 className="
              text-xl
              font-bold
              mb-1
            ">
              {candidate.nombres}
              {" "}
              {candidate.apellidos}
            </h3>

            <div className="
              flex
              items-center
              gap-2

              text-[#6B7280]
              text-sm
            ">

              <BriefcaseBusiness
                size={14}
              />

              <span>
                {candidate.cargoAplicado}
              </span>

            </div>

          </div>

        </div>

        {/* STATUS */}

        <StatusBadge
          status={candidate.estado}
        />

      </div>

      {/* BODY */}

      <div className="
        space-y-4
      ">

        {/* EMAIL */}

        <div className="
          flex
          items-center
          gap-3

          text-[#6B7280]
        ">

          <Mail size={16} />

          <span className="
            text-sm
          ">
            {candidate.email}
          </span>

        </div>

        {/* DATE */}

        <div className="
          flex
          items-center
          gap-3

          text-[#6B7280]
        ">

          <Calendar size={16} />

          <span className="
            text-sm
          ">
            Registro reciente
          </span>

        </div>

      </div>

    </div>

  );
};

export default CandidateCard;