const { askAI } = require("../server/ai");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    return res.end(JSON.stringify({ error: { message: "Only POST requests are allowed." } }));
  }

  try {
    const fear = String(req.body?.fear || "").trim();
    if (!fear) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: { message: "Pick a fear first." } }));
    }

    const answer = await askAI(fear);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ answer }));
  } catch (error) {
    if (error?.error?.fix) console.error(error.error.fix);
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({
      error: { message: error.userMessage || error.error?.message || "Please check the internet and try again." },
    }));
  }
};
