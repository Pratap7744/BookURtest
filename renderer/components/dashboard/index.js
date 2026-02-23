// Central export — import anything from "../components/dashboard"
export { default as DashboardLayout }    from "./DashboardLayout";
export { default as DashboardSidebar }   from "./DashboardSidebar";

// Shared UI components
export { default as StatCards }          from "./shared/StatCards";
export { default as TestTable }          from "./shared/TestTable";
export { default as StatusBadge }        from "./shared/StatusBadge";
export { default as TestDetailModal }    from "./shared/TestDetailModal";

// Page components (if you ever need them directly)
export { default as HomePage }           from "./pages/HomePage";
export { default as AccountPage }        from "./pages/AccountPage";
export { default as DashboardPage }      from "./pages/DashboardPage";
export { default as AddTestPage }        from "./pages/AddTestPage";
export { default as ApprovalPage }       from "./pages/ApprovalPage";