
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TransactionForm from "./TransactionForm";

function DashboardLayout() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar onAddTransaction={() => setShowForm(true)} />

      <div className="min-w-0 flex-1">
        <Outlet />
      </div>

      {showForm && (
        <TransactionForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}

export default DashboardLayout;
