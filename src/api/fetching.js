

const BASE_URL = "https://content.cylindo.com/api/v2";

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    console.error("Non-JSON response:", { url, status: res.status, text });
    throw new Error(`API did not return JSON (${res.status}).`);
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`API error (${res.status}).`);
  }
  return data;
}

export async function listCustomerProducts(customerId) {
  const url = `${BASE_URL}/${encodeURIComponent(customerId)}/listcustomerproducts`;
  return fetchJson(url);
}

export async function getConfiguration(customerId, productCode) {
  const url = `${BASE_URL}/${encodeURIComponent(customerId)}/products/${encodeURIComponent(
    productCode
  )}/configuration`;
  return fetchJson(url);
}
