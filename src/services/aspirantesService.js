import axios from "axios";

const api = axios.create({
  baseURL: "/api/recruitment/candidates",
  headers: { "Content-Type": "application/json" },
});

// ── CRUD contra el backend Spring Boot ─────────────────

export const getAspirantes = async () => {
  const { data } = await api.get("");
  return data;
};

export const createAspirante = async (aspirante) => {
  const { data } = await api.post("", {
    nombres: aspirante.nombres,
    apellidos: aspirante.apellidos,
    email: aspirante.email,
    telefono: aspirante.telefono,
    cargoAplicado: aspirante.cargoAplicado,
    fechaPostulacion: aspirante.fechaPostulacion || null,
  });
  return data;
};

export const updateEstado = async (id, action, reason = null) => {
  const { data } = await api.patch(`/${id}/status`, {
    action,
    reason: action === "REJECT" ? reason : undefined,
  });
  return data;
};

export const deleteAspirante = async (id) => {
  await api.delete(`/${id}`);
};

export const getAnalytics = async () => {
  const { data } = await api.get("/analytics");
  return data;
};

// ── Documentos (aún en localStorage, sin endpoint en backend) ──

const STORAGE_PREFIX = "resume_";

export const guardarDocumentoLocal = (id, file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const data = {
        name: file.name,
        type: file.type,
        size: file.size,
        data: reader.result,
      };
      try {
        localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(data));
        resolve(data);
      } catch (e) {
        reject(new Error("Error al guardar en localStorage: " + e.message));
      }
    };
    reader.onerror = () => reject(new Error("Error al leer el archivo"));
    reader.readAsDataURL(file);
  });
};

export const obtenerDocumentoLocal = (id) => {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + id);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const eliminarDocumentoLocal = (id) => {
  localStorage.removeItem(STORAGE_PREFIX + id);
};
