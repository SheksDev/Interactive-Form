
const fullName = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirmPassword');
const submitForm = document.querySelector('#myForm');
const inputs = document.querySelectorAll('input');

inputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.style.border = '#DDA0DD solid 2px';
  });
});

function handleError(input, message) {
  const parent = input.parentElement;
  const errorMsg = parent.querySelector('.errorMsg');

  input.classList.add('error');
  input.classList.remove('success');

  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
}

function handleSuccess(input) {
  const parent = input.parentElement;
  const errorMsg = parent.querySelector('.errorMsg');

  input.classList.add('success');
  input.classList.remove('error');

  errorMsg.style.display = 'none';
}

fullName.addEventListener('input', () => {
  const nameValue = fullName.value.trim();

  if(nameValue === "") {
    handleError(fullName, 'Please enter your full name');
  } else {
    handleSuccess(fullName);
  };
});

fullName.addEventListener('blur', () => {
  fullName.style.border = 'gainsboro solid 1px';
});

email.addEventListener('input', () => {
  const emailValue = email.value.trim();

  if(emailValue === "") {
    handleError(email, 'Please provide your email address');
  } else if(!emailValue.includes('@') || !emailValue.includes('.')) {
    handleError(email, 'Please provide a valid email address');
  } else {
    handleSuccess(email);
  }
});

email.addEventListener('blur', () => {
  email.style.border = 'gainsboro solid 1px';
});

phone.addEventListener('input', () => {
  const phoneValue = phone.value.trim();

  if(phoneValue === "") {
    handleError(phone, 'Please enter your phone number');
  } else {
    handleSuccess(phone);
  }
});

phone.addEventListener('blur', () => {
  phone.style.border = 'gainsboro solid 1px';
});

function handlePasswordStrength(input, strength) {
  const parent = input.parentElement;
  const strengthMsg = parent.querySelector('.strength');

  if (strength == 0){
    strengthMsg.textContent = "";
    strengthMsg.style.display = 'none';
  }else if (strength <= 1) {
    strengthMsg.textContent = 'Weak Password';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'red';
    input.classList.add('error');
  } else if (strength == 2 || strength == 3) {
    strengthMsg.textContent = 'Medium Strength';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'orange';
  } else if (strength > 3) {
    strengthMsg.textContent = 'Strong Password';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'green';
  }
}

password.addEventListener('input', () => {
  const passwordValue = password.value.trim();
  
  let strength = 0;

  if(passwordValue === "") {
    handleError(password, 'Please enter password');
    strength = 0;
  } else if (passwordValue.length < 8 ) {
    handleError(password, 'Password must be at least 8 characters');
  };

  if (passwordValue.length >= 8) {
    strength++;
    handleSuccess(password);
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[0-9]/.test(passwordValue)) strength++;
    if (/[\W_]/.test(passwordValue)) strength++;
  };

  handlePasswordStrength(password, strength);
});

password.addEventListener('blur', () => {
  const passwordValue = password.value.trim();
  password.style.border = 'gainsboro solid 1px';
});

confirmPassword.addEventListener('input', () => {
  const passwordValue = confirmPassword.value.trim();

  if(passwordValue === "") {
    handleError(confirmPassword, 'Please reconfirm password');
  } else if(passwordValue !== password.value.trim()) {
    handleError(confirmPassword, 'Password enter correct password');
  } else {
    handleSuccess(confirmPassword);
  }
});

confirmPassword.addEventListener('blur', () => {
  confirmPassword.style.border = 'gainsboro solid 1px';
});

submitForm.addEventListener('submit', (e) => {

  const errorPopUp = document.querySelector('#errorPopUp');
  const successPopUp = document.querySelector('#successPopUp');
  const errorBtn = document.querySelector('#errorPopUp button');

  e.preventDefault();

  if(fullName.classList.contains('error') || email.classList.contains('error') || phone.classList.contains('error') || password.classList.contains('error') || confirmPassword.classList.contains('error')) {
    errorPopUp.style.display = 'flex';
    errorBtn.addEventListener('click', () => {
      errorPopUp.style.display = 'none';
    })
  } else {
    successPopUp.style.display = 'flex';
  }
});