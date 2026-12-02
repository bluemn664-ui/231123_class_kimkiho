// 메인 페이지 오른쪽 위 로그인 / 로그아웃 버튼

const loginLink = document.getElementById('login-link');
const logoutButton = document.getElementById('logout-button');
const mypageLink = document.getElementById('mypage-link');

// 로그인 상태에 맞게 버튼 바꾸기
function showAuthButton(session) {
  loginLink.hidden = Boolean(session);
  logoutButton.hidden = !session;
  mypageLink.hidden = !session; // "내 정보"는 로그인했을 때만
}

if (supabaseClient) {
  // 페이지를 열 때 로그인 상태 확인
  supabaseClient.auth.getSession().then(function (result) {
    showAuthButton(result.data.session);
  });

  // 로그인 · 로그아웃이 일어나면 버튼도 바꾸기
  supabaseClient.auth.onAuthStateChange(function (event, session) {
    showAuthButton(session);
  });

  logoutButton.addEventListener('click', async function () {
    await supabaseClient.auth.signOut();
    showAuthButton(null);
  });
}
