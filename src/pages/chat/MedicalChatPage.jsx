/* eslint-disable no-undef */
/* eslint-disable react-hooks/set-state-in-effect */
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import echo from "../../echo";
// import EmojiPicker from "emoji-picker-react";

// const API_BASE = "http://127.0.0.1:8000/api";

// export default function MedicalChatPage() {
//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] =
//     useState(null);

//   const [messages, setMessages] = useState([]);
//   const [messageText, setMessageText] = useState("");

//   const [currentUser, setCurrentUser] = useState(null);

//   const [loadingMessages, setLoadingMessages] =
//     useState(false);

//   const [sending, setSending] = useState(false);

//   const [search, setSearch] = useState("");

//   const [showEmojiPicker, setShowEmojiPicker] =
//     useState(false);

//   const messagesRef = useRef(null);

//   const token = localStorage.getItem("token");
// const [file, setFile] = useState(null);
  
// const [previewImage, setPreviewImage] = useState(null);
// const [zoom, setZoom] = useState(1);
// const [position, setPosition] = useState({ x: 0, y: 0 });
// const isDragging = useRef(false);
// const startPos = useRef({ x: 0, y: 0 });


// const [editingMessage, setEditingMessage] = useState(null);
// const [editText, setEditText] = useState("");
//   // =========================================================
//   // AUTH HEADERS
//   // =========================================================
//   const authHeaders = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };


// const openPreview = (img) => {
//   setPreviewImage(img);
//   setZoom(1);
//   setPosition({ x: 0, y: 0 });
// };


// // eslint-disable-next-line no-unused-vars
// const updateMessage = async () => {
//   try {
//     const res = await axios.patch(
//       `${API_BASE}/messages/${editingMessage.id}`,
//       { body: editText },
//       authHeaders
//     );

//     setMessages((prev) =>
//       prev.map((m) =>
//         m.id === editingMessage.id ? res.data.data : m
//       )
//     );

//     setEditingMessage(null);
//     setEditText("");
//   } catch (err) {
//     console.error(err);
//   }
// };
//   // =========================================================
//   // AUTO SCROLL
//   // =========================================================
//   const scrollBottom = () => {
//     if (messagesRef.current) {
//       messagesRef.current.scrollTop =
//         messagesRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollBottom();
//   }, [messages]);

//   // =========================================================
//   // CURRENT USER
//   // =========================================================
//   const fetchCurrentUser = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/me`,
//         authHeaders
//       );

//       setCurrentUser(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET CONVERSATIONS
//   // =========================================================
//   const fetchConversations = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/conversations`,
//         authHeaders
//       );

//       setConversations(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET MESSAGES
//   // =========================================================
//   const fetchMessages = async (conversationId) => {
//     try {
//       setLoadingMessages(true);

//       const res = await axios.get(
//         `${API_BASE}/conversations/${conversationId}/messages`,
//         authHeaders
//       );

//       setMessages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMessages(false);
//     }
//   };

//   // =========================================================
//   // OPEN CONVERSATION
//   // =========================================================
//   const openConversation = async (conv) => {
//     setSelectedConversation(conv);

//     await fetchMessages(conv.id);

//     try {
//       await axios.post(
//         `${API_BASE}/conversations/${conv.id}/mark-as-read`,
//         {},
//         authHeaders
//       );

//       setConversations((prev) =>
//         prev.map((c) =>
//           c.id === conv.id
//             ? { ...c, unread_count: 0 }
//             : c
//         )
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // SEND MESSAGE
//   // =========================================================
//   const sendMessage = async () => {
//   if (
//     (!messageText.trim() && !file) ||
//     !selectedConversation ||
//     sending
//   )
//     return;

//   try {
//     setSending(true);

//     const formData = new FormData();

//     if (messageText.trim()) {
//       formData.append("body", messageText);
//     }

//     if (file) {
//       formData.append("attachment", file);
//     }

//     const res = await axios.post(
//       `${API_BASE}/conversations/${selectedConversation.id}/messages`,
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );

//     const newMessage = res.data.data;

//     setMessages((prev) => [...prev, newMessage]);

//     setConversations((prev) =>
//       prev.map((conv) =>
//         conv.id === selectedConversation.id
//           ? {
//               ...conv,
//               last_message: newMessage,
//             }
//           : conv
//       )
//     );

//     setMessageText("");
//     setFile(null);
//     setShowEmojiPicker(false);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setSending(false);
//   }
// };

//   // =========================================================
//   // ENTER SEND
//   // =========================================================
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   // =========================================================
//   // EMOJI SELECT
//   // =========================================================
//   const handleEmojiClick = (emojiData) => {
//     setMessageText(
//       (prev) => prev + emojiData.emoji
//     );
//   };

//   // =========================================================
//   // REALTIME
//   // =========================================================
//   useEffect(() => {
//     if (!selectedConversation) return;

//     const channel = echo.channel(
//       `conversation.${selectedConversation.id}`
//     );

//     channel.listen(".message.sent", (e) => {
//       const newMessage = e.message;

//       setMessages((prev) => {
//         const exists = prev.find(
//           (m) => m.id === newMessage.id
//         );

//         if (exists) return prev;

//         return [...prev, newMessage];
//       });

//       setConversations((prev) =>
//         prev.map((conv) =>
//           conv.id === selectedConversation.id
//             ? {
//                 ...conv,
//                 last_message: newMessage,
//               }
//             : conv
//         )
//       );
//     });

//     return () => {
//       echo.leave(
//         `conversation.${selectedConversation.id}`
//       );
//     };
//   }, [selectedConversation]);

//   // =========================================================
//   // INIT
//   // =========================================================
//   useEffect(() => {
//     fetchCurrentUser();
//     fetchConversations();
//   }, []);

//   // =========================================================
//   // FILTER CONVERSATIONS
//   // =========================================================
//   const filteredConversations =
//     conversations.filter((conv) => {
//       const otherName =
//         conv.patient?.user?.name ||
//         conv.doctor?.user?.name ||
//         "";

//       return otherName
//         .toLowerCase()
//         .includes(search.toLowerCase());
//     });

//   // =========================================================
//   // GET OTHER USER
//   // =========================================================
//   const getOtherUser = (conv) => {

//   if (!currentUser) return null;

//   // إذا المستخدم الحالي هو الطبيب
//   if (conv.doctor?.user_id === currentUser.id) {
//     return conv.patient?.user;
//   }

//   // إذا المستخدم الحالي هو المريض
//   if (conv.patient?.user_id === currentUser.id) {
//     return conv.doctor?.user;
//   }

//   return null;
// };

// const getDisplayName = (conv) => {

//   const otherUser = getOtherUser(conv);

//   if (!otherUser) return "Unknown";

//   // إذا المستخدم الحالي مريض → الطرف الآخر طبيب
//   if (conv.doctor?.user_id === otherUser.id) {
//     return `Dr. ${otherUser.name}`;
//   }

//   return otherUser.name;
// };

//   return (
// <div className="h-screen w-full bg-slate-100 text-slate-900 flex overflow-hidden">
//       {/* ===================================================== */}
//       {/* SIDEBAR */}
//       {/* ===================================================== */}
//       <div className="w-[390px] min-w-[390px] bg-white border-r border-slate-200 border-r border-white/10 flex flex-col">

//         {/* HEADER */}
//         <div className="px-6 py-6 border-b border-white/10 bg-slate-50">

//           <div className="flex items-center justify-between">

//             <div>
//               <h1 className="text-2xl font-bold tracking-tight">
//                 Messages
//               </h1>

//               <p className="text-sm text-slate-400 mt-1">
//                 Secure medical communication
//               </p>
//             </div>

//             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-xl shadow-cyan-500/20 text-xl">
//               💬
//             </div>
//           </div>

//           {/* SEARCH */}
//           <div className="mt-5 relative">

//             <input
//               type="text"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) =>
//                 setSearch(e.target.value)
//               }
// className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-5 py-4 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"            />

//             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
//               🔍
//             </div>
//           </div>
//         </div>

//         {/* CONVERSATIONS */}
//         <div className="flex-1 overflow-y-auto px-3 py-3">

//           {filteredConversations.length === 0 ? (
//             <div className="h-full flex items-center justify-center text-slate-500">
//               No conversations
//             </div>
//           ) : (
//             filteredConversations.map((conv) => {
//               const otherUser =
//                 getOtherUser(conv);

//               const isActive =
//                 selectedConversation?.id ===
//                 conv.id;

//               return (
//                 <div
//                   key={conv.id}
//                   onClick={() =>
//                     openConversation(conv)
//                   }
//                   className={`group cursor-pointer mb-3 rounded-3xl transition-all duration-300 border ${
//                     isActive
//                       ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/20 shadow-xl shadow-cyan-500/10"
//                       : "bg-[#1e293b]/40 border-transparent hover:bg-[#1e293b]"
//                   }`}
//                 >

//                   <div className="flex items-center gap-4 p-4">

//                     {/* AVATAR */}
//                     <div className="relative">

//                       <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                         {otherUser?.name
//                           ?.charAt(0)
//                           ?.toUpperCase()}
//                       </div>

//                       <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#111827]" />
//                     </div>

//                     {/* INFO */}
//                     <div className="flex-1 min-w-0">

//                       <div className="flex justify-between items-center">

//                         <h2 className="font-semibold truncate">
//                           {getDisplayName(conv)}
//                         </h2>

//                         {conv.unread_count >
//                           0 && (
//                           <div className="min-w-[24px] h-6 rounded-full bg-cyan-500 text-xs font-bold flex items-center justify-center px-2">
//                             {
//                               conv.unread_count
//                             }
//                           </div>
//                         )}
//                       </div>

//                       <div className="flex justify-between items-center mt-1">

//                         <p className="text-sm text-slate-400 truncate max-w-[200px]">
//                           {conv.last_message
//                             ?.body ||
//                             "Start chatting"}
//                         </p>

//                         {conv.last_message && (
//                           <span className="text-[11px] text-slate-500">
//                             {new Date(
//                               conv.last_message.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>

//       {/* ===================================================== */}
//       {/* CHAT AREA */}
//       {/* ===================================================== */}
//       <div className="flex-1 flex flex-col relative bg-slate-50">

//         {selectedConversation ? (
//           <>
//             {/* HEADER */}
//             <div className="h-[90px] border-b border-white/10 bg-white/[0.03] backdrop-blur-xl px-8 flex items-center justify-between">

//               <div className="flex items-center gap-4">

//                 <div className="relative">

//                   <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                     {(
//                        getDisplayName(selectedConversation) || "U"
//                     )
//                       .charAt(0)
//                       .toUpperCase()}
//                   </div>

//                   <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0f172a]" />
//                 </div>

//                 <div>
//                   <h2 className="text-lg font-bold">
//                     {
//                        getDisplayName(selectedConversation)
//                     }
//                   </h2>

//                   <p className="text-sm text-green-400">
//                     Online
//                   </p>
//                 </div>
//               </div>

              
//             </div>

//             {/* MESSAGES */}
//             <div
//               ref={messagesRef}
//               className="flex-1 overflow-y-auto px-10 py-8 space-y-5"
//             >

//               {loadingMessages ? (
//                 <div className="h-full flex items-center justify-center text-slate-500">
//                   Loading messages...
//                 </div>
//               ) : (
//                 messages.map((msg) => {
//                   const isMine =
//                     msg.sender_id ===
//                     currentUser?.id;

//                   return (
//                     <div
//                       key={msg.id}
//                       className={`flex ${
//                         isMine
//                           ? "justify-end"
//                           : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`max-w-[70%] px-5 py-4 rounded-[28px] shadow-2xl ${
//                           isMine
//                             ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-br-md"
//                             : "bg-white/[0.05] border border-white/10 backdrop-blur-xl text-slate-100 rounded-bl-md"
//                         }`}
//                       >
//                         <p className="break-words leading-relaxed text-[15px]">
//                           {msg.body}
//                         </p>
//                         {msg.attachment && (
//   <div className="mt-3">
//     {msg.attachment_type === "image" ? (
//       <img
//   src={msg.attachment}
// onClick={() => openPreview(msg.attachment)}
//   className="mt-2 rounded-xl max-w-[250px] max-h-[250px] object-cover cursor-zoom-in hover:opacity-90 transition"
// />
//     ) : (
//       <a
//         href={msg.attachment}
//         target="_blank"
//         className="text-cyan-300 underline text-sm"
//       >
//         📎 View File
//       </a>
//     )}
//   </div>
// )}

//                         <div
//                           className={`mt-3 text-[11px] flex items-center gap-2 ${
//                             isMine
//                               ? "text-cyan-100"
//                               : "text-slate-400"
//                           }`}
//                         >
//                           <span>
//                             {new Date(
//                               msg.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>

