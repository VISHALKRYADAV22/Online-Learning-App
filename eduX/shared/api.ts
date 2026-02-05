/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Request type for generating a learning plan
 */
export interface GeneratePlanRequest {
  topic: string;
  goal: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  timeframe: "2weeks" | "4weeks" | "8weeks" | "12weeks" | "6months";
}

/**
 * Learning step in a plan
 */
export interface LearningStep {
  title: string;
  description: string;
  resources: string[];
  estimatedTime: string;
  difficulty?: "Easy" | "Intermediate" | "Hard";
}

/**
 * Response type for /api/generate-plan
 */
export interface GeneratePlanResponse {
  steps: LearningStep[];
  totalTime: string;
  topic: string;
  goal: string;
}
