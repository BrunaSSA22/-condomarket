import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { CadastroPage } from "./pages/CadastroPage.jsx";
import { FeedPage } from "./pages/FeedPage.jsx";
import { ListingDetailPage } from "./pages/ListingDetailPage.jsx";
import { CreateListingPage } from "./pages/CreateListingPage.jsx";
import { PerfilPage } from "./pages/PerfilPage.jsx";
import { ChatPage } from "./pages/ChatPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />

      <Route element={<AppShell />}>
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/anuncio/:id" element={<ListingDetailPage />} />
        <Route
          path="/criar-anuncio"
          element={
            <ProtectedRoute>
              <CreateListingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <PerfilPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/feed" replace />} />
      <Route path="*" element={<Navigate to="/feed" replace />} />
    </Routes>
  );
}
