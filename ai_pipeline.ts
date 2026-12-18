// TypeScript 5.x - Strong-Typed AI Hierarchy Pipeline (Baccalaureate 2027)
type AILayer = "AI" | "ML" | "DL" | "GenAI";

interface AIModel {
    name: string;
    layer: AILayer;
    paramsBillion: number;
    latencyMs: number;
}

const models: AIModel[] = [
    { name: "Rule Engine", layer: "AI", paramsBillion: 0, latencyMs: 1 },
    { name: "Random Forest", layer: "ML", paramsBillion: 0.01, latencyMs: 4 },
    { name: "ResNet-152 CNN", layer: "DL", paramsBillion: 0.06, latencyMs: 12 },
    { name: "Gemini Pro 2027", layer: "GenAI", paramsBillion: 180, latencyMs: 18 }
];

models.forEach(m => console.log(`[${m.layer}] ${m.name} -> ${m.latencyMs}ms`));