//                           {isMine && (
//                             <span>
//                               ✓✓
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//             {/* INPUT */}
//             <div className="p-6">

//               <div className="relative bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[30px] px-5 py-4 shadow-2xl">

//                 {/* EMOJI PICKER */}
//                 {showEmojiPicker && (
//                   <div className="absolute bottom-24 left-0 z-50">

//                     <EmojiPicker
//                       theme="dark"
//                       onEmojiClick={
//                         handleEmojiClick
//                       }
//                     />
//                   </div>
//                 )}

//                 <div className="flex items-end gap-4">

//                   {/* ACTIONS */}
//                   <div className="flex items-center gap-2 pb-2">

//                     {/* EMOJI BUTTON */}
//                     <button
//                       onClick={() =>
//                         setShowEmojiPicker(
//                           (prev) => !prev
//                         )
//                       }
//                       className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl"
//                     >
//                       😊
//                     </button>

//                     {/* FILE BUTTON */}
//                    <label className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl cursor-pointer">
//   📎
//   <input
//     type="file"
//     hidden
//     onChange={(e) => setFile(e.target.files[0])}
//   />
// </label>
//                   </div>

//                   {/* TEXTAREA */}
//                   <textarea
//                     rows={1}
//                     value={messageText}
//                     onChange={(e) =>
//                       setMessageText(
//                         e.target.value
//                       )
//                     }
//                     onKeyDown={handleKeyDown}
//                     placeholder="Write your message..."
//                     className="flex-1 bg-transparent border-none outline-none resize-none text-white placeholder:text-slate-500 text-[15px] max-h-[120px]"
//                   />

//                   {/* SEND */}
//                   <button
//                     onClick={sendMessage}
//                     disabled={sending}
//                     className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-2xl shadow-cyan-500/30 text-xl"
//                   >
//                     {sending
//                       ? "..."
//                       : "➤"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="flex-1 flex items-center justify-center">

//             <div className="text-center">

//               <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-6xl mx-auto shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
//                 💬
//               </div>

//               <h1 className="text-4xl font-bold mt-8 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
//                 Medical Messaging Platform
//               </h1>

//               <p className="text-slate-400 mt-4 text-lg">
//                 Secure real-time communication
//                 between doctors and patients
//               </p>
//             </div>
//           </div>
//         )}
//       </div>
//      {previewImage && (
//   <div
//     className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]"
//     onClick={() => setPreviewImage(null)}
//   >
//     <div
//       className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
//       onClick={(e) => e.stopPropagation()}
//       onWheel={(e) => {
//         e.preventDefault();

//         setZoom((prev) => {
//           let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
//           return Math.min(Math.max(newZoom, 1), 3);
//         });
//       }
//     }
//     onMouseDown={(e) => {
//   isDragging.current = true;
//   startPos.current = {
//     x: e.clientX - position.x,
//     y: e.clientY - position.y
//   };
// }}
// onMouseUp={() => (isDragging.current = false)}
// onMouseMove={(e) => {
//   if (!isDragging.current) return;

//   setPosition({
//     x: e.clientX - startPos.current.x,
//     y: e.clientY - startPos.current.y
//   });
// }}
//     >
//       <img
//         src={previewImage}
//         draggable={false}
//         className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
//         style={{
//           transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`
//         }}
//       />
//     </div>
//   </div>
// )}
//     </div>
//   );
// }

// ***********************************************************************************************************





// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import echo from "../../echo";
// import EmojiPicker from "emoji-picker-react";
// import {
//   Pencil,
//   Trash2,
// } from "lucide-react";

// const API_BASE = "http://127.0.0.1:8000/api";

// export default function MedicalChatPage() {
//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] =
//     useState(null);

//   const [messages, setMessages] = useState([]);
//   const [messageText, setMessageText] = useState("");

//   const [currentUser, setCurrentUser] = useState(null);

//   const [loadingMessages, setLoadingMessages] =
//     useState(false);

//   // eslint-disable-next-line no-unused-vars
//   const [sending, setSending] = useState(false);

//   const [search, setSearch] = useState("");

//   const [showEmojiPicker, setShowEmojiPicker] =
//     useState(false);

//   const messagesRef = useRef(null);

//   const token = localStorage.getItem("token");
// const [file, setFile] = useState(null);
// const [filePreview, setFilePreview] = useState(null); 
// const [previewImage, setPreviewImage] = useState(null);
// const [zoom, setZoom] = useState(1);
// const [position, setPosition] = useState({ x: 0, y: 0 });
// const isDragging = useRef(false);
// const startPos = useRef({ x: 0, y: 0 });


// const [editingMessage, setEditingMessage] = useState(null);
// const [editText, setEditText] = useState("");


// const [hoveredMessage, setHoveredMessage] = useState(null);
//   // =========================================================
//   // AUTH HEADERS
//   // =========================================================
//   const authHeaders = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };


// const openPreview = (img) => {
//   setPreviewImage(img);
//   setZoom(1);
//   setPosition({ x: 0, y: 0 });
// };
// // delete
// const deleteMessage = async (messageId) => {
//   try {
//     await axios.delete(
//       `${API_BASE}/messages/${messageId}`,
//       authHeaders
//     );

//     setMessages((prev) =>
//       prev.filter((msg) => msg.id !== messageId)
//     );
//   } catch (err) {
//     console.error(err);
//   }
// };

// // eslint-disable-next-line no-unused-vars
// const updateMessage = async () => {
//   if (!editingMessage || !editText.trim()) return;

//   try {
//     const res = await axios.put(
//       `${API_BASE}/messages/${editingMessage.id}`,
//       {
//         body: editText,
//       },
//       authHeaders
//     );

//     setMessages((prev) =>
//       prev.map((m) =>
//         m.id === editingMessage.id
//           ? res.data.data
//           : m
//       )
//     );

//     setEditingMessage(null);
//     setEditText("");
//   } catch (err) {
//     console.error(err);
//   }
// };
//   // =========================================================
//   // AUTO SCROLL
//   // =========================================================
//   const scrollBottom = () => {
//     if (messagesRef.current) {
//       messagesRef.current.scrollTop =
//         messagesRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollBottom();
//   }, [messages]);

//   // =========================================================
//   // CURRENT USER
//   // =========================================================
//   const fetchCurrentUser = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/me`,
//         authHeaders
//       );

//       setCurrentUser(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET CONVERSATIONS
//   // =========================================================
//   const fetchConversations = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/conversations`,
//         authHeaders
//       );

//       setConversations(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET MESSAGES
//   // =========================================================
//   const fetchMessages = async (conversationId) => {
//     try {
//       setLoadingMessages(true);

//       const res = await axios.get(
//         `${API_BASE}/conversations/${conversationId}/messages`,
//         authHeaders
//       );

//       setMessages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMessages(false);
//     }
//   };

//   // =========================================================
//   // OPEN CONVERSATION
//   // =========================================================
//   const openConversation = async (conv) => {
//     setSelectedConversation(conv);

//     await fetchMessages(conv.id);

//     try {
//       await axios.post(
//         `${API_BASE}/conversations/${conv.id}/mark-as-read`,
//         {},
//         authHeaders
//       );

//       setConversations((prev) =>
//         prev.map((c) =>
//           c.id === conv.id
//             ? { ...c, unread_count: 0 }
//             : c
//         )
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // SEND MESSAGE
//   // =========================================================
//   const sendMessage = async () => {
//   if (
//     (!messageText.trim() && !file) ||
//     !selectedConversation
//   )
//     return;

//   const tempId = Date.now();

//   const tempMessage = {
//     id: tempId,
//     conversation_id: selectedConversation.id,
//     sender_id: currentUser.id,
//     body: messageText,
//     attachment: file
//       ? URL.createObjectURL(file)
//       : null,
//     attachment_type: file
//       ? file.type.startsWith("image/")
//         ? "image"
//         : "file"
//       : null,
//     created_at: new Date().toISOString(),
//     pending: true,
//   };

//   // إضافة الرسالة مباشرة للمحادثة
//   setMessages((prev) => [...prev, tempMessage]);

//   const currentText = messageText;
//   const currentFile = file;

//   // تفريغ الحقول مباشرة
//   setMessageText("");
//   setFile(null);
//   setFilePreview(null);
//   setShowEmojiPicker(false);

//   try {
//     const formData = new FormData();

//     if (currentText.trim()) {
//       formData.append("body", currentText);
//     }

//     if (currentFile) {
//       formData.append(
//         "attachment",
//         currentFile
//       );
//     }

//     const res = await axios.post(
//       `${API_BASE}/conversations/${selectedConversation.id}/messages`,
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type":
//             "multipart/form-data",
//         },
//       }
//     );

//     const newMessage = res.data.data;

//     // استبدال الرسالة المؤقتة بالحقيقية
//     setMessages((prev) =>
//       prev.map((msg) =>
//         msg.id === tempId
//           ? {
//               ...newMessage,
//               pending: false,
//             }
//           : msg
//       )
//     );

//     setConversations((prev) =>
//       prev.map((conv) =>
//         conv.id === selectedConversation.id
//           ? {
//               ...conv,
//               last_message: newMessage,
//             }
//           : conv
//       )
//     );
//   } catch (err) {
//     console.error(err);

//     // فشل الإرسال
//     setMessages((prev) =>
//       prev.map((msg) =>
//         msg.id === tempId
//           ? {
//               ...msg,
//               pending: false,
//               failed: true,
//             }
//           : msg
//       )
//     );
//   }
// };


//   // =========================================================
//   // ENTER SEND
//   // =========================================================
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   // =========================================================
//   // EMOJI SELECT
//   // =========================================================
//   const handleEmojiClick = (emojiData) => {
//     setMessageText(
//       (prev) => prev + emojiData.emoji
//     );
//   };

//   // =========================================================
//   // REALTIME
//   // =========================================================
//   useEffect(() => {
//   if (!selectedConversation) return;

//   const channelName = `conversation.${selectedConversation.id}`;

//   console.log("Joining channel:", channelName);

//   const channel = echo.private(channelName);

//   channel.subscribed(() => {
//     console.log("✅ SUBSCRIBED SUCCESS");
//   });

//   channel.error((err) => {
//     console.log("❌ SUBSCRIBE ERROR:", err);
//   });

//   channel.listen(".message.sent", (e) => {
//     console.log("📩 MESSAGE RECEIVED:", e);
//   });

//   return () => {
//     echo.leave(channelName);
//   };
// }, [selectedConversation]);
//   // =========================================================
//   // INIT
//   // =========================================================
//   useEffect(() => {
//     fetchCurrentUser();
//     fetchConversations();
//   }, []);

//   // =========================================================
//   // FILTER CONVERSATIONS
//   // =========================================================
//   const filteredConversations =
//     conversations.filter((conv) => {
//       const otherName =
//         conv.patient?.user?.name ||
//         conv.doctor?.user?.name ||
//         "";

//       return otherName
//         .toLowerCase()
//         .includes(search.toLowerCase());
//     });

//   // =========================================================
//   // GET OTHER USER
//   // =========================================================
//   const getOtherUser = (conv) => {

//   if (!currentUser) return null;

//   // إذا المستخدم الحالي هو الطبيب
//   if (conv.doctor?.user_id === currentUser.id) {
//     return conv.patient?.user;
//   }

//   // إذا المستخدم الحالي هو المريض
//   if (conv.patient?.user_id === currentUser.id) {
//     return conv.doctor?.user;
//   }

//   return null;
// };

// const getDisplayName = (conv) => {

//   const otherUser = getOtherUser(conv);

//   if (!otherUser) return "Unknown";

//   // إذا المستخدم الحالي مريض → الطرف الآخر طبيب
//   if (conv.doctor?.user_id === otherUser.id) {
//     return `Dr. ${otherUser.name}`;
//   }

//   return otherUser.name;
// };

//   return (
// <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
//    <div className="h-full flex overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
//       {/* ===================================================== */}
//       {/* SIDEBAR */}
//       {/* ===================================================== */}
//      <div className="w-[420px] min-w-[420px] bg-white border-r border-slate-100 shadow-xl flex flex-col">

//         {/* HEADER */}
//         <div className="px-6 py-6 border-b border-white/10 bg-slate-50">

//           <div className="flex items-center justify-between">

//             <div>
//               <h1 className="text-2xl  font-bold tracking-tight">
//                 Messages
//               </h1>

//               <p className="text-sm text-slate-400 mt-1">
//                 Secure medical communication
//               </p>
//             </div>

//             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-xl shadow-cyan-500/20 text-xl">
//               💬
//             </div>
//           </div>

