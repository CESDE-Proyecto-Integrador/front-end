import React, { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/cards/StatCard";
import { Users, CheckCircle2, Clock3, XCircle, BarChart2 } from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from "recharts";
import { getAspirantes, getAnalytics } from "../services/aspirantesService";
import RecruitmentChart from "../components/dashboard/RecruitmentChart";

// El backend devuelve el campo "estado" en inglés (APPLIED, SCREENING, etc.)
// gracias a que CandidateDto usa @JsonProperty("estado")
const LABEL = {
  APPLIED:    "En revisión",
  SCREENING:  "Preseleccionado",
  INTERVIEW:  "Entrevista",
  HIRED:      "Contratado",
  REJECTED:   "Rechazado",
};

const COLOR = {
  APPLIED:   "#00A3E0",
  SCREENING: "#4CAF50",
  INTERVIEW: "#FF9800",
  HIRED:     "#6C1D5F",
  REJECTED:  "#EA0145",
};

const AnalyticsPage = () => {
  const [candidates, setCandidates] = useState([]);
  const [analytics,  setAnalytics]  = useState(null);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [cands, analData] = await Promise.all([
        getAspirantes(),
        getAnalytics(),
      ]);
      setCandidates(cands);
      setAnalytics(analData);
    } catch (err) {
      console.error("Error cargando analítica:", err);
    } finally {
      setLoading(false);
    }
  };

  // Métricas — el campo que llega del backend es "estado" (mapeado por @JsonProperty)
  const total      = candidates.length;
  const revision   = candidates.filter(c => c.estado === "APPLIED").length;
  const pre        = candidates.filter(c => c.estado === "SCREENING").length;
  const rechazados = candidates.filter(c => c.estado === "REJECTED").length;
  const contratados= candidates.filter(c => c.estado === "HIRED").length;

  // Datos para el gráfico de torta
  const pieData = Object.entries(
    candidates.reduce((acc, c) => {
      acc[c.estado] = (acc[c.estado] || 0) + 1;
      return acc;
    }, {})
  ).map(([key, value]) => ({
    name:  LABEL[key] || key,
    value,
    color: COLOR[key] || "#999",
  }));

  // Datos para el gráfico de barras de cargos
  const cargosMap = candidates.reduce((acc, c) => {
    const cargo = c.cargoAplicado || "Sin especificar";
    acc[cargo] = (acc[cargo] || 0) + 1;
    return acc;
  }, {});
  const barData = Object.entries(cargosMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([cargo, cantidad]) => ({
      cargo: cargo.length > 18 ? cargo.substring(0, 18) + "…" : cargo,
      cantidad,
    }));

  // Datos para el gráfico de línea por mes
  const mesMap = candidates.reduce((acc, c) => {
    if (!c.fechaPostulacion) return acc;
    const mes = c.fechaPostulacion.substring(0, 7); // "2025-03"
    acc[mes] = (acc[mes] || 0) + 1;
    return acc;
  }, {});

const lineData = Object.entries(mesMap)
   .sort()
   .map(([mes, cantidad]) => ({ mes, cantidad }));

   // Embudo de reclutamiento
const funnelData = [
  { etapa: "Aplicados", cantidad: total },
  { etapa: "Preselección", cantidad: pre },
  { etapa: "Contratados", cantidad: contratados },
  { etapa: "Rechazados", cantidad: rechazados }
];

// Tasa de contratación
const conversionData = [
  {
    name: "Contratados",
    value: contratados
  },
  {
    name: "No contratados",
    value: total - contratados
  }
];

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#EA0145] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[#6B7280]">Cargando analítica...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-black mb-3">Analítica</h1>
          <p className="text-[#6B7280] text-lg">
            Métricas del proceso de reclutamiento · {total} aspirantes en total.
          </p>
        </div>
        <button
          onClick={loadData}
          className="px-5 py-3 rounded-2xl border border-[#E5E7EB] text-[#374151] font-semibold hover:bg-[#F9FAFB] transition"
        >
          Actualizar
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 mb-8">
        <StatCard title="Total aspirantes"   value={total}       icon={Users}        color="lime" />
        <StatCard title="En revisión"        value={revision}    icon={Clock3}       color="blue" />
        <StatCard title="Preseleccionados"   value={pre}         icon={CheckCircle2} color="pink" />
        <StatCard title="Rechazados"         value={rechazados}  icon={XCircle}      color="red"  />
        <StatCard title="Contratados"        value={contratados} icon={BarChart2}    color="lime" />
      </div>

      {/* GRÁFICAS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        {/* TORTA — distribución por estado */}
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-6">Distribución por Estado</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius={55}
                  outerRadius={100}
                  paddingAngle={4}
                  cornerRadius={5}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  iconType="circle"
                  iconSize={10}
                  formatter={(v) => <span style={{ color: "#374151", fontSize: 12 }}>{v}</span>}
                />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* BARRAS — cargos más aplicados */}
        <div className="xl:col-span-2 card p-6">
          <h2 className="text-xl font-bold mb-6">Cargos Más Aplicados</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="cargo" tick={{ fontSize: 11 }} width={130} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                <Bar dataKey="cantidad" fill="#6C1D5F" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* LÍNEA — postulaciones por mes */}
        <div className="xl:col-span-3 card p-6">
          <h2 className="text-xl font-bold mb-6">Postulaciones por Mes</h2>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                <Line
                  type="monotone"
                  dataKey="cantidad"
                  stroke="#EA0145"
                  strokeWidth={2.5}
                  dot={{ r: 5, fill: "#EA0145" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
      {/* EMBUDO DE RECLUTAMIENTO */}
<div className="card p-6">
  <h2 className="text-xl font-bold mb-6">
    Embudo de Reclutamiento
  </h2>

  <div className="h-[300px]">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={funnelData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="etapa" />
        <YAxis />
        <Tooltip />
        <Bar
          dataKey="cantidad"
          fill="#EA0145"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>

{/* TASA DE CONTRATACIÓN */}
<div className="card p-6">
  <h2 className="text-xl font-bold mb-6">
    Tasa de Contratación
  </h2>

  <div className="h-[300px]">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={conversionData}
          dataKey="value"
          outerRadius={100}
          label
        >
          <Cell fill="#4CAF50" />
          <Cell fill="#EA0145" />
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>

      {/* FLUJO DE RECLUTAMIENTO */}
        <RecruitmentChart data={pieData.map(p => ({ estado: p.name, total: p.value }))} />

      {/* RESUMEN ANALÍTICO DEL BACKEND */}
      {analytics && (
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-5">Resumen por Estado (Backend Java)</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(analytics.byStatus || {}).map(([status, count]) => (
              <div key={status} className="bg-[#F9FAFB] rounded-xl p-4 text-center">
                <p className="text-xs text-[#6B7280] mb-1">{LABEL[status] || status}</p>
                <p className="text-3xl font-black" style={{ color: COLOR[status] || "#374151" }}>
                  {count}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </DashboardLayout>
  );
};

export default AnalyticsPage;
