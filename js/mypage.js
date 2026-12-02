// 내 정보 (mypage.html)
// 로그인한 회원만 볼 수 있고, 로그인하지 않았으면 로그인 페이지로 보냅니다.

const LOGIN_PAGE = '로그인.html';

// 로그인 방법을 한글로
const providerNames = {
  email: '이메일',
  google: '구글',
  kakao: '카카오',
};

// 2026-12-02T09:30:00Z → 2026년 12월 2일
function formatDate(text) {
  return new Date(text).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

async function showMyPage() {
  if (!supabaseClient) {
    location.replace(LOGIN_PAGE);
    return;
  }

  // 서버에 지금 로그인한 회원이 누구인지 물어봄
  const { data, error } = await supabaseClient.auth.getUser();
  const user = data && data.user;

  if (error || !user) {
    location.replace(LOGIN_PAGE); // 로그인하지 않았으면 로그인 페이지로
    return;
  }

  // 여러 방법으로 로그인한 적이 있으면 모두 보여줌 (예: 이메일, 구글)
  const providers = (user.app_metadata && user.app_metadata.providers) || [user.app_metadata.provider];

  document.getElementById('my-email').textContent = user.email || '-';
  document.getElementById('my-created').textContent = formatDate(user.created_at);
  document.getElementById('my-provider').textContent = providers
    .map(function (name) { return providerNames[name] || name; })
    .join(', ');

  document.getElementById('mypage-box').hidden = false;
}

showMyPage();
