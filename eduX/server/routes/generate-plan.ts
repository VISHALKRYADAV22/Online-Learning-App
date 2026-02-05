import { RequestHandler } from "express";
import {
  GeneratePlanRequest,
  GeneratePlanResponse,
  LearningStep,
} from "@shared/api";

// Parse learning plan from Groq response
function parseLearningPlan(content: string): Omit<GeneratePlanResponse, 'topic' | 'goal'> {
  try {
    // Try to parse as structured JSON first
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.steps && Array.isArray(parsed.steps)) {
        return {
          steps: parsed.steps.map((step: any) => ({
            title: step.title || "Untitled",
            description: step.description || "",
            resources: Array.isArray(step.resources) ? step.resources : [],
            estimatedTime: step.estimatedTime || step.time || "Variable",
            difficulty: step.difficulty,
          })),
          totalTime: parsed.totalTime || "Variable",
        };
      }
    }

    // Fallback: Parse text response into steps
    const lines = content.split("\n");
    const steps: LearningStep[] = [];
    let currentStep: Partial<LearningStep> | null = null;
    let totalTime = "Variable";

    for (const line of lines) {
      const trimmed = line.trim();

      // Check for total time
      if (trimmed.toLowerCase().includes("total time") || trimmed.toLowerCase().includes("estimated total")) {
        const timeMatch = trimmed.match(/[\d\s]+(day|week|month|hour)s?/i);
        if (timeMatch) {
          totalTime = timeMatch[0];
        }
      }

      // Check for step headers (numbered or titled)
      if (/^(\d+\.|step|phase)/i.test(trimmed)) {
        if (currentStep && currentStep.title) {
          steps.push({
            title: currentStep.title,
            description: currentStep.description || "",
            resources: currentStep.resources || [],
            estimatedTime: currentStep.estimatedTime || "Variable",
            difficulty: currentStep.difficulty,
          });
        }

        // Extract step title
        const title = trimmed.replace(/^(\d+\.|step|phase)\s*/i, "").split("-")[0].trim();
        currentStep = {
          title,
          description: "",
          resources: [],
          estimatedTime: "Variable",
        };
      } else if (currentStep && trimmed.length > 0) {
        // Add content to current step
        if (trimmed.toLowerCase().includes("time:") || trimmed.toLowerCase().includes("duration:")) {
          currentStep.estimatedTime = trimmed.replace(/.*time:|.*duration:/i, "").trim();
        } else if (trimmed.toLowerCase().includes("difficulty:")) {
          currentStep.difficulty = trimmed.replace(/.*difficulty:/i, "").trim() as any;
        } else if (trimmed.toLowerCase().includes("resources:") || trimmed.toLowerCase().includes("materials:")) {
          // Resources section starts
          const resources = trimmed.replace(/.*resources:|.*materials:/i, "").trim();
          if (resources) {
            currentStep.resources = [resources];
          }
        } else if (trimmed.startsWith("-") || trimmed.startsWith("•")) {
          // Bullet point, add as resource
          const resource = trimmed.replace(/^[-•]\s*/, "").trim();
          if (currentStep.resources && Array.isArray(currentStep.resources)) {
            currentStep.resources.push(resource);
          }
        } else if (currentStep.resources && currentStep.resources.length > 0) {
          // Add as resource if we're in resources section
          currentStep.resources.push(trimmed);
        } else {
          // Add to description
          if (currentStep.description) {
            currentStep.description += " " + trimmed;
          } else {
            currentStep.description = trimmed;
          }
        }
      }
    }

    // Add last step
    if (currentStep && currentStep.title) {
      steps.push({
        title: currentStep.title,
        description: currentStep.description || "",
        resources: currentStep.resources || [],
        estimatedTime: currentStep.estimatedTime || "Variable",
        difficulty: currentStep.difficulty,
      });
    }

    // Ensure we have at least some steps
    if (steps.length === 0) {
      steps.push({
        title: "Start Your Learning Journey",
        description:
          "Begin with foundational concepts and gradually build your knowledge.",
        resources: ["Online tutorials", "Practice exercises", "Documentation"],
        estimatedTime: "1-2 weeks",
      });
    }

    return {
      steps,
      totalTime,
    };
  } catch (error) {
    console.error("Error parsing learning plan:", error);
    // Return a basic default plan
    return {
      steps: [
        {
          title: "Foundation",
          description: "Build your foundational knowledge",
          resources: ["tutorials", "documentation"],
          estimatedTime: "1 week",
        },
        {
          title: "Practice",
          description: "Practice what you've learned",
          resources: ["exercises", "projects"],
          estimatedTime: "2 weeks",
        },
        {
          title: "Master",
          description: "Master advanced concepts",
          resources: ["advanced courses", "real projects"],
          estimatedTime: "2 weeks",
        },
      ],
      totalTime: "5 weeks",
    };
  }
}

