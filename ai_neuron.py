# Python 3.12 - Artificial Neuron & Spam Classifier (Baccalaureate 2027)
import math

def sigmoid(z: float) -> float:
    return 1.0 / (1.0 + math.exp(-z))

def predict_spam(inputs: list[float], weights: list[float], bias: float) -> tuple[float, str]:
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    prob = sigmoid(z)
    label = "SPAM DETECTED" if prob >= 0.5 else "SAFE EMAIL"
    return prob, label

if __name__ == "__main__":
    features = [0.85, 0.42, 0.91]  # [urgent_words, links_count, unknown_sender]
    weights = [0.65, -0.30, 0.80]
    bias = 0.12
    probability, decision = predict_spam(features, weights, bias)
    print(f"Probability: {probability:.4f} | Decision: {decision}")
