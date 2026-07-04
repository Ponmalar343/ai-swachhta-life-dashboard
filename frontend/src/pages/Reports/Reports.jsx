import ReportStats from "./ReportStats";
import ReportCharts from "./ReportCharts";
import ReportTable from "./ReportTable";
import ExportReports from "./ExportReports";
import AIReportSummary from "./AIReportSummary";

function Reports() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Reports Dashboard
        </h1>

        <p className="text-gray-500">
          Generate and analyze Swachhta & LiFE reports
        </p>
      </div>

      <ReportStats />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ReportCharts />
        <AIReportSummary />
      </div>

      <ExportReports />

      <ReportTable />

    </div>
  );
}

export default Reports;