/* eslint-disable no-unused-vars */
// // ***********************************************************
// import {
//   Search,
//   Mail,
//   Phone,
//   Calendar,
//   Stethoscope,
//   ArrowRight,
//   Home,
//   ArrowLeft,
// } from "lucide-react";

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api";

// export default function MedicalTips() {
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const [contactForm, setContactForm] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const [tips, setTips] = useState([]);

//   // ✅ فقط ربط الباك
//   useEffect(() => {
//     const fetchTips = async () => {
//       try {
//         const res = await API.get("/medical-tips");
//         setTips(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchTips();
//   }, []);

//   const filteredTips = tips.filter((tip) => {
//     const q = search.trim().toLowerCase();
//     if (!q) return true;

//     return (
//       tip.doctor?.name?.toLowerCase().includes(q) ||
//       tip.doctor?.specialty?.toLowerCase().includes(q) ||
//       tip.content?.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <div className="min-h-screen bg-slate-50 relative overflow-hidden">

//       {/* الخلفية كما هي */}
//       <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl" />
//       <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl" />

//       <section className="relative overflow-hidden">

//         <div className="relative max-w-6xl mx-auto px-6 py-12">

//           {/* HEADER كما هو */}
//           <div className="flex items-center justify-between mb-10">

//             <div>
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border text-blue-500 text-sm mb-4">
//                 <Stethoscope size={16} />
//                 Healthcare Center
//               </div>

//               <h1 className="text-4xl font-black text-blue-500">
//                 Medical Tips
//               </h1>

//               <p className="mt-3 text-blue-300 max-w-2xl">
//                 Trusted medical recommendations from certified healthcare professionals.
//               </p>
//             </div>

//             {/* back button بدون تغيير */}
//             <div className="fixed top-6 right-6 z-50">

//   <button
//     onClick={() => navigate("/")}
//     className="
//       group
//       relative
//       flex
//       items-center
//       justify-center
//       w-16
//       h-16
//       rounded-2xl
//       bg-white/80
//       backdrop-blur-xl
//       border
//       border-blue-100
//       shadow-2xl
//       hover:scale-110
//       hover:-translate-y-1
//       transition-all
//       duration-500
//       overflow-hidden
//     "
//   >

//     {/* Animated Gradient */}
//     <div className="
//       absolute inset-0 opacity-0 group-hover:opacity-100
//       transition-all duration-500
//       bg-gradient-to-br from-blue-400/20 via-cyan-300/20 to-blue-500/20
//     " />

//     {/* Glow */}
//     <div className="
//       absolute w-24 h-24 bg-cyan-300 rounded-full blur-3xl
//       opacity-0 group-hover:opacity-30 transition-all duration-700
//     " />

//     {/* Small status dot */}
// <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-500 animate-ping opacity-70"></div>
// <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-600"></div>

//     {/* Icon */}
//     <div className="relative z-10 flex items-center gap-1 text-blue-700 group-hover:text-cyan-600">

//       <ArrowLeft
//         size={14}
//         className="opacity-70 group-hover:-translate-x-1 transition-all duration-500"
//       />

//       <Home
//         size={30}
//         className="group-hover:rotate-12 transition-all duration-500"
//       />

//     </div>

//     {/* Tooltip */}
//     <div className="
//       absolute right-20 opacity-0 group-hover:opacity-100
//       transition-all duration-500
//       bg-blue-700 text-white text-sm px-4 py-2 rounded-xl
//       whitespace-nowrap shadow-lg
//     ">
//       Back to Home
//     </div>

//   </button>
// </div>

//           </div>

//           {/* SEARCH كما هو */}
//          <div className="
//   bg-white/10
//   backdrop-blur-2xl
//   border
//   border-white/20
//   rounded-[30px]
//   p-5
// ">

//   <div className="grid lg:grid-cols-12 gap-4 items-center">

//     {/* SEARCH */}
//     <div className="lg:col-span-8">

//       <div className="relative">

