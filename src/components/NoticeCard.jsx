import { Link } from "react-router-dom";

const NoticeCard = ({ id, title, date, important }) => {
  return (
    <div className="bg-white shadow-lg p-6 rounded-xl relative">

      {important && (
        <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          Important
        </span>
      )}

      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-gray-500">{date}</p>

      <Link to={`/notice/${id}`}>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Read More
        </button>
      </Link>

    </div>
  );
};

export default NoticeCard;