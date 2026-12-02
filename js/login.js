// 로그인 · 회원가입 (Supabase Auth)

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

// 결과 메시지 보여주기 (type: 'success' 또는 'error')
function showMessage(id, text, type) {
  const box = document.getElementById(id);
  box.textContent = text;
  box.className = 'login-message is-' + type;
}

// Supabase 오류를 한국어 문장으로 바꾸기
function toKorean(error) {
  const messages = {
    invalid_credentials: '이메일 또는 비밀번호가 틀렸습니다.',
    email_not_confirmed: '이메일 인증이 아직 끝나지 않았습니다. 메일함에서 인증 링크를 눌러 주세요.',
    user_already_exists: '이미 가입된 이메일입니다.',
    email_exists: '이미 가입된 이메일입니다.',
    weak_password: '비밀번호가 너무 약합니다. 6자 이상으로 입력해 주세요.',
    email_address_invalid: '사용할 수 없는 이메일 주소입니다.',
    validation_failed: '이메일 또는 비밀번호 형식이 올바르지 않습니다.',
    signup_disabled: '지금은 회원가입을 받지 않습니다.',
    over_email_send_rate_limit: '인증 메일을 너무 자주 요청했습니다. 잠시 후 다시 시도해 주세요.',
    over_request_rate_limit: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
  };

  if (messages[error.code]) {
    return messages[error.code];
  }
  if (error.name === 'AuthRetryableFetchError' || error.status === 0) {
    return '서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.';
  }

  console.error(error);
  return '문제가 생겼습니다. 잠시 후 다시 시도해 주세요.';
}

// 입력값 확인 (틀리면 메시지를 반환)
function checkInput(email, password) {
  if (!email || !password) {
    return '이메일과 비밀번호를 모두 입력해 주세요.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return '이메일 형식이 올바르지 않습니다.';
  }
  if (password.length < 6) {
    return '비밀번호는 6자 이상이어야 합니다.';
  }
  return '';
}

// ---------- 로그인 ----------
loginForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const button = loginForm.querySelector('button');

  if (!supabaseClient) {
    showMessage('login-message', supabaseSetupError, 'error');
    return;
  }

  // 로그인은 6자 검사 없이 빈칸만 확인
  if (!email || !password) {
    showMessage('login-message', '이메일과 비밀번호를 모두 입력해 주세요.', 'error');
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

// ---------- 회원가입 ----------
signupForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const button = signupForm.querySelector('button');

  if (!supabaseClient) {
    showMessage('signup-message', supabaseSetupError, 'error');
    return;
  }

  const inputError = checkInput(email, password);
  if (inputError) {
    showMessage('signup-message', inputError, 'error');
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

    if (data.session) {
      showMessage('signup-message', '회원가입이 완료되었습니다. 위에서 로그인해 주세요.', 'success');
    } else {
      showMessage('signup-message', '회원가입 신청이 완료되었습니다. 메일함에서 인증 링크를 누른 뒤 로그인해 주세요.', 'success');
    }
    signupForm.reset();
  } catch (error) {
    showMessage('signup-message', toKorean(error), 'error');
  } finally {
    button.disabled = false;
  }
});