//         <Search
//           size={20}
//           className="
//             absolute left-5 top-1/2 -translate-y-1/2
//             text-cyan-800
//           "
//         />

//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search doctor, specialty or medical tip..."
//           className="
//             w-full
//             pl-14 pr-5 py-4
//             rounded-2xl
//             bg-white
//             border border-blue-400
//             outline-none
//             shadow-lg
//             focus:ring-4 focus:ring-cyan-100
//           "
//         />

//       </div>

//     </div>

//     {/* TOTAL TIPS */}
//     <div className="lg:col-span-2">

//       <div className="
//         bg-blue-100
//         border border-blue-500
//         rounded-2xl
//         p-4 text-center
//       ">
//         <p className="text-blue-500 text-sm">Medical Tips</p>
//         <h2 className="text-3xl font-bold text-blue-300">
//           {filteredTips.length}
//         </h2>
//       </div>

//     </div>

//     {/* DOCTORS */}
//     <div className="lg:col-span-2">

//       <div className="
//         bg-blue-100
//         border border-blue-500
//         rounded-2xl
//         p-4 text-center
//       ">
//         <p className="text-blue-500 text-sm">Doctors</p>
//         <h2 className="text-3xl font-bold text-blue-300">
//           {tips.length}
//         </h2>
//       </div>

//     </div>

//   </div>

// </div>

//         </div>
//       </section>

//       {/* TIPS LIST (بدون تغيير UI نهائياً) */}
//       <div className="max-w-6xl mx-auto px-6 py-10 space-y-5">

//         {filteredTips.map((tip, i) => (
//           <div key={tip.id} className="
//   group
//   opacity-0
//   animate-[fadeInUp_0.6s_ease_forwards]
//   bg-white
//   rounded-[30px]
//   border
//   border-slate-200
//   shadow-sm
//   shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-2xl
//   hover:-translate-y-1
//   transition-all
//   duration-300
//   overflow-hidden
// ">
// <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600" />
//             <div className="p-6">

//               {/* HEADER */}
//               <div className="flex items-start gap-4">

//                 {/* AVATAR + DOT (نفس الشكل) */}
//                 <div className="relative">

//                   <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
//                     {tip.doctor?.name?.charAt(0)}
//                   </div>

//                   <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white" />

//                 </div>

//                 {/* INFO */}
//                 <div className="flex-1">

//                   <div className="flex flex-wrap items-center gap-2">

//                     <h2 className="font-bold text-lg text-slate-900">
//                       Dr. {tip.doctor?.name}
//                     </h2>

//                     {/* VERIFIED (بدون تغيير) */}
//                     <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs">
//                       Verified
//                     </span>

//                     {/* SPECIALTY (بدون تغيير) */}
//                     <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs">
//                       🩺 {tip.doctor?.specialty}
//                     </span>

//                   </div>

//                   {/* CONTACT INFO */}
//                   <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">

//                     <div className="flex items-center gap-1">
//                       <Mail size={14} />
//                       {tip.doctor?.email}
//                     </div>

//                     {/* PHONE FIX فقط */}
//                     <div className="flex items-center gap-1">
//                       <Phone size={14} />
//                       {tip.doctor?.phone}
//                     </div>

//                     <div className="flex items-center gap-1">
//                       <Calendar size={14} />
//                      {new Date(tip.created_at).toLocaleDateString("en-GB")}
//                     </div>

//                   </div>

//                 </div>

//               </div>

//               {/* CONTENT (نفسه) */}
//               <div className="mt-5 bg-slate-50 rounded-2xl border border-slate-100 p-5">
//                 <p className="text-slate-700 leading-7">{tip.content}</p>
//               </div>

//               {/* BUTTONS (فقط إصلاح عملها) */}
//               <div className="mt-5 flex gap-3">

//                 <button
//                   onClick={() => setSelectedDoctor(tip.doctor)}
//                   className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md"
//                 >
//                   <Mail size={15} />
//                   Contact Doctor
//                   <ArrowRight size={14} />
//                 </button>

