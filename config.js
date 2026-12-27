/* 여행 앱 설정.
   firebase가 null이면 고친 내용이 각자 기기에만 저장돼요.
   Firebase 설정을 넣으면 같은 주소를 여는 사람들이 같은 내용을 함께 보고 고쳐요. (README.md 참고)

   예)
   firebase: {
     apiKey: "...",
     authDomain: "...firebaseapp.com",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   }
*/
window.TRIP_CONFIG = {
  tripId: "paris-london-2027",
  firebase: {
    apiKey: "AIzaSyDzErDGtMzoOAQHT0cZFXGYjZNVh2OvbPE",
    authDomain: "sh-gr-paris-trip.firebaseapp.com",
    projectId: "sh-gr-paris-trip",
    storageBucket: "sh-gr-paris-trip.firebasestorage.app",
    messagingSenderId: "91857994026",
    appId: "1:91857994026:web:0fbbb0d8496a8b8a251e53",
    measurementId: "G-V2DW6Y00GV"
  }
};
