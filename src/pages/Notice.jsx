import { useEffect, useState } from "react";
import axios from "axios";
import StudentAuth from "./StudentAuth";


// const user = JSON.parse(localStorage.getItem("student"));

// if(!user){
//   window.location.href ="/login";
// }
// import NoticeCard from "../components/NoticeCard";

// const Notices = () => {

//   const notices = [
//     { id: 1, title: "Exam Schedule Released", date: "10 March 2026" },
//     { id: 2, title: "Holiday Announcement", date: "12 March 2026" },
//     { id: 3, title: "Annual Function Notice", date: "15 March 2026" },
//     { id: 4, title: "Placement Drive", date: "18 March 2026" },
//     { id: 5, title: "Scholarship Form", date: "20 March 2026" },
//   ];

//   const [search, setSearch] = useState("");

//   const filteredNotices = notices.filter((notice) =>
//     notice.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="max-w-7xl mx-auto p-10">

//       <h1 className="text-3xl font-bold mb-6">
//         All Notices
//       </h1>

//       {/* Search Bar */}

//       <input
//         type="text"
//         placeholder="Search Notice..."
//         className="border p-3 w-full mb-6 rounded"
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       {/* Notice Grid */}

//       <div className="grid md:grid-cols-3 gap-6">

//         {filteredNotices.map((notice) => (
//           <NoticeCard
//             key={notice.id}
//             title={notice.title}
//             date={notice.date}
//           />
//         ))}

//       </div>

//     </div>
//   );
// };


function Notice(){
  const [notices, setNotice] = useState([]);
  const student = localStorage.getItem("student")

  // {notices.map((n) => (
  // <div key={n.id} className="bg-white shadow p-4 mb-3">
    
  //   <img
  //     src={`http://localhost:5000/uploads/${n.image}`}
  //     className="w-full h-40 object-cover mb-2"
  //   />

  //   <h2>{n.title}</h2>
  //   <p>{n.description}</p>
  //   <p>{n.date}</p>

  // </div>
// ))}

  useEffect(()  =>{
    if(student){
    axios.get("http://localhost:5000/notices")
    .then(res => setNotice(res.data))
    .catch(err => console.log(err));}
  }, [student]);

  if(!student) {
    return <StudentAuth/>
  }
  return(
    
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">All Notices</h1>

      {notices.map((n )=>(
        <div key={n.id} className="bg-white shadow p-4 mb-3 rounded">
          <img src={`http://localhost:5000/uploads/${n.image}`}
          className="w-full h-40 object-cover mb-2"/>
          <h2 className="font-bold">{n.title}</h2>
          <p>{n.description}</p>
          <p className="text-sm text-gray-500" >{n.date}</p>
          </div>
          // {student ? (
          //   <div> </div>
          // ): (
          //   <StudentAuth/>
          // )}
      ))}
          {/* {student ? (
            <div> </div>
          ): (
            <StudentAuth/>
          )} */}
    </div>

        );

}

export default Notice;