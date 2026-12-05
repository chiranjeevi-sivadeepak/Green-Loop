type TextPart = {
  type: "text";
  text: string;
};

type ImagePart = {
  type: "image_url";
  image_url: { url: string };
};

export type HuggingFaceMessage = {
  role: "system" | "user" | "assistant";
  content: string | Array<TextPart | ImagePart>;
};

type ChatCompletionOptions = {
  model: string;
  messages: HuggingFaceMessage[];
  maxTokens: number;
  temperature?: number;
  jsonMode?: boolean;
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: { content?: string | Array<{ text?: string }> | null };
  }>;
  error?: string | { message?: string };
};

export class HuggingFaceError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "HuggingFaceError";
  }
}

export async function createHuggingFaceCompletion({
  model,
  messages,
  maxTokens,
  temperature = 0.2,
  jsonMode = false,
}: ChatCompletionOptions): Promise<string> {
  const token = process.env.HUGGINGFACEHUB_API_TOKEN || process.env.HUGGINGFACE_API_KEY;
  if (!token || token === "YOUR_HF_API_KEY") {
    throw new HuggingFaceError(
      "Hugging Face is not configured. Add HUGGINGFACEHUB_API_TOKEN to the deployment environment.",
      503,
    );
  }

  let response: Response;
  try {
    response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: maxTokens,
        temperature,
        ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: AbortSignal.timeout(55_000),
    });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "Hugging Face took too long to respond. Please try again."
      : "Could not connect to Hugging Face. Please try again.";
    throw new HuggingFaceError(message, 504);
  }

  const data = await response.json().catch(() => null) as ChatCompletionResponse | null;
  if (!response.ok) {
    const providerMessage = typeof data?.error === "string"
      ? data.error
      : data?.error?.message;

    console.error("Hugging Face inference failed:", response.status, providerMessage || "No provider message");
    const message = response.status === 401 || response.status === 403
      ? "Hugging Face rejected the access token. Check its Inference Providers permission in your deployment settings."
      : response.status === 402
        ? "Hugging Face inference has no available credits. Check your Hugging Face billing or provider settings."
        : response.status === 429
          ? "Hugging Face is rate-limiting requests. Please wait a moment and try again."
          : response.status === 503
            ? "The Hugging Face model is temporarily unavailable. Please try again shortly."
            : "Hugging Face could not complete this request. Check the model and provider settings, then try again.";
    throw new HuggingFaceError(message, response.status);
  }

  const content = data?.choices?.[0]?.message?.content;
  const text = typeof content === "string"
    ? content
    : Array.isArray(content)
      ? content.map((part) => part.text || "").join("")
      : "";

  if (!text.trim()) {
    throw new HuggingFaceError("Hugging Face returned an empty response. Please try again.", 502);
  }

  return text.trim();
}
