// 소셜 로그인 (카카오, 구글, 네이버)
// 버튼을 누르면 각 회사 로그인 화면으로 이동했다가,
// 로그인이 끝나면 index.html 로 돌아옵니다.

const socialButtons = document.querySelectorAll('.social-button');

socialButtons.forEach(function (button) {
  button.addEventListener('click', async function () {
    const provider = button.dataset.provider;

    if (!supabaseClient) {
      showMessage('social-message', supabaseSetupError, 'error');
      return;
    }

    // 네이버는 Supabase 기본 로그인 목록에 없어 아직 연결하지 않음
    if (provider === 'naver') {
      showMessage('social-message', '네이버 로그인은 준비 중입니다. 카카오나 구글로 로그인해 주세요.', 'error');
      return;
    }

    // 파일을 더블클릭해서 연 경우(file://)는 로그인 후 돌아올 주소가 없음
    if (location.protocol === 'file:') {
      showMessage('social-message', '소셜 로그인은 Live Server 같은 http 주소에서 열어야 사용할 수 있습니다.', 'error');
      return;
    }

    button.disabled = true;
    showMessage('social-message', '로그인 화면으로 이동합니다...', 'success');

    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: new URL('index.html', location.href).href, // 로그인 후 돌아올 곳
      },
    });

    if (error) {
      showMessage('social-message', toKorean(error), 'error');
      button.disabled = false;
    }
  });
});