//           {/* SEARCH */}
//           <div className="mt-5 relative">

//             <input
//               type="text"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) =>
//                 setSearch(e.target.value)
//               }
// className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-5 py-4 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"            />

//             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
//               🔍
//             </div>
//           </div>
//         </div>





//         {/* CONVERSATIONS */}
//         <div className="flex-1 overflow-y-auto px-3 py-3">

//           {filteredConversations.length === 0 ? (
//             <div className="h-full flex items-center justify-center text-slate-500">
//               No conversations
//             </div>
//           ) : (
//             filteredConversations.map((conv) => {
//               const otherUser =
//                 getOtherUser(conv);

//               const isActive =
//                 selectedConversation?.id ===
//                 conv.id;

//               return (
//                 <div
//                   key={conv.id}
//                   onClick={() =>
//                     openConversation(conv)
//                   }
//                   className={`group cursor-pointer mb-3 rounded-3xl transition-all duration-300 border ${
//                     isActive
// ? "bg-blue-50 border-blue-200 shadow-md"
// : "bg-white border-transparent hover:bg-slate-50 hover:border-slate-200"
//                   }`}
//                 >

//                   <div className="flex items-center gap-4 p-4">

//                     {/* AVATAR */}
//                     <div className="relative">

//                       <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                         {otherUser?.name
//                           ?.charAt(0)
//                           ?.toUpperCase()}
//                       </div>

//                       <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#111827]" />
//                     </div>

//                     {/* INFO */}
//                     <div className="flex-1 min-w-0">

//                       <div className="flex justify-between items-center">

//                         <h2 className="font-semibold truncate">
//                           {getDisplayName(conv)}
//                         </h2>

//                         {conv.unread_count >
//                           0 && (
//                           <div className="min-w-[24px] h-6 rounded-full bg-cyan-500 text-xs font-bold flex items-center justify-center px-2">
//                             {
//                               conv.unread_count
//                             }
//                           </div>
//                         )}
//                       </div>

//                       <div className="flex justify-between items-center mt-1">

//                         <p className="text-sm text-slate-400 truncate max-w-[200px]">
//                           {conv.last_message
//                             ?.body ||
//                             "Start chatting"}
//                         </p>

//                         {conv.last_message && (
//                           <span className="text-[11px] text-slate-500">
//                             {new Date(
//                               conv.last_message.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>

//       {/* ===================================================== */}
//       {/* CHAT AREA */}
//       {/* ===================================================== */}
//       <div className="flex-1 flex flex-col relative bg-slate-50 px-8 py-6">

//         {selectedConversation ? (
//           <>
//             {/* HEADER */}
//             <div className="
// h-[90px]
// bg-white
// border
// border-slate-200
// rounded-3xl
// px-8
// flex
// items-center
// justify-between
// shadow-sm
// mb-5
// ">
//               <div className="flex items-center gap-4">

//                 <div className="relative">

//                   <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                     {(
//                        getDisplayName(selectedConversation) || "U"
//                     )
//                       .charAt(0)
//                       .toUpperCase()}
//                   </div>

//                   <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0f172a]" />
//                 </div>

//                 <div>
//                   <h2 className="text-lg font-bold">
//                     {
//                        getDisplayName(selectedConversation)
//                     }
//                   </h2>

//                   <p className="text-sm text-green-400">
//                     Online
//                   </p>
//                 </div>
//               </div>

              
//             </div>

//             {/* MESSAGES */}
//             <div
//               ref={messagesRef}
//               className="flex-1 overflow-y-auto px-10 py-8 space-y-5"
//             >

//               {loadingMessages ? (
//                 <div className="h-full flex items-center justify-center text-slate-500">
//                   Loading messages...
//                 </div>
//               ) : (
//                 messages.map((msg) => {
//                   const isMine =
//                     msg.sender_id ===
//                     currentUser?.id;

//                   return (
//                     <div
//                       key={msg.id}
//   onMouseEnter={() => setHoveredMessage(msg.id)}
//   onMouseLeave={() => setHoveredMessage(null)}

//                       className={`flex ${
//                         isMine
//                           ? "justify-end"
//                           : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`relative max-w-[70%] px-5 py-4 rounded-[24px] shadow-md ${
//   isMine
//     ? "bg-blue-600 text-white rounded-br-md"
//     : "bg-white border border-slate-200 text-slate-800 rounded-bl-md"
// }`}
//                       >





//  {isMine && hoveredMessage === msg.id && (
//   <div
//     className="
//     absolute
//     -left-24
//     top-1/2
//     -translate-y-1/2
//     flex
//     items-center
//     gap-2
//     opacity-100
//     animate-in
//     fade-in
//     duration-200
//     "
//   >
//      {!msg.attachment ? (
//   <button
//     onClick={() => {
//       setEditingMessage(msg);
//       setEditText(msg.body);
//     }}
//     className="
//       w-10
//       h-10
//       rounded-full
//       bg-white
//       border
//       border-slate-200
//       shadow-lg
//       flex
//       items-center
//       justify-center
//       text-slate-600
//       hover:bg-blue-50
//       hover:text-blue-600
//       hover:scale-110
//       transition-all
//       duration-200
//     "
//   >
//     <Pencil size={16} />
//   </button>
// ) : (
//   <div className="w-10 h-10" />
// )}

//     <button
//   onClick={() => {
//     if (
//       window.confirm(
//         "Are you sure you want to delete this message?"
//       )
//     ) {
//       deleteMessage(msg.id);
//     }
//   }}
//   className="
//   w-10
//   h-10
//   rounded-full
//   bg-white
//   border
//   border-slate-200
//   shadow-lg
//   flex
//   items-center
//   justify-center
//   text-slate-600
//   hover:bg-red-50
//   hover:text-red-600
//   hover:scale-110
//   transition-all
//   duration-200
//   "
// >
//   <Trash2 size={16} />
// </button>
//   </div>
// )}




//                         <p className="break-words leading-relaxed text-[15px]">
//                           {msg.body}
//                         </p>
//                         {msg.attachment && (
//   <div className="mt-3">
//     {msg.attachment_type === "image" ? (
//       <img
//   src={msg.attachment}
// onClick={() => openPreview(msg.attachment)}
//   className="
// mt-2
// rounded-2xl
// border
// border-slate-200
// shadow-lg
// max-w-[250px]
// max-h-[250px]
// object-cover
// cursor-zoom-in
// hover:scale-[1.02]
// transition
// "
// />
//     ) : (
//       <a
//         href={msg.attachment}
//         target="_blank"
//         className="text-cyan-300 underline text-sm"
//       >
//         📎 View File
//       </a>
//     )}
//   </div>
// )}

//                         <div
//                           className={`mt-3 text-[11px] flex items-center gap-2 ${
//                             isMine
//                               ? "text-cyan-100"
//                               : "text-slate-400"
//                           }`}
//                         >
//                           <span>
//                             {new Date(
//                               msg.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>

//                           {isMine && (
//   <>
//     {msg.pending ? (
//       <span className="text-orange-300">
//         ⏳
//       </span>
//     ) : msg.failed ? (
//       <span className="text-red-300">
//         ❌
//       </span>
//     ) : (
//       <span>
//         ✓✓
//       </span>
//     )}
//   </>
// )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//             {/* INPUT */}
//             <div className="p-6">

//               <div className="relative bg-white backdrop-blur-xl border border-slate-200 rounded-[30px] px-5 py-4 shadow-lg">

//                 {/* EMOJI PICKER */}
//                 {showEmojiPicker && (
//                   <div className="absolute bottom-24 left-0 z-50">

//                     <EmojiPicker
//                       theme="dark"
//                       onEmojiClick={
//                         handleEmojiClick
//                       }
//                     />
//                   </div>
//                 )}

//                 {file && (
//   <div className="mb-3">
//     <div
//       className="
//       relative
//       inline-flex
//       items-center
//       gap-3
//       px-4
//       py-3
//       bg-slate-100
//       border
//       border-slate-200
//       rounded-2xl
//     "
//     >
//       <button
//         onClick={() => {
//           setFile(null);
//           setFilePreview(null);
//         }}
//         className="
//           absolute
//           -top-2
//           -right-2
//           w-6
//           h-6
//           rounded-full
//           bg-red-500
//           text-white
//           text-xs
//           flex
//           items-center
//           justify-center
//         "
//       >
//         ✕
//       </button>

//       {filePreview && (
//         <img
//           src={filePreview}
//           className="w-20 h-20 rounded-xl object-cover"
//         />
//       )}

//       <div>
//         <p className="text-sm font-medium text-slate-800">
//           {file.name}
//         </p>

//         <p className="text-xs text-slate-500">
//           {(file.size / 1024).toFixed(1)} KB
//         </p>
//       </div>
//     </div>
//   </div>
// )}

//                 <div className="flex items-end gap-4">

//                   {/* ACTIONS */}
//                   <div className="flex items-center gap-2 pb-2">

//                     {/* EMOJI BUTTON */}
//                     <button
//                       onClick={() =>
//                         setShowEmojiPicker(
//                           (prev) => !prev
//                         )
//                       }
//                       className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl"
//                     >
//                       😊
//                     </button>

//                     {/* FILE BUTTON */}
//                    <label className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl cursor-pointer">
//   📎
//   <input
//     type="file"
//     hidden
//     onChange={(e) => {
//   const selected = e.target.files[0];

//   setFile(selected);

//   if (selected?.type.startsWith("image/")) {
//     setFilePreview(URL.createObjectURL(selected));
//   } else {
//     setFilePreview(null);
//   }
// }}
//   />
// </label>
//                   </div>

//                   {/* TEXTAREA */}
//                   <textarea
//   rows={1}
//   value={messageText}
//   onChange={(e) => setMessageText(e.target.value)}
//   onKeyDown={handleKeyDown}
//   placeholder="Write your message..."
//   className="
//     flex-1
//     h-12
//     py-2.5
//     bg-transparent
//     resize-none
//     outline-none
//     text-[15px]
//     text-slate-800
//     placeholder:text-slate-400
//   "
// />

//                   {/* SEND */}
//                   <button
//                     onClick={sendMessage}
//                     disabled={sending}
//                     className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-2xl shadow-cyan-500/30 text-xl"
//                   >
//                     {sending
//                       ? "..."
//                       : "➤"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="flex-1 flex items-center justify-center">

//             <div className="text-center">

//               <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-6xl mx-auto shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
//                 💬
//               </div>

//               <h1 className="text-4xl font-bold mt-8 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
//                 Medical Messaging Platform
//               </h1>

//               <p className="text-slate-400 mt-4 text-lg">
//                 Secure real-time communication
//                 between doctors and patients
//               </p>
//             </div>
//           </div>
//         )}
//       </div>
//      {previewImage && (
//   <div
//     className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]"
//     onClick={() => setPreviewImage(null)}
//   >
//     <div
//       className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
//       onClick={(e) => e.stopPropagation()}
//       onWheel={(e) => {
//         e.preventDefault();

//         setZoom((prev) => {
//           let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
//           return Math.min(Math.max(newZoom, 1), 3);
//         });
//       }
//     }
//     onMouseDown={(e) => {
//   isDragging.current = true;
//   startPos.current = {
//     x: e.clientX - position.x,
//     y: e.clientY - position.y
//   };
// }}
// onMouseUp={() => (isDragging.current = false)}
// onMouseMove={(e) => {
//   if (!isDragging.current) return;

//   setPosition({
//     x: e.clientX - startPos.current.x,
//     y: e.clientY - startPos.current.y
//   });
// }}
//     >
//       <img
//         src={previewImage}
//         draggable={false}
//         className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
//         style={{
//           transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`
//         }}
//       />
//     </div>
//   </div>
// )}



// {editingMessage && (
//   <div className="fixed inset-0 z-[99999] flex items-center justify-center">

//     {/* BACKDROP */}
//     <div
//       className="absolute inset-0 bg-black/40 backdrop-blur-md"
//       onClick={() => setEditingMessage(null)}
//     />

//     {/* MODAL */}
//     <div className="
//       relative
//       w-[520px]
//       overflow-hidden
//       rounded-[32px]
//       bg-white
//       shadow-[0_25px_80px_rgba(0,0,0,0.18)]
//       border
//       border-slate-200
//       animate-in
//       fade-in
//       zoom-in-95
//     ">

//       {/* TOP GRADIENT */}
//       <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

//       {/* HEADER */}
//       <div className="px-7 pt-6 pb-4 flex items-center justify-between">

//         <div className="flex items-center gap-4">

//           <div
//             className="
//             w-14
//             h-14
//             rounded-2xl
//             bg-gradient-to-br
//             from-cyan-500
//             to-blue-600
//             flex
//             items-center
//             justify-center
//             text-white
//             text-2xl
//             shadow-lg
//           "
//           >
//             ✏️
//           </div>

