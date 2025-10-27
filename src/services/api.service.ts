// src/services/api.service.ts
// Jednostavan REST klijent za jsonplaceholder.typicode.com.
// Lako se kasnije zamijeni pravim Avvoka endpoint-om (samo promijeniti BASE_URL).

const BASE_URL =
  (typeof process !== "undefined" && process?.env?.API_BASE_URL) ||
  "https://jsonplaceholder.typicode.com";

export class ApiService {
  constructor(private baseUrl: string = BASE_URL) {}

  async fetchData<T = unknown>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}/${endpoint.replace(/^\/+/, "")}`;

    const res = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      const errTxt = await res.text().catch(() => "");
      throw new Error(
        `API request failed (${res.status}): ${errTxt || res.statusText}`
      );
    }

    return (await res.json()) as T;
  }
}

export default new ApiService();