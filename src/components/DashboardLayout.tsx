
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import TransactionForm from "./TransactionForm";

function DashboardLayout() {
  // Store whether the transaction form is visible
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar shared across all dashboard pages */}
      <Sidebar onAddTransaction={() => setShowForm(true)} />

      {/* Display the selected dashboard page */}
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>

      {/* Display transaction form when Add Transaction is clicked */}
      {showForm && (
        <TransactionForm onClose={() => setShowForm(false)} />
      )}

    </div>
  );
}

export default DashboardLayout;
