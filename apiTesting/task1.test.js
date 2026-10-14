const { fetchInvalidUrl } = require("./requests");

test("invalid URL returns handled error with proper message", async () => {
  const result = await fetchInvalidUrl();

  expect(result.error).toBe(true);
  expect(result.status).toBe(404);
  expect(result.message).toBe("Request failed with status code 404");
});