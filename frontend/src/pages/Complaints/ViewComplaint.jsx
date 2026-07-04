function ViewComplaint({ complaint, onClose }) {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-[500px] p-6">

        <h2 className="text-2xl font-bold mb-6">
          Complaint Details
        </h2>

        <div className="space-y-3">

          <p><strong>ID:</strong> {complaint.id}</p>

          <p><strong>Category:</strong> {complaint.category}</p>

          <p><strong>Area:</strong> {complaint.area}</p>

          <p><strong>Status:</strong> {complaint.status}</p>

          <p><strong>Priority:</strong> {complaint.priority}</p>

          <p><strong>Date:</strong> {complaint.date}</p>

        </div>

        <div className="flex justify-end mt-6">

          <button
            onClick={onClose}
            className="bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}

export default ViewComplaint;