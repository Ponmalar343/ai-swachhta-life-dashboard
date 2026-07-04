import { useState } from "react";
import ViewComplaint from "./ViewComplaint";
import EditComplaint from "./EditComplaint";

function ComplaintTable({ complaints, fetchComplaints }) {
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [editComplaint, setEditComplaint] = useState(null);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/complaints/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        alert("Complaint Deleted Successfully!");
        fetchComplaints();
      } else {
        alert("Delete Failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-4">ID</th>
              <th>Category</th>
              <th>Area</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.id}</td>
                <td>{item.category}</td>
                <td>{item.area}</td>
                <td>{item.status}</td>
                <td>{item.priority}</td>
                <td>{item.date}</td>

                <td>
                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  >
                    View
                  </button>

                  <button
                    onClick={() => setEditComplaint(item)}
                    className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Popup */}
      {selectedComplaint && (
        <ViewComplaint
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
        />
      )}

      {/* Edit Popup */}
      {editComplaint && (
        <EditComplaint
          complaint={editComplaint}
          onClose={() => setEditComplaint(null)}
          onSuccess={fetchComplaints}
        />
      )}
    </>
  );
}

export default ComplaintTable;