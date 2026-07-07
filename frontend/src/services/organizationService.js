import api from "./api";

/*
|--------------------------------------------------------------------------
| Get Organizations
|--------------------------------------------------------------------------
*/

export const getOrganizations = async () => {
  const response = await api.get("/organizations/public");

  return response.data;
};

export const createOrganization = async (payload) => {
  const response = await api.post("/organizations", payload);

  return response.data;
};
