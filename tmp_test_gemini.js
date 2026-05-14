const fetch = require('node-fetch');

async function testGemini() {
  const key = "AIzaSyBmnkzWZMn5YBq6Qna39GahodgNIPMHM6M";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${key}`;
  
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      instances: [ { prompt: "A realistic cat" } ],
      parameters: { sampleCount: 1, outputOptions: { mimeType: "image/jpeg" } }
    })
  });
  
  const text = await response.text();
  console.log("Status:", response.status);
  console.log("Response:", text);
}

testGemini();
