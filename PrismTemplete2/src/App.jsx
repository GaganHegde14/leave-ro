import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardView from "./components/DashboardView";
import LeaveReportView from "./components/LeaveReportView";
import LeaveReportPage2 from "./components/LeaveReportPage2";
import LeaveReportPage3 from "./components/LeaveReportPage3";
import LeaveReportPage4 from "./components/LeaveReportPage4";
import LeaveReportPage5 from "./components/LeaveReportPage5";
import LeaveReportPage6 from "./components/LeaveReportPage6";
import LeaveReportPage7 from "./components/LeaveReportPage7";
import LeaveReportPage8 from "./components/LeaveReportPage8";
import LeaveReportPage9 from "./components/LeaveReportPage9";
import LeaveReportPage10 from "./components/LeaveReportPage10";
import LeaveReportPage11 from "./components/LeaveReportPage11";
import LeaveReportPage12 from "./components/LeaveReportPage12";
import LeaveReportPage13 from "./components/LeaveReportPage13";
import LeaveReportPage14 from "./components/LeaveReportPage14";
import LeaveReportPage15 from "./components/LeaveReportPage15";
import "./index.css";

import PaternityLeave from "./components/PaternityLeave.jsx";
import ApplyLeave from "./components/ApplyLeave.jsx";
import CancelLeave from "./components/CancelLeave.jsx";

import Navbar from "./components/Navbar.jsx";
import Avatars from "./components/Avatars.jsx";

import Workflow1Page from "./pages/Workflow1/index.jsx";
import Workflow2Page from "./pages/Workflow2/index.jsx";
import Workflow3Page from "./pages/Workflow3/index.jsx";
import Workflow4Page from "./pages/Workflow4/index.jsx";

const Page = ({ initialLeaveType }) => {
  return (
    <>
      <Navbar />
      <Avatars initialLeaveType={initialLeaveType} />
    </>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Routes that use the constrained .app container */}
        <Route
          path="/"
          element={
            <div className="app">
              <DashboardView />
            </div>
          }
        />
        <Route
          path="/1"
          element={
            <div className="app">
              <LeaveReportView />
            </div>
          }
        />
        <Route
          path="/2"
          element={
            <div className="app">
              <LeaveReportPage2 />
            </div>
          }
        />
        <Route
          path="/3"
          element={
            <div className="app">
              <LeaveReportPage3 />
            </div>
          }
        />
        <Route
          path="/4"
          element={
            <div className="app">
              <LeaveReportPage4 />
            </div>
          }
        />
        <Route
          path="/5"
          element={
            <div className="app">
              <LeaveReportPage5 />
            </div>
          }
        />
        <Route
          path="/6"
          element={
            <div className="app">
              <LeaveReportPage6 />
            </div>
          }
        />
        <Route
          path="/7"
          element={
            <div className="app">
              <LeaveReportPage7 />
            </div>
          }
        />
        <Route
          path="/8"
          element={
            <div className="app">
              <LeaveReportPage8 />
            </div>
          }
        />
        <Route
          path="/9"
          element={
            <div className="app">
              <LeaveReportPage9 />
            </div>
          }
        />
        <Route
          path="/10"
          element={
            <div className="app">
              <LeaveReportPage10 />
            </div>
          }
        />
        <Route
          path="/11"
          element={
            <div className="app">
              <LeaveReportPage11 />
            </div>
          }
        />
        <Route
          path="/12"
          element={
            <div className="app">
              <LeaveReportPage12 />
            </div>
          }
        />
        <Route
          path="/13"
          element={
            <div className="app">
              <LeaveReportPage13 />
            </div>
          }
        />
        <Route
          path="/14"
          element={
            <div className="app">
              <LeaveReportPage14 />
            </div>
          }
        />
        <Route
          path="/15"
          element={
            <div className="app">
              <LeaveReportPage15 />
            </div>
          }
        />
        <Route
          path="/CancelLeave"
          element={
            <div className="app">
              <CancelLeave />
            </div>
          }
        />
        <Route
          path="/ApplyLeave"
          element={
            <div className="app">
              <ApplyLeave />
            </div>
          }
        />
        <Route
          path="/PaternityLeave"
          element={
            <div className="app">
              <PaternityLeave />
            </div>
          }
        />

        <Route
          path="/outofoffice"
          element={
            <div className="app">
              <Page initialLeaveType="out-of-office" />
            </div>
          }
        />
        <Route
          path="/leave/long-service"
          element={
            <div className="app">
              <Page initialLeaveType="long-service-leave" />
            </div>
          }
        />
        <Route
          path="/leave/compassionate"
          element={
            <div className="app">
              <Page initialLeaveType="compassionate-bereavement" />
            </div>
          }
        />
        <Route
          path="/leave/restricted-flexi"
          element={
            <div className="app">
              <Page initialLeaveType="restricted-flexi-holiday" />
            </div>
          }
        />
        <Route
          path="/leave/comp-off"
          element={
            <div className="app">
              <Page initialLeaveType="comp-off" />
            </div>
          }
        />

        {/* Full-width workflow routes without .app container */}
        <Route
          path="/MedicalLeaveManagerApproval"
          element={<Workflow1Page />}
        />
        <Route path="/MedicalLeaveHRApproval" element={<Workflow2Page />} />
        <Route path="/MaternityLeaveHRApproval" element={<Workflow3Page />} />
        <Route
          path="/MaternityLeaveManagerApproval"
          element={<Workflow4Page />}
        />
      </Routes>
    </Router>
  );
}
