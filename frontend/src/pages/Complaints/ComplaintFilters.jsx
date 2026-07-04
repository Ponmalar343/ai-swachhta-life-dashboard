function ComplaintFilters({
  status,
  priority,
  category,
  setStatus,
  setPriority,
  setCategory,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Status */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option>All Status</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        {/* Priority */}
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option>Priority</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        {/* Waste Type */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option>Waste Type</option>
          <option>Plastic</option>
          <option>Organic</option>
          <option>E-Waste</option>
          <option>Medical</option>
        </select>

      </div>

    </div>
  );
}

export default ComplaintFilters;