import axios from "axios";

const apiService = async (
  httpMethod,
  url,
  reqBody
) => {

  const reqConfig = {
    method: httpMethod,
    url: url,
    data: reqBody
  };

  return await axios(reqConfig);

};

export default apiService