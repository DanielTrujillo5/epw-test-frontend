import { useState } from 'react'
import './App.css'

import CustomersPage from "./pages/CustomersPage";
import DepartamentPage from "./pages/DepartamentPage";
import TestMenuOptionPage from "./pages/TestMenuOptionPage";
import AboutMePage from "./pages/AboutPage";

import MainLayout from "./layouts/MainLayout";
import SidebarMenu from "./components/SidebarMenu";

import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import PrivateRoute from "./components/PrivateRoute";

import { useMenu } from "./hooks/useMenu";
import DashboardPage from './pages/DashboardPage';

function App() {

  const { user, logout } = useAuth();

  const [page, setPage] = useState("/customers");

  // menú dinámico del backend
  const { menu } = useMenu();

  // opciones extra
  const extraOptions = [
    { name: "/about", content: "About..." },
    { name: "/log-out", content: "Log out" }
  ];

  // combinar sin duplicar
  const finalMenu = [
    ...menu,
    ...extraOptions.filter(
      (opt) => !menu.some((m) => m.name === opt.name)
    )
  ];

  function renderContent() {
    switch (page) {
      case "/customers":
        return <CustomersPage />;

      case "/departments":
        return <DepartamentPage />;

      case "/tmo":
        return <TestMenuOptionPage />;

      case "/about":
        return <AboutMePage />;

      case "/log-out":
        logout();
        return <div>Logout</div>;
      
      case "/Dashboard":
        return <DashboardPage />;

      default:
        return <CustomersPage />;
    }
  }

  const sidebar = (
    <div>
      <SidebarMenu
        current={page}
        onChange={setPage}
        menuOptions={finalMenu}
      />

      <div className="mt-6 border-t pt-4">
        <p className="text-xs text-gray-500 mb-2">
          Hola, {user?.username}
        </p>

        <button
          onClick={logout}
          className="text-sm text-red-600 hover:underline"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );

  return (
    <PrivateRoute fallback={<LoginPage onSuccess={() => { }} />}>
      <MainLayout sidebar={sidebar} content={renderContent()} />
    </PrivateRoute>
  );
}

export default App;