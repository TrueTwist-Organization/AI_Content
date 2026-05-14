const apiKey = "AIzaSyBmnkzWZMn5YBq6Qna39GahodgNIPMHM6M";
async function testTextGen() {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{ role: "user", parts: [{ text: "Hello" }] }]
    };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log(JSON.stringify(data));
  } catch(e) {
    console.error(e);
  }
}
testTextGen();
