import React from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const RecruitmentChart = ({
  data
}) => {

  return (

    <div className="
      card
      p-6
    ">

      <div className="
        flex
        items-center
        justify-between
        mb-8
      ">

        <div>

          <h2 className="
            text-2xl
            font-bold
            mb-2
          ">
            Flujo de reclutamiento
          </h2>

          <p className="
            text-[#6B7280]
          ">
            Aspirantes procesados
            por estado.
          </p>

        </div>

      </div>

      <div className="
        h-[350px]
      ">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart
            data={data}
            margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
          >

            <defs>
              <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#EA0145" />
                <stop offset="50%"  stopColor="#00A3E0" />
                <stop offset="100%" stopColor="#6C1D5F" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E5E7EB"
              vertical={false}
            />

            <XAxis
              dataKey="estado"
              stroke="#6B7280"
              tick={{ fill: "#6B7280", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="#6B7280"
              tick={{ fill: "#6B7280", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#fff",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 4px 16px rgba(234,1,69,.10)"
              }}
              cursor={{ stroke: "#EA0145", strokeWidth: 1, strokeDasharray: "4 4" }}
            />

            <Line
              type="monotone"
              dataKey="total"
              stroke="url(#lineGlow)"
              strokeWidth={3}
              dot={{
                fill: "#EA0145",
                stroke: "#fff",
                strokeWidth: 2,
                r: 6
              }}
              activeDot={{
                fill: "#EA0145",
                stroke: "#fff",
                strokeWidth: 3,
                r: 8
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );
};

export default RecruitmentChart;