// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Plus, Trash2, Edit3, Loader2, X } from "lucide-react";

// export default function DoctorTips() {
//   const [tips, setTips] = useState([]);
//   const [content, setContent] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);

//   const token = localStorage.getItem("token");

//   // ================= FETCH TIPS =================
//   const fetchTips = async () => {
//     try {
//       setFetching(true);

//       const res = await axios.get(
//         "http://127.0.0.1:8000/api/doctor/tips",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setTips(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setFetching(false);
//     }
//   };

//   useEffect(() => {
//     fetchTips();
//   }, []);

//   // ================= ADD / UPDATE =================
//   const handleSubmit = async () => {
//     if (!content.trim()) return;

//     try {
//       setLoading(true);

//       if (editId) {
//         // UPDATE
//         await axios.put(
//           `http://127.0.0.1:8000/api/doctor/tips/${editId}`,
//           { content },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//       } else {
//         // CREATE
//         await axios.post(
//           "http://127.0.0.1:8000/api/doctor/tips",
//           { content },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//       }

//       setContent("");
//       setEditId(null);
//       fetchTips();
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= EDIT =================
//   const handleEdit = (tip) => {
//     setContent(tip.content);
//     setEditId(tip.id);
//   };

//   // ================= DELETE =================
//   const handleDelete = async (id) => {
//     try {
//       const confirm = window.confirm("Are you sure you want to delete this tip?");
//       if (!confirm) return;

//       await axios.delete(
//         `http://127.0.0.1:8000/api/doctor/tips/${id}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       fetchTips();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//     <div className="p-8 max-w-5xl mx-auto">

//       {/* HEADER */}
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-sky-700">
//           Your Medical Tips
//         </h1>
//         <p className="text-slate-500 mt-1">
//           Manage your medical advice for patients
//         </p>
//       </div>

//       {/* CREATE / EDIT BOX */}
//       <div className="bg-white p-6 rounded-2xl shadow mb-8 border border-slate-100">

//         <textarea
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           rows={4}
//           placeholder="Write a medical tip..."
//           className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-sky-300"
//         />

//         <div className="flex gap-3 mt-4">

//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="
//               flex items-center gap-2
//               bg-gradient-to-r from-sky-500 to-cyan-500
//               text-white px-6 py-3 rounded-xl
//               hover:scale-[1.02] transition
//             "
//           >
//             {loading ? (
//               <Loader2 className="animate-spin" size={16} />
//             ) : (
//               <Plus size={16} />
//             )}

//             {editId ? "Update Tip" : "Add Tip"}
//           </button>

//           {editId && (
//             <button
//               onClick={() => {
//                 setEditId(null);
//                 setContent("");
//               }}
//               className="flex items-center gap-2 px-4 py-3 rounded-xl border"
//             >
//               <X size={16} />
//               Cancel
//             </button>
//           )}

//         </div>
//       </div>

//       {/* LIST */}
//       <div className="space-y-4">

//         {fetching ? (
//           <div className="flex justify-center py-10">
//             <Loader2 className="animate-spin text-sky-500" size={24} />
//           </div>
//         ) : tips.length === 0 ? (
//           <p className="text-center text-slate-500">
//             No medical tips yet.
//           </p>
//         ) : (
//           tips.map((tip) => (
//             <div
//               key={tip.id}
//               className="bg-white p-5 rounded-2xl shadow flex justify-between items-start border border-slate-100"
//             >

//               <p className="text-slate-700 whitespace-pre-line">
//                 {tip.content}
//               </p>

//               <div className="flex gap-3 ml-4">

//                 <button
//                   onClick={() => handleEdit(tip)}
//                   className="text-blue-500 hover:scale-110 transition"
//                 >
//                   <Edit3 size={18} />
//                 </button>

//                 <button
//                   onClick={() => handleDelete(tip.id)}
//                   className="text-red-500 hover:scale-110 transition"
//                 >
//                   <Trash2 size={18} />
//                 </button>

//               </div>

//             </div>
//           ))
//         )}

//       </div>
//     </div>
//   );
// }


// *******************************************************************
import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Trash2, Edit3, Loader2, X, Sparkles, FileText, CheckCircle, AlertTriangle } from "lucide-react";

