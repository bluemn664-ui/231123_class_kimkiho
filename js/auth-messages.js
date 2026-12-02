// 로그인 · 회원가입 페이지가 함께 쓰는 기능

// 결과 메시지 보여주기 (type: 'success' 또는 'error')
function showMessage(id, text, type) {
  const box = document.getElementById(id);
  box.textContent = text;
  box.className = 'login-message is-' + type;
}

// Supabase 오류를 한국어 문장으로 바꾸기
function toKorean(error) {
  const messages = {
    invalid_credentials: '아이디(이메일) 또는 비밀번호가 틀렸습니다.',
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

// 이메일 형식 확인
function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}
