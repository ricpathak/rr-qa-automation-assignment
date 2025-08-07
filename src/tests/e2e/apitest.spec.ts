import { test, expect, request as playwrightRequest } from "@playwright/test";

const API_KEY = process.env.API_KEY;
const API_BASE_URL = process.env.API_BASE_URL;
test.describe("API Tests", () => {
  test("TC_API_001: Fetch trending TV shows for the week", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/trending/tv/week?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
    await apiContext.dispose();
  });

  test("TC_API_002: Fetch popular TV shows", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/tv/popular?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
    await apiContext.dispose();
  });

  test("TC_API_003: Fetch top rated TV shows", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/tv/top_rated?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
    await apiContext.dispose();
  });

  test("TC_API_004: Fetch currently airing TV shows", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/tv/on_the_air?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
    await apiContext.dispose();
  });

  test("TC_API_005: Fetch now playing movies", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/movie/now_playing?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
    await apiContext.dispose();
  });

  test("TC_API_006: Search movies by query", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/search/movie?query=AA&page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    console.log(data);
    expect(Array.isArray(data.results)).toBe(true);
    // It's possible for search to return zero results, so checking for array
    await apiContext.dispose();
  });
});