export const handleGeneratePlan: RequestHandler<
  unknown,
  GeneratePlanResponse,
  GeneratePlanRequest
> = async (req, res) => {
  try {
    const { topic, goal, experienceLevel, timeframe } = req.body;

    // Validate inputs
    if (!topic || !goal) {
      return res.status(400).json({
        steps: [],
        totalTime: "",
        topic: "",
        goal: "",
      });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error("GROQ_API_KEY not found in environment");
      return res.status(500).json({
        steps: [],
        totalTime: "",
        topic: "",
        goal: "",
      });
    }

    // Create prompt for Groq
    const timeframeText = {
      "2weeks": "2 weeks",
      "4weeks": "4 weeks",
      "8weeks": "8 weeks",
      "12weeks": "12 weeks",
      "6months": "6 months",
    }[timeframe] || "4 weeks";

    const prompt = `Create a detailed, structured learning plan for someone who wants to learn "${topic}". 
    
Their goal is: ${goal}
Their experience level: ${experienceLevel}
Available time: ${timeframeText}

Please provide a learning plan in the following JSON format:
{
  "steps": [
    {
      "title": "Step title",
      "description": "Step description",
      "resources": ["Resource 1", "Resource 2"],
      "estimatedTime": "1-2 weeks",
      "difficulty": "Easy"
    }
  ],
  "totalTime": "4 weeks"
}

Make sure to:
1. Create 4-6 concrete, actionable steps
2. Include realistic time estimates for each step
3. Suggest specific resources (books, courses, tools)
4. Match the difficulty to their experience level
5. Ensure the total time fits within their available time frame

Respond ONLY with valid JSON, no additional text.`;

    // Call Groq API
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are an expert learning plan creator. Create structured, actionable learning plans. Always respond with valid JSON only.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API error:", response.status, errorData);
      // Return a fallback plan if API fails
      return res.json({
        steps: [
          {
            title: "Introduction & Foundation",
            description: `Learn the fundamentals of ${topic}. Understand the basic concepts, terminology, and core principles.`,
            resources: [
              "Official documentation and tutorials",
              "Beginner-friendly courses",
            ],
            estimatedTime: "1 week",
            difficulty: "Easy",
          },
          {
            title: "Core Concepts",
            description: `Dive deeper into the key concepts of ${topic}. Master the essential skills and knowledge areas.`,
            resources: [
              "In-depth courses",
              "Technical articles and blogs",
              "Practice exercises",
            ],
            estimatedTime: "2 weeks",
            difficulty: "Intermediate",
          },
          {
            title: "Hands-on Practice",
            description: `Apply what you've learned through practical projects. Build real-world applications or solve problems.`,
            resources: [
              "Project-based learning",
              "Coding challenges",
              "Real-world examples",
            ],
            estimatedTime: "1.5 weeks",
            difficulty: "Intermediate",
          },
          {
            title: "Advanced Topics",
            description: `Explore advanced concepts and best practices. Expand your expertise in specialized areas.`,
            resources: [
              "Advanced courses",
              "Research papers",
              "Expert blogs and resources",
            ],
            estimatedTime: "1 week",
            difficulty: "Hard",
          },
        ],
        totalTime: timeframeText,
        topic,
        goal,
      });
    }

    const data = await response.json() as any;
    let planData;

    try {
      // Extract content from Groq response
      const content =
        data.choices?.[0]?.message?.content ||
        data.message?.content ||
        data.content ||
        "";

      // Parse the response
      const parsed = parseLearningPlan(content);
      planData = {
        ...parsed,
        topic,
        goal,
      };
    } catch (parseError) {
      console.error("Error parsing Groq response:", parseError);
      planData = {
        steps: [
          {
            title: "Get Started",
            description: `Begin your journey to learn ${topic}. This step introduces foundational concepts.`,
            resources: ["Tutorials", "Courses", "Documentation"],
            estimatedTime: "1 week",
          },
          {
            title: "Build Skills",
            description: "Practice and reinforce your knowledge through exercises.",
            resources: ["Practice exercises", "Projects", "Communities"],
            estimatedTime: "2 weeks",
          },
          {
            title: "Master the Topic",
            description: "Achieve proficiency and explore advanced concepts.",
            resources: ["Advanced resources", "Mentorship", "Real projects"],
            estimatedTime: "1 week",
          },
        ],
        totalTime: timeframeText,
        topic,
        goal,
      };
    }

    res.json(planData);
  } catch (error) {
    console.error("Error in handleGeneratePlan:", error);
    res.status(500).json({
      steps: [],
      totalTime: "",
      topic: "",
      goal: "",
    });
  }
};
