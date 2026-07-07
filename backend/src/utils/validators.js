/*
|--------------------------------------------------------------------------
| Validate Email
|--------------------------------------------------------------------------
*/

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/*
|--------------------------------------------------------------------------
| Validate Password
|--------------------------------------------------------------------------
*/

const isStrongPassword = (password) => {

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  return passwordRegex.test(password);
};

module.exports = {
  isValidEmail,
  isStrongPassword
};