//           <div>
//             <h3 className="text-xl font-bold text-slate-800">
//               Edit Message
//             </h3>

//             <p className="text-sm text-slate-500 mt-1">
//               Update your message before saving.
//             </p>
//           </div>
//         </div>

//         <button
//           onClick={() => setEditingMessage(null)}
//           className="
//           w-10
//           h-10
//           rounded-xl
//           hover:bg-slate-100
//           transition
//           text-slate-500
//           text-lg
//           "
//         >
//           ✕
//         </button>
//       </div>

//       {/* BODY */}
//       <div className="px-7">

//         <textarea
//           value={editText}
//           onChange={(e) => setEditText(e.target.value)}
//           placeholder="Type your message..."
//           className="
//             w-full
//             min-h-[180px]
//             resize-none
//             rounded-2xl
//             border
//             border-slate-200
//             bg-slate-50
//             p-5
//             text-slate-800
//             text-[15px]
//             leading-relaxed
//             outline-none
//             focus:border-blue-500
//             focus:ring-4
//             focus:ring-blue-100
//             transition
//           "
//         />
//       </div>

//       {/* FOOTER */}
//       <div className="
//         mt-6
//         px-7
//         py-5
//         bg-slate-50
//         border-t
//         border-slate-100
//         flex
//         justify-end
//         gap-3
//       ">

//         <button
//           onClick={() => setEditingMessage(null)}
//           className="
//             px-5
//             py-3
//             rounded-2xl
//             bg-white
//             border
//             border-slate-200
//             text-slate-700
//             font-medium
//             hover:bg-slate-50
//             transition
//           "
//         >
//           Cancel
//         </button>

//         <button
//           onClick={updateMessage}
//           className="
//             px-6
//             py-3
//             rounded-2xl
//             bg-gradient-to-r
//             from-cyan-500
//             to-blue-600
//             text-white
//             font-semibold
//             shadow-lg
//             hover:scale-[1.02]
//             hover:shadow-xl
//             transition-all
//           "
//         >
//           Save Changes
//         </button>

//       </div>
//     </div>
//   </div>
// )}


//     </div>
//     </div>
    
//   );



// }



// ****7777777777777777777777777777777777**********************************************************************************************************************
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import echo from "../../echo";
// import EmojiPicker from "emoji-picker-react";
// import {
//   Pencil,
//   Trash2,
//   AlertTriangle,
//   X
// } from "lucide-react";

// const API_BASE = "http://127.0.0.1:8000/api";

// export default function MedicalChatPage() {
//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] = useState(null);

//   const [messages, setMessages] = useState([]);
//   const [messageText, setMessageText] = useState("");

//   const [currentUser, setCurrentUser] = useState(null);
//   const [loadingMessages, setLoadingMessages] = useState(false);

//   // eslint-disable-next-line no-unused-vars
//   const [sending, setSending] = useState(false);
//   const [search, setSearch] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);

//   const messagesRef = useRef(null);

//   const token = localStorage.getItem("token");
//   const [file, setFile] = useState(null);
//   const [filePreview, setFilePreview] = useState(null); 
//   const [previewImage, setPreviewImage] = useState(null);
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const isDragging = useRef(false);
//   const startPos = useRef({ x: 0, y: 0 });

//   const [editingMessage, setEditingMessage] = useState(null);
//   const [editText, setEditText] = useState("");

//   // حالة مودال الحذف الجديد المخصص
//   const [deletingMessageId, setDeletingMessageId] = useState(null);

//   const [hoveredMessage, setHoveredMessage] = useState(null);

//   // =========================================================
//   // AUTH HEADERS
//   // =========================================================
//   const authHeaders = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };

//   const openPreview = (img) => {
//     setPreviewImage(img);
//     setZoom(1);
//     setPosition({ x: 0, y: 0 });
//   };

//   // تفريغ وحذف الرسالة
//   const deleteMessage = async (messageId) => {
//     try {
//       await axios.delete(
//         `${API_BASE}/messages/${messageId}`,
//         authHeaders
//       );

//       setMessages((prev) =>
//         prev.filter((msg) => msg.id !== messageId)
//       );
//       setDeletingMessageId(null); // إغلاق المودال
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // تعديل الرسالة
//   const updateMessage = async () => {
//     if (!editingMessage || !editText.trim()) return;

//     try {
//       const res = await axios.put(
//         `${API_BASE}/messages/${editingMessage.id}`,
//         {
//           body: editText,
//         },
//         authHeaders
//       );

//       setMessages((prev) =>
//         prev.map((m) =>
//           m.id === editingMessage.id
//             ? res.data.data
//             : m
//         )
//       );

//       setEditingMessage(null);
//       setEditText("");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // AUTO SCROLL
//   // =========================================================
//   const scrollBottom = () => {
//     if (messagesRef.current) {
//       messagesRef.current.scrollTop =
//         messagesRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollBottom();
//   }, [messages]);

//   // =========================================================
//   // CURRENT USER
//   // =========================================================
//   const fetchCurrentUser = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/me`,
//         authHeaders
//       );
//       setCurrentUser(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET CONVERSATIONS
//   // =========================================================
//   const fetchConversations = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/conversations`,
//         authHeaders
//       );
//       setConversations(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET MESSAGES
//   // =========================================================
//   const fetchMessages = async (conversationId) => {
//     try {
//       setLoadingMessages(true);
//       const res = await axios.get(
//         `${API_BASE}/conversations/${conversationId}/messages`,
//         authHeaders
//       );
//       setMessages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMessages(false);
//     }
//   };

//   // =========================================================
//   // OPEN CONVERSATION
//   // =========================================================
//   const openConversation = async (conv) => {
//     setSelectedConversation(conv);
//     await fetchMessages(conv.id);

//     try {
//       await axios.post(
//         `${API_BASE}/conversations/${conv.id}/mark-as-read`,
//         {},
//         authHeaders
//       );

//       setConversations((prev) =>
//         prev.map((c) =>
//           c.id === conv.id
//             ? { ...c, unread_count: 0 }
//             : c
//         )
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // SEND MESSAGE
//   // =========================================================
//   const sendMessage = async () => {
//     if ((!messageText.trim() && !file) || !selectedConversation) return;

//     const tempId = Date.now();
//     const tempMessage = {
//       id: tempId,
//       conversation_id: selectedConversation.id,
//       sender_id: currentUser.id,
//       body: messageText,
//       attachment: file ? URL.createObjectURL(file) : null,
//       attachment_type: file ? (file.type.startsWith("image/") ? "image" : "file") : null,
//       created_at: new Date().toISOString(),
//       pending: true,
//     };

//     setMessages((prev) => [...prev, tempMessage]);

//     const currentText = messageText;
//     const currentFile = file;

//     setMessageText("");
//     setFile(null);
//     setFilePreview(null);
//     setShowEmojiPicker(false);

//     try {
//       const formData = new FormData();
//       if (currentText.trim()) formData.append("body", currentText);
//       if (currentFile) formData.append("attachment", currentFile);

//       const res = await axios.post(
//         `${API_BASE}/conversations/${selectedConversation.id}/messages`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       const newMessage = res.data.data;

//       setMessages((prev) =>
//         prev.map((msg) =>
//           msg.id === tempId ? { ...newMessage, pending: false } : msg
//         )
//       );

//       setConversations((prev) =>
//         prev.map((conv) =>
//           conv.id === selectedConversation.id ? { ...conv, last_message: newMessage } : conv
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) =>
//         prev.map((msg) =>
//           msg.id === tempId ? { ...msg, pending: false, failed: true } : msg
//         )
//       );
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const handleEmojiClick = (emojiData) => {
//     setMessageText((prev) => prev + emojiData.emoji);
//   };

//   // REALTIME
//   useEffect(() => {
//     if (!selectedConversation) return;

//     const channelName = `conversation.${selectedConversation.id}`;
//     // eslint-disable-next-line no-unused-vars
//     const channel = echo.private(channelName);

//     return () => {
//       echo.leave(channelName);
//     };
//   }, [selectedConversation]);

//   // INIT
//   useEffect(() => {
//     fetchCurrentUser();
//     fetchConversations();
//   }, []);

//   const filteredConversations = conversations.filter((conv) => {
//     const otherName = conv.patient?.user?.name || conv.doctor?.user?.name || "";
//     return otherName.toLowerCase().includes(search.toLowerCase());
//   });

//   const getOtherUser = (conv) => {
//     if (!currentUser) return null;
//     if (conv.doctor?.user_id === currentUser.id) return conv.patient?.user;
//     if (conv.patient?.user_id === currentUser.id) return conv.doctor?.user;
//     return null;
//   };

//   const getDisplayName = (conv) => {
//     const otherUser = getOtherUser(conv);
//     if (!otherUser) return "Unknown";
//     if (conv.doctor?.user_id === otherUser.id) return `Dr. ${otherUser.name}`;
//     return otherUser.name;
//   };

//   return (
    
// <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 antialiased">
//   <div className="h-full flex overflow-hidden bg-white">
//         {/* ===================================================== */}
//         {/* SIDEBAR */}
//         {/* ===================================================== */}
//         <div className="w-[420px] min-w-[420px] bg-white border-r border-slate-100 flex flex-col">
//           {/* HEADER */}
//           <div className="px-6 py-6 border-b border-slate-100 bg-slate-50/60">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-2xl font-black tracking-tight text-slate-800">Messages</h1>
//                 <p className="text-xs font-medium text-slate-400 mt-0.5">Secure medical communication</p>
//               </div>
//               <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 text-xl">
//                 💬
//               </div>
//             </div>

//             {/* SEARCH */}
//             <div className="mt-5 relative">
//               <input
//                 type="text"
//                 placeholder="Search conversations..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-5 py-3.5 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
//               />
//               <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</div>
//             </div>
//           </div>

//           {/* CONVERSATIONS */}
//           <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
//             {filteredConversations.length === 0 ? (
//               <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
//                 No conversations found
//               </div>
//             ) : (
//               filteredConversations.map((conv) => {
//                 const otherUser = getOtherUser(conv);
//                 const isActive = selectedConversation?.id === conv.id;

//                 return (
//                   <div
//                     key={conv.id}
//                     onClick={() => openConversation(conv)}
//                     className={`group cursor-pointer rounded-2xl transition-all duration-200 border p-4 ${
//                       isActive
//                         ? "bg-blue-50/70 border-blue-200/60 shadow-sm"
//                         : "bg-white border-transparent hover:bg-slate-50 hover:border-slate-100"
//                     }`}
//                   >
//                     <div className="flex items-center gap-4">
//                       {/* AVATAR */}
//                       <div className="relative flex-shrink-0">
//                         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
//                           {otherUser?.name?.charAt(0)?.toUpperCase()}
//                         </div>
//                         <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white" />
//                       </div>

//                       {/* INFO */}
//                       <div className="flex-1 min-w-0">
//                         <div className="flex justify-between items-center">
//                           <h2 className="font-semibold text-slate-800 text-sm truncate">{getDisplayName(conv)}</h2>
//                           {conv.unread_count > 0 && (
//                             <div className="min-w-[20px] h-5 rounded-full bg-blue-600 text-[10px] font-black text-white flex items-center justify-center px-1.5 animate-pulse">
//                               {conv.unread_count}
//                             </div>
//                           )}
//                         </div>

//                         <div className="flex justify-between items-center mt-1">
//                           <p className="text-xs text-slate-400 truncate pr-4">
//                             {conv.last_message?.body || "Start chatting..."}
//                           </p>
//                           {conv.last_message && (
//                             <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
//                               {new Date(conv.last_message.created_at).toLocaleTimeString([], {
//                                 hour: "2-digit",
//                                 minute: "2-digit",
//                               })}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         {/* ===================================================== */}
//         {/* CHAT AREA */}
//         {/* ===================================================== */}
//        {/* ===================================================== */}
// {/* CHAT AREA - تم إضافة max-h-full و overflow-y-auto لعزل سكرول المحادثة عن الصفحة */}
// {/* ===================================================== */}
// <div className="flex-1 flex flex-col bg-slate-50/50 relative max-h-full overflow-y-auto">
//           {selectedConversation ? (
//             <>
//               {/* HEADER */}
//              {/* HEADER - تم إضافة التثبيت ومنع الاختفاء خلف الـ Navbar عن طريق الـ z-10 */}
// <div className="sticky top-0 z-20 h-[85px] bg-white border-b border-slate-100 px-8 flex items-center justify-between flex-shrink-0 shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className="relative">
//                     <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
//                       {(getDisplayName(selectedConversation) || "U").charAt(0).toUpperCase()}
//                     </div>
//                     <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white" />
//                   </div>

//                   <div>
//                     <h2 className="text-base font-bold text-slate-800">{getDisplayName(selectedConversation)}</h2>
//                     <p className="text-xs font-semibold text-green-500 flex items-center gap-1">
//                       <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-ping"></span> Active Now
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* MESSAGES */}
//               <div ref={messagesRef} className="flex-1 h-0 overflow-y-auto px-8 py-6 space-y-4">
//                 {loadingMessages ? (
//                   <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
//                     Loading medical history...
//                   </div>
//                 ) : (
//                   messages.map((msg) => {
//                     const isMine = msg.sender_id === currentUser?.id;

