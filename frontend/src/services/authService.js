import api from "./api";

/*
|--------------------------------------------------------------------------
| Signup
|--------------------------------------------------------------------------
*/

export const signup = async (data) => {
  const response = await api.post("/auth/signup", data);

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

export const login = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Organization Admin Login
|--------------------------------------------------------------------------
*/

export const adminLogin = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Super Admin Login
|--------------------------------------------------------------------------
*/

export const superAdminLogin = async (data) => {
  const response = await api.post("/auth/super-admin/login", data);

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

export const logout = () => {
  localStorage.removeItem("token");

  localStorage.removeItem("user");
};
