// import { useState } from "react";

// const ResumeInput = ({ onSetResume }) => {
//   const [resumeId, setResumeId] = useState("");

//   const handleSubmit = () => {
//     if (!resumeId) return;
//     onSetResume(resumeId);
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
//       <h2 className="text-lg font-semibold mb-4">Resume Input</h2>
//       <div className="flex gap-4">
//         <input
//           type="number"
//           placeholder="Enter Resume ID"
//           className="border p-2 rounded w-full"
//           value={resumeId}
//           onChange={(e) => setResumeId(e.target.value)}
//         />
//         <button
//           onClick={handleSubmit}
//           className="bg-black text-white px-4 py-2 rounded"
//         >
//           Load
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ResumeInput;