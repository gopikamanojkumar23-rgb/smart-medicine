import apiService from "./apiService";

//const SERVER_URL = "http://localhost:3000";
const SERVER_URL = "https://medicine-sever.onrender.com";


// REGISTER

export const registerAPI = async (reqBody) => {
  return await apiService(
    "POST",
    `${SERVER_URL}/users`,
    reqBody
  );
};


// LOGIN

export const loginAPI = async (email, password) => {
  return await apiService(
    "GET",
    `${SERVER_URL}/users?email=${email}&password=${password}`
  );
};

// ADD MEDICINE
export const addMedicineAPI = async (reqBody) => {
  return await apiService(
    "POST",
    `${SERVER_URL}/medicines`,
    reqBody
  );
};


// GET ALL MEDICINES
export const getAllMedicineAPI = async () => {
  return await apiService(
    "GET",
    `${SERVER_URL}/medicines`
  );
};


// DELETE MEDICINE

export const deleteMedicineAPI = async (id) => {
  return await apiService(
    "DELETE",
    `${SERVER_URL}/medicines/${id}`
  );
};


// UPDATE MEDICINE

export const updateMedicineAPI = async (id, reqBody) => {
  return await apiService(
    "PUT",
    `${SERVER_URL}/medicines/${id}`,
    reqBody
  );
};


// MARK MEDICINE AS TAKEN

export const markMedicineTakenAPI = async (id, taken) => {
  return await apiService(
    "PATCH",
    `${SERVER_URL}/medicines/${id}`,
    {
      taken: taken
    }
  );
};