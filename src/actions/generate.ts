"use server";
import { recordGeneration } from "@/lib/analytics";

const API_KEY = process.env.TEXT_API_KEY;

/**
 * LIVE AI CORE (Powered by Gemini)
 */
async function callGemini(userPrompt: string, systemPrompt: string, isJson: boolean = false) {
  const models = [
    "gemini-3.1-flash-lite-preview",
    "gemini-2.0-flash"
  ];
  let lastError: any;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
      const payload: any = {
        contents: [{ parts: [{ text: `${systemPrompt}\n\nUSER REQUEST: ${userPrompt}${isJson ? "\n\nCRITICAL: Output ONLY a valid JSON object. No markdown tags." : ""}` }] }]
      };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const textResponse = await res.text();
      let data;
      try {
        data = JSON.parse(textResponse);
      } catch (e) {
        continue;
      }

      if (res.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        let text = data.candidates[0].content.parts[0].text;
        
        // Robust JSON extraction
        if (isJson) {
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            text = jsonMatch[0];
          }
        }
        
        return text;
      }
      
      if (res.status === 429 || res.status === 404) continue;
      throw new Error(data.error?.message || "Generation failed.");
    } catch (err: any) {
      lastError = err;
    }
  }
  
  throw lastError || new Error("AI services momentarily unavailable.");
}

export async function generateContent(topic: string, type: string, platform?: string | null, handle?: string | null) {
  try {
    const sys = `Expert social media creator. Generate a high-quality ${type} for ${platform || "General"}. Topic: ${topic}`;
    const response = await callGemini(topic, sys);
    await recordGeneration(platform || "General", type);
    return { response };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function generateAllContent(topic: string, platform?: string | null, handle?: string | null) {
  try {
    const sys = "Generate a comprehensive marketing bundle in JSON. Keys: Caption, Hashtags, Bio, Ad Copy.";
    const result = await callGemini(topic, sys, true);
    const data = JSON.parse(result);
    await recordGeneration(platform || "General", "Bundle");
    return {
      results: [
        { type: "Caption", content: data.Caption || data.caption || "" },
        { type: "Hashtags", content: data.Hashtags || data.hashtags || "" },
        { type: "Bio", content: data.Bio || data.bio || "" },
        { type: "Ad Copy", content: data["Ad Copy"] || data.ad_copy || "" },
      ],
    };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function generateBlog(topic: string, keywords: string, tone: string, platform?: string | null, handle?: string | null) {
  try {
    const sys = `Expert SEO Blog Writer. Tone: ${tone}. Keywords: ${keywords}. Topic: ${topic}`;
    const response = await callGemini(topic, sys);
    await recordGeneration(platform || "General", "Blog");
    return { response };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function generateImageAction(prompt: string, aspectRatio: string, platform?: string | null, handle?: string | null) {
  try {
    const IMAGE_API_KEY = process.env.IMAGE_API_KEY || process.env.TEXT_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${IMAGE_API_KEY}`;
    
    // High-precision instructions
    const finalPrompt = `[ASPECT RATIO: ${aspectRatio}] Create a professional, aesthetically pleasing image for social media. 
Subject: ${prompt}
Style: High-fidelity, cinematic lighting, professional photography.
Orientation: ${aspectRatio}`;
    
    const payload = {
      contents: [{ parts: [{ text: finalPrompt }] }],
      generationConfig: {
        temperature: 1.0,
        responseModalities: ["IMAGE"],
      }
    };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error?.message || "Image generation failed.");
    }

    const inlineData = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (inlineData && inlineData.data) {
      const mimeType = inlineData.mimeType || "image/png";
      const imageUrl = `data:${mimeType};base64,${inlineData.data}`;
      
      await recordGeneration(platform || "General", "Image");
      return { response: imageUrl };
    } else {
      throw new Error("No image data returned from AI.");
    }
  } catch (error: any) {
    console.error("Image API Error:", error.message || error);
    return { error: error.message || "Failed to generate visual." };
  }
}

export async function generateStrategyData(topic: string, platform?: string | null, handle?: string | null) {
  try {
    const sys = `Expert Digital Marketing Strategist. Output JSON ONLY.
Required Schema:
{
  "executive_summary": "string",
  "target_audience": { "demographics": "string", "primary_desire": "string", "pain_points": ["string"] },
  "content_pillars": [ { "title": "string", "description": "string", "weight": "number (e.g. 30, strictly just the number)" } ],
  "roadmap": [ { "phase": "string", "action": "string" } ],
  "kpis": [ { "metric": "string", "target": "string" } ]
}`;
    const response = await callGemini(topic, sys, true);
    await recordGeneration(platform || "General", "Strategy");
    return { response: response };
  } catch (error: any) {
    return { error: "Failed to generate strategy." };
  }
}

export async function generateScheduleData(topic: string, platform?: string | null, handle?: string | null) {
  try {
    const sys = `Social Media Content Planner. Output JSON ONLY.
Required Schema:
{
  "markdown_overview": "string",
  "schedule_items": [
    { "day": "string", "time": "string", "type": "string", "topic": "string", "caption_snippet": "string", "hashtags": "string" }
  ]
}`;
    const response = await callGemini(topic, sys, true);
    await recordGeneration(platform || "General", "Scheduling");
    return { response: response };
  } catch (error: any) {
    return { error: "Failed to generate schedule." };
  }
}
