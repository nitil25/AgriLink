import ai from "../config/gemini.js"

export const analyzeCropImage = async (file) => {
  try {
    if (!file || !file.buffer) {
      throw new Error("Crop image is required");
    }

    const prompt = `
      You are an agricultural crop image analysis assistant.

      Analyze the provided crop image and return a quality
      assessment based ONLY on visible characteristics.

      Return a JSON object with exactly these fields:

      {
        "cropName": "string",
        "estimatedGrade": "A | B | C | Unknown",
        "visibleObservations": ["string"],
        "visibleDefects": ["string"],
        "confidence": 0.0,
        "recommendation": "string"
      }

      Rules:
      - Do not invent information that cannot be seen.
      - Do not claim to detect pesticide residues or internal quality.
      - If the crop cannot be identified, use Unknown.
      - Confidence must be a number between 0 and 1.
      - Clearly treat the grade as an estimate, not certification.
      - Return valid JSON only.
    `;

    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:[
            {
                role:"user",
                parts:[
                    {text:prompt},
                    {
                        inlineData:{
                            mimeType:file.mimetype || file.mimeType,
                            data:file.buffer.toString("base64")
                        }
                    }
                ]
            }
        ],
        config:{
            responseMimeType:"application/json"
        }
    })

    const result = JSON.parse(response.text)

    if (
      typeof result.cropName !== "string" ||
      typeof result.estimatedGrade !== "string" ||
      !Array.isArray(result.visibleObservations) ||
      !Array.isArray(result.visibleDefects) ||
      typeof result.confidence !== "number" ||
      result.confidence < 0 ||
      result.confidence > 1 ||
      typeof result.recommendation !== "string"
    ) {
      throw new Error("Invalid AI response structure");
    }

    return result;

  } catch (error) {
    console.log(`Gemini Crop analysis error : ${error.message}`);
    throw new Error("Unable to analyze crop image");
  }
};
