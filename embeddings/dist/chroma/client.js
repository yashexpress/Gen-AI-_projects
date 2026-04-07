"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chromadb_1 = require("chromadb");
const client = new chromadb_1.ChromaClient({
    path: 'http://localhost:8000'
});
const embeddingFunction = new chromadb_1.OpenAIEmbeddingFunction({
    openai_api_key: process.env.OPENAI_API_KEY,
    openai_model: 'text-embedding-3-small'
});
async function main() {
    const response = await client.createCollection({
        name: 'data-test2'
    });
    console.log(response);
}
async function addData() {
    const collection = await client.getCollection({
        name: "data-test2",
        embeddingFunction: embeddingFunction
    });
    const result = await collection.add({
        ids: ['id1'],
        documents: ['Here is my entry'],
        embeddings: [[0.1, 0.2]]
    });
    console.log(result);
}
addData();
