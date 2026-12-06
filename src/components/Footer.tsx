// // Footer section for the LeafLedger landing page.
// function Footer() {
//   return (
//     <footer className="bg-[#F7FAF8] px-6 pt-16 text-[#003B1B]">

//       {/* Main footer content */}
//       <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#E5EBE6] py-12 md:grid-cols-4">

//         {/* Application name */}
//         <div className="md:col-span-2">
//           <h2 className="text-2xl font-bold">
//             LeafLedger
//           </h2>
//         </div>

//         {/* Quick navigation links */}
//         <div>
//           <h3 className="mb-4 font-semibold">
//             Quick Links
//           </h3>

//           <div className="flex flex-col gap-3 text-sm text-[#404941]">
//             <a href="#features" className="hover:text-[#006A61]">
//               Features
//             </a>

//             <a href="#transactions" className="hover:text-[#006A61]">
//               Transactions
//             </a>

//             <a href="#budget" className="hover:text-[#006A61]">
//               Budget Planner
//             </a>

//             <a href="#cashflow" className="hover:text-[#006A61]">
//               Cashflow & Savings
//             </a>
//           </div>
//         </div>

//         {/* Support links */}
//         <div>
//           <h3 className="mb-4 font-semibold">
//             Support
//           </h3>

//           <div className="flex flex-col gap-3 text-sm text-[#404941]">
//             <a href="mailto:support@leafledger.com" className="hover:text-[#006A61]">
//               Contact Us
//             </a>

//             <a href="#" className="hover:text-[#006A61]">
//               Privacy Policy
//             </a>

//             <a href="#" className="hover:text-[#006A61]">
//               Terms & Conditions
//             </a>
//           </div>
//         </div>

//       </div>

//     </footer>
//   );
// }

// export default Footer;


function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-3 border-t border-[#D1DBD3] bg-white px-5 py-3 text-[9px] text-[#657168] sm:flex-row sm:items-center sm:px-7">

      {/* Application name and short description */}
      <p>
        LeafLedger · Personal Budget & Expense Workspace
      </p>

      {/* Quick links to the landing page sections */}
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <a href="/" className="transition hover:text-[#00552D]">
          Dashboard
        </a>

        <a href="#transactions" className="transition hover:text-[#00552D]">
          Transactions
        </a>

        <a href="#budget" className="transition hover:text-[#00552D]">
          Budget planner
        </a>

        <a href="#cashflow" className="transition hover:text-[#00552D]">
          Cashflow & savings
        </a>
      </div>

    </footer>
  );
}

export default Footer;
