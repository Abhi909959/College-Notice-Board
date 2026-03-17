import { useState } from "react";

const AdminDashboard = () => {

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const [notices, setNotices] = useState([
    { id: 1, title: "Exam Schedule", date: "10 March 2026" },
    { id: 2, title: "Holiday Notice", date: "12 March 2026" }
  ]);

  const addNotice = () => {
    if (title === "" || date === "") return;

    const newNotice = {
      id: notices.length + 1,
      title,
      date
    };

    setNotices([...notices, newNotice]);

    setTitle("");
    setDate("");
  };

  const deleteNotice = (id) => {
    setNotices(notices.filter((notice) => notice.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* Add Notice Form */}

      <div className="bg-white shadow p-6 rounded mb-10">

        <h2 className="text-xl font-semibold mb-4">
          Add New Notice
        </h2>

        <input
          type="text"
          placeholder="Notice Title"
          className="border p-2 w-full mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Date"
          className="border p-2 w-full mb-4"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button
          onClick={addNotice}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Notice
        </button>

      </div>

      {/* Notice Table */}

      <table className="w-full border">

        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Title</th>
            <th className="p-3">Date</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>

          {notices.map((notice) => (
            <tr key={notice.id} className="text-center border-t">

              <td className="p-3">{notice.id}</td>
              <td className="p-3">{notice.title}</td>
              <td className="p-3">{notice.date}</td>

              <td className="p-3">

                <button className="bg-yellow-400 px-3 py-1 mr-2 rounded">
                  Edit
                </button>

                <button
                  onClick={() => deleteNotice(notice.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default AdminDashboard;