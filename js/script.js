const card = document.querySelector('#card');
const form = document.querySelector('#form');
const error = document.querySelector('#error');
const email = document.querySelector('#email');
const success = document.querySelector('#success');
const successMail = document.querySelector('#success-mail');
const dismiss = document.querySelector('#dismiss');

// email判定

const isVaild = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// エラー表示

const showError = msg => {
  error.textContent = msg;
  email.classList.add('input-error');
};

// エラー解除

const clearError = () => {
  error.textContent = "";
  email.classList.remove = ('input-error');
}

// 送信処理

form.addEventListener('submit', e => {
  e.preventDefault();

  const value = email.value.trim();

  if (!value) return showError("Email is required");
  if (!isVaild(value)) return showError("Valid email required");

  clearError();
  successMail.textContent = value;
  card.style.display = "none";
  success.style.display = "block";
});

// 入力中はエラーを消す

email.addEventListener('input', clearError);

// 戻る
dismiss.addEventListener('click', () => {
  success.style.display = "none";
  card.style.display = "block";
  email.value = "";
  email.focus();
});