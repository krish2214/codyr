const DEFAULT_GEMINI_KEY = process.env.GEMINI_API_KEY || "";

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const { code = '', language = 'cpp', customInput = '', apiKey = '' } = req.body || {};
  if (typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({ ok: false, error: 'Valid code string is required' });
  }
  if (code.length > 25000) {
    return res.status(413).json({ ok: false, error: 'Code size limit exceeded (max 25KB)' });
  }
  if (typeof customInput === 'string' && customInput.length > 500) {
    return res.status(413).json({ ok: false, error: 'Custom input too long (max 500 characters)' });
  }

  // Validate custom API key format if supplied by client
  let sanitizedKey = '';
  if (typeof apiKey === 'string' && apiKey.trim()) {
    const trimmed = apiKey.trim();
    if (!/^[a-zA-Z0-9_\-\.]{10,120}$/.test(trimmed)) {
      return res.status(400).json({ ok: false, error: 'Invalid API key format' });
    }
    sanitizedKey = trimmed;
  }

  const key = sanitizedKey || process.env.GEMINI_API_KEY || DEFAULT_GEMINI_KEY;

  const prompt = `You are the Universal Algorithm Trace Engine for Krishna's Database.
Analyze this ${language} code and simulate its step-by-step execution for a clean, representative input.
${customInput ? `Custom input hint: ${customInput}` : ''}

Return ONLY valid JSON matching this exact structure:
{
  "complexity": {
    "time": "O(...)",
    "space": "O(...)",
    "timeExplanation": "Brief explanation",
    "spaceExplanation": "Brief explanation"
  },
  "analogy": "Short analogy title (e.g. Dynamic Programming Toll Gate)",
  "visualType": "array",
  "inputDescription": "e.g. n=4, costs=[2, 7, 11, 15]",
  "steps": [
    {
      "lineIdx": 0,
      "statement": "exact line of code executed",
      "explanation": "Clear explanation of what happens and why",
      "vars": { "varName": "value" }
    }
  ]
}

Requirements:
- 'lineIdx' must be 0-based relative to the user code.
- Provide between 8 and 35 sequential execution steps.
- 'vars' must show the actual variable values at each step.
- The final step must be the return/end statement with the final computed result.
- CRITICAL MATHEMATICAL PRECISION: You MUST rigorously compute every variable mutation, arithmetic sum, loop condition, and helper return value with 100% exact mathematical accuracy. Do NOT skip iterations or hallucinate numbers. For Binary Search on Answer / Painter's Partition, calculate the exact mid, exact sums in subarrays, exact count of painters, and final converged answer.

Code:
${code}
`;

  const models = ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-pro-latest"];
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: 2048,
      temperature: 0.1
    }
  };

  let lastErr = "";
  for (const m of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`;
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!resp.ok) {
        lastErr = `HTTP ${resp.status}`;
        continue;
      }
      const data = await resp.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        const parsed = JSON.parse(text);
        return res.status(200).json({ ok: true, data: parsed, model: m });
      }
    } catch (err) {
      lastErr = "Failed to parse model response";
    }
  }

  return res.status(200).json({ ok: false, error: lastErr || "Gemini API unavailable" });
}
