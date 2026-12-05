# Green-Loop

## AI features

The chat assistant and waste scanner call Hugging Face Inference Providers from server-side API routes. Set `HUGGINGFACEHUB_API_TOKEN` in the local environment and in Vercel, using a token with the **Make calls to Inference Providers** permission. Never expose this token as a `NEXT_PUBLIC_` variable.

The default models are `deepseek-ai/DeepSeek-V4.1-Flash` for chat and `Qwen/Qwen3-VL-8B-Instruct` for image analysis. You can optionally override them with the server-side `HF_CHAT_MODEL` and `HF_VISION_MODEL` variables.
