const axios = require("axios");

test("GET /posts/1 - positive response", async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1");

  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty("id", 1);
  expect(response.data).toHaveProperty("userId");
  expect(response.data).toHaveProperty("title");
});

test("GET /users/1 - positive response", async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");

  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty("id", 1);
  expect(response.data).toHaveProperty("email");
  expect(response.data).toHaveProperty("username");
});

test("GET /comments/1 - positive response", async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/comments/1");

  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty("postId", 1);
  expect(response.data).toHaveProperty("email");
});

test("POST /posts - creates new post", async () => {
  const newPost = {
    title: "My new post",
    body: "This is the content of my post",
    userId: 1,
  };

  const response = await axios.post("https://jsonplaceholder.typicode.com/posts", newPost);

  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty("id");
  expect(response.data.title).toBe(newPost.title);
  expect(response.data.body).toBe(newPost.body);
});

test("POST /users - creates new user", async () => {
  const newUser = {
    name: "John Doe",
    username: "johndoe",
    email: "john.doe@example.com",
  };

  const response = await axios.post("https://jsonplaceholder.typicode.com/users", newUser);

  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty("id");
  expect(response.data.name).toBe(newUser.name);
  expect(response.data.email).toBe(newUser.email);
});