export default function DoctorTips() {
  const [tips, setTips] = useState([]);
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // State جديدة مخصصة لصندوق الحذف المميز بدون التأثير على المنطق القديم
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const token = localStorage.getItem("token");

  // ================= FETCH TIPS =================
  const fetchTips = async () => {
    try {
      setFetching(true);

      const res = await axios.get(
        "http://127.0.0.1:8000/api/doctor/tips",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTips(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTips();
  }, []);

  // ================= ADD / UPDATE =================
  const handleSubmit = async () => {
    if (!content.trim()) return;

    try {
      setLoading(true);

      if (editId) {
        // UPDATE
        await axios.put(
          `http://127.0.0.1:8000/api/doctor/tips/${editId}`,
          { content },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      } else {
        // CREATE
        await axios.post(
          "http://127.0.0.1:8000/api/doctor/tips",
          { content },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      setContent("");
      setEditId(null);
      fetchTips();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= EDIT =================
  const handleEdit = (tip) => {
    setContent(tip.content);
    setEditId(tip.id);
  };

  // ================= CONFIRM DELETE (The actual backend call) =================
  const executeDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/doctor/tips/${deleteTargetId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setDeleteTargetId(null); // إغلاق المودال بعد الحذف
      fetchTips();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-sky-50/30 p-6 md:p-12 font-sans selection:bg-sky-500/10 relative">
      
      {/* CUSTOM LUXURY DELETE MODAL */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop Blur Layer */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setDeleteTargetId(null)} 
          />
          
          {/* Modal Container */}
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-100 relative z-10 scale-95 animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2 text-rose-600">
                <div className="p-2 bg-rose-50 rounded-xl">
                  <AlertTriangle size={20} className="animate-bounce" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Confirm Action</h3>
              </div>
              <button 
                onClick={() => setDeleteTargetId(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Are you sure you want to permanently delete this medical tip? This action is immediate and cannot be undone.
            </p>
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 hover:text-slate-800 transition-all"
              >
                No, Keep it
              </button>
              <button
                onClick={executeDelete}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-sm font-medium shadow-lg shadow-rose-600/15 active:scale-[0.98] transition-all"
              >
                Yes, Delete Tip
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="relative mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200/60 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 bg-sky-500/10 rounded-xl text-sky-600 block">
                <Sparkles size={20} className="animate-pulse" />
              </span>
              <span className="text-xs font-semibold text-sky-600 tracking-wider uppercase">Doctor Dashboard</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-700 bg-gradient-to-r from-blue-700 via-sky-900 to-blue-600 bg-clip-text text-transparent">
              Medical Tips Management
            </h1>
            <p className="text-slate-500 text-sm md:text-base mt-1">
              Publish, refine, and manage high-impact health advice for your global patient network.
            </p>
          </div>
          
          {/* STATS BADGE */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl px-5 py-3 flex items-center gap-4">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Tips</p>
              <p className="text-2xl font-bold text-slate-800">{fetching ? "..." : tips.length}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl text-slate-500">
              <FileText size={20} />
            </div>
          </div>
        </div>

        {/* MAIN GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: CREATE / EDIT BOX */}
          <div className="lg:col-span-5 sticky top-6">
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl shadow-slate-100/50 border border-slate-200/80 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/40">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${editId ? 'bg-amber-500 animate-pulse' : 'bg-sky-500'}`} />
                  {editId ? "Modify Medical Tip" : "Compose New Tip"}
                </h2>
                {editId && (
                  <span className="text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full font-medium border border-amber-200/60">
                    Editing Mode
                  </span>
                )}
              </div>

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                placeholder="Ex: Ensure you drink at least 3 liters of water daily to maintain optimal kidney functionality and cognitive performance..."
                className="w-full border border-slate-200/80 rounded-xl p-4 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all duration-200 bg-slate-50/50 focus:bg-white resize-none text-sm leading-relaxed"
              />

              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={handleSubmit}
                  disabled={loading || !content.trim()}
                  className={`
                    w-full flex items-center justify-center gap-2
                    font-medium text-sm text-white px-6 py-3.5 rounded-xl
                    transition-all duration-200 shadow-lg active:scale-[0.98]
                    ${!content.trim() 
                      ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                      : editId 
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-amber-500/20' 
                        : 'bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 shadow-sky-600/20'}
                  `}
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={16} />
                  ) : editId ? (
                    <CheckCircle size={16} />
                  ) : (
                    <Plus size={16} />
                  )}
                  {editId ? "Update Information" : "Publish Tip"}
                </button>

                {editId && (
                  <button
                    onClick={() => {
                      setEditId(null);
                      setContent("");
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 text-slate-600 font-medium text-sm hover:bg-slate-50 hover:text-slate-800 transition duration-150"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: LIST OF TIPS */}
          <div className="lg:col-span-7 space-y-4">
            
            {fetching ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <Loader2 className="animate-spin text-sky-600 mb-3" size={32} />
                <p className="text-slate-400 text-sm font-medium">Loading live database records...</p>
              </div>
            ) : tips.length === 0 ? (
              <div className="text-center py-16 px-4 bg-white/60 border border-dashed border-slate-300 rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <FileText size={22} />
                </div>
                <h3 className="text-slate-700 font-semibold text-base">No Tips Published Yet</h3>
                <p className="text-slate-400 text-xs mt-1 max-w-xs mx-auto">
                  Your medical directory is currently empty. Use the form to broadcast your first advice card.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2 custom-scrollbar">
                {tips.map((tip) => (
                  <div
                    key={tip.id}
                    className="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md border border-slate-200/60 flex justify-between items-start gap-4 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {/* TIP CONTENT */}
                    <div className="flex gap-4 items-start flex-1">
                      <div className="w-1.5 h-12 rounded-full bg-gradient-to-b from-sky-400 to-cyan-500 shrink-0 mt-1" />
                      <p className="text-slate-700 font-normal text-sm md:text-base leading-relaxed whitespace-pre-line pt-0.5">
                        {tip.content}
                      </p>
                    </div>

                    {/* CONTROL BUTTONS */}
                    <div className="flex gap-1.5 p-1 bg-slate-50 rounded-xl border border-slate-100/80 opacity-90 group-hover:opacity-100 shrink-0 transition-opacity">
                      <button
                        onClick={() => handleEdit(tip)}
                        title="Edit entry"
                        className="p-2 text-slate-500 hover:text-sky-600 hover:bg-white rounded-lg transition-all duration-150"
                      >
                        <Edit3 size={16} />
                      </button>

                      <button
                        onClick={() => setDeleteTargetId(tip.id)} // تفعيل نافذة التأكيد المخصصة الجديدة
                        title="Delete entry"
                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-white rounded-lg transition-all duration-150"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}