//                 <a
//                   href={`tel:${tip.doctor?.phone}`}
//                   className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white"
//                 >
//                   <Phone size={15} />
//                   Call Doctor
//                 </a>

//               </div>

//             </div>
//           </div>
//         ))}

//       </div>

//       {/* MODAL (بدون أي تغيير تصميم) */}
//       {selectedDoctor && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">

//           <div className="w-[650px] bg-white rounded-[32px] shadow-2xl overflow-hidden">

//             <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">
//               <h2 className="text-2xl font-bold text-white">
//                 Contact Dr. {selectedDoctor.name}
//               </h2>

//               <p className="text-blue-100 mt-1">
//                 Send your consultation request
//               </p>
//             </div>

//             <div className="p-6 space-y-4">

//               <input className="w-full border rounded-2xl px-4 py-3" placeholder="Your Full Name" />
//               <input className="w-full border rounded-2xl px-4 py-3" placeholder="Your Email" />
//               <input className="w-full border rounded-2xl px-4 py-3" placeholder="Subject" />
//               <textarea rows={5} className="w-full border rounded-2xl px-4 py-3" />

//               <div className="flex justify-end gap-3">

//                 <button onClick={() => setSelectedDoctor(null)}>
//                   Cancel
//                 </button>

//                 <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
//                   Send Request
//                 </button>

//               </div>

//             </div>

//           </div>

//         </div>
//       )}

//     </div>
//   );
// }

// ##########################################################################################3333
import {
  Search,
  Mail,
  Phone,
  Calendar,
  Stethoscope,
  ArrowRight,
  Home,
  ArrowLeft,
} from "lucide-react";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
 import emailjs from '@emailjs/browser';
export default function MedicalTips() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // الحالة الخاصة بالفورم داخل الـ Modal
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(false); // لحالة التحميل أثناء الإرسال

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await API.get("/medical-tips");
        setTips(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchTips();
  }, []);

  // دالة لتحديث قيم الحقول عند الكتابة
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  // دالة التعامل مع إرسال الطلب للباك إند


