import { useState } from "react";
import NoticeCard from "../components/NoticeCard";

const Notices = () => {

  const notices = [
    { id: 1, title: "Exam Schedule Released", date: "10 March 2026" },
    { id: 2, title: "Holiday Announcement", date: "12 March 2026" },
    { id: 3, title: "Annual Function Notice", date: "15 March 2026" },
    { id: 4, title: "Placement Drive", date: "18 March 2026" },
    { id: 5, title: "Scholarship Form", date: "20 March 2026" },
  ];

  const [search, setSearch] = useState("");

  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-6">
        All Notices
      </h1>

      {/* Search Bar */}

      <input
        type="text"
        placeholder="Search Notice..."
        className="border p-3 w-full mb-6 rounded"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Notice Grid */}

      <div className="grid md:grid-cols-3 gap-6">

        {filteredNotices.map((notice) => (
          <NoticeCard
            key={notice.id}
            title={notice.title}
            date={notice.date}
          />
        ))}

      </div>

    </div>
  );
};

export default Notices;