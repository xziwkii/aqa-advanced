const axios = require("axios");

const BASE_URL = "https://jsonplaceholder.typicode.com";


async function fetchInvalidUrl() {
  try {
    const response = await axios.get(`${BASE_URL}/invalid-url-123`);
    return { error: false, data: response.data };
  } catch (error) {
    return {
      error: true,
      status: error.response ? error.response.status : null,
      message: error.message,
    };
  }
}


function fetchCommentsWithHeadersAndParams() {
  return axios.get(`${BASE_URL}/comments`, {
    headers: { "X-Custom-Header": "my-value", Accept: "application/json" },
    params: { postId: 1 },
  });
}


async function getPost(id) {
  try {
    const response = await axios.get(`${BASE_URL}/posts/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch post: ${error.message}`);
  }
}

module.exports = {
  fetchInvalidUrl,
  fetchCommentsWithHeadersAndParams,
  getPost,
};