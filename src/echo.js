// import Echo from "laravel-echo";
// import Pusher from "pusher-js";

// window.Pusher = Pusher;

// const echo = new Echo({
//     broadcaster: "reverb",
//     key: "fzig6x5xriyf5wpjtpax",
//     wsHost: "127.0.0.1",
//     wsPort: 8080,
//     forceTLS: false,
//     enabledTransports: ["ws"],

//     authEndpoint: "http://127.0.0.1:8000/broadcasting/auth",

//     auth: {
//         headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//     },
// });
// export default echo;








import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

const token = localStorage.getItem('token') || localStorage.getItem('auth_token');

const echo = new Echo({
    broadcaster: 'pusher',
    key: 'fzig6x5xriyf5wpjtpax', // 🔴 استبدلي هذا بالمفتاح الحقيقي من Pusher Dashboard
    cluster: 'mt1',
    forceTLS: true,
    authEndpoint: 'http://127.0.0.1:8000/api/broadcasting/auth',
    auth: {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
        },
    },
});

export default echo;
// import Echo from 'laravel-echo';
// import Pusher from 'pusher-js';

// window.Pusher = Pusher;

// const token = localStorage.getItem('token') || localStorage.getItem('auth_token');

// const echo = new Echo({
//     broadcaster: 'pusher',
//     key: 'app-key', // ضع أي اسم مفتاح معرف في ملف .env بالباك إند (مثل: local-key)
//     wsHost: window.location.hostname, // أو '127.0.0.1'
//     wsPort: 6001, // المنفذ الخاص بالسيرفر المحلي (مثل 6001 لـ Websockets أو 8080 لـ Reverb)
//     wssPort: 6001,
//     forceTLS: false,
//     encrypted: false,
//     disableStats: true,
//     enabledTransports: ['ws', 'wss'], // 🔴 يمنع محاولة الاتصال بـ sockjs الخاص بسيرفرات Pusher السحابية
//     authEndpoint: 'http://127.0.0.1:8000/api/broadcasting/auth',
//     auth: {
//         headers: {
//             Authorization: `Bearer ${token}`,
//             Accept: 'application/json',
//         },
//     },
// });

// export default echo;