const handleSendRequest = async () => {
  if (!contactForm.name || !contactForm.email || !contactForm.message) {
    alert("Please fill in all required fields.");
    return;
  }

  setLoading(true);
  try {
    await emailjs.send(
      'service_fcnb998', 
      'template_8ng0b6n', 
      {
        to_email: selectedDoctor.email,  // مضبوطة وسليمة
        name: contactForm.name,          // غيرناها من from_name إلى name لتطابق اللوحة
        email: contactForm.email,        // غيرناها من from_email إلى email لتطابق اللوحة
        title: contactForm.subject,      // غيرناها من subject إلى title لتطابق {{title}} في العنوان
        message: contactForm.message,    // مضبوطة وسليمة
        time: new Date().toLocaleTimeString(), // أضفناها لأن اللوحة تطلب الـ {{time}}
      },
      'Pdcde4Urylg21eFK1' 
    );

    alert("Your request has been sent to the doctor's email successfully!");
    setContactForm({ name: "", email: "", subject: "", message: "" });
    setSelectedDoctor(null);
  } catch (err) {
    console.error(err);
    alert("Failed to send email.");
  } finally {
    setLoading(false);
  }
};

  const filteredTips = tips.filter((tip) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;

    return (
      tip.doctor?.name?.toLowerCase().includes(q) ||
      tip.doctor?.specialty?.toLowerCase().includes(q) ||
      tip.content?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl" />

      <section className="relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border text-blue-500 text-sm mb-4">
                <Stethoscope size={16} />
                Healthcare Center
              </div>
              <h1 className="text-4xl font-black text-blue-500">
                Medical Tips
              </h1>
              <p className="mt-3 text-blue-300 max-w-2xl">
                Trusted medical recommendations from certified healthcare
                professionals.
              </p>
            </div>

            <div className="fixed top-6 right-6 z-50">
              <button
                onClick={() => navigate("/")}
                className="group relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-xl border border-blue-100 shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br from-blue-400/20 via-cyan-300/20 to-blue-500/20" />
                <div className="absolute w-24 h-24 bg-cyan-300 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-all duration-700" />
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-500 animate-ping opacity-70"></div>
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-600"></div>
                <div className="relative z-10 flex items-center gap-1 text-blue-700 group-hover:text-cyan-600">
                  <ArrowLeft
                    size={14}
                    className="opacity-70 group-hover:-translate-x-1 transition-all duration-500"
                  />
                  <Home
                    size={30}
                    className="group-hover:rotate-12 transition-all duration-500"
                  />
                </div>
                <div className="absolute right-20 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-blue-700 text-white text-sm px-4 py-2 rounded-xl whitespace-nowrap shadow-lg">
                  Back to Home
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[30px] p-5">
            <div className="grid lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-8">
                <div className="relative">
                  <Search
                    size={20}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-800"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search doctor, specialty or medical tip..."
                    className="w-full pl-14 pr-5 py-4 rounded-2xl bg-white border border-blue-400 outline-none shadow-lg focus:ring-4 focus:ring-cyan-100"
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-blue-100 border border-blue-500 rounded-2xl p-4 text-center">
                  <p className="text-blue-500 text-sm">Medical Tips</p>
                  <h2 className="text-3xl font-bold text-blue-300">
                    {filteredTips.length}
                  </h2>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-blue-100 border border-blue-500 rounded-2xl p-4 text-center">
                  <p className="text-blue-500 text-sm">Doctors</p>
                  <h2 className="text-3xl font-bold text-blue-300">
                    {tips.length}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-5">
       
        {filteredTips.map((tip, i) => (
          <div
            key={tip.id}
            className="group opacity-0 animate-[fadeInUp_0.6s_ease_forwards] bg-white rounded-[30px] border border-slate-200 shadow-sm shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600" />
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                    {tip.doctor?.name?.charAt(0)}
                  </div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-lg text-slate-900">
                      Dr. {tip.doctor?.name}
                    </h2>
                    <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                      Verified
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs">
                      🩺 {tip.doctor?.specialty}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Mail size={14} />
                      {tip.doctor?.email}
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone size={14} />
                      {tip.doctor?.phone}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(tip.created_at).toLocaleDateString("en-GB")}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 bg-slate-50 rounded-2xl border border-slate-100 p-5">
                <p className="text-slate-700 leading-7">{tip.content}</p>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => setSelectedDoctor(tip.doctor)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md hover:opacity-90 transition"
                >
                  <Mail size={15} />
                  Contact Doctor
                  <ArrowRight size={14} />
                </button>

                <a
                  href={`tel:${tip.doctor?.phone}`}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                >
                  <Phone size={15} />
                  Call Doctor
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* الـ MODAL بعد ربطه بالبيانات والـ Submit */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <div className="w-[650px] bg-white rounded-[32px] shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease]">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">
              <h2 className="text-2xl font-bold text-white">
                Contact Dr. {selectedDoctor.name}
              </h2>
              <p className="text-blue-100 mt-1">
                Send your consultation request
              </p>
            </div>

            <div className="p-6 space-y-4">
              <input
                name="name"
                value={contactForm.name}
                onChange={handleInputChange}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition"
                placeholder="Your Full Name"
                required
              />
              <input
                name="email"
                type="email"
                value={contactForm.email}
                onChange={handleInputChange}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition"
                placeholder="Your Email"
                required
              />
              <input
                name="subject"
                value={contactForm.subject}
                onChange={handleInputChange}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition"
                placeholder="Subject"
              />
              <textarea
                name="message"
                value={contactForm.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition"
                placeholder="Write your message here..."
                required
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDoctor(null);
                    setContactForm({
                      name: "",
                      email: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="px-5 py-3 rounded-2xl text-slate-500 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSendRequest}
                  disabled={loading}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Request"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
