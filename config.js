import axios from "axios";

export const baseUrl = "http://192.168.56.1:4000"

export const getKey = async () => {
  const response = await axios.get(`${baseUrl}/api/admin/get`);
  return response.data.key;
};
