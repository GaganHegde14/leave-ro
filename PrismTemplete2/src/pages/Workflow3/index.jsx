import React from "react";
import Navbar from "../../components/Navbar.jsx";
import Header from "../../components/Header.jsx";
import EmployeeProfile from "../../components/EmployeeProfile.jsx";
import RequiredInfo from "../../components/RequiredInfo.jsx";
import LeaveApprovalForm3 from "../../components/LeaveApprovalForm3.jsx";

export default function Workflow3Page() {
  return (
    <div className="workflow-page">
      <Navbar />
      <Header
        breadcrumb="My Workspace > Leave Approval Request"
        title="Leave Request or Cancel - HR Approval"
        showBackArrow={true}
        showClockIcon={true}
      />
      <EmployeeProfile />
      <RequiredInfo />
      <LeaveApprovalForm3 />
    </div>
  );
}
