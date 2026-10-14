jest.mock("axios");
const axios = require("axios");
const { getPost } = require("./requests");

afterEach(() => {
  jest.clearAllMocks();
});

test("getPost returns data on successful request (mocked)", async () => {
  const fakePost = { userId: 1, id: 1, title: "Mock title", body: "Mock body" };
  axios.get.mockResolvedValue({ status: 200, data: fakePost });

  const post = await getPost(1);

  expect(axios.get).toHaveBeenCalledTimes(1);
  expect(axios.get).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/posts/1");
  expect(post).toEqual(fakePost);
});

test("getPost throws proper error on network failure (mocked)", async () => {
  axios.get.mockRejectedValue(new Error("Network Error"));

  await expect(getPost(1)).rejects.toThrow("Failed to fetch post: Network Error");
  expect(axios.get).toHaveBeenCalledTimes(1);
});

test("getPost throws proper error on 404 (mocked)", async () => {
  const error = new Error("Request failed with status code 404");
  error.response = { status: 404 };
  axios.get.mockRejectedValue(error);

  await expect(getPost(999)).rejects.toThrow(
    "Failed to fetch post: Request failed with status code 404"
  );
});