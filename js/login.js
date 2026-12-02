// 로그인 (로그인.html)

const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const button = loginForm.querySelector('button');

  if (!supabaseClient) {
    showMessage('login-message', supabaseSetupError, 'error');
    return;
  }

  if (!email || !password) {
    showMessage('login-message', '아이디(이메일)와 비밀번호를 모두 입력해 주세요.', 'error');
    return;
  }

  button.disabled = true;
  showMessage('login-message', '로그인하는 중입니다...', 'success');

  try {
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      showMessage('login-message', toKorean(error), 'error');
      return;
    }

    // 로그인 성공 → 메인 페이지로 이동
    showMessage('login-message', '로그인되었습니다. 메인 페이지로 이동합니다.', 'success');
    setTimeout(function () {
      location.href = 'index.html';
    }, 800);
  } catch (error) {
    showMessage('login-message', toKorean(error), 'error');
  } finally {
    button.disabled = false;
  }
});
