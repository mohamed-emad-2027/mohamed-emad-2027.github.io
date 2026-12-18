-- SQL - Baccalaureate 2027 AI Models Database
CREATE TABLE ai_models (
    id INTEGER PRIMARY KEY,
    model TEXT NOT NULL,
    layer TEXT NOT NULL,
    accuracy INTEGER NOT NULL
);

INSERT INTO ai_models VALUES
(1, 'Gemini 2.5 Pro', 'GenAI', 99),
(2, 'ResNet-152 CNN', 'DL', 96),
(3, 'Random Forest', 'ML', 92),
(4, 'Rule If-Else', 'AI', 74);

SELECT model, layer, accuracy
FROM ai_models
WHERE accuracy >= 95
ORDER BY accuracy DESC;
