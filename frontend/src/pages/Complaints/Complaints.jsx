import { useEffect, useState } from "react";

import ComplaintStats from "./ComplaintStats";
import ComplaintSearch from "./ComplaintSearch";
import ComplaintFilters from "./ComplaintFilters";
import ComplaintTable from "./ComplaintTable";
import AIRecommendation from "./AIRecommendation";
import AddComplaint from "./AddComplaint";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const [status, setStatus] = useState("All Status");
  const [priority, setPriority] = useState("Priority");
  const [category, setCategory] = useState("Waste Type");

  const [showAddModal, setShowAddModal] = useState(false);

  const fetchComplaints = () => {
    let url = "http://127.0.0.1:5000/complaints?";

    if (status !== "All Status") {
      url += `status=${status}&`;
    }

    if (priority !== "Priority") {
      url += `priority=${priority}&`;
    }

    if (category !== "Waste Type") {
      url += `category=${category}&`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchComplaints();
  }, [status, priority, category]);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Complaint Management
          </h1>

          <p className="text-gray-500">
            Monitor and manage public complaints efficiently
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg shadow"
        >
          + New Complaint
        </button>

      </div>

      <ComplaintStats />

      <ComplaintSearch />

      <ComplaintFilters
        status={status}
        priority={priority}
        category={category}
        setStatus={setStatus}
        setPriority={setPriority}
        setCategory={setCategory}
      />

      <ComplaintTable
        complaints={complaints}
        fetchComplaints={fetchComplaints}
      />

      <AIRecommendation />

      {showAddModal && (
        <AddComplaint
          onClose={() => setShowAddModal(false)}
          onSuccess={fetchComplaints}
        />
      )}

    </div>
  );
}

export default Complaints;