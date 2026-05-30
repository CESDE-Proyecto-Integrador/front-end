import React from "react";

const StatCard = ({
  title,
  value,
  icon: Icon,
  color
}) => {

  const colorClasses = {

    lime: {
      bg: "bg-gradient-to-br from-[#EA0145]/20 to-[#6C1D5F]/10",
      text: "text-[#EA0145]"
    },

    pink: {
      bg: "bg-gradient-to-br from-[#00A3E0]/20 to-[#6C1D5F]/10",
      text: "text-[#00A3E0]"
    },

    blue: {
      bg: "bg-gradient-to-br from-[#00A3E0]/20 to-[#00A3E0]/5",
      text: "text-[#00A3E0]"
    },

    red: {
      bg: "bg-gradient-to-br from-red-500/20 to-red-500/5",
      text: "text-red-500"
    }

  };

  const selected =
    colorClasses[color] ||
    colorClasses.lime;

  return (

    <div className="
      card
      hover-card

      p-6
    ">

      <div className="
        flex
        items-center
        justify-between
      ">

        {/* INFO */}

        <div>

          <p className="
            text-[#6B7280]
            text-sm
            mb-3
          ">
            {title}
          </p>

          <h2 className="
            text-4xl
            font-black
          ">
            {value}
          </h2>

        </div>

        {/* ICON */}

        <div className={`
          w-14
          h-14

          rounded-2xl

          flex
          items-center
          justify-center

          ${selected.bg}
          ${selected.text}
        `}>

          <Icon size={26} />

        </div>

      </div>

    </div>

  );
};

export default StatCard;