// import { base_url } from "../config/config";




// async function request(url, options = {}) {
//   const response = await fetch(`${base_url}${url}`, {
//     ...options,
//     headers: {
//       ...(options.body instanceof FormData
//         ? {}
//         : { "Content-Type": "application/json" }),
//       ...options.headers,
//     },
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error(data.message || "Something went wrong");
//   }

//   return data;
// }

// const apiServices = {
//   // GET API
//   get: (url) => {
//     return request(url, {
//       method: "GET",
//     });
//   },

//   // POST API
//   post: (url, data) => {
//     return request(url, {
//       method: "POST",
//       body: data instanceof FormData
//         ? data
//         : JSON.stringify(data),
//     });
//   },

//   // PUT API
//   put: (url, data) => {
//     return request(url, {
//       method: "PUT",
//       body: data instanceof FormData
//         ? data
//         : JSON.stringify(data),
//     });
//   },

//   // DELETE API
//   delete: (url) => {
//     return request(url, {
//       method: "DELETE",
//     });
//   },
// };

// export default apiServices;




// import axios from "axios";
// import { base_url, APIKEY } from "../config/config";

// const api = axios.create({
//   baseURL: base_url,
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
//     APIKEY: APIKEY,
//   },
// });

// // Response Interceptor
// api.interceptors.response.use(
//   (response) => response.data,
//   (error) => {
//     const message =
//       error.response?.data?.message ||
//       error.message ||
//       "Something went wrong";

//     return Promise.reject(new Error(message));
//   }
// );

// const apiServices = {
//   // GET
//   get: (url, config = {}) => api.get(url, config),

//   // POST
//   post: (url, data, config = {}) =>
//     api.post(url, data, config),

//   // PUT
//   put: (url, data, config = {}) =>
//     api.put(url, data, config),

//   // DELETE
//   delete: (url, config = {}) =>
//     api.delete(url, config),
// };

// export default apiServices;




import axios from "axios";
import { base_url, APIKEY } from "../config/config";

const api = axios.create({
  baseURL: base_url,
  withCredentials: true,
  headers: {
    "x-api-key": APIKEY,
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    if (config.data instanceof FormData) {
      // Browser automatically sets multipart boundary
      delete config.headers["Content-Type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message));
  }
);

const apiServices = {
  get: (url, config = {}) => api.get(url, config),

  post: (url, data, config = {}) =>
    api.post(url, data, config),

  put: (url, data, config = {}) =>
    api.put(url, data, config),

  delete: (url, config = {}) =>
    api.delete(url, config),
};

export default apiServices;

