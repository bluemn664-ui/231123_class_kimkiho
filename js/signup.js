// 회원가입 (회원가입.html)

const signupForm = document.getElementById('signup-form');

signupForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const passwordCheck = document.getElementById('signup-password-check').value;
  const button = signupForm.querySelector('button');

  if (!supabaseClient) {
    showMessage('signup-message', supabaseSetupError, 'error');
    return;
  }

  // 입력값 확인
  if (!email || !password || !passwordCheck) {
    showMessage('signup-message', '모든 칸을 입력해 주세요.', 'error');
    return;
  }
  if (!isEmail(email)) {
    showMessage('signup-message', '이메일 형식이 올바르지 않습니다.', 'error');
    return;
  }
  if (password.length < 6) {
    showMessage('signup-message', '비밀번호는 6자 이상이어야 합니다.', 'error');
    return;
  }
  if (password !== passwordCheck) {
    showMessage('signup-message', '비밀번호가 서로 다릅니다. 다시 확인해 주세요.', 'error');
    return;
  }

  button.disabled = true;
  showMessage('signup-message', '회원가입하는 중입니다...', 'success');

  try {
    const { data, error } = await supabaseClient.auth.signUp({ email, password });

    if (error) {
      showMessage('signup-message', toKorean(error), 'error');
      return;
    }

    // 이메일 인증을 켜 둔 경우, 이미 가입된 이메일이면 identities 가 비어서 옴
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      showMessage('signup-message', '이미 가입된 이메일입니다.', 'error');
      return;
    }

    signupForm.reset();

    if (data.session) {
      // 이메일 인증을 꺼 둔 경우: 바로 로그인된 상태 → 메인 페이지로
      showMessage('signup-message', '회원가입이 완료되었습니다. 메인 페이지로 이동합니다.', 'success');
      setTimeout(function () {
        location.href = 'index.html';
      }, 1200);
    } else {
      // 이메일 인증을 켜 둔 경우: 메일 인증 후 로그인
      showMessage('signup-message', '회원가입 신청이 완료되었습니다. 메일함에서 인증 링크를 누른 뒤 로그인해 주세요.', 'success');
    }
  } catch (error) {
    showMessage('signup-message', toKorean(error), 'error');
  } finally {
    button.disabled = false;
  }
});
