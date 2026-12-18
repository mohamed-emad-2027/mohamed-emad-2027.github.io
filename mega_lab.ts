// TypeScript 5.x Core Engine Interfaces for Jaafaria Baccalaureate 2027 Mega-Lab
export type LabDomain = "pc" | "fab" | "net" | "cnn" | "quantum" | "robotics" | "code" | "guide";

export interface TelemetrySnapshot {
    watts: number;
    temperatureC: number;
    fanRpm: number;
    wasmActive: boolean;
    pyodideReady: boolean;
}

export interface QuantumState {
    theta: number;
    probZero: number;
    probOne: number;
}

export function computeQuantumProbabilities(theta: number): QuantumState {
    const probZero = Math.pow(Math.cos(theta / 2), 2);
    const probOne = Math.pow(Math.sin(theta / 2), 2);
    return { theta, probZero, probOne };
}
