import { useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async () => {
    try{
    const formData = new FormData();

formData.append("title", title);
formData.append("description", description);
formData.append("date", date);
formData.append("image", file); // 🔥 important

await axios.post("http://localhost:5000/add-notice", formData);
alert("Notice Added");

setTitle("");
setDescription("");
setDate("");
setFile(null);
}
    // .then(() => {
    //   alert("Notice Added ✅");
    //   setTitle("");
    //   setDescription("");
    //   setDate("");
    //   setFile("");
    // })
    catch(err){
       console.log(err);
       alert("Error")}
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <input
        type="text"
        placeholder="Title"
        className="border p-2 mb-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="border p-2 mb-2 w-full"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Date"
        className="border p-2 mb-2 w-full"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input 
      type="file"
      onChange={(e) =>
        setFile(e.target.files[0])
      }/>

      <button
        onClick={() =>{
          console.log("Clicked");handleSubmit();}}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Notice
      </button>
    </div>
  );
}


export default AdminDashboard;