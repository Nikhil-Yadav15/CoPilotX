export class ChromaRestClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async _request(endpoint, payload) {
    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Chroma request ${endpoint} failed (${res.status}): ${errorText}`);
    }
    return res.json();
  }

  async add(collection, documents, metadatas, ids) {
    return this._request("/add", { collection, documents, metadatas, ids });
  }

  async query(collection, query_texts, n_results = 3) {
    return this._request("/query", { collection, query_texts, n_results });
  }

  async delete(collection, ids = null, where = null, where_document = null) {
    return this._request("/delete", { collection, ids, where, where_document });
  }
}
