// JavaScript ES2026 - Self-Attention & Token Scoring (Baccalaureate 2027)
const tokens = ["AI", "ML", "DL", "GenAI"];
const scores = tokens.map((token, idx) => ({
    token,
    attentionWeight: +((idx + 1) * 0.25).toFixed(2)
}));
console.log("Attention Matrix:", JSON.stringify(scores));
console.log("Highest Context Token:", scores[scores.length - 1].token);
