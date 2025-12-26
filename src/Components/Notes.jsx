import React, { useState } from "react";
const Notes = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const SubmitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    setTitle("");

    setDetails("");
    // Add logic to handle note submission
  };

  return (
    <div className="min-h-screen bg-zinc-600 text-white flex flex-col md:flex-row items-start justify-center p-4 sm:p-6 md:p-10 gap-6">
      {/* Add Note Section */}
      <form
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
        className="w-full md:w-1/2 border-none rounded-lg shadow-lg p-4 sm:p-6"
      >
        <h2 className="font-bold text-2xl sm:text-3xl mb-4">Add Note</h2>

        <input
          type="text"
          placeholder="Enter your note heading"
          className="w-full text-lg sm:text-xl  font-semibold rounded-md bg-zinc-500 text-black p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          placeholder="Enter your notes here"
          className="w-full h-40 text-base sm:text-lg rounded-md bg-zinc-500 text-black p-3 mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="w-full sm:w-auto bg-blue-500 hover:bg-blue-700 scale-95 text-white font-bold py-2 px-6 rounded transition-colors">
          Add Note
        </button>
      </form>

      {/* Recent Notes Section */}
      <div className="lg:w-1/2 lg:border-l-2 p-10 ">
        <h1 className="font-bold text-4xl">Recent Notes</h1>
        <div className="flex flex-wrap items-start gap-5 mt-6 h-full overflow-y-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 w-40 bg-cover rounded-xl text-black p-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH2jD4jHXqii8nhc6QYUx7CM23J4mLa4ssYw&s')]"
              >
                <h3 className="font-bold text-xl leading-tight">
                  {elem.title}
                </h3>
                <p className=" mt-4 leading-tight font-medium text-gray-600">
                  {elem.details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Notes;
