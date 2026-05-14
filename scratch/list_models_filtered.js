const TEXT_KEY = "AIzaSyBgH9XAj5OXhWB1KjoNxTiopvF8HukMXn8";
async function list() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${TEXT_KEY}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    const models = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent"));
    console.log(models.map(m => m.name).join("\n"));
  } catch (e) {
    console.error(e);
  }
}
list();