//                     return (
//                       <div
//                         key={msg.id}
//                         onMouseEnter={() => setHoveredMessage(msg.id)}
//                         onMouseLeave={() => setHoveredMessage(null)}
//                         className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"}`}
//                       >
//                         <div className={`relative max-w-[65%] group flex items-center gap-2 ${isMine ? "flex-row" : "flex-row-reverse"}`}>
                          
//                           {/* تحسين ظهور أزرار التحكم بالرسالة */}
//                           {isMine && hoveredMessage === msg.id && (
//                             <div className="flex items-center gap-1.5 bg-white border border-slate-100 shadow-xl rounded-xl p-1 animate-in fade-in zoom-in-95 duration-150">
//                               {!msg.attachment && (
//                                 <button
//                                   onClick={() => {
//                                     setEditingMessage(msg);
//                                     setEditText(msg.body);
//                                   }}
//                                   className="w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-blue-600 flex items-center justify-center transition-all"
//                                   title="Edit message"
//                                 >
//                                   <Pencil size={14} />
//                                 </button>
//                               )}
//                               <button
//                                 onClick={() => setDeletingMessageId(msg.id)}
//                                 className="w-8 h-8 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all"
//                                 title="Delete message"
//                               >
//                                 <Trash2 size={14} />
//                               </button>
//                             </div>
//                           )}

//                           {/* فقاعة الرسالة */}
//                           <div
//                             className={`px-4 py-3 rounded-2xl shadow-sm border ${
//                               isMine
//                                 ? "bg-blue-600 border-blue-600 text-white rounded-br-none"
//                                 : "bg-white border-slate-200/60 text-slate-800 rounded-bl-none"
//                             }`}
//                           >
//                             <p className="break-words leading-relaxed text-[14px]">{msg.body}</p>
                            
//                             {msg.attachment && (
//                               <div className="mt-2.5">
//                                 {msg.attachment_type === "image" ? (
//                                   <img
//                                     src={msg.attachment}
//                                     onClick={() => openPreview(msg.attachment)}
//                                     className="rounded-xl border border-slate-100 max-w-[220px] max-h-[220px] object-cover cursor-zoom-in hover:opacity-90 transition shadow-sm"
//                                   />
//                                 ) : (
//                                   <a
//                                     href={msg.attachment}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className={`text-xs font-medium underline flex items-center gap-1 ${isMine ? "text-blue-100" : "text-blue-600"}`}
//                                   >
//                                     📎 View Attached Document
//                                   </a>
//                                 )}
//                               </div>
//                             )}

//                             <div className={`mt-2 text-[10px] flex items-center justify-end gap-1 font-medium ${isMine ? "text-blue-200" : "text-slate-400"}`}>
//                               <span>
//                                 {new Date(msg.created_at).toLocaleTimeString([], {
//                                   hour: "2-digit",
//                                   minute: "2-digit",
//                                 })}
//                               </span>
//                               {isMine && (
//                                 <span>{msg.pending ? "⏳" : msg.failed ? "❌" : "✓✓"}</span>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>

//               {/* INPUT CONTAINER */}
//               <div className="p-6 bg-white border-t border-slate-100 flex-shrink-0">
//                 <div className="relative border border-slate-200/80 rounded-2xl px-4 py-3 bg-slate-50/50">
//                   {showEmojiPicker && (
//                     <div className="absolute bottom-20 left-0 z-50 shadow-2xl">
//                       <EmojiPicker theme="light" onEmojiClick={handleEmojiClick} />
//                     </div>
//                   )}

//                   {file && (
//                     <div className="mb-3 inline-flex relative items-center gap-3 px-3 py-2 bg-white border border-slate-200 rounded-xl shadow-sm">
//                       <button
//                         onClick={() => {
//                           setFile(null);
//                           setFilePreview(null);
//                         }}
//                         className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-800 text-white text-[10px] flex items-center justify-center hover:bg-red-500 transition-colors"
//                       >
//                         <X size={10} />
//                       </button>
//                       {filePreview && <img src={filePreview} className="w-12 h-12 rounded-lg object-cover" />}
//                       <div className="text-left">
//                         <p className="text-xs font-semibold text-slate-800 truncate max-w-[150px]">{file.name}</p>
//                         <p className="text-[10px] text-slate-400 font-medium">{(file.size / 1024).toFixed(1)} KB</p>
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-end gap-3">
//                     <div className="flex items-center gap-1 mb-1">
//                       <button
//                         onClick={() => setShowEmojiPicker((prev) => !prev)}
//                         className="w-9 h-9 rounded-xl hover:bg-slate-200/60 flex items-center justify-center text-lg transition-colors"
//                       >
//                         😊
//                       </button>
//                       <label className="w-9 h-9 rounded-xl hover:bg-slate-200/60 flex items-center justify-center text-lg cursor-pointer transition-colors">
//                         📎
//                         <input
//                           type="file"
//                           hidden
//                           onChange={(e) => {
//                             const selected = e.target.files[0];
//                             setFile(selected);
//                             if (selected?.type.startsWith("image/")) {
//                               setFilePreview(URL.createObjectURL(selected));
//                             } else {
//                               setFilePreview(null);
//                             }
//                           }}
//                         />
//                       </label>
//                     </div>

//                     <textarea
//                       rows={1}
//                       value={messageText}
//                       onChange={(e) => setMessageText(e.target.value)}
//                       onKeyDown={handleKeyDown}
//                       placeholder="Type a secure medical message..."
//                       className="flex-1 h-10 py-2 bg-transparent resize-none outline-none text-sm text-slate-800 placeholder:text-slate-400"
//                     />

//                     <button
//                       onClick={sendMessage}
//                       disabled={sending}
//                       className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center transition-all shadow-md shadow-blue-600/10 font-bold"
//                     >
//                       {sending ? "..." : "➤"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="flex-1 flex items-center justify-center p-8">
//               <div className="text-center max-w-sm">
//                 <div className="w-24 h-24 rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center text-4xl mx-auto shadow-sm">
//                   🛡️
//                 </div>
//                 <h1 className="text-xl font-black mt-6 text-slate-800">Medical Messaging Platform</h1>
//                 <p className="text-slate-400 mt-2 text-sm leading-relaxed">
//                   Select a doctor or patient record to establish a secure real-time encrypted channel.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ===================================================== */}
//         {/* MODAL: IMAGE PREVIEW */}
//         {/* ===================================================== */}
//         {previewImage && (
//           <div
//             className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-[9999]"
//             onClick={() => setPreviewImage(null)}
//           >
//             <div
//               className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
//               onClick={(e) => e.stopPropagation()}
//               onWheel={(e) => {
//                 e.preventDefault();
//                 setZoom((prev) => {
//                   let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
//                   return Math.min(Math.max(newZoom, 1), 3);
//                 });
//               }}
//               onMouseDown={(e) => {
//                 isDragging.current = true;
//                 startPos.current = { x: e.clientX - position.x, y: e.clientY - position.y };
//               }}
//               onMouseUp={() => (isDragging.current = false)}
//               onMouseMove={(e) => {
//                 if (!isDragging.current) return;
//                 setPosition({ x: e.clientX - startPos.current.x, y: e.clientY - startPos.current.y });
//               }}
//             >
//               <img
//                 src={previewImage}
//                 draggable={false}
//                 className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
//                 style={{ transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)` }}
//                 alt="Medical asset preview"
//               />
//             </div>
//           </div>
//         )}

//         {/* ===================================================== */}
//         {/* MODAL: EDIT MESSAGE */}
//         {/* ===================================================== */}
//         {editingMessage && (
//           <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//             <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setEditingMessage(null)} />
//             <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
//               <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-bold">✏️</div>
//                   <div>
//                     <h3 className="font-bold text-slate-800 text-base">Edit Message</h3>
//                     <p className="text-xs text-slate-400">Make adjustments to your message.</p>
//                   </div>
//                 </div>
//                 <button onClick={() => setEditingMessage(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors">
//                   <X size={16} />
//                 </button>
//               </div>

//               <div className="p-6">
//                 <textarea
//                   value={editText}
//                   onChange={(e) => setEditText(e.target.value)}
//                   className="w-full min-h-[120px] p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-sm leading-relaxed text-slate-800 transition-colors"
//                 />
//               </div>

//               <div className="px-6 py-4 bg-slate-50 flex justify-end gap-2 border-t border-slate-100">
//                 <button onClick={() => setEditingMessage(null)} className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
//                   Cancel
//                 </button>
//                 <button onClick={updateMessage} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors">
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* ===================================================== */}
//         {/* MODAL المخصص الجديد: تأكيد الحذف الاحترافي */}
//         {/* ===================================================== */}
//         {deletingMessageId && (
//           <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//             {/* الخلفية المعتمة والضبابية */}
//             <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-fade-in" onClick={() => setDeletingMessageId(null)} />
            
//             {/* صندوق المودال */}
//             <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
//               <div className="p-6 text-center">
//                 {/* أيقونة التحذير الدائرية المميزة */}
//                 <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4 border border-red-100 shadow-sm">
//                   <AlertTriangle size={28} />
//                 </div>
                
//                 <h3 className="text-lg font-black text-slate-800">Delete Message?</h3>
//                 <p className="text-sm text-slate-400 mt-2 leading-relaxed px-2">
//                   Are you sure you want to delete this message? This action is permanent and cannot be undone.
//                 </p>
//               </div>

//               {/* أزرار التحكم السفلي */}
//               <div className="px-6 py-4 bg-slate-50 border-t border-slate-100/80 flex items-center gap-3">
//                 <button
//                   onClick={() => setDeletingMessageId(null)}
//                   className="flex-1 py-3 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-2xl hover:bg-slate-100 active:scale-95 transition-all"
//                 >
//                   No, Keep it
//                 </button>
//                 <button
//                   onClick={() => deleteMessage(deletingMessageId)}
//                   className="flex-1 py-3 text-sm font-bold text-white bg-red-500 hover:bg-red-600 active:scale-95 rounded-2xl shadow-lg shadow-red-500/10 transition-all"
//                 >
//                   Yes, Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// *******************77777777777777777777777777

// ######################################################################################################################
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import echo from "../../echo";
// import EmojiPicker from "emoji-picker-react";
// import {
//   Pencil,
//   Trash2,
//   AlertTriangle,
//   X,
//   ArrowLeft // تم إضافتها لتسهيل الرجوع على الهواتف
// } from "lucide-react";

// const API_BASE = "http://127.0.0.1:8000/api";

// export default function MedicalChatPage() {
//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] = useState(null);

//   const [messages, setMessages] = useState([]);
//   const [messageText, setMessageText] = useState("");

//   const [currentUser, setCurrentUser] = useState(null);
//   const [loadingMessages, setLoadingMessages] = useState(false);

//   // eslint-disable-next-line no-unused-vars
//   const [sending, setSending] = useState(false);
//   const [search, setSearch] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);

//   const messagesRef = useRef(null);

//   const token = localStorage.getItem("token");
//   const [file, setFile] = useState(null);
//   const [filePreview, setFilePreview] = useState(null); 
//   const [previewImage, setPreviewImage] = useState(null);
//   const [zoom, setZoom] = useState(1);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const isDragging = useRef(false);
//   const startPos = useRef({ x: 0, y: 0 });

//   const [editingMessage, setEditingMessage] = useState(null);
//   const [editText, setEditText] = useState("");

//   // حالة مودال الحذف الجديد المخصص
//   const [deletingMessageId, setDeletingMessageId] = useState(null);

//   const [hoveredMessage, setHoveredMessage] = useState(null);

//   // =========================================================
//   // AUTH HEADERS
//   // =========================================================
//   const authHeaders = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };

//   const openPreview = (img) => {
//     setPreviewImage(img);
//     setZoom(1);
//     setPosition({ x: 0, y: 0 });
//   };

//   // تفريغ وحذف الرسالة
//   const deleteMessage = async (messageId) => {
//     try {
//       await axios.delete(
//         `${API_BASE}/messages/${messageId}`,
//         authHeaders
//       );

