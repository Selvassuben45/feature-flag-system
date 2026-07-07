/*
|--------------------------------------------------------------------------
| Email Validation
|--------------------------------------------------------------------------
*/

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/*
|--------------------------------------------------------------------------
| Password Validation
|--------------------------------------------------------------------------
|
| Minimum 8 characters
| At least one uppercase
| At least one lowercase
| At least one number
| At least one special character
|
*/

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#^()_+=-])[A-Za-z\d@$!%*?&.#^()_+=-]{8,}$/;

/*
|--------------------------------------------------------------------------
| Signup Validation
|--------------------------------------------------------------------------
*/

export const validateSignup = (formData) => {
  const errors = {};

  if (!formData.organizationId) {
    errors.organizationId = "Please select an organization.";
  }

  if (!formData.name.trim()) {
    errors.name = "Name is required.";
  } else if (formData.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters.";
  }

  if (!formData.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formData.password) {
    errors.password = "Password is required.";
  } else if (!passwordRegex.test(formData.password)) {
    errors.password =
      "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.";
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = "Confirm Password is required.";
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
};

/*
|--------------------------------------------------------------------------
| Login Validation
|--------------------------------------------------------------------------
*/

export const validateLogin = (formData) => {
  const errors = {};

  if (!formData.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formData.password) {
    errors.password = "Password is required.";
  }

  return errors;
};
