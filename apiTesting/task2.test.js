const { fetchCommentsWithHeadersAndParams } = require("./requests");

test("request includes custom headers and URL params", async () => {
  const response = await fetchCommentsWithHeadersAndParams();

  expect(response.status).toBe(200);

  
  expect(response.config.params).toEqual({ postId: 1 });
  expect(response.config.headers["X-Custom-Header"]).toBe("my-value");
  expect(response.config.headers["Accept"]).toBe("application/json");

  
  expect(response.data.length).toBeGreaterThan(0);
  response.data.forEach((comment) => {
    expect(comment.postId).toBe(1);
  });
});