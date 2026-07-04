import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExportReports() {

  // Fetch complaints from backend
  const getComplaints = async () => {
    const res = await fetch("http://127.0.0.1:5000/complaints");
    return await res.json();
  };

  // ---------------- PDF ----------------
  const downloadPDF = async () => {
    const complaints = await getComplaints();

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Swachhta AI Complaint Report", 14, 20);

    doc.setFontSize(11);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);

    autoTable(doc, {
      startY: 40,
      head: [["ID", "Category", "Area", "Status", "Priority", "Date"]],
      body: complaints.map((c) => [
        c.id,
        c.category,
        c.area,
        c.status,
        c.priority,
        c.date,
      ]),
    });

    doc.save("Swachhta_Report.pdf");
  };

  // ---------------- Excel ----------------
  const downloadExcel = async () => {
    const complaints = await getComplaints();

    const worksheet = XLSX.utils.json_to_sheet(complaints);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Complaints"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    saveAs(file, "Swachhta_Report.xlsx");
  };

  // ---------------- CSV ----------------
  const downloadCSV = async () => {
    const complaints = await getComplaints();

    const worksheet = XLSX.utils.json_to_sheet(complaints);

    const csv = XLSX.utils.sheet_to_csv(worksheet);

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "Swachhta_Report.csv");
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">
        Export Reports
      </h2>

      <div className="flex flex-wrap gap-4">

        <button
          onClick={downloadPDF}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
        >
          Download PDF
        </button>

        <button
          onClick={downloadExcel}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
        >
          Download Excel
        </button>

        <button
          onClick={downloadCSV}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          Download CSV
        </button>

      </div>

    </div>
  );
}

export default ExportReports;