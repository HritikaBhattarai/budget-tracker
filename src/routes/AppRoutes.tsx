
import { Routes, Route } from "react-router-dom";

// Importing route protection
import ProtectedRoute from "./ProtectedRoute";

// Importing dashboard layout
import DashboardLayout from "../components/DashboardLayout";

// Importing application pages
import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import DashboardPage from "../pages/Dashboard";
import TransactionsPage from "../pages/Transactions";
import BudgetPage from "../pages/Budget";
import CashflowPage from "../pages/Cashflow";
import RecurringBillsPage from "../pages/RecurringBills";

// To define all application routes
function AppRoutes() {
  return (
    <Routes>

      {/* Landing and authentication pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protecting all dashboard pages */}
      <Route element={<ProtectedRoute />}>

        {/* Shared dashboard layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>

          {/* Dashboard home page */}
          <Route index element={<DashboardPage />} />

          {/* Other dashboard pages */}
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="budget" element={<BudgetPage />} />
          <Route path="cashflow" element={<CashflowPage />} />
          <Route path="recurring-bills" element={<RecurringBillsPage />} />

        </Route>
      </Route>

    </Routes>
  );
}

export default AppRoutes;