//       setMessages((prev) =>
//         prev.filter((msg) => msg.id !== messageId)
//       );
//       setDeletingMessageId(null); // إغلاق المودال
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // تعديل الرسالة
//   const updateMessage = async () => {
//     if (!editingMessage || !editText.trim()) return;

//     try {
//       const res = await axios.put(
//         `${API_BASE}/messages/${editingMessage.id}`,
//         {
//           body: editText,
//         },
//         authHeaders
//       );

//       setMessages((prev) =>
//         prev.map((m) =>
//           m.id === editingMessage.id
//             ? res.data.data
//             : m
//         )
//       );

//       setEditingMessage(null);
//       setEditText("");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // AUTO SCROLL
//   // =========================================================
//   const scrollBottom = () => {
//     if (messagesRef.current) {
//       messagesRef.current.scrollTop =
//         messagesRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollBottom();
//   }, [messages]);

//   // =========================================================
//   // CURRENT USER
//   // =========================================================
//   const fetchCurrentUser = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/me`,
//         authHeaders
//       );
//       setCurrentUser(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET CONVERSATIONS
//   // =========================================================
//   const fetchConversations = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/conversations`,
//         authHeaders
//       );
//       setConversations(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET MESSAGES
//   // =========================================================
//   const fetchMessages = async (conversationId) => {
//     try {
//       setLoadingMessages(true);
//       const res = await axios.get(
//         `${API_BASE}/conversations/${conversationId}/messages`,
//         authHeaders
//       );
//       setMessages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMessages(false);
//     }
//   };

//   // =========================================================
//   // OPEN CONVERSATION
//   // =========================================================
//   const openConversation = async (conv) => {
//     setSelectedConversation(conv);
//     await fetchMessages(conv.id);

//     try {
//       await axios.post(
//         `${API_BASE}/conversations/${conv.id}/mark-as-read`,
//         {},
//         authHeaders
//       );

//       setConversations((prev) =>
//         prev.map((c) =>
//           c.id === conv.id
//             ? { ...c, unread_count: 0 }
//             : c
//         )
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // SEND MESSAGE
//   // =========================================================
//   const sendMessage = async () => {
//     if ((!messageText.trim() && !file) || !selectedConversation) return;

//     const tempId = Date.now();
//     const tempMessage = {
//       id: tempId,
//       conversation_id: selectedConversation.id,
//       sender_id: currentUser.id,
//       body: messageText,
//       attachment: file ? URL.createObjectURL(file) : null,
//       attachment_type: file ? (file.type.startsWith("image/") ? "image" : "file") : null,
//       created_at: new Date().toISOString(),
//       pending: true,
//     };

//     setMessages((prev) => [...prev, tempMessage]);

//     const currentText = messageText;
//     const currentFile = file;

//     setMessageText("");
//     setFile(null);
//     setFilePreview(null);
//     setShowEmojiPicker(false);

//     try {
//       const formData = new FormData();
//       if (currentText.trim()) formData.append("body", currentText);
//       if (currentFile) formData.append("attachment", currentFile);

//       const res = await axios.post(
//         `${API_BASE}/conversations/${selectedConversation.id}/messages`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       const newMessage = res.data.data;

//       setMessages((prev) =>
//         prev.map((msg) =>
//           msg.id === tempId ? { ...newMessage, pending: false } : msg
//         )
//       );

//       setConversations((prev) =>
//         prev.map((conv) =>
//           conv.id === selectedConversation.id ? { ...conv, last_message: newMessage } : conv
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) =>
//         prev.map((msg) =>
//           msg.id === tempId ? { ...msg, pending: false, failed: true } : msg
//         )
//       );
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const handleEmojiClick = (emojiData) => {
//     setMessageText((prev) => prev + emojiData.emoji);
//   };

//   // // REALTIME
//   useEffect(() => {
//     if (!selectedConversation) return;

//     const channelName = `conversation.${selectedConversation.id}`;
//     // eslint-disable-next-line no-unused-vars
//     const channel = echo.channel(channelName);

//     return () => {
//       echo.leave(channelName);
//     };
//   }, [selectedConversation]);
// // =========================================================
// // REALTIME LISTENER (تم تعديل الدالة للاستماع للحدث بنجاح)
// // =========================================================


//   useEffect(() => {
//     fetchCurrentUser();
//     fetchConversations();
//   }, []);

//   const filteredConversations = conversations.filter((conv) => {
//     const otherName = conv.patient?.user?.name || conv.doctor?.user?.name || "";
//     return otherName.toLowerCase().includes(search.toLowerCase());
//   });

//   const getOtherUser = (conv) => {
//     if (!currentUser) return null;
//     if (conv.doctor?.user_id === currentUser.id) return conv.patient?.user;
//     if (conv.patient?.user_id === currentUser.id) return conv.doctor?.user;
//     return null;
//   };

//   const getDisplayName = (conv) => {
//     const otherUser = getOtherUser(conv);
//     if (!otherUser) return "Unknown";
//     if (conv.doctor?.user_id === otherUser.id) return `Dr. ${otherUser.name}`;
//     return otherUser.name;
//   };

//   return (
//    <div className="h-full w-full max-w-full bg-gradient-to-br from-slate-50 via-white to-blue-50 antialiased overflow-hidden">
//     <div className="h-full w-full max-w-full flex overflow-hidden bg-white relative">
//         {/* ===================================================== */}
//         {/* SIDEBAR (إضافة كلاسات الاختفاء للموبايل) */}
//         {/* ===================================================== */}
//         <div className={`w-full md:w-[380px] lg:w-[420px] md:min-w-[380px] bg-white border-r border-slate-100 flex flex-col h-full transition-all duration-300 ${
//           selectedConversation ? "hidden md:flex" : "flex"
//         }`}>
//           {/* HEADER */}
//           <div className="px-4 py-5 md:px-6 md:py-6 border-b border-slate-100 bg-slate-50/60">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-xl md:text-2xl font-black tracking-tight text-slate-800">Messages</h1>
//                 <p className="text-xs font-medium text-slate-400 mt-0.5">Secure medical communication</p>
//               </div>
//               <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 text-lg md:text-xl">
//                 💬
//               </div>
//             </div>

//             {/* SEARCH */}
//             <div className="mt-4 md:mt-5 relative">
//               <input
//                 type="text"
//                 placeholder="Search conversations..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-4 py-2.5 md:py-3.5 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
//               />
//               <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</div>
//             </div>
//           </div>

//           {/* CONVERSATIONS */}
//           <div className="flex-1 overflow-y-auto px-3 py-3 md:px-4 md:py-4 space-y-2">
//             {filteredConversations.length === 0 ? (
//               <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
//                 No conversations found
//               </div>
//             ) : (
//               filteredConversations.map((conv) => {
//                 const otherUser = getOtherUser(conv);
//                 const isActive = selectedConversation?.id === conv.id;

//                 return (
//                   <div
//                     key={conv.id}
//                     onClick={() => openConversation(conv)}
//                     className={`group cursor-pointer rounded-2xl transition-all duration-200 border p-3 md:p-4 ${
//                       isActive
//                         ? "bg-blue-50/70 border-blue-200/60 shadow-sm"
//                         : "bg-white border-transparent hover:bg-slate-50 hover:border-slate-100"
//                     }`}
//                   >
//                     <div className="flex items-center gap-3 md:gap-4">
//                       {/* AVATAR */}
//                       <div className="relative flex-shrink-0">
//                         <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-base md:text-lg font-bold shadow-md">
//                           {otherUser?.name?.charAt(0)?.toUpperCase()}
//                         </div>
//                         <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-green-500 border-2 border-white" />
//                       </div>

//                       {/* INFO */}
//                       <div className="flex-1 min-w-0">
//                         <div className="flex justify-between items-center">
//                           <h2 className="font-semibold text-slate-800 text-sm truncate">{getDisplayName(conv)}</h2>
//                           {conv.unread_count > 0 && (
//                             <div className="min-w-[18px] h-4.5 md:min-w-[20px] md:h-5 rounded-full bg-blue-600 text-[9px] md:text-[10px] font-black text-white flex items-center justify-center px-1.5 animate-pulse">
//                               {conv.unread_count}
//                             </div>
//                           )}
//                         </div>

//                         <div className="flex justify-between items-center mt-1">
//                           <p className="text-xs text-slate-400 truncate pr-4">
//                             {conv.last_message?.body || "Start chatting..."}
//                           </p>
//                           {conv.last_message && (
//                             <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
//                               {new Date(conv.last_message.created_at).toLocaleTimeString([], {
//                                 hour: "2-digit",
//                                 minute: "2-digit",
//                               })}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         {/* ===================================================== */}
//         {/* CHAT AREA (قفل الطول وعزله ليصبح ريسبونسبف وثابت) */}
//         {/* ===================================================== */}
//         <div className={`flex-1 flex flex-col bg-slate-50/50 h-full relative transition-all duration-300 ${
//           selectedConversation ? "flex" : "hidden md:flex"
//         }`}>
//           {selectedConversation ? (
//             <>
//               {/* HEADER */}
//               <div className="sticky top-0 z-20 h-[75px] md:h-[85px] bg-white border-b border-slate-100 px-4 md:px-8 flex items-center justify-between flex-shrink-0 shadow-sm">
//                 <div className="flex items-center gap-3 md:gap-4">
                  
//                   {/* زر السهم للرجوع للخلف - يظهر فقط على شاشات الموبايل */}
//                   <button
//                     onClick={() => setSelectedConversation(null)}
//                     className="md:hidden w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
//                   >
//                     <ArrowLeft size={20} />
//                   </button>

//                   <div className="relative">
//                     <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-base md:text-lg font-bold shadow-md">
//                       {(getDisplayName(selectedConversation) || "U").charAt(0).toUpperCase()}
//                     </div>
//                     <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-green-500 border-2 border-white" />
//                   </div>

//                   <div>
//                     <h2 className="text-sm md:text-base font-bold text-slate-800">{getDisplayName(selectedConversation)}</h2>
//                     <p className="text-[11px] md:text-xs font-semibold text-green-500 flex items-center gap-1">
//                       <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-ping"></span> Active Now
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* MESSAGES */}
//               <div ref={messagesRef} className="flex-1 h-0 overflow-y-auto px-4 py-4 md:px-8 md:py-6 space-y-4">
//                 {loadingMessages ? (
//                   <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
//                     Loading medical history...
//                   </div>
//                 ) : (
//                   messages.map((msg) => {
//                     const isMine = msg.sender_id === currentUser?.id;

//                     return (
//                       <div
//                         key={msg.id}
//                         onMouseEnter={() => setHoveredMessage(msg.id)}
//                         onMouseLeave={() => setHoveredMessage(null)}
//                         className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"}`}
//                       >
//                         {/* تحسين عرض كتل الرسائل المتجاوبة لتصل إلى 85% في الهاتف بدلاً من الضيق */}
//                         <div className={`relative max-w-[85%] md:max-w-[65%] group flex items-center gap-2 ${isMine ? "flex-row" : "flex-row-reverse"}`}>
                          
//                           {/* أزرار التعديل والحذف (تظهر دائماً بلمسة خفيفة على شاشات اللمس للهواتف) */}
//                           {isMine && (hoveredMessage === msg.id || window.innerWidth < 768) && (
//                             <div className="absolute top-1/2 -translate-y-1/2 -left-20 z-10 flex items-center gap-1 bg-white border border-slate-100 shadow-xl rounded-xl p-1 opacity-0 group-hover:opacity-100 group-active:opacity-100 pointer-events-none group-hover:pointer-events-auto group-active:pointer-events-auto transition-all duration-250 animate-in fade-in zoom-in-95">
//                               {!msg.attachment && (
//                                 <button
//                                   onClick={() => {
//                                     setEditingMessage(msg);
//                                     setEditText(msg.body);
//                                   }}
//                                   className="w-7 h-7 md:w-8 md:h-8 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-blue-600 flex items-center justify-center transition-all"
//                                   title="Edit message"
//                                 >
//                                   <Pencil size={13} />
//                                 </button>
//                               )}
//                               <button
//                                 onClick={() => setDeletingMessageId(msg.id)}
//                                 className="w-7 h-7 md:w-8 md:h-8 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all"
//                                 title="Delete message"
//                               >
//                                 <Trash2 size={13} />
//                               </button>
//                             </div>
//                           )}

//                           {/* فقاعة الرسالة (تم تكبير الخط بناءً على طلبك لـ 16px) */}
//                           <div
//                             className={`px-4 py-2.5 md:py-3 rounded-2xl shadow-sm border ${
//                               isMine
//                                 ? "bg-blue-600 border-blue-600 text-white rounded-br-none"
//                                 : "bg-white border-slate-200/60 text-slate-800 rounded-bl-none"
//                             }`}
//                           >
//                             <p className="break-words leading-relaxed text-[16px] font-medium">{msg.body}</p>
                            
