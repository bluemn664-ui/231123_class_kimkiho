// Supabase 연결 (로그인, 회원가입에서 사용)
// 주소와 키는 js/config.js 에 있는 값을 그대로 씁니다.
// 이 파일보다 먼저 Supabase 라이브러리와 js/config.js 를 불러와야 해요.

// Secret Key(관리자용 키)가 들어 있으면 연결하지 않습니다.
function isSecretKey(key) {
  if (key.startsWith('sb_secret_')) {
    return true;
  }

  // 예전 방식 키(eyJ...)는 안에 적힌 역할(role)이 service_role 이면 관리자용
  try {
    const payload = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.role === 'service_role';
  } catch (error) {
    return false;
  }
}

let supabaseClient = null;
let supabaseSetupError = '';

if (!SUPABASE_URL || !SUPABASE_KEY) {
  supabaseSetupError = 'Supabase 연결 정보가 없습니다. js/config.js 에 주소와 Publishable Key를 넣어 주세요.';
} else if (isSecretKey(SUPABASE_KEY)) {
  supabaseSetupError = 'Secret Key는 사용할 수 없습니다. js/config.js 에 Publishable Key를 넣어 주세요.';
} else if (!window.supabase) {
  supabaseSetupError = 'Supabase 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.';
} else {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}
