import NoticeCard from "../components/NoticeCard";

const Home = () => {
  return (
    <div>

      {/* Hero Section */}

      <div className="bg-blue-600 text-white text-center py-24">

        <h1 className="text-5xl font-bold">
          College Notice Board
        </h1>

        <p className="mt-4 text-lg">
          Stay updated with the latest college announcements
        </p>

        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
          View Notices
        </button>

      </div>

      {/* Latest Notices */}

      <div className="max-w-7xl mx-auto p-10">

        <h2 className="text-3xl font-bold mb-6">
          Latest Notices
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <NoticeCard
            title="Exam Schedule Released"
            date="10 March 2026"
          />

          <NoticeCard
            title="Annual Function Notice"
            date="15 March 2026"
          />

          <NoticeCard
            title="Holiday Announcement"
            date="20 March 2026"
          />

        </div>

      </div>

      {/* Important Notices */}

      <div className="bg-gray-100 py-12">

        <div className="max-w-7xl mx-auto px-10">

          <h2 className="text-3xl font-bold mb-6">
            Important Notices
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <NoticeCard
              title="Mid Semester Exam Notice"
              date="25 March 2026"
              important={true}
            />

            <NoticeCard
              title="Scholarship Form Deadline"
              date="30 March 2026"
              important={true}
            />

            <NoticeCard
              title="Placement Drive Announcement"
              date="5 April 2026"
              important={true}
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;