//                             {msg.attachment && (
//                               <div className="mt-2.5">
//                                 {msg.attachment_type === "image" ? (
//                                   <img
//                                     src={msg.attachment}
//                                     onClick={() => openPreview(msg.attachment)}
//                                     className="rounded-xl border border-slate-100 max-w-full md:max-w-[220px] max-h-[220px] object-cover cursor-zoom-in hover:opacity-90 transition shadow-sm"
//                                   />
//                                 ) : (
//                                   <a
//                                     href={msg.attachment}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className={`text-xs font-medium underline flex items-center gap-1 ${isMine ? "text-blue-100" : "text-blue-600"}`}
//                                   >
//                                     📎 View Attached Document
//                                   </a>
//                                 )}
//                               </div>
//                             )}

//                             <div className={`mt-2 text-[10px] flex items-center justify-end gap-1 font-medium ${isMine ? "text-blue-200" : "text-slate-400"}`}>
//                               <span>
//                                 {new Date(msg.created_at).toLocaleTimeString([], {
//                                   hour: "2-digit",
//                                   minute: "2-digit",
//                                 })}
//                               </span>
//                               {isMine && (
//                                 <span>{msg.pending ? "⏳" : msg.failed ? "❌" : "✓✓"}</span>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>

//               {/* INPUT CONTAINER */}
//               <div className="p-3 md:p-6 bg-white border-t border-slate-100 flex-shrink-0">
//                 <div className="relative border border-slate-200/80 rounded-2xl px-3 py-2 md:px-4 md:py-3 bg-slate-50/50">
//                   {showEmojiPicker && (
//                     <div className="absolute bottom-20 left-0 z-50 shadow-2xl scale-90 md:scale-100 origin-bottom-left">
//                       <EmojiPicker theme="light" onEmojiClick={handleEmojiClick} />
//                     </div>
//                   )}

//                   {file && (
//                     <div className="mb-3 inline-flex relative items-center gap-3 px-3 py-2 bg-white border border-slate-200 rounded-xl shadow-sm">
//                       <button
//                         onClick={() => {
//                           setFile(null);
//                           setFilePreview(null);
//                         }}
//                         className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-800 text-white text-[10px] flex items-center justify-center hover:bg-red-500 transition-colors"
//                       >
//                         <X size={10} />
//                       </button>
//                       {filePreview && <img src={filePreview} className="w-12 h-12 rounded-lg object-cover" />}
//                       <div className="text-left">
//                         <p className="text-xs font-semibold text-slate-800 truncate max-w-[150px]">{file.name}</p>
//                         <p className="text-[10px] text-slate-400 font-medium">{(file.size / 1024).toFixed(1)} KB</p>
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-end gap-2 md:gap-3">
//                     <div className="flex items-center gap-0.5 md:gap-1 mb-1">
//                       <button
//                         onClick={() => setShowEmojiPicker((prev) => !prev)}
//                         className="w-8 h-8 md:w-9 md:h-9 rounded-xl hover:bg-slate-200/60 flex items-center justify-center text-lg transition-colors"
//                       >
//                         😊
//                       </button>
//                       <label className="w-8 h-8 md:w-9 md:h-9 rounded-xl hover:bg-slate-200/60 flex items-center justify-center text-lg cursor-pointer transition-colors">
//                         📎
//                         <input
//                           type="file"
//                           hidden
//                           onChange={(e) => {
//                             const selected = e.target.files[0];
//                             setFile(selected);
//                             if (selected?.type.startsWith("image/")) {
//                               setFilePreview(URL.createObjectURL(selected));
//                             } else {
//                               setFilePreview(null);
//                             }
//                           }}
//                         />
//                       </label>
//                     </div>

//                     {/* تغيير حجم الخط في الكتابة لـ text-base لمنع عمل Zoom تلقائي مزعج في شاشات الـ iOS والأندرويد */}
//                     <textarea
//                       rows={1}
//                       value={messageText}
//                       onChange={(e) => setMessageText(e.target.value)}
//                       onKeyDown={handleKeyDown}
//                       placeholder="Type a secure medical message..."
//                       className="flex-1 min-h-[38px] py-2 bg-transparent resize-none outline-none text-base text-slate-800 placeholder:text-slate-400"
//                     />

//                     <button
//                       onClick={sendMessage}
//                       disabled={sending}
//                       className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center transition-all shadow-md shadow-blue-600/10 font-bold"
//                     >
//                       {sending ? "..." : "➤"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="flex-1 flex items-center justify-center p-8">
//               <div className="text-center max-w-sm">
//                 <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center text-3xl md:text-4xl mx-auto shadow-sm">
//                   🛡️
//                 </div>
//                 <h1 className="text-lg md:text-xl font-black mt-6 text-slate-800">Medical Messaging Platform</h1>
//                 <p className="text-slate-400 mt-2 text-sm leading-relaxed">
//                   Select a doctor or patient record to establish a secure real-time encrypted channel.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ===================================================== */}
//         {/* MODAL: IMAGE PREVIEW */}
//         {/* ===================================================== */}
//         {previewImage && (
//           <div
//             className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-[9999]"
//             onClick={() => setPreviewImage(null)}
//           >
//             <div
//               className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
//               onClick={(e) => e.stopPropagation()}
//               onWheel={(e) => {
//                 e.preventDefault();
//                 setZoom((prev) => {
//                   let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
//                   return Math.min(Math.max(newZoom, 1), 3);
//                 });
//               }}
//               onMouseDown={(e) => {
//                 isDragging.current = true;
//                 startPos.current = { x: e.clientX - position.x, y: e.clientY - position.y };
//               }}
//               onMouseUp={() => (isDragging.current = false)}
//               onMouseMove={(e) => {
//                 if (!isDragging.current) return;
//                 setPosition({ x: e.clientX - startPos.current.x, y: e.clientY - startPos.current.y });
//               }}
//             >
//               <img
//                 src={previewImage}
//                 draggable={false}
//                 className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
//                 style={{ transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)` }}
//                 alt="Medical asset preview"
//               />
//             </div>
//           </div>
//         )}

//         {/* ===================================================== */}
//         {/* MODAL: EDIT MESSAGE */}
//         {/* ===================================================== */}
//         {editingMessage && (
//           <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//             <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setEditingMessage(null)} />
//             <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
//               <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-bold">✏️</div>
//                   <div>
//                     <h3 className="font-bold text-slate-800 text-base">Edit Message</h3>
//                     <p className="text-xs text-slate-400">Make adjustments to your message.</p>
//                   </div>
//                 </div>
//                 <button onClick={() => setEditingMessage(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors">
//                   <X size={16} />
//                 </button>
//               </div>

//               <div className="p-6">
//                 <textarea
//                   value={editText}
//                   onChange={(e) => setEditText(e.target.value)}
//                   className="w-full min-h-[120px] p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-base leading-relaxed text-slate-800 transition-colors"
//                 />
//               </div>

//               <div className="px-6 py-4 bg-slate-50 flex justify-end gap-2 border-t border-slate-100">
//                 <button onClick={() => setEditingMessage(null)} className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
//                   Cancel
//                 </button>
//                 <button onClick={updateMessage} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors">
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* ===================================================== */}
//         {/* MODAL المخصص المطور: تأكيد الحذف الاحترافي */}
//         {/* ===================================================== */}
//         {deletingMessageId && (
//           <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//             <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-fade-in" onClick={() => setDeletingMessageId(null)} />
            
//             <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
//               <div className="p-6 text-center">
//                 <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4 border border-red-100 shadow-sm">
//                   <AlertTriangle size={28} />
//                 </div>
//                 <h3 className="text-lg font-black text-slate-800">Delete Message?</h3>
//                 <p className="text-slate-400 text-xs mt-1.5 px-2">Are you sure you want to delete this message? This action cannot be undone.</p>
                
//                 <div className="flex gap-3 mt-5">
//                   <button
//                     onClick={() => setDeletingMessageId(null)}
//                     className="flex-1 py-3 text-xs font-bold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 active:scale-95 transition-all"
//                   >
//                     No, Cancel
//                   </button>
//                   <button
//                     onClick={() => deleteMessage(deletingMessageId)}
//                     className="flex-1 py-3 text-xs font-bold text-white bg-red-500 rounded-xl hover:bg-red-600 shadow-md shadow-red-500/10 active:scale-95 transition-all"
//                   >
//                     Yes, Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }




// ***********************************************************************************************************

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import echo from "../../echo"; // استدعاء ملف echo المزود بـ Reverb/Pusher
import EmojiPicker from "emoji-picker-react";
import {
  Pencil,
  Trash2,
  AlertTriangle,
  X,
  ArrowLeft
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000/api";

export default function MedicalChatPage() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);

  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");

  const [currentUser, setCurrentUser] = useState(null);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // eslint-disable-next-line no-unused-vars
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const messagesRef = useRef(null);

  const token = localStorage.getItem("token");
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null); 
  const [previewImage, setPreviewImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });

  const [editingMessage, setEditingMessage] = useState(null);
  const [editText, setEditText] = useState("");

  const [deletingMessageId, setDeletingMessageId] = useState(null);
  const [hoveredMessage, setHoveredMessage] = useState(null);

  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const openPreview = (img) => {
    setPreviewImage(img);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  // تفريغ وحذف الرسالة
  const deleteMessage = async (messageId) => {
    try {
      await axios.delete(
        `${API_BASE}/messages/${messageId}`,
        authHeaders
      );

      setMessages((prev) =>
        prev.filter((msg) => msg.id !== messageId)
      );
      setDeletingMessageId(null);
    } catch (err) {
      console.error(err);
    }
  };

  // تعديل الرسالة
  const updateMessage = async () => {
    if (!editingMessage || !editText.trim()) return;

    try {
      const res = await axios.put(
        `${API_BASE}/messages/${editingMessage.id}`,
        {
          body: editText,
        },
        authHeaders
      );

      setMessages((prev) =>
        prev.map((m) =>
          m.id === editingMessage.id
            ? res.data.data
            : m
        )
      );

      setEditingMessage(null);
      setEditText("");
    } catch (err) {
      console.error(err);
    }
  };

  const scrollBottom = () => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollBottom();
  }, [messages]);

  // eslint-disable-next-line no-unused-vars
  const fetchCurrentUser = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/me`,
        authHeaders
      );
      setCurrentUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const fetchConversations = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/conversations`,
        authHeaders
      );
      setConversations(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };
// =========================================================
// REAL-TIME WEBSOCKET (LARAVEL REVERB / ECHO LISTENERS)
// =========================================================
useEffect(() => {
  if (!selectedConversation?.id || !echo) return;

  // 1. جلب الرسائل الأولية عند فتح المحادثة
  const fetchInitialMessages = async () => {
    setLoadingMessages(true);
    try {
      const res = await axios.get(
        `${API_BASE}/conversations/${selectedConversation.id}/messages`,
        authHeaders
      );
      setMessages(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMessages(false);
    }
  };

  fetchInitialMessages();

  // 2. الاستماع اللحظي عبر Private Channel
  const channelName = `conversation.${selectedConversation.id}`;
  
  // ⚠️ استخدام private بدلاً من channel العادية
  const channel = echo.private(channelName);

  // الاستماع للحدث (جرب message.sent أو MessageSent حسب الباك إند)
  channel.listen(".message.sent", (e) => {
    const incomingMessage = e.message || e;

    if (incomingMessage) {
      setMessages((prev) => {
        // التحقق مما إذا كانت الرسالة موجودة مسبقاً (سواء بـ ID الحقيقي أو المعلق)
        const exists = prev.some(
          (m) => m.id === incomingMessage.id || (m.pending && m.body === incomingMessage.body)
        );

        if (exists) {
          // استبدال الرسالة المعلقة ببيانات السيرفر الحقيقية
          return prev.map((m) =>
            m.pending && m.body === incomingMessage.body ? { ...incomingMessage, pending: false } : m
          );
        }

        return [...prev, incomingMessage];
      });

      // تحديث القائمة الجانبية فوراً
      setConversations((prev) =>
        prev.map((c) =>
          c.id === selectedConversation.id
            ? { ...c, last_message: incomingMessage }
            : c
        )
      );
    }
  });

  return () => {
    echo.leave(channelName);
  };
}, [selectedConversation?.id, echo]); // 👈 إضافة echo هنا ضرورية جداً


const sendMessage = async () => {
  if ((!messageText.trim() && !file) || !selectedConversation) return;

  const tempId = `temp-${Date.now()}`;
  const tempMessage = {
    id: tempId,
    conversation_id: selectedConversation.id,
    sender_id: currentUser?.id,
    body: messageText,
    attachment: file ? URL.createObjectURL(file) : null,
    attachment_type: file ? (file.type.startsWith("image/") ? "image" : "file") : null,
    created_at: new Date().toISOString(),
    pending: true,
  };

  // إظهار الرسالة فوراً للمرسل
  setMessages((prev) => [...prev, tempMessage]);

  const currentText = messageText;
  const currentFile = file;

  setMessageText("");
  setFile(null);
  setFilePreview(null);
  setShowEmojiPicker(false);

  try {
    const formData = new FormData();
    if (currentText.trim()) formData.append("body", currentText);
    if (currentFile) formData.append("attachment", currentFile);

    const res = await axios.post(
      `${API_BASE}/conversations/${selectedConversation.id}/messages`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const newMessage = res.data.data;

    // استبدال المؤقتة بالحقيقية
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === tempId ? { ...newMessage, pending: false } : msg
      )
    );

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selectedConversation.id ? { ...conv, last_message: newMessage } : conv
      )
    );
  } catch (err) {
    console.error(err);
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === tempId ? { ...msg, pending: false, failed: true } : msg
      )
    );
  }
};
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleEmojiClick = (emojiData) => {
    setMessageText((prev) => prev + emojiData.emoji);
  };

  const filteredConversations = conversations.filter((conv) => {
    const otherName = conv.patient?.user?.name || conv.doctor?.user?.name || "";
    return otherName.toLowerCase().includes(search.toLowerCase());
  });

  const getOtherUser = (conv) => {
    if (!currentUser) return null;
    if (conv.doctor?.user_id === currentUser.id) return conv.patient?.user;
    if (conv.patient?.user_id === currentUser.id) return conv.doctor?.user;
    return null;
  };

  const getDisplayName = (conv) => {
    const otherUser = getOtherUser(conv);
    if (!otherUser) return "Unknown";
    if (conv.doctor?.user_id === otherUser.id) return `Dr. ${otherUser.name}`;
    return otherUser.name;
  };

  return (
   <div className="h-full w-full max-w-full overflow-hidden flex flex-col antialiased">
    <div className="flex-1 w-full max-w-full flex overflow-hidden bg-white relative min-h-0"> {/* SIDEBAR */}
        <div className={`w-full md:w-[350px] lg:w-[400px] md:min-w-[320px] bg-white border-r border-slate-200 flex flex-col h-full transition-all duration-300 ${
          selectedConversation ? "hidden md:flex" : "flex"
        }`}>
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-black text-slate-800">Messages</h1>
                <p className="text-xs font-medium text-slate-400 mt-0.5">Secure medical communication</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md text-lg">
                💬
              </div>
            </div>

            <div className="mt-3 relative">
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-2 text-xs md:text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-1.5 min-h-0">
            {filteredConversations.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                No conversations found
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const otherUser = getOtherUser(conv);
                const isActive = selectedConversation?.id === conv.id;

                return (
                  <div
                    key={conv.id}
                    onClick={() => openConversation(conv)}
                    className={`group cursor-pointer rounded-xl transition-all duration-200 border p-3 ${
                      isActive
                        ? "bg-blue-50/80 border-blue-200 shadow-sm"
                        : "bg-white border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-sm md:text-base font-bold shadow-sm">
                          {otherUser?.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <h2 className="font-bold text-slate-800 text-xs md:text-sm truncate">{getDisplayName(conv)}</h2>
                          {conv.unread_count > 0 && (
                            <div className="min-w-[18px] h-4.5 rounded-full bg-blue-600 text-[9px] font-black text-white flex items-center justify-center px-1 animate-pulse">
                              {conv.unread_count}
                            </div>
                          )}
                        </div>

                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-slate-400 truncate pr-2">
                            {conv.last_message?.body || "Start chatting..."}
                          </p>
                          {conv.last_message && (
                            <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
                              {new Date(conv.last_message.created_at).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* CHAT AREA */}
        <div className={`flex-1 flex flex-col bg-slate-50/50 h-full min-w-0 relative transition-all duration-300 ${
          selectedConversation ? "flex" : "hidden md:flex"
        }`}>
          {selectedConversation ? (
            <>
              {/* FIXED HEADER */}
              <div className="sticky top-0 z-20 h-16 md:h-20 bg-white border-b border-slate-200/80 px-4 md:px-6 flex items-center justify-between flex-shrink-0 shadow-sm">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <div className="relative flex-shrink-0">
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm md:text-base font-bold shadow-sm">
                      {(getDisplayName(selectedConversation) || "U").charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-sm md:text-base font-bold text-slate-800 truncate">{getDisplayName(selectedConversation)}</h2>
                    <p className="text-[10px] md:text-xs font-semibold text-green-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-ping"></span> Active Now
                    </p>
                  </div>
                </div>
              </div>

              {/* MESSAGES CONTAINER */}
              <div ref={messagesRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 md:space-y-4 min-h-0">
                {loadingMessages ? (
                  <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                    Loading medical history...
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.sender_id === currentUser?.id;

                    return (
                      <div
                        key={msg.id}
                        onMouseEnter={() => setHoveredMessage(msg.id)}
                        onMouseLeave={() => setHoveredMessage(null)}
                        className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`relative max-w-[88%] sm:max-w-[75%] md:max-w-[65%] group flex items-center gap-2 ${isMine ? "flex-row" : "flex-row-reverse"}`}>
                          {isMine && (hoveredMessage === msg.id || window.innerWidth < 768) && (
                            <div className="absolute top-1/2 -translate-y-1/2 -left-16 z-10 flex items-center gap-1 bg-white border border-slate-200 shadow-md rounded-lg p-1 transition-all">
                              {!msg.attachment && (
                                <button
                                  onClick={() => {
                                    setEditingMessage(msg);
                                    setEditText(msg.body);
                                  }}
                                  className="w-6 h-6 rounded text-slate-500 hover:bg-slate-100 hover:text-blue-600 flex items-center justify-center"
                                  title="Edit message"
                                >
                                  <Pencil size={12} />
                                </button>
                              )}
                              <button
                                onClick={() => setDeletingMessageId(msg.id)}
                                className="w-6 h-6 rounded text-slate-400 hover:bg-red-50 hover:text-red-500 flex items-center justify-center"
                                title="Delete message"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          )}

                          <div
                            className={`px-3.5 py-2.5 md:px-4 md:py-3 rounded-2xl shadow-sm border ${
                              isMine
                                ? "bg-blue-600 border-blue-600 text-white rounded-br-none"
                                : "bg-white border-slate-200 text-slate-800 rounded-bl-none"
                            }`}
                          >
                            <p className="break-words leading-relaxed text-sm md:text-base font-medium">{msg.body}</p>
                            
                            {msg.attachment && (
                              <div className="mt-2">
                                {msg.attachment_type === "image" ? (
                                  <img
                                    src={msg.attachment}
                                    onClick={() => openPreview(msg.attachment)}
                                    className="rounded-lg border border-slate-100 max-w-full max-h-[200px] object-cover cursor-zoom-in hover:opacity-90 transition shadow-sm"
                                  />
                                ) : (
                                  <a
                                    href={msg.attachment}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`text-xs font-medium underline flex items-center gap-1 ${isMine ? "text-blue-100" : "text-blue-600"}`}
                                  >
                                    📎 View Attached Document
                                  </a>
                                )}
                              </div>
                            )}

                            <div className={`mt-1.5 text-[10px] flex items-center justify-end gap-1 font-medium ${isMine ? "text-blue-200" : "text-slate-400"}`}>
                              <span>
                                {new Date(msg.created_at).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                              {isMine && (
                                <span>{msg.pending ? "⏳" : msg.failed ? "❌" : "✓✓"}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* INPUT BOX */}
              <div className="p-3 md:p-4 bg-white border-t border-slate-200/80 flex-shrink-0">
                <div className="relative border border-slate-200 rounded-xl px-3 py-2 bg-slate-50/50">
                  {showEmojiPicker && (
                    <div className="absolute bottom-16 left-0 z-50 shadow-xl scale-90 md:scale-100 origin-bottom-left">
                      <EmojiPicker theme="light" onEmojiClick={handleEmojiClick} />
                    </div>
                  )}

                  {file && (
                    <div className="mb-2 inline-flex relative items-center gap-2 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <button
                        onClick={() => {
                          setFile(null);
                          setFilePreview(null);
                        }}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-800 text-white text-[9px] flex items-center justify-center hover:bg-red-500 transition-colors"
                      >
                        <X size={8} />
                      </button>
                      {filePreview && <img src={filePreview} className="w-10 h-10 rounded object-cover" />}
                      <div className="text-left">
                        <p className="text-xs font-semibold text-slate-800 truncate max-w-[120px]">{file.name}</p>
                        <p className="text-[9px] text-slate-400 font-medium">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-end gap-2">
                    <div className="flex items-center gap-1 mb-1">
                      <button
                        onClick={() => setShowEmojiPicker((prev) => !prev)}
                        className="w-7 h-7 md:w-8 md:h-8 rounded-lg hover:bg-slate-200/60 flex items-center justify-center text-base transition-colors"
                      >
                        😊
                      </button>
                      <label className="w-7 h-7 md:w-8 md:h-8 rounded-lg hover:bg-slate-200/60 flex items-center justify-center text-base cursor-pointer transition-colors">
                        📎
                        <input
                          type="file"
                          hidden
                          onChange={(e) => {
                            const selected = e.target.files[0];
                            setFile(selected);
                            if (selected?.type.startsWith("image/")) {
                              setFilePreview(URL.createObjectURL(selected));
                            } else {
                              setFilePreview(null);
                            }
                          }}
                        />
                      </label>
                    </div>

                    <textarea
                      rows={1}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type a message..."
                      className="flex-1 min-h-[36px] py-1.5 bg-transparent resize-none outline-none text-sm text-slate-800 placeholder:text-slate-400"
                    />

                    <button
                      onClick={sendMessage}
                      disabled={sending}
                      className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center transition-all shadow-sm font-bold text-sm"
                    >
                      {sending ? "..." : "➤"}
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6 text-center">
              <div className="max-w-xs">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl mx-auto shadow-sm">
                  🛡️
                </div>
                <h1 className="text-base font-bold mt-4 text-slate-800">Medical Messaging Platform</h1>
                <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                  Select a chat from the sidebar to start messaging.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* MODALS */}
        {previewImage && (
          <div
            className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-[9999]"
            onClick={() => setPreviewImage(null)}
          >
            <div
              className="relative w-[90vw] h-[85vh] flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => {
                e.preventDefault();
                setZoom((prev) => Math.min(Math.max(prev + (e.deltaY < 0 ? 0.1 : -0.1), 1), 3));
              }}
              onMouseDown={(e) => {
                isDragging.current = true;
                startPos.current = { x: e.clientX - position.x, y: e.clientY - position.y };
              }}
              onMouseUp={() => (isDragging.current = false)}
              onMouseMove={(e) => {
                if (!isDragging.current) return;
                setPosition({ x: e.clientX - startPos.current.x, y: e.clientY - startPos.current.y });
              }}
            >
              <img
                src={previewImage}
                draggable={false}
                className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
                style={{ transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)` }}
                alt="Medical asset preview"
              />
            </div>
          </div>
        )}

        {editingMessage && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setEditingMessage(null)} />
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">✏️</span>
                  <h3 className="font-bold text-slate-800 text-sm">Edit Message</h3>
                </div>
                <button onClick={() => setEditingMessage(null)} className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center">
                  <X size={14} />
                </button>
              </div>

              <div className="p-4">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full min-h-[100px] p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-sm leading-relaxed text-slate-800"
                />
              </div>

              <div className="px-5 py-3 bg-slate-50 flex justify-end gap-2 border-t border-slate-100">
                <button onClick={() => setEditingMessage(null)} className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                  Cancel
                </button>
                <button onClick={updateMessage} className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {deletingMessageId && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setDeletingMessageId(null)} />
            
            <div className="relative w-full max-w-xs bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden p-5 text-center">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-3 border border-red-100 shadow-sm">
                <AlertTriangle size={22} />
              </div>
              <h3 className="text-base font-bold text-slate-800">Delete Message?</h3>
              <p className="text-slate-400 text-xs mt-1">This action cannot be undone.</p>
              
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setDeletingMessageId(null)}
                  className="flex-1 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteMessage(deletingMessageId)}
                  className="flex-1 py-2 text-xs font-bold text-white bg-red-500 hover:bg-red-600 rounded-lg shadow-sm transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&7


