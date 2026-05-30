import React from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";

import CandidatesPage from "./pages/CandidatesPage";

import RegisterCandidatePage from "./pages/RegisterCandidatePage";

import AnalyticsPage from "./pages/AnalyticsPage";

import AdminPage from "./pages/AdminPage";

const App = () => {

  return (

    <Routes>

      <Route
        path="/"
        element={<LandingPage />}
      />

      <Route
        path="/aspirantes"
        element={<CandidatesPage />}
      />

      <Route
        path="/registrar"
        element={<RegisterCandidatePage />}
      />

      <Route
        path="/analitica"
        element={<AnalyticsPage />}
      />

      <Route
        path="/admin"
        element={<AdminPage />}
      />

      <Route
        path="*"
        element={<Navigate to="/" />}
      />

    </Routes>

  );
};

export default App;