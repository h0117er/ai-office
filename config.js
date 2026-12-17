/* ============================================================
   AI 오피스 설정 파일
   ------------------------------------------------------------
   1) firebaseConfig 를 채우면 자동으로 Firebase Realtime Database 와
      실시간 동기화 모드로 바뀝니다. 비워두면 DEMO_MODE —
      이 브라우저의 로컬 저장소에만 기록됩니다.
   2) accessPasswordHash 를 비워두면 이 기기에서 처음 정한 접속
      비밀번호를 브라우저에(해시로) 저장합니다. 여러 기기에서 같은
      비밀번호를 쓰려면 해시를 여기에 넣으세요.
      (해시 만드는 법: 사이트 → 연동 가이드 → "비밀번호 해시 만들기")
   ============================================================ */
window.AI_OFFICE_CONFIG = {
  // 예: "9f2c...(64자리)"  — 비워두면 기기별 비밀번호
  accessPasswordHash: "",

  // Firebase 콘솔 → 프로젝트 설정 → 내 앱 → SDK 설정 및 구성 에서 복사
  firebaseConfig: {
    apiKey: "AIzaSyCgx41eYrpzuPdEhqvNj5i5p7EkyNkQjMQ",
    authDomain: "ai-management-b4e9b.firebaseapp.com",
    databaseURL: "https://ai-management-b4e9b-default-rtdb.firebaseio.com",
    projectId: "ai-management-b4e9b",
    storageBucket: "ai-management-b4e9b.firebasestorage.app",
    messagingSenderId: "727317187283",
    appId: "1:727317187283:web:09dd262c9148209e0ea226",
    measurementId: "G-2EJSPSWF8L"
  },

  // 실시간 동기화 주기 (밀리초). Firebase 모드에서만 사용됩니다.
  syncIntervalMs: 3000
};
