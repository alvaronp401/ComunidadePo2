import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { ConstructionPage } from "./pages/ConstructionPage";
import { MemberAreaPage } from "./pages/MemberAreaPage";
import { TermsPage } from "./pages/legal/TermsPage";
import { PrivacyPage } from "./pages/legal/PrivacyPage";
import { AdminAuditPage } from "./pages/admin/AdminAuditPage";
import { AdminRoute } from "./components/auth/AdminRoute";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { ForumAdminPage } from "./pages/forum/ForumAdminPage"; // Import Admin Page
import { AboutPage } from "./pages/AboutPage";
import { ForumPage } from "./pages/forum/ForumPage";
import { ForumTopicPage } from "./pages/forum/ForumTopicPage";
import { AdminLicensesPage } from "./pages/admin/AdminLicensesPage";
import { MarketplacePage } from "./pages/MarketplacePage"; // Import Marketplace


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="home" element={<HomePage />} />

          {/* Protected Member Routes - Requires 'student' role */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="membros" element={<MemberAreaPage />} />
            <Route path="blog/forum" element={<ForumPage />} />
            <Route path="blog/forum/topic/:id" element={<ForumTopicPage />} />
          </Route>

          <Route path="blog/marketplace" element={<MarketplacePage />} /> {/* New Marketplace Route */}

          <Route path="termos" element={<TermsPage />} />
          <Route path="privacidade" element={<PrivacyPage />} />

          {/* Admin Routes - Requires 'admin' role */}
          <Route element={<AdminRoute />}>
            <Route path="admin/audit" element={<AdminAuditPage />} />
            <Route path="admin/forum" element={<ForumAdminPage />} /> {/* New Route */}
            <Route path="admin/licenses" element={<AdminLicensesPage />} /> {/* License Management */}
          </Route>

          <Route path="dashboard" element={<Navigate to="/" replace />} />

          {/* Construction Pages */}
          <Route path="sobre/historia" element={<ConstructionPage />} />
          <Route path="sobre/feedbacks" element={<ConstructionPage />} />
          <Route path="topicos" element={<ConstructionPage />} />
          <Route path="blog/forum" element={<ConstructionPage />} />
          <Route path="blog/builds" element={<ConstructionPage />} />

          <Route path="sobre" element={<AboutPage />} />
          <Route path="blog" element={<div className="text-center mt-20 text-2xl">Blog (WIP)</div>} />
          <Route path="agenda" element={<div className="text-center mt-20 text-2xl">Agenda (WIP)</div>} />
          <Route path="contato" element={<div className="text-center mt-20 text-2xl">Contato (WIP)</div>} />

          {/* Catch all - Redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
