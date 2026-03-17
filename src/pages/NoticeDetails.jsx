import { useParams } from "react-router-dom";

const NoticeDetails = () => {

  const { id } = useParams();

  const notices = [
    {
      id: "1",
      title: "Exam Schedule Released",
      date: "10 March 2026",
      description: "The mid semester exam schedule has been released. Students can check the timetable on the college portal."
    },
    {
      id: "2",
      title: "Holiday Announcement",
      date: "12 March 2026",
      description: "College will remain closed on the occasion of Holi festival."
    },
  ];

  const notice = notices.find((n) => n.id === id);

  return (
    <div className="max-w-4xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-4">
        {notice?.title}
      </h1>

      <p className="text-gray-500 mb-6">
        {notice?.date}
      </p>

      <p className="text-lg">
        {notice?.description}
      </p>

    </div>
  );
};

export default NoticeDetails;