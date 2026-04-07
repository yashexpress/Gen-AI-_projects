"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chromadb_1 = require("chromadb");
const openai_1 = __importDefault(require("openai"));
const client = new chromadb_1.ChromaClient({
    path: 'http://localhost:8000'
});
const studentInfo = `John is a third-year computer science student at XYZ University. He has worked hard throughout his academic journey, maintaining a solid GPA of 3.8 on a 4.0 scale. His grades reflect his dedication to coursework, with strong performances in programming, algorithms, and data structures. Despite balancing part-time work and extracurricular activities, John has consistently earned A’s and B’s, keeping his GPA high and his future career prospects bright.`;
const clubInfo = `John is an active member of the XYZ University Coding Club, where he collaborates with fellow students on coding challenges, hackathons, and open-source projects. As a club member, he has contributed to various software development initiatives and even led a team in a recent coding competition. The club provides him with opportunities to refine his programming skills, network with industry professionals, and stay updated on the latest tech trends. His involvement has not only strengthened his technical abilities but also enhanced his leadership and teamwork skills.`;
const universityInfo = `XYZ University is a prestigious institution known for its strong emphasis on innovation, research, and academic excellence. Located in the heart of a vibrant city, the university offers a diverse range of programs, including a highly regarded computer science department. With state-of-the-art labs, experienced faculty, and numerous student organizations, XYZ University provides a dynamic learning environment that fosters creativity and career growth.`;
const embeddingFunction = new chromadb_1.OpenAIEmbeddingFunction({
    openai_api_key: process.env.OPENAI_API_KEY,
    openai_model: 'text-embedding-3-small'
});
const collectionName = "personal-info";
async function createCollection() {
    const response = await client.createCollection({
        name: collectionName
    });
    console.log(response);
}
async function getCollection() {
    const collection = await client.getCollection({
        name: collectionName,
        embeddingFunction: embeddingFunction
    });
    return collection;
}
async function populateCollection() {
    const collection = await getCollection();
    const result = await collection.add({
        ids: ['id1', 'id2', 'id3'],
        documents: [studentInfo, clubInfo, universityInfo],
    });
    console.log(result);
}
async function askQuestion() {
    const question = 'What does John like to do in he free time?';
    const collection = await getCollection();
    const result = await collection.query({
        queryTexts: question,
        nResults: 1
    });
    const relevantInfo = result.documents[0][0];
    if (relevantInfo) {
        const openai = new openai_1.default();
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            temperature: 0,
            messages: [{
                    role: 'assistant',
                    content: `Answer the next question using the information: ${relevantInfo}`
                },
                {
                    role: 'user',
                    content: question
                }]
        });
        const responseMessage = response.choices[0].message;
        console.log(responseMessage.content);
    }
}
async function main() {
    // At first calling below two methods to create and populate the collection
    // once it's done, will comment out below methods
    // await createCollection();
    // await populateCollection();
    //Now asking the question using below 
    await askQuestion();
}
main();
