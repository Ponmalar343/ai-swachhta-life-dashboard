function ComplaintSearch() {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <input
        type="text"
        placeholder="Search by Complaint ID, Area or Citizen..."
        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
      />

    </div>
  );
}

export default ComplaintSearch;