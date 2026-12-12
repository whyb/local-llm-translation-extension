/**
 * Local provider catalogue for the settings UI.
 *
 * Snapshot derived from D:\\codes\\rust\\cc-switch\\providers.md on 2026-12-11,
 * then limited to protocols this extension can speak directly. Keeping this file
 * local means provider discovery never performs a remote catalog request.
 */

export const PROVIDER_CATALOG_VERSION = '2026.12.11';

export const PROVIDER_CATEGORIES = Object.freeze([
  { id: 'all', label: 'All providers', hint: 'Search every built-in endpoint.' },
  { id: 'official', label: 'Official APIs', hint: 'First-party model APIs.' },
  { id: 'cn_official', label: 'China & regional', hint: 'Official APIs and regional plans for Chinese model vendors.' },
  { id: 'cloud_provider', label: 'Cloud platforms', hint: 'Managed cloud AI inference platforms.' },
  { id: 'aggregator', label: 'Aggregators & gateways', hint: 'Providers that route requests to multiple model vendors.' },
  { id: 'third_party', label: 'Third-party providers', hint: 'Independent API providers and compatible gateways.' },
  { id: 'local', label: 'Local servers', hint: 'Models running on your own machine or LAN.' },
  { id: 'custom', label: 'Custom', hint: 'Bring any compatible endpoint and configure it yourself.' }
]);

export const PROVIDER_FAMILIES = Object.freeze([
  {
    "id": "provider-custom-anthropic-api",
    "name": "Anthropic API",
    "category": "official",
    "aliases": [
      "Anthropic",
      "Claude",
      "Claude API"
    ],
    "websiteUrl": "https://www.anthropic.com",
    "apiKeyUrl": "https://console.anthropic.com/settings/keys",
    "description": "Official Anthropic Messages API using x-api-key authentication.",
    "featured": true,
    "variants": [
      {
        "id": "provider-custom-anthropic-api-variant-1",
        "label": "Anthropic Messages · api.anthropic.com",
        "adapter": "anthropic",
        "baseUrl": "https://api.anthropic.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-038-deepseek",
    "name": "DeepSeek",
    "category": "cn_official",
    "aliases": [
      "DeepSeek",
      "深度求索",
      "deepseek"
    ],
    "websiteUrl": "https://platform.deepseek.com",
    "apiKeyUrl": "https://platform.deepseek.com/api_keys",
    "description": "DeepSeek official API with OpenAI-compatible chat and a dedicated model directory.",
    "featured": true,
    "variants": [
      {
        "id": "provider-038-deepseek-variant-1",
        "label": "OpenAI-compatible · api.deepseek.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.deepseek.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.deepseek.com/models",
        "knownModels": [
          "deepseek-flash"
        ]
      },
      {
        "id": "provider-038-deepseek-variant-2",
        "label": "OpenAI-compatible · api.deepseek.com",
        "adapter": "openai",
        "baseUrl": "https://api.deepseek.com",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.deepseek.com/models",
        "knownModels": [
          "deepseek-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-043-fireworks-ai",
    "name": "Fireworks AI",
    "category": "cloud_provider",
    "aliases": [
      "Fireworks AI"
    ],
    "websiteUrl": "https://fireworks.ai",
    "apiKeyUrl": "https://app.fireworks.ai/settings/users/api-keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": true,
    "variants": [
      {
        "id": "provider-043-fireworks-ai-variant-1",
        "label": "OpenAI-compatible · api.fireworks.ai/inference/v1",
        "adapter": "openai",
        "baseUrl": "https://api.fireworks.ai/inference/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "accounts/fireworks/models/glm-5p3",
          "accounts/fireworks/models/kimi-k3",
          "accounts/fireworks/models/deepseek-v4p1-flash",
          "accounts/fireworks/models/glm-5p3-flash",
          "accounts/fireworks/models/minimax-m3"
        ]
      }
    ]
  },
  {
    "id": "provider-044-gemini",
    "name": "Gemini",
    "category": "official",
    "aliases": [
      "Gemini",
      "Google",
      "谷歌",
      "gemini"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "Official Google Gemini API with native generateContent support.",
    "featured": true,
    "variants": [
      {
        "id": "provider-044-gemini-variant-1",
        "label": "OpenAI-compatible · generativelanguage.googleapis.com/v1beta/openai",
        "adapter": "openai",
        "baseUrl": "https://generativelanguage.googleapis.com/v1beta/openai",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gemini-4-carbon"
        ]
      }
    ]
  },
  {
    "id": "provider-047-groq",
    "name": "Groq",
    "category": "aggregator",
    "aliases": [
      "Groq"
    ],
    "websiteUrl": "https://groq.com",
    "apiKeyUrl": "https://console.groq.com/keys",
    "description": "Low-latency OpenAI-compatible inference from Groq.",
    "featured": true,
    "variants": [
      {
        "id": "provider-047-groq-variant-1",
        "label": "OpenAI-compatible · api.groq.com/openai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.groq.com/openai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai/gpt-oss-120b",
          "openai/gpt-oss-20b"
        ]
      }
    ]
  },
  {
    "id": "provider-048-hugging-face",
    "name": "Hugging Face",
    "category": "aggregator",
    "aliases": [
      "Hugging Face"
    ],
    "websiteUrl": "https://huggingface.co/inference/models",
    "apiKeyUrl": "https://huggingface.co/settings/tokens/new",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": true,
    "variants": [
      {
        "id": "provider-048-hugging-face-variant-1",
        "label": "OpenAI-compatible · router.huggingface.co/v1",
        "adapter": "openai",
        "baseUrl": "https://router.huggingface.co/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "zai-org/GLM-5.3:baseten",
          "zai-org/GLM-5.3-Flash:baseten",
          "moonshotai/Kimi-K3:baseten",
          "deepseek-ai/DeepSeek-V4.1-Flash-1017:baseten"
        ]
      }
    ]
  },
  {
    "id": "provider-052-kimi-moonshot-ai",
    "name": "Kimi / Moonshot AI（月之暗面）",
    "category": "cn_official",
    "aliases": [
      "Kimi / Moonshot AI（月之暗面）",
      "Kimi",
      "Kimi For Coding",
      "Kimi For Coding Global",
      "Kimi Global",
      "Moonshot",
      "月之暗面",
      "moonshot",
      "Moonshot AI"
    ],
    "websiteUrl": "https://platform.kimi.ai",
    "apiKeyUrl": "https://platform.kimi.ai/console/api-keys",
    "description": "Kimi / Moonshot API. Domestic, global, PAYG and Coding endpoints are separate credentials.",
    "featured": true,
    "variants": [
      {
        "id": "provider-052-kimi-moonshot-ai-variant-1",
        "label": "OpenAI-compatible · api.moonshot.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.moonshot.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-k3.1-pro",
          "kimi-k2.7-code",
          "kimi-k3",
          "kimi-k2.7-code-highspeed",
          "kimi-k2.6"
        ]
      },
      {
        "id": "provider-052-kimi-moonshot-ai-variant-2",
        "label": "OpenAI-compatible · api.moonshot.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.moonshot.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-k3.1-pro",
          "kimi-k2.7-code",
          "kimi-k3",
          "kimi-k2.7-code-highspeed",
          "kimi-k2.6"
        ]
      },
      {
        "id": "provider-052-kimi-moonshot-ai-variant-3",
        "label": "OpenAI-compatible · api.kimi.com/coding/v1",
        "adapter": "openai",
        "baseUrl": "https://api.kimi.com/coding/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-for-coding"
        ]
      },
      {
        "id": "provider-052-kimi-moonshot-ai-variant-4",
        "label": "Anthropic Messages · api.kimi.com/coding/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.kimi.com/coding/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-for-coding"
        ]
      },
      {
        "id": "provider-052-kimi-moonshot-ai-variant-5",
        "label": "Anthropic Messages · api.kimi.ai/coding/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.kimi.ai/coding/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-for-coding"
        ]
      },
      {
        "id": "provider-052-kimi-moonshot-ai-variant-6",
        "label": "Anthropic Messages · api.kimi.com/coding",
        "adapter": "anthropic",
        "baseUrl": "https://api.kimi.com/coding/",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "kimi-for-coding"
        ]
      }
    ]
  },
  {
    "id": "provider-055-llama-cpp",
    "name": "llama.cpp",
    "category": "local",
    "aliases": [
      "llama.cpp",
      "llamacpp",
      "本地模型"
    ],
    "websiteUrl": "https://github.com/ggml-org/llama.cpp",
    "apiKeyUrl": "",
    "description": "Local llama.cpp server. The current recommended port is 9931; port 8080 remains available as a compatibility variant.",
    "featured": true,
    "variants": [
      {
        "id": "provider-055-llama-cpp-variant-1",
        "label": "OpenAI-compatible · 127.0.0.1:9931/v1",
        "adapter": "llamacpp",
        "baseUrl": "http://127.0.0.1:9931/v1",
        "protocol": "OpenAI-compatible",
        "authType": "none",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": []
      },
      {
        "id": "provider-055-llama-cpp-variant-2",
        "label": "OpenAI-compatible compatibility port · 127.0.0.1:8080/v1",
        "adapter": "llamacpp",
        "baseUrl": "http://127.0.0.1:8080/v1",
        "protocol": "OpenAI-compatible compatibility port",
        "authType": "none",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-053-lm-studio",
    "name": "LM Studio",
    "category": "local",
    "aliases": [
      "LM Studio",
      "lmstudio",
      "本地模型"
    ],
    "websiteUrl": "https://lmstudio.ai",
    "apiKeyUrl": "",
    "description": "Local LM Studio server with an OpenAI-compatible API.",
    "featured": true,
    "variants": [
      {
        "id": "provider-053-lm-studio-variant-1",
        "label": "OpenAI-compatible · localhost:1234/v1",
        "adapter": "openai",
        "baseUrl": "http://localhost:1234/v1",
        "protocol": "OpenAI-compatible",
        "authType": "none",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-062-minimax",
    "name": "MiniMax（海螺）",
    "category": "cn_official",
    "aliases": [
      "MiniMax（海螺）",
      "MiniMax",
      "MiniMax en",
      "海螺",
      "minimax"
    ],
    "websiteUrl": "https://platform.minimax.cn",
    "apiKeyUrl": "https://platform.minimax.cn/subscribe/token-plan",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": true,
    "variants": [
      {
        "id": "provider-062-minimax-variant-1",
        "label": "OpenAI-compatible · api.minimax.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.minimax.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "MiniMax-M4",
          "MiniMax-M3.1-Flash"
        ]
      },
      {
        "id": "provider-062-minimax-variant-2",
        "label": "OpenAI-compatible · api.minimax.io/v1",
        "adapter": "openai",
        "baseUrl": "https://api.minimax.io/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "MiniMax-M4",
          "MiniMax-M3.1-Flash"
        ]
      }
    ]
  },
  {
    "id": "provider-059-mistral-ai",
    "name": "Mistral AI",
    "category": "official",
    "aliases": [
      "Mistral AI",
      "Mistral",
      "mistral"
    ],
    "websiteUrl": "https://mistral.ai",
    "apiKeyUrl": "https://chat.mistral.ai/code/extensions",
    "description": "Mistral API through its OpenAI-compatible Chat endpoint.",
    "featured": true,
    "variants": [
      {
        "id": "provider-059-mistral-ai-variant-1",
        "label": "OpenAI-compatible · api.mistral.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.mistral.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "mistral-large-4",
          "mistral-small-2603"
        ]
      }
    ]
  },
  {
    "id": "provider-068-ollama",
    "name": "Ollama",
    "category": "local",
    "aliases": [
      "Ollama",
      "ollama",
      "本地模型"
    ],
    "websiteUrl": "https://ollama.com",
    "apiKeyUrl": "",
    "description": "Local Ollama runtime, using either its OpenAI compatibility layer or native API.",
    "featured": true,
    "variants": [
      {
        "id": "provider-068-ollama-variant-1",
        "label": "Ollama native / OpenAI compatibility · localhost:11434/v1",
        "adapter": "ollama",
        "baseUrl": "http://localhost:11434/v1",
        "protocol": "Ollama native / OpenAI compatibility",
        "authType": "none",
        "modelDiscovery": "Ollama /api/tags or /v1/models",
        "modelsUrl": null,
        "knownModels": []
      },
      {
        "id": "provider-068-ollama-variant-2",
        "label": "Ollama native / OpenAI compatibility · localhost:11434",
        "adapter": "ollama",
        "baseUrl": "http://localhost:11434",
        "protocol": "Ollama native / OpenAI compatibility",
        "authType": "none",
        "modelDiscovery": "Ollama /api/tags or /v1/models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-070-openai-api",
    "name": "OpenAI API",
    "category": "official",
    "aliases": [
      "OpenAI API",
      "OpenAI",
      "ChatGPT",
      "GPT"
    ],
    "websiteUrl": "https://platform.openai.com",
    "apiKeyUrl": "https://platform.openai.com/api-keys",
    "description": "Official OpenAI Chat Completions API. This extension does not use the Responses-only protocol.",
    "featured": true,
    "variants": [
      {
        "id": "provider-070-openai-api-variant-1",
        "label": "OpenAI-compatible · api.openai.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.openai.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.1-sol",
          "gpt-6-luna"
        ]
      }
    ]
  },
  {
    "id": "provider-custom-openai-compatible",
    "name": "OpenAI-compatible API",
    "category": "custom",
    "aliases": [
      "Custom OpenAI",
      "自定义",
      "OpenAI compatible"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "Bring any OpenAI Chat Completions compatible endpoint and enter its model id.",
    "featured": true,
    "variants": [
      {
        "id": "provider-custom-openai-compatible-variant-1",
        "label": "OpenAI-compatible · custom endpoint",
        "adapter": "openai",
        "baseUrl": "",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models or manual",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-073-openrouter",
    "name": "OpenRouter",
    "category": "aggregator",
    "aliases": [
      "OpenRouter",
      "openrouter",
      "聚合器"
    ],
    "websiteUrl": "https://openrouter.ai",
    "apiKeyUrl": "https://openrouter.ai/keys",
    "description": "One OpenAI-compatible gateway for many model vendors.",
    "featured": true,
    "variants": [
      {
        "id": "provider-073-openrouter-variant-1",
        "label": "OpenAI-compatible · openrouter.ai/api/v1",
        "adapter": "openai",
        "baseUrl": "https://openrouter.ai/api/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5.5",
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-fable-5.1",
          "anthropic/claude-haiku-5.5",
          "openai/gpt-6.2-sol",
          "google/gemini-3.8-flash",
          "openai/gpt-6-astra",
          "google/gemini-4-argon"
        ]
      },
      {
        "id": "provider-073-openrouter-variant-2",
        "label": "Anthropic Messages · openrouter.ai/api/v1",
        "adapter": "anthropic",
        "baseUrl": "https://openrouter.ai/api/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-haiku-5.5",
          "anthropic/claude-opus-5.5",
          "anthropic/claude-fable-5.1"
        ]
      },
      {
        "id": "provider-073-openrouter-variant-3",
        "label": "Anthropic Messages · openrouter.ai/api",
        "adapter": "anthropic",
        "baseUrl": "https://openrouter.ai/api",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5.5",
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-haiku-5.5",
          "anthropic/claude-fable-5.1"
        ]
      }
    ]
  },
  {
    "id": "provider-custom-sglang",
    "name": "SGLang",
    "category": "local",
    "aliases": [
      "SGLang",
      "本地模型"
    ],
    "websiteUrl": "https://github.com/sgl-project/sglang",
    "apiKeyUrl": "",
    "description": "Local or self-hosted SGLang OpenAI-compatible server.",
    "featured": true,
    "variants": [
      {
        "id": "provider-custom-sglang-variant-1",
        "label": "OpenAI-compatible · 127.0.0.1:30000/v1",
        "adapter": "sglang",
        "baseUrl": "http://127.0.0.1:30000/v1",
        "protocol": "OpenAI-compatible",
        "authType": "none",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-094-siliconflow",
    "name": "SiliconFlow（硅基流动）",
    "category": "aggregator",
    "aliases": [
      "SiliconFlow（硅基流动）",
      "SiliconFlow",
      "SiliconFlow en",
      "硅基流动",
      "siliconflow"
    ],
    "websiteUrl": "https://siliconflow.cn",
    "apiKeyUrl": "https://cloud.siliconflow.cn/i/YflgU2Ve",
    "description": "SiliconFlow hosted open models. Domestic and international endpoints are separate.",
    "featured": true,
    "variants": [
      {
        "id": "provider-094-siliconflow-variant-1",
        "label": "OpenAI-compatible · api.siliconflow.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.siliconflow.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-ai/DeepSeek-V4-Flash"
        ]
      },
      {
        "id": "provider-094-siliconflow-variant-2",
        "label": "OpenAI-compatible · api.siliconflow.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.siliconflow.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "moonshotai/Kimi-K3",
          "zai-org/GLM-5.3",
          "zai-org/GLM-5.3-Flash",
          "MiniMaxAI/MiniMax-M3",
          "deepseek-ai/DeepSeek-V4.1-Flash"
        ]
      }
    ]
  },
  {
    "id": "provider-105-tencent-cloud-tokenhub-token-plan",
    "name": "Tencent Cloud（腾讯云 / TokenHub / Token Plan）",
    "category": "cn_official",
    "aliases": [
      "Tencent Cloud（腾讯云 / TokenHub / Token Plan）",
      "Tencent Token Plan",
      "Tencent Token Plan (Intl)",
      "Tencent Token Plan Enterprise Lite",
      "Tencent Token Plan Enterprise Lite (Intl)",
      "Tencent Token Plan Enterprise Pro",
      "Tencent Token Plan Enterprise Pro (Intl)",
      "Tencent TokenHub",
      "Tencent TokenHub (Intl)",
      "Tencent",
      "腾讯云",
      "TokenHub",
      "混元",
      "Hunyuan",
      "Tencent Cloud",
      "Token Plan"
    ],
    "websiteUrl": "https://cloud.tencent.com/product/tokenhub",
    "apiKeyUrl": "https://console.cloud.tencent.com/tokenhub/tokenplan",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": true,
    "variants": [
      {
        "id": "provider-105-tencent-cloud-tokenhub-token-plan-variant-1",
        "label": "OpenAI-compatible · api.lkeap.cloud.tencent.com/plan/v3",
        "adapter": "openai",
        "baseUrl": "https://api.lkeap.cloud.tencent.com/plan/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.lkeap.cloud.tencent.com/plan/v3/models",
        "knownModels": [
          "tc-code-latest",
          "deepseek-v4-flash-202605",
          "minimax-m2.7",
          "glm-5",
          "glm-5.1",
          "glm-5.2",
          "hy3",
          "hy3-preview"
        ]
      },
      {
        "id": "provider-105-tencent-cloud-tokenhub-token-plan-variant-2",
        "label": "OpenAI-compatible · tokenhub-intl.tencentcloudmaas.com/plan/v3",
        "adapter": "openai",
        "baseUrl": "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.lkeap.cloud.tencent.com/plan/v3/models",
        "knownModels": [
          "auto",
          "glm-5.2",
          "kimi-k2.6",
          "deepseek-v4-flash-202605",
          "minimax-m3"
        ]
      },
      {
        "id": "provider-105-tencent-cloud-tokenhub-token-plan-variant-3",
        "label": "OpenAI-compatible · tokenhub.tencentmaas.com/plan/v3",
        "adapter": "openai",
        "baseUrl": "https://tokenhub.tencentmaas.com/plan/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.lkeap.cloud.tencent.com/plan/v3/models",
        "knownModels": [
          "auto"
        ]
      }
    ]
  },
  {
    "id": "provider-100-together-ai",
    "name": "Together AI",
    "category": "aggregator",
    "aliases": [
      "Together AI"
    ],
    "websiteUrl": "https://together.ai",
    "apiKeyUrl": "https://api.together.ai/settings/api-keys",
    "description": "OpenAI-compatible hosted open-model inference.",
    "featured": true,
    "variants": [
      {
        "id": "provider-100-together-ai-variant-1",
        "label": "OpenAI-compatible · api.together.xyz/v1",
        "adapter": "openai",
        "baseUrl": "https://api.together.xyz/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "Qwen/Qwen3.7-Max",
          "deepseek-ai/DeepSeek-V4.1-Flash",
          "moonshotai/Kimi-K3",
          "zai-org/GLM-5.3",
          "zai-org/GLM-5.3-Flash",
          "MiniMaxAI/MiniMax-M3"
        ]
      }
    ]
  },
  {
    "id": "provider-107-vllm",
    "name": "vLLM",
    "category": "local",
    "aliases": [
      "vLLM",
      "vllm",
      "本地模型"
    ],
    "websiteUrl": "https://vllm.ai",
    "apiKeyUrl": "",
    "description": "Local or self-hosted vLLM OpenAI-compatible server.",
    "featured": true,
    "variants": [
      {
        "id": "provider-107-vllm-variant-1",
        "label": "OpenAI-compatible · localhost:8000/v1",
        "adapter": "vllm",
        "baseUrl": "http://localhost:8000/v1",
        "protocol": "OpenAI-compatible",
        "authType": "none",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-108-volcengine-byteplus",
    "name": "Volcengine（火山引擎）/ BytePlus",
    "category": "cn_official",
    "aliases": [
      "Volcengine（火山引擎）/ BytePlus",
      "Volcengine Doubao",
      "火山 Agent Plan",
      "火山 Coding Plan",
      "Volcengine",
      "火山引擎",
      "豆包",
      "Doubao",
      "BytePlus"
    ],
    "websiteUrl": "https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey",
    "apiKeyUrl": "https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey",
    "description": "6 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": true,
    "variants": [
      {
        "id": "provider-108-volcengine-byteplus-variant-1",
        "label": "OpenAI-compatible · ark.cn-beijing.volces.com/api/v3",
        "adapter": "openai",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "doubao-seed-2-1-pro-260915"
        ]
      },
      {
        "id": "provider-108-volcengine-byteplus-variant-2",
        "label": "OpenAI-compatible · ark.cn-beijing.volces.com/api/plan/v3",
        "adapter": "openai",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/plan/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      },
      {
        "id": "provider-108-volcengine-byteplus-variant-3",
        "label": "OpenAI-compatible · ark.cn-beijing.volces.com/api/coding/v3",
        "adapter": "openai",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/coding/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      },
      {
        "id": "provider-108-volcengine-byteplus-variant-4",
        "label": "Anthropic Messages · ark.cn-beijing.volces.com/api/compatible",
        "adapter": "anthropic",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/compatible",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "doubao-seed-2-1-pro-260915"
        ]
      },
      {
        "id": "provider-108-volcengine-byteplus-variant-5",
        "label": "Anthropic Messages · ark.cn-beijing.volces.com/api/plan",
        "adapter": "anthropic",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/plan",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      },
      {
        "id": "provider-108-volcengine-byteplus-variant-6",
        "label": "Anthropic Messages · ark.cn-beijing.volces.com/api/coding",
        "adapter": "anthropic",
        "baseUrl": "https://ark.cn-beijing.volces.com/api/coding",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      }
    ]
  },
  {
    "id": "provider-111-xai-grok",
    "name": "xAI (Grok)",
    "category": "official",
    "aliases": [
      "xAI (Grok)",
      "xAI",
      "Grok"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "Official xAI API through its OpenAI-compatible Chat Completions endpoint.",
    "featured": true,
    "variants": [
      {
        "id": "provider-111-xai-grok-variant-1",
        "label": "OpenAI-compatible · api.x.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.x.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "grok-4.7"
        ]
      }
    ]
  },
  {
    "id": "provider-114-zhipu-glm",
    "name": "Zhipu GLM（智谱）",
    "category": "cn_official",
    "aliases": [
      "Zhipu GLM（智谱）",
      "Zhipu GLM",
      "Zhipu GLM en",
      "Zhipu",
      "GLM",
      "智谱",
      "bigmodel",
      "z.ai"
    ],
    "websiteUrl": "https://open.bigmodel.cn",
    "apiKeyUrl": "https://www.bigmodel.cn/claude-code",
    "description": "Zhipu GLM official endpoints. Domestic and global credentials and model catalogs differ.",
    "featured": true,
    "variants": [
      {
        "id": "provider-114-zhipu-glm-variant-1",
        "label": "OpenAI-compatible · open.bigmodel.cn/api/coding/paas/v4",
        "adapter": "openai",
        "baseUrl": "https://open.bigmodel.cn/api/coding/paas/v4",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "glm-5.3-flash"
        ]
      },
      {
        "id": "provider-114-zhipu-glm-variant-2",
        "label": "OpenAI-compatible · api.z.ai/api/coding/paas/v4",
        "adapter": "openai",
        "baseUrl": "https://api.z.ai/api/coding/paas/v4",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "glm-5.3-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-080-ai",
    "name": "千问AI平台 / 阿里云百炼",
    "category": "cn_official",
    "aliases": [
      "千问AI平台 / 阿里云百炼",
      "千问AI平台",
      "千问AI平台 Coding Plan",
      "千问AI平台 Token Plan",
      "Qwen",
      "Qianwen",
      "通义千问",
      "阿里云百炼",
      "Bailian",
      "DashScope"
    ],
    "websiteUrl": "https://bailian.console.aliyun.com",
    "apiKeyUrl": "https://platform.qianwenai.com/home/api-keys",
    "description": "Qwen / Alibaba Cloud Bailian OpenAI-compatible endpoints. Domestic and international plans differ.",
    "featured": true,
    "variants": [
      {
        "id": "provider-080-ai-variant-1",
        "label": "OpenAI-compatible · maas.qianwenaiapi.com/compatible-mode/v1",
        "adapter": "openai",
        "baseUrl": "https://maas.qianwenaiapi.com/compatible-mode/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash"
        ]
      },
      {
        "id": "provider-080-ai-variant-2",
        "label": "OpenAI-compatible · token-plan.maas.qianwenaiapi.com/compatible-mode/v1",
        "adapter": "openai",
        "baseUrl": "https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash"
        ]
      },
      {
        "id": "provider-080-ai-variant-3",
        "label": "OpenAI-compatible · coding.dashscope.aliyuncs.com/v1",
        "adapter": "openai",
        "baseUrl": "https://coding.dashscope.aliyuncs.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.7-plus",
          "qwen3.6-plus"
        ]
      },
      {
        "id": "provider-080-ai-variant-4",
        "label": "Anthropic Messages · token-plan.maas.qianwenaiapi.com/apps/anthropic/v1",
        "adapter": "anthropic",
        "baseUrl": "https://token-plan.maas.qianwenaiapi.com/apps/anthropic/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash"
        ]
      },
      {
        "id": "provider-080-ai-variant-5",
        "label": "Anthropic Messages · token-plan.maas.qianwenaiapi.com/apps/anthropic",
        "adapter": "anthropic",
        "baseUrl": "https://token-plan.maas.qianwenaiapi.com/apps/anthropic",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash"
        ]
      },
      {
        "id": "provider-080-ai-variant-6",
        "label": "Anthropic Messages · coding.dashscope.aliyuncs.com/apps/anthropic",
        "adapter": "anthropic",
        "baseUrl": "https://coding.dashscope.aliyuncs.com/apps/anthropic",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.7-plus",
          "qwen3.6-plus",
          "qwen3-coder-plus"
        ]
      }
    ]
  },
  {
    "id": "provider-001-88api",
    "name": "88API",
    "category": "aggregator",
    "aliases": [
      "88API"
    ],
    "websiteUrl": "https://88api.net",
    "apiKeyUrl": "https://88api.net/sign-up",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-001-88api-variant-1",
        "label": "OpenAI-compatible · api.88api.net/v1",
        "adapter": "openai",
        "baseUrl": "https://api.88api.net/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-001-88api-variant-2",
        "label": "Anthropic Messages · api.88api.net/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.88api.net/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-001-88api-variant-3",
        "label": "Anthropic Messages · api.88api.net",
        "adapter": "anthropic",
        "baseUrl": "https://api.88api.net",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-002-9527code",
    "name": "9527CODE",
    "category": "aggregator",
    "aliases": [
      "9527CODE"
    ],
    "websiteUrl": "https://9527.codes/register",
    "apiKeyUrl": "https://9527.codes/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-002-9527code-variant-1",
        "label": "OpenAI-compatible · 9527.codes/v1",
        "adapter": "openai",
        "baseUrl": "https://9527.codes/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-002-9527code-variant-2",
        "label": "Anthropic Messages · 9527.codes/v1",
        "adapter": "anthropic",
        "baseUrl": "https://9527.codes/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-002-9527code-variant-3",
        "label": "Anthropic Messages · 9527.codes",
        "adapter": "anthropic",
        "baseUrl": "https://9527.codes",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-003-a6api",
    "name": "A6API",
    "category": "aggregator",
    "aliases": [
      "A6API"
    ],
    "websiteUrl": "https://www.a6api.vip",
    "apiKeyUrl": "https://a6api.vip/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-003-a6api-variant-1",
        "label": "OpenAI-compatible · api.a6api.vip/v1",
        "adapter": "openai",
        "baseUrl": "https://api.a6api.vip/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-004-aicodemirror",
    "name": "AICodeMirror",
    "category": "third_party",
    "aliases": [
      "AICodeMirror"
    ],
    "websiteUrl": "https://www.aicodemirror.ai",
    "apiKeyUrl": "https://www.aicodemirror.ai/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-004-aicodemirror-variant-1",
        "label": "OpenAI-compatible · api.aicodemirror.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.aicodemirror.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-004-aicodemirror-variant-2",
        "label": "Anthropic Messages · api.aicodemirror.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicodemirror.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      },
      {
        "id": "provider-004-aicodemirror-variant-3",
        "label": "Anthropic Messages · api.aicodemirror.ai",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicodemirror.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-4-5-20251001"
        ]
      }
    ]
  },
  {
    "id": "provider-005-aicodewith",
    "name": "AICodeWith",
    "category": "aggregator",
    "aliases": [
      "AICodeWith"
    ],
    "websiteUrl": "https://aicodewith.ai",
    "apiKeyUrl": "https://aicodewith.ai/login",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-005-aicodewith-variant-1",
        "label": "OpenAI-compatible · api.aicodewith.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.aicodewith.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-005-aicodewith-variant-2",
        "label": "Anthropic Messages · api.aicodewith.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicodewith.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-006-aicoding",
    "name": "AICoding",
    "category": "third_party",
    "aliases": [
      "AICoding"
    ],
    "websiteUrl": "https://aicoding.inc",
    "apiKeyUrl": "https://aicoding.inc/i/CCSWITCH",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-006-aicoding-variant-1",
        "label": "OpenAI-compatible · api.aicoding.inc/v1",
        "adapter": "openai",
        "baseUrl": "https://api.aicoding.inc/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-006-aicoding-variant-2",
        "label": "Anthropic Messages · api.aicoding.inc",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicoding.inc",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-007-aicoming",
    "name": "AIComing",
    "category": "aggregator",
    "aliases": [
      "AIComing"
    ],
    "websiteUrl": "https://aicoming.top",
    "apiKeyUrl": "https://aicoming.top/console",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-007-aicoming-variant-1",
        "label": "OpenAI-compatible · api.aicoming.top/v1",
        "adapter": "openai",
        "baseUrl": "https://api.aicoming.top/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-007-aicoming-variant-2",
        "label": "Anthropic Messages · api.aicoming.top/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicoming.top/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-007-aicoming-variant-3",
        "label": "Anthropic Messages · api.aicoming.top",
        "adapter": "anthropic",
        "baseUrl": "https://api.aicoming.top",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-008-aigocode",
    "name": "AIGoCode",
    "category": "third_party",
    "aliases": [
      "AIGoCode"
    ],
    "websiteUrl": "https://aigocode.net",
    "apiKeyUrl": "https://aigocode.net/invite/CC-SWITCH",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-008-aigocode-variant-1",
        "label": "OpenAI-compatible · api.aigocode.dev/v1",
        "adapter": "openai",
        "baseUrl": "https://api.aigocode.dev/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-008-aigocode-variant-2",
        "label": "Anthropic Messages · api.aigocode.dev",
        "adapter": "anthropic",
        "baseUrl": "https://api.aigocode.dev",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-013-aihubmix",
    "name": "AiHubMix",
    "category": "aggregator",
    "aliases": [
      "AiHubMix"
    ],
    "websiteUrl": "https://aihubmix.com",
    "apiKeyUrl": "https://aihubmix.com",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-013-aihubmix-variant-1",
        "label": "OpenAI-compatible · aihubmix.com/v1",
        "adapter": "openai",
        "baseUrl": "https://aihubmix.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      },
      {
        "id": "provider-013-aihubmix-variant-2",
        "label": "Anthropic Messages · aihubmix.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://aihubmix.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-013-aihubmix-variant-3",
        "label": "Anthropic Messages · aihubmix.com",
        "adapter": "anthropic",
        "baseUrl": "https://aihubmix.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-014-alltokens",
    "name": "AllTokens",
    "category": "aggregator",
    "aliases": [
      "AllTokens",
      "AllTokens SI"
    ],
    "websiteUrl": "https://alltokens.cc",
    "apiKeyUrl": "https://alltokens.cc/register",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-014-alltokens-variant-1",
        "label": "OpenAI-compatible · alltokens.si/v1",
        "adapter": "openai",
        "baseUrl": "https://alltokens.si/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      },
      {
        "id": "provider-014-alltokens-variant-2",
        "label": "OpenAI-compatible · alltokens.cc/v1",
        "adapter": "openai",
        "baseUrl": "https://alltokens.cc/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-015-amux",
    "name": "Amux",
    "category": "aggregator",
    "aliases": [
      "Amux"
    ],
    "websiteUrl": "https://amux.ai",
    "apiKeyUrl": "https://amux.ai",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-015-amux-variant-1",
        "label": "OpenAI-compatible · api.amux.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.amux.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-custom-anthropic-compatible",
    "name": "Anthropic-compatible API",
    "category": "custom",
    "aliases": [
      "Custom Anthropic",
      "自定义",
      "Claude compatible"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "Bring any Anthropic Messages compatible endpoint.",
    "featured": false,
    "variants": [
      {
        "id": "provider-custom-anthropic-compatible-variant-1",
        "label": "Anthropic Messages · custom endpoint",
        "adapter": "anthropic",
        "baseUrl": "",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models or manual",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-009-apikey-fun",
    "name": "APIKEY.FUN",
    "category": "third_party",
    "aliases": [
      "APIKEY.FUN"
    ],
    "websiteUrl": "https://apikey.fan",
    "apiKeyUrl": "https://apikey.fan/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-009-apikey-fun-variant-1",
        "label": "OpenAI-compatible · api.apikey.fan/v1",
        "adapter": "openai",
        "baseUrl": "https://api.apikey.fan/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-009-apikey-fun-variant-2",
        "label": "Anthropic Messages · api.apikey.fan/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.apikey.fan/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-009-apikey-fun-variant-3",
        "label": "Anthropic Messages · api.apikey.fan",
        "adapter": "anthropic",
        "baseUrl": "https://api.apikey.fan",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-010-apinebula",
    "name": "APINebula",
    "category": "third_party",
    "aliases": [
      "APINebula"
    ],
    "websiteUrl": "https://apinebula.ai",
    "apiKeyUrl": "https://apinebula.ai/VjM74M",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-010-apinebula-variant-1",
        "label": "OpenAI-compatible · apinebula.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://apinebula.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-011-apione",
    "name": "APIONE",
    "category": "aggregator",
    "aliases": [
      "APIONE"
    ],
    "websiteUrl": "https://apione.ai",
    "apiKeyUrl": "https://apione.ai/zh",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-011-apione-variant-1",
        "label": "OpenAI-compatible · api.apione.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.apione.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-018-astron-coding-plan",
    "name": "Astron / 讯飞星辰（Coding Plan）",
    "category": "cn_official",
    "aliases": [
      "Astron / 讯飞星辰（Coding Plan）",
      "Astron Coding Plan",
      "Astron",
      "讯飞星辰",
      "Coding Plan"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-018-astron-coding-plan-variant-1",
        "label": "OpenAI-compatible · maas-coding-api.cn-huabei-1.xf-yun.com/v2",
        "adapter": "openai",
        "baseUrl": "https://maas-coding-api.cn-huabei-1.xf-yun.com/v2",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "astron-code-latest"
        ]
      }
    ]
  },
  {
    "id": "provider-016-astron-maas",
    "name": "Astron MaaS",
    "category": "cn_official",
    "aliases": [
      "Astron MaaS"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-016-astron-maas-variant-1",
        "label": "OpenAI-compatible · maas-api.cn-huabei-1.xf-yun.com/v2",
        "adapter": "openai",
        "baseUrl": "https://maas-api.cn-huabei-1.xf-yun.com/v2",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "spark-x2.6"
        ]
      }
    ]
  },
  {
    "id": "provider-017-atlascloud",
    "name": "AtlasCloud",
    "category": "aggregator",
    "aliases": [
      "AtlasCloud"
    ],
    "websiteUrl": "https://www.atlascloud.ai/console/coding-plan",
    "apiKeyUrl": "https://www.atlascloud.ai/console/coding-plan",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-017-atlascloud-variant-1",
        "label": "OpenAI-compatible · api.atlascloud.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.atlascloud.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "zai-org/glm-5.3",
          "zai-org/glm-5.3-flash",
          "moonshotai/kimi-k3"
        ]
      }
    ]
  },
  {
    "id": "provider-012-aws-bedrock",
    "name": "AWS Bedrock",
    "category": "cloud_provider",
    "aliases": [
      "AWS Bedrock",
      "AWS Bedrock (API Key)"
    ],
    "websiteUrl": "https://aws.amazon.com/bedrock",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-012-aws-bedrock-variant-1",
        "label": "OpenAI-compatible · bedrock-mantle.us-east-1.api.aws/v1",
        "adapter": "openai",
        "baseUrl": "https://bedrock-mantle.us-east-1.api.aws/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai.gpt-oss-120b"
        ]
      }
    ]
  },
  {
    "id": "provider-020-baidu-qianfan",
    "name": "Baidu Qianfan（百度千帆）",
    "category": "cn_official",
    "aliases": [
      "Baidu Qianfan（百度千帆）",
      "Baidu Qianfan",
      "Baidu Qianfan Coding Plan",
      "Baidu Qianfan Token Plan",
      "FluxA Token Plan",
      "Baidu",
      "Qianfan",
      "百度",
      "千帆",
      "百度千帆"
    ],
    "websiteUrl": "https://agentmarket.fluxapay.xyz",
    "apiKeyUrl": "https://agentmarket.fluxapay.xyz/marketplace/tokenplans",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-020-baidu-qianfan-variant-1",
        "label": "OpenAI-compatible · qianfan.baidubce.com/v2/tokenplan/personal",
        "adapter": "openai",
        "baseUrl": "https://qianfan.baidubce.com/v2/tokenplan/personal",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-v4-flash",
          "deepseek-v4-flash-0731",
          "glm-5.2",
          "glm-5.1",
          "kimi-k2.6"
        ]
      },
      {
        "id": "provider-020-baidu-qianfan-variant-2",
        "label": "OpenAI-compatible · api.baiduqianfan.ai/v2/tokenplan/team",
        "adapter": "openai",
        "baseUrl": "https://api.baiduqianfan.ai/v2/tokenplan/team",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-v4-flash-0731",
          "deepseek-v4-flash",
          "deepseek-v3.2",
          "glm-5.2",
          "glm-5.1",
          "glm-5",
          "kimi-k2.6",
          "deepseek-v4.1-flash",
          "glm-5.3",
          "kimi-k3"
        ]
      },
      {
        "id": "provider-020-baidu-qianfan-variant-3",
        "label": "OpenAI-compatible · qianfan.baidubce.com/v2",
        "adapter": "openai",
        "baseUrl": "https://qianfan.baidubce.com/v2",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-v4-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-019-bailing",
    "name": "BaiLing",
    "category": "cn_official",
    "aliases": [
      "BaiLing"
    ],
    "websiteUrl": "https://developer.ant-ling.com/zh-CN/docs",
    "apiKeyUrl": "https://chat.ant-ling.com/open",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-019-bailing-variant-1",
        "label": "OpenAI-compatible · api.ant-ling.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.ant-ling.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "Ling-2.6-1T"
        ]
      },
      {
        "id": "provider-019-bailing-variant-2",
        "label": "Anthropic Messages · api.ant-ling.com/anthropic",
        "adapter": "anthropic",
        "baseUrl": "https://api.ant-ling.com/anthropic",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "Ling-2.6-1T"
        ]
      }
    ]
  },
  {
    "id": "provider-021-baseten",
    "name": "Baseten",
    "category": "aggregator",
    "aliases": [
      "Baseten"
    ],
    "websiteUrl": "https://www.baseten.co",
    "apiKeyUrl": "https://app.baseten.co/settings/api_keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-021-baseten-variant-1",
        "label": "OpenAI-compatible · inference.baseten.co/v1",
        "adapter": "openai",
        "baseUrl": "https://inference.baseten.co/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "zai-org/GLM-5.3",
          "moonshotai/Kimi-K3",
          "zai-org/GLM-5.3-Flash",
          "deepseek-ai/DeepSeek-V4.1-Flash-1017",
          "zai-org/GLM-5.3-Fast"
        ]
      }
    ]
  },
  {
    "id": "provider-022-botcf",
    "name": "BotCF",
    "category": "aggregator",
    "aliases": [
      "BotCF"
    ],
    "websiteUrl": "https://botcf.com",
    "apiKeyUrl": "https://botcf.com/console/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-022-botcf-variant-1",
        "label": "OpenAI-compatible · botcf.com/v1",
        "adapter": "openai",
        "baseUrl": "https://botcf.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-022-botcf-variant-2",
        "label": "Anthropic Messages · botcf.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://botcf.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-022-botcf-variant-3",
        "label": "Anthropic Messages · botcf.com",
        "adapter": "anthropic",
        "baseUrl": "https://botcf.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-023-buytoken",
    "name": "BuyToken",
    "category": "aggregator",
    "aliases": [
      "BuyToken"
    ],
    "websiteUrl": "https://buytoken.work",
    "apiKeyUrl": "https://buytoken.work/sign-up",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-023-buytoken-variant-1",
        "label": "OpenAI-compatible · api.buytoken.work/v1",
        "adapter": "openai",
        "baseUrl": "https://api.buytoken.work/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-023-buytoken-variant-2",
        "label": "Anthropic Messages · api.buytoken.work/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.buytoken.work/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      },
      {
        "id": "provider-023-buytoken-variant-3",
        "label": "Anthropic Messages · api.buytoken.work",
        "adapter": "anthropic",
        "baseUrl": "https://api.buytoken.work",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-024-byteplus",
    "name": "BytePlus",
    "category": "cn_official",
    "aliases": [
      "BytePlus"
    ],
    "websiteUrl": "https://www.byteplus.com/en/product/modelark",
    "apiKeyUrl": "https://www.byteplus.com/en/product/modelark",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-024-byteplus-variant-1",
        "label": "OpenAI-compatible · ark.ap-southeast.bytepluses.com/api/coding/v3",
        "adapter": "openai",
        "baseUrl": "https://ark.ap-southeast.bytepluses.com/api/coding/v3",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      },
      {
        "id": "provider-024-byteplus-variant-2",
        "label": "Anthropic Messages · ark.ap-southeast.bytepluses.com/api/coding",
        "adapter": "anthropic",
        "baseUrl": "https://ark.ap-southeast.bytepluses.com/api/coding",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "ark-code-latest"
        ]
      }
    ]
  },
  {
    "id": "provider-025-ccsub",
    "name": "CCSub",
    "category": "aggregator",
    "aliases": [
      "CCSub"
    ],
    "websiteUrl": "https://www.ccsub.net",
    "apiKeyUrl": "https://www.ccsub.net/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-025-ccsub-variant-1",
        "label": "OpenAI-compatible · www.ccsub.net/v1",
        "adapter": "openai",
        "baseUrl": "https://www.ccsub.net/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-026-cherryin",
    "name": "CherryIN",
    "category": "aggregator",
    "aliases": [
      "CherryIN"
    ],
    "websiteUrl": "https://open.cherryin.ai",
    "apiKeyUrl": "https://open.cherryin.ai/console/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-026-cherryin-variant-1",
        "label": "OpenAI-compatible · open.cherryin.net/v1",
        "adapter": "openai",
        "baseUrl": "https://open.cherryin.net/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai/gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-026-cherryin-variant-2",
        "label": "Anthropic Messages · open.cherryin.net/v1",
        "adapter": "anthropic",
        "baseUrl": "https://open.cherryin.net/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-opus-5.5",
          "anthropic/claude-fable-5.1"
        ]
      },
      {
        "id": "provider-026-cherryin-variant-3",
        "label": "Anthropic Messages · open.cherryin.net",
        "adapter": "anthropic",
        "baseUrl": "https://open.cherryin.net",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5.5",
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-fable-5.1"
        ]
      }
    ]
  },
  {
    "id": "provider-027-claudeapi",
    "name": "ClaudeAPI",
    "category": "third_party",
    "aliases": [
      "ClaudeAPI"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-027-claudeapi-variant-1",
        "label": "OpenAI-compatible · gw.apito.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://gw.apito.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1",
          "gpt-6.1-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-028-claudecn",
    "name": "ClaudeCN",
    "category": "third_party",
    "aliases": [
      "ClaudeCN"
    ],
    "websiteUrl": "https://claudecn.top",
    "apiKeyUrl": "https://claudecn.ai/register",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-028-claudecn-variant-1",
        "label": "OpenAI-compatible · claudecn.top/v1",
        "adapter": "openai",
        "baseUrl": "https://claudecn.top/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-028-claudecn-variant-2",
        "label": "Anthropic Messages · claudecn.top",
        "adapter": "anthropic",
        "baseUrl": "https://claudecn.top",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-029-clinepass",
    "name": "ClinePass",
    "category": "third_party",
    "aliases": [
      "ClinePass"
    ],
    "websiteUrl": "https://docs.cline.bot/getting-started/clinepass",
    "apiKeyUrl": "https://app.cline.bot",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-029-clinepass-variant-1",
        "label": "OpenAI-compatible · api.cline.bot/api/v1",
        "adapter": "openai",
        "baseUrl": "https://api.cline.bot/api/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "cline-pass/kimi-k3.1-pro",
          "cline-pass/glm-5.3",
          "cline-pass/glm-5.3-flash",
          "cline-pass/kimi-k3",
          "cline-pass/deepseek-v4-pro",
          "cline-pass/deepseek-v4.1-flash",
          "cline-pass/qwen3.8-max",
          "cline-pass/qwen3.7-plus",
          "cline-pass/minimax-m3",
          "cline-pass/minimax-m3.1-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-030-cloudflare-ai-gateway",
    "name": "Cloudflare AI Gateway",
    "category": "cloud_provider",
    "aliases": [
      "Cloudflare AI Gateway"
    ],
    "websiteUrl": "https://developers.cloudflare.com/ai-gateway",
    "apiKeyUrl": "https://dash.cloudflare.com/profile/api-tokens",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-030-cloudflare-ai-gateway-variant-1",
        "label": "OpenAI-compatible · api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai/gpt-6.1-sol",
          "openai/gpt-6-luna",
          "moonshotai/kimi-k3"
        ]
      }
    ]
  },
  {
    "id": "provider-031-code0",
    "name": "Code0",
    "category": "aggregator",
    "aliases": [
      "Code0"
    ],
    "websiteUrl": "https://code0.ai",
    "apiKeyUrl": "https://code0.ai/agent/register/B2XHxGjGmRvqgznY",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-031-code0-variant-1",
        "label": "OpenAI-compatible · code0.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://code0.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-032-command-code",
    "name": "Command Code",
    "category": "third_party",
    "aliases": [
      "Command Code"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-032-command-code-variant-1",
        "label": "OpenAI-compatible · api.commandcode.ai/provider/v1",
        "adapter": "openai",
        "baseUrl": "https://api.commandcode.ai/provider/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.commandcode.ai/provider/v1/models",
        "knownModels": [
          "gpt-6.2-sol",
          "deepseek/deepseek-v4.1-flash",
          "moonshotai/Kimi-K3",
          "Qwen/Qwen3.8-Max"
        ]
      }
    ]
  },
  {
    "id": "provider-035-compshare-ucloud",
    "name": "Compshare / UCloud 优云智算",
    "category": "aggregator",
    "aliases": [
      "Compshare / UCloud 优云智算",
      "Compshare",
      "Compshare Coding Plan",
      "UCloud 优云智算"
    ],
    "websiteUrl": "https://www.compshare.cn",
    "apiKeyUrl": "https://www.compshare.cn/coding-plan",
    "description": "4 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-035-compshare-ucloud-variant-1",
        "label": "OpenAI-compatible · api.modelverse.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.modelverse.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "kimi-k3",
          "glm-5.3",
          "deepseek-v4.1-flash",
          "qwen3.8-max",
          "mimo-v2.6-pro"
        ]
      },
      {
        "id": "provider-035-compshare-ucloud-variant-2",
        "label": "OpenAI-compatible · cp.compshare.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://cp.compshare.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-035-compshare-ucloud-variant-3",
        "label": "Anthropic Messages · api.modelverse.cn/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.modelverse.cn/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5"
        ]
      },
      {
        "id": "provider-035-compshare-ucloud-variant-4",
        "label": "Anthropic Messages · cp.compshare.cn/v1",
        "adapter": "anthropic",
        "baseUrl": "https://cp.compshare.cn/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-033-crazyrouter",
    "name": "CrazyRouter",
    "category": "third_party",
    "aliases": [
      "CrazyRouter"
    ],
    "websiteUrl": "https://www.crazyrouter.com",
    "apiKeyUrl": "https://www.crazyrouter.com/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-033-crazyrouter-variant-1",
        "label": "OpenAI-compatible · cn.crazyrouter.com/v1",
        "adapter": "openai",
        "baseUrl": "https://cn.crazyrouter.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-033-crazyrouter-variant-2",
        "label": "Anthropic Messages · cn.crazyrouter.com",
        "adapter": "anthropic",
        "baseUrl": "https://cn.crazyrouter.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-033-crazyrouter-variant-3",
        "label": "Anthropic Messages · cn.crazyrouter.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://cn.crazyrouter.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-034-cubence",
    "name": "Cubence",
    "category": "third_party",
    "aliases": [
      "Cubence"
    ],
    "websiteUrl": "https://cubence.com",
    "apiKeyUrl": "https://cubence.com/signup",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-034-cubence-variant-1",
        "label": "OpenAI-compatible · api.cubence.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.cubence.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-034-cubence-variant-2",
        "label": "Anthropic Messages · api.cubence.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.cubence.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      },
      {
        "id": "provider-034-cubence-variant-3",
        "label": "Anthropic Messages · api.cubence.com",
        "adapter": "anthropic",
        "baseUrl": "https://api.cubence.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-037-deepinfra",
    "name": "DeepInfra",
    "category": "aggregator",
    "aliases": [
      "DeepInfra"
    ],
    "websiteUrl": "https://deepinfra.com",
    "apiKeyUrl": "https://deepinfra.com/dash/api_keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-037-deepinfra-variant-1",
        "label": "OpenAI-compatible · api.deepinfra.com/v1/openai",
        "adapter": "openai",
        "baseUrl": "https://api.deepinfra.com/v1/openai",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-ai/DeepSeek-V4.1-Flash-1017",
          "moonshotai/Kimi-K3",
          "zai-org/GLM-5.3",
          "zai-org/GLM-5.3-Flash"
        ]
      }
    ]
  },
  {
    "id": "provider-039-digitalocean",
    "name": "DigitalOcean",
    "category": "cloud_provider",
    "aliases": [
      "DigitalOcean"
    ],
    "websiteUrl": "https://www.digitalocean.com/products/ai-platform",
    "apiKeyUrl": "https://cloud.digitalocean.com/model-studio/manage-keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-039-digitalocean-variant-1",
        "label": "OpenAI-compatible · inference.do-ai.run/v1",
        "adapter": "openai",
        "baseUrl": "https://inference.do-ai.run/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "kimi-k3",
          "deepseek-v4.1-flash-1017",
          "anthropic-claude-sonnet-5.5"
        ]
      }
    ]
  },
  {
    "id": "provider-036-dmxapi",
    "name": "DMXAPI",
    "category": "aggregator",
    "aliases": [
      "DMXAPI"
    ],
    "websiteUrl": "https://www.dmxapi.cn",
    "apiKeyUrl": "https://www.dmxapi.cn",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-036-dmxapi-variant-1",
        "label": "OpenAI-compatible · www.dmxapi.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://www.dmxapi.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-036-dmxapi-variant-2",
        "label": "Anthropic Messages · www.dmxapi.cn/v1",
        "adapter": "anthropic",
        "baseUrl": "https://www.dmxapi.cn/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      },
      {
        "id": "provider-036-dmxapi-variant-3",
        "label": "Anthropic Messages · www.dmxapi.cn",
        "adapter": "anthropic",
        "baseUrl": "https://www.dmxapi.cn",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-040-e-flowcode",
    "name": "E-FlowCode",
    "category": "third_party",
    "aliases": [
      "E-FlowCode"
    ],
    "websiteUrl": "https://e-flowcode.cc",
    "apiKeyUrl": "https://e-flowcode.cc",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-040-e-flowcode-variant-1",
        "label": "OpenAI-compatible · e-flowcode.cc/v1",
        "adapter": "openai",
        "baseUrl": "https://e-flowcode.cc/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-040-e-flowcode-variant-2",
        "label": "Anthropic Messages · e-flowcode.cc",
        "adapter": "anthropic",
        "baseUrl": "https://e-flowcode.cc",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-042-fennoai",
    "name": "FennoAI",
    "category": "aggregator",
    "aliases": [
      "FennoAI"
    ],
    "websiteUrl": "https://api.fenno.ai",
    "apiKeyUrl": "https://api.fenno.ai/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-042-fennoai-variant-1",
        "label": "OpenAI-compatible · api.fenno.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.fenno.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-custom-gemini-compatible",
    "name": "Gemini-compatible API",
    "category": "custom",
    "aliases": [
      "Custom Gemini",
      "自定义",
      "Google compatible"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "Bring any Gemini native compatible endpoint.",
    "featured": false,
    "variants": [
      {
        "id": "provider-custom-gemini-compatible-variant-1",
        "label": "Gemini native · custom endpoint",
        "adapter": "gemini",
        "baseUrl": "",
        "protocol": "Gemini native",
        "authType": "x-goog-api-key",
        "modelDiscovery": "Gemini models or manual",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-045-genesis",
    "name": "Genesis",
    "category": "aggregator",
    "aliases": [
      "Genesis"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-045-genesis-variant-1",
        "label": "OpenAI-compatible · token.moi.matrixorigin.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://token.moi.matrixorigin.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://token.moi.matrixorigin.cn/v1/models?type=chat",
        "knownModels": [
          "kimi-k3"
        ]
      }
    ]
  },
  {
    "id": "provider-046-grooroute-pro",
    "name": "GrooRoute Pro",
    "category": "aggregator",
    "aliases": [
      "GrooRoute Pro"
    ],
    "websiteUrl": "https://grooroute.pro",
    "apiKeyUrl": "https://grooroute.pro/sign-up",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-046-grooroute-pro-variant-1",
        "label": "OpenAI-compatible · grooroute.pro/v1",
        "adapter": "openai",
        "baseUrl": "https://grooroute.pro/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-046-grooroute-pro-variant-2",
        "label": "Anthropic Messages · grooroute.pro/v1",
        "adapter": "anthropic",
        "baseUrl": "https://grooroute.pro/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      },
      {
        "id": "provider-046-grooroute-pro-variant-3",
        "label": "Anthropic Messages · grooroute.pro",
        "adapter": "anthropic",
        "baseUrl": "https://grooroute.pro",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-049-hao-ai",
    "name": "hao.ai",
    "category": "aggregator",
    "aliases": [
      "hao.ai"
    ],
    "websiteUrl": "https://hao.ai",
    "apiKeyUrl": "https://hao.ai/invite/DTBZS3OR",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-049-hao-ai-variant-1",
        "label": "OpenAI-compatible · api.hao.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.hao.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai/gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-049-hao-ai-variant-2",
        "label": "Anthropic Messages · api.hao.ai/anthropic/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.hao.ai/anthropic/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5-5",
          "anthropic/claude-sonnet-5-5"
        ]
      },
      {
        "id": "provider-049-hao-ai-variant-3",
        "label": "Anthropic Messages · api.hao.ai/anthropic",
        "adapter": "anthropic",
        "baseUrl": "https://api.hao.ai/anthropic",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5-5",
          "anthropic/claude-sonnet-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-050-ikuncode",
    "name": "IKunCode",
    "category": "aggregator",
    "aliases": [
      "IKunCode"
    ],
    "websiteUrl": "https://api.ikuncode.ai",
    "apiKeyUrl": "https://api.ikuncode.ai/console/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-050-ikuncode-variant-1",
        "label": "OpenAI-compatible · api.ikuncode.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.ikuncode.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-050-ikuncode-variant-2",
        "label": "Anthropic Messages · api.ikuncode.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.ikuncode.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-050-ikuncode-variant-3",
        "label": "Anthropic Messages · api.ikuncode.ai",
        "adapter": "anthropic",
        "baseUrl": "https://api.ikuncode.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-051-jiekou-ai",
    "name": "JieKou AI",
    "category": "aggregator",
    "aliases": [
      "JieKou AI"
    ],
    "websiteUrl": "https://jiekou.ai",
    "apiKeyUrl": "https://jiekou.ai/settings/key-management",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-051-jiekou-ai-variant-1",
        "label": "OpenAI-compatible · api.jiekou.ai/openai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.jiekou.ai/openai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.jiekou.ai/openai/v1/models",
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-054-longcat",
    "name": "Longcat",
    "category": "cn_official",
    "aliases": [
      "Longcat"
    ],
    "websiteUrl": "https://longcat.chat/platform",
    "apiKeyUrl": "https://longcat.chat/platform/api_keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-054-longcat-variant-1",
        "label": "OpenAI-compatible · api.longcat.chat/openai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.longcat.chat/openai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "LongCat-2.0"
        ]
      }
    ]
  },
  {
    "id": "provider-056-meta-model-api",
    "name": "Meta Model API",
    "category": "cn_official",
    "aliases": [
      "Meta Model API"
    ],
    "websiteUrl": "https://dev.meta.ai",
    "apiKeyUrl": "https://dev.meta.ai",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-056-meta-model-api-variant-1",
        "label": "OpenAI-compatible · api.meta.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.meta.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "muse-wonder-1.0",
          "muse-spark-1.3"
        ]
      }
    ]
  },
  {
    "id": "provider-057-microsoft-foundry",
    "name": "Microsoft Foundry",
    "category": "cloud_provider",
    "aliases": [
      "Microsoft Foundry"
    ],
    "websiteUrl": "https://azure.microsoft.com/en-us/products/ai-foundry",
    "apiKeyUrl": "https://ai.azure.com",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-057-microsoft-foundry-variant-1",
        "label": "Anthropic Messages · your_resource_name.services.ai.azure.com/anthropic",
        "adapter": "anthropic",
        "baseUrl": "https://YOUR_RESOURCE_NAME.services.ai.azure.com/anthropic",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-058-micu",
    "name": "Micu",
    "category": "third_party",
    "aliases": [
      "Micu"
    ],
    "websiteUrl": "https://www.micuapi.ai",
    "apiKeyUrl": "https://www.micuapi.ai/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-058-micu-variant-1",
        "label": "OpenAI-compatible · www.micuapi.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://www.micuapi.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-058-micu-variant-2",
        "label": "Anthropic Messages · www.micuapi.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://www.micuapi.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      },
      {
        "id": "provider-058-micu-variant-3",
        "label": "Anthropic Messages · www.micuapi.ai",
        "adapter": "anthropic",
        "baseUrl": "https://www.micuapi.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-061-modelflare",
    "name": "Modelflare",
    "category": "aggregator",
    "aliases": [
      "Modelflare"
    ],
    "websiteUrl": "https://modelflare.dev",
    "apiKeyUrl": "https://modelflare.dev/sign-up",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-061-modelflare-variant-1",
        "label": "OpenAI-compatible · modelflare.dev/v1",
        "adapter": "openai",
        "baseUrl": "https://modelflare.dev/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-060-modelscope",
    "name": "ModelScope",
    "category": "aggregator",
    "aliases": [
      "ModelScope",
      "魔搭",
      "modelscope"
    ],
    "websiteUrl": "https://modelscope.cn",
    "apiKeyUrl": "https://modelscope.cn/my/myaccesstoken",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-060-modelscope-variant-1",
        "label": "OpenAI-compatible · api-inference.modelscope.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api-inference.modelscope.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "ZhipuAI/GLM-5.2"
        ]
      }
    ]
  },
  {
    "id": "provider-063-nebius-token-factory",
    "name": "Nebius Token Factory",
    "category": "aggregator",
    "aliases": [
      "Nebius Token Factory"
    ],
    "websiteUrl": "https://nebius.com/token-factory",
    "apiKeyUrl": "https://tokenfactory.nebius.com/project/api-keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-063-nebius-token-factory-variant-1",
        "label": "OpenAI-compatible · api.tokenfactory.nebius.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.tokenfactory.nebius.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "zai-org/GLM-5.3",
          "zai-org/GLM-5.3-Flash",
          "moonshotai/Kimi-K3",
          "moonshotai/Kimi-K2.7-Code",
          "deepseek-ai/DeepSeek-V4.1-Flash",
          "MiniMaxAI/MiniMax-M3.1-Flash",
          "MiniMaxAI/MiniMax-M3"
        ]
      }
    ]
  },
  {
    "id": "provider-064-nekocode",
    "name": "NekoCode",
    "category": "aggregator",
    "aliases": [
      "NekoCode"
    ],
    "websiteUrl": "https://nekoapi.ai",
    "apiKeyUrl": "https://nekoapi.ai/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-064-nekocode-variant-1",
        "label": "OpenAI-compatible · nekoapi.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://nekoapi.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-064-nekocode-variant-2",
        "label": "Anthropic Messages · nekoapi.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://nekoapi.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-064-nekocode-variant-3",
        "label": "Anthropic Messages · nekoapi.ai",
        "adapter": "anthropic",
        "baseUrl": "https://nekoapi.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-custom-newapi-gateway",
    "name": "NewAPI-compatible gateway",
    "category": "custom",
    "aliases": [
      "NewAPI",
      "OneAPI",
      "网关",
      "Custom gateway"
    ],
    "websiteUrl": "https://www.newapi.pro",
    "apiKeyUrl": "",
    "description": "Self-hosted or managed gateway. Most NewAPI deployments expose an OpenAI-compatible endpoint.",
    "featured": false,
    "variants": [
      {
        "id": "provider-custom-newapi-gateway-variant-1",
        "label": "OpenAI-compatible · custom endpoint",
        "adapter": "openai",
        "baseUrl": "",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models or manual",
        "modelsUrl": null,
        "knownModels": []
      },
      {
        "id": "provider-custom-newapi-gateway-variant-2",
        "label": "Anthropic Messages · custom endpoint",
        "adapter": "anthropic",
        "baseUrl": "",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models or manual",
        "modelsUrl": null,
        "knownModels": []
      }
    ]
  },
  {
    "id": "provider-065-nous-research",
    "name": "Nous Research",
    "category": "official",
    "aliases": [
      "Nous Research"
    ],
    "websiteUrl": "https://nousresearch.com",
    "apiKeyUrl": "https://portal.nousresearch.com",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-065-nous-research-variant-1",
        "label": "OpenAI-compatible · inference-api.nousresearch.com/v1",
        "adapter": "openai",
        "baseUrl": "https://inference-api.nousresearch.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "Hermes-4-405B",
          "Hermes-4-70B"
        ]
      }
    ]
  },
  {
    "id": "provider-066-novita-ai",
    "name": "Novita AI",
    "category": "aggregator",
    "aliases": [
      "Novita AI"
    ],
    "websiteUrl": "https://novita.ai",
    "apiKeyUrl": "https://novita.ai",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-066-novita-ai-variant-1",
        "label": "OpenAI-compatible · api.novita.ai/openai",
        "adapter": "openai",
        "baseUrl": "https://api.novita.ai/openai",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.novita.ai/openai/v1/models",
        "knownModels": [
          "zai-org/glm-5.3",
          "zai-org/glm-5.3-flash",
          "moonshotai/kimi-k3.1-pro"
        ]
      },
      {
        "id": "provider-066-novita-ai-variant-2",
        "label": "OpenAI-compatible · api.novita.ai/v3/openai",
        "adapter": "openai",
        "baseUrl": "https://api.novita.ai/v3/openai",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.novita.ai/openai/v1/models",
        "knownModels": [
          "zai-org/glm-5.3",
          "zai-org/glm-5.3-flash",
          "moonshotai/kimi-k3.1-pro",
          "deepseek/deepseek-v4.1-flash",
          "minimax/minimax-m3.1-flash",
          "qwen/qwen3.8-max",
          "xiaomimimo/mimo-v2.6-pro"
        ]
      }
    ]
  },
  {
    "id": "provider-067-nvidia",
    "name": "Nvidia",
    "category": "aggregator",
    "aliases": [
      "Nvidia"
    ],
    "websiteUrl": "https://build.nvidia.com",
    "apiKeyUrl": "https://build.nvidia.com/settings/api-keys",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-067-nvidia-variant-1",
        "label": "OpenAI-compatible · integrate.api.nvidia.com/v1",
        "adapter": "openai",
        "baseUrl": "https://integrate.api.nvidia.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "moonshotai/kimi-k2.6",
          "z-ai/glm-5.3",
          "z-ai/glm-5.3-flash"
        ]
      },
      {
        "id": "provider-067-nvidia-variant-2",
        "label": "OpenAI-compatible · integrate.api.nvidia.com",
        "adapter": "openai",
        "baseUrl": "https://integrate.api.nvidia.com",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "moonshotai/kimi-k2.6",
          "z-ai/glm-5.3",
          "z-ai/glm-5.3-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-069-ollama-cloud",
    "name": "Ollama Cloud",
    "category": "cloud_provider",
    "aliases": [
      "Ollama Cloud"
    ],
    "websiteUrl": "https://ollama.com",
    "apiKeyUrl": "https://ollama.com/settings/keys",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-069-ollama-cloud-variant-1",
        "label": "OpenAI-compatible · ollama.com/v1",
        "adapter": "openai",
        "baseUrl": "https://ollama.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "glm-5.3-flash",
          "kimi-k3",
          "deepseek-v4.1-flash",
          "minimax-m3"
        ]
      }
    ]
  },
  {
    "id": "provider-071-opencode-zen-go-omo",
    "name": "OpenCode（Zen / Go / OMO）",
    "category": "third_party",
    "aliases": [
      "OpenCode（Zen / Go / OMO）",
      "Oh My OpenCode",
      "Oh My OpenCode Slim",
      "OpenCode Go",
      "OpenCode Zen",
      "OpenCode",
      "Zen",
      "Go",
      "OMO"
    ],
    "websiteUrl": "https://github.com/alvinunreal/oh-my-opencode-slim",
    "apiKeyUrl": "https://opencode.ai/go",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-071-opencode-zen-go-omo-variant-1",
        "label": "OpenAI-compatible · opencode.ai/zen/go/v1",
        "adapter": "openai",
        "baseUrl": "https://opencode.ai/zen/go/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "glm-5.3-flash",
          "kimi-k3.1-pro",
          "deepseek-v4.1-flash",
          "mimo-v2.6-pro"
        ]
      },
      {
        "id": "provider-071-opencode-zen-go-omo-variant-2",
        "label": "OpenAI-compatible · opencode.ai/zen/v1",
        "adapter": "openai",
        "baseUrl": "https://opencode.ai/zen/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "kimi-k3",
          "qwen3.8-max",
          "minimax-m3",
          "glm-5.3-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-072-openmodel",
    "name": "OpenModel",
    "category": "aggregator",
    "aliases": [
      "OpenModel"
    ],
    "websiteUrl": "https://www.openmodel.ai",
    "apiKeyUrl": "https://www.openmodel.ai",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-072-openmodel-variant-1",
        "label": "Anthropic Messages · api.openmodel.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.openmodel.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-072-openmodel-variant-2",
        "label": "Anthropic Messages · api.openmodel.ai",
        "adapter": "anthropic",
        "baseUrl": "https://api.openmodel.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-074-ospreyai",
    "name": "OspreyAI",
    "category": "aggregator",
    "aliases": [
      "OspreyAI"
    ],
    "websiteUrl": "https://open.ospreyai.cn",
    "apiKeyUrl": "https://open.ospreyai.cn",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-074-ospreyai-variant-1",
        "label": "OpenAI-compatible · open.ospreyai.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://open.ospreyai.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-074-ospreyai-variant-2",
        "label": "Anthropic Messages · open.ospreyai.cn/v1",
        "adapter": "anthropic",
        "baseUrl": "https://open.ospreyai.cn/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5"
        ]
      },
      {
        "id": "provider-074-ospreyai-variant-3",
        "label": "Anthropic Messages · open.ospreyai.cn",
        "adapter": "anthropic",
        "baseUrl": "https://open.ospreyai.cn",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-077-packycode",
    "name": "PackyCode",
    "category": "third_party",
    "aliases": [
      "PackyCode"
    ],
    "websiteUrl": "https://www.packyapi.ai",
    "apiKeyUrl": "https://www.packyapi.ai/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-077-packycode-variant-1",
        "label": "OpenAI-compatible · www.packyapi.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://www.packyapi.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-077-packycode-variant-2",
        "label": "Anthropic Messages · www.packyapi.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://www.packyapi.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-077-packycode-variant-3",
        "label": "Anthropic Messages · www.packyapi.ai",
        "adapter": "anthropic",
        "baseUrl": "https://www.packyapi.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-078-patewayai",
    "name": "PatewayAI",
    "category": "third_party",
    "aliases": [
      "PatewayAI"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-078-patewayai-variant-1",
        "label": "OpenAI-compatible · api.pateway.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.pateway.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-075-pipellm",
    "name": "PIPELLM",
    "category": "aggregator",
    "aliases": [
      "PIPELLM"
    ],
    "websiteUrl": "https://code.pipellm.ai",
    "apiKeyUrl": "https://code.pipellm.ai/login",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-075-pipellm-variant-1",
        "label": "OpenAI-compatible · api.pipellm.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.pipellm.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-075-pipellm-variant-2",
        "label": "Anthropic Messages · cc-api.pipellm.ai",
        "adapter": "anthropic",
        "baseUrl": "https://cc-api.pipellm.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-076-ppio",
    "name": "PPIO",
    "category": "aggregator",
    "aliases": [
      "PPIO"
    ],
    "websiteUrl": "https://ppio.com",
    "apiKeyUrl": "https://ppio.com/activity/ccswitch",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-076-ppio-variant-1",
        "label": "OpenAI-compatible · api.ppio.com/openai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.ppio.com/openai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": "https://api.ppio.com/openai/v1/models",
        "knownModels": [
          "deepseek/deepseek-v4.1-flash",
          "moonshotai/kimi-k3.1-pro",
          "zai-org/glm-5.3"
        ]
      }
    ]
  },
  {
    "id": "provider-079-qiniu",
    "name": "Qiniu",
    "category": "aggregator",
    "aliases": [
      "Qiniu"
    ],
    "websiteUrl": "https://s.qiniu.com/nMvAvy",
    "apiKeyUrl": "https://s.qiniu.com/nMvAvy",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-079-qiniu-variant-1",
        "label": "OpenAI-compatible · api.qnaigc.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.qnaigc.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "moonshotai/kimi-k3",
          "z-ai/glm-5.3",
          "z-ai/glm-5.3-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-081-qwencloud",
    "name": "QwenCloud（阿里云国际）",
    "category": "cn_official",
    "aliases": [
      "QwenCloud（阿里云国际）",
      "QwenCloud",
      "QwenCloud For Coding",
      "QwenCloud Token Plan",
      "Qwen Cloud",
      "阿里云国际",
      "DashScope International"
    ],
    "websiteUrl": "https://home.qwencloud.com",
    "apiKeyUrl": "https://home.qwencloud.com/api-keys",
    "description": "6 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-081-qwencloud-variant-1",
        "label": "OpenAI-compatible · ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1",
        "adapter": "openai",
        "baseUrl": "https://ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash",
          "qwen3.7-max"
        ]
      },
      {
        "id": "provider-081-qwencloud-variant-2",
        "label": "OpenAI-compatible · token-plan.maas.qwencloudapi.com/compatible-mode/v1",
        "adapter": "openai",
        "baseUrl": "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash",
          "qwen3.7-max"
        ]
      },
      {
        "id": "provider-081-qwencloud-variant-3",
        "label": "OpenAI-compatible · coding-intl.dashscope.aliyuncs.com/v1",
        "adapter": "openai",
        "baseUrl": "https://coding-intl.dashscope.aliyuncs.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.7-plus",
          "qwen3.6-plus"
        ]
      },
      {
        "id": "provider-081-qwencloud-variant-4",
        "label": "Anthropic Messages · coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1",
        "adapter": "anthropic",
        "baseUrl": "https://coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.7-plus",
          "qwen3.6-plus",
          "qwen3-coder-plus"
        ]
      },
      {
        "id": "provider-081-qwencloud-variant-5",
        "label": "Anthropic Messages · token-plan.maas.qwencloudapi.com/apps/anthropic/v1",
        "adapter": "anthropic",
        "baseUrl": "https://token-plan.maas.qwencloudapi.com/apps/anthropic/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash",
          "qwen3.7-max"
        ]
      },
      {
        "id": "provider-081-qwencloud-variant-6",
        "label": "Anthropic Messages · ap-southeast-1.maas.qwencloudapi.com/apps/anthropic/v1",
        "adapter": "anthropic",
        "baseUrl": "https://ap-southeast-1.maas.qwencloudapi.com/apps/anthropic/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "qwen3.8-max",
          "qwen3.8-flash",
          "qwen3.7-max"
        ]
      }
    ]
  },
  {
    "id": "provider-082-rightcode",
    "name": "RightCode",
    "category": "third_party",
    "aliases": [
      "RightCode"
    ],
    "websiteUrl": "https://www.rightapi.ai",
    "apiKeyUrl": "https://www.rightapi.ai/register",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-082-rightcode-variant-1",
        "label": "OpenAI-compatible · www.rightapi.ai/codex/v1",
        "adapter": "openai",
        "baseUrl": "https://www.rightapi.ai/codex/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-082-rightcode-variant-2",
        "label": "Anthropic Messages · www.rightapi.ai/claude",
        "adapter": "anthropic",
        "baseUrl": "https://www.rightapi.ai/claude",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-083-runapi",
    "name": "RunAPI",
    "category": "aggregator",
    "aliases": [
      "RunAPI"
    ],
    "websiteUrl": "https://runapi.host",
    "apiKeyUrl": "https://runapi.host/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-083-runapi-variant-1",
        "label": "OpenAI-compatible · runapi.host/v1",
        "adapter": "openai",
        "baseUrl": "https://runapi.host/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-083-runapi-variant-2",
        "label": "Anthropic Messages · runapi.host",
        "adapter": "anthropic",
        "baseUrl": "https://runapi.host",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-opus-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-083-runapi-variant-3",
        "label": "Anthropic Messages · runapi.co",
        "adapter": "anthropic",
        "baseUrl": "https://runapi.co",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-084-runtoken",
    "name": "RunToken",
    "category": "aggregator",
    "aliases": [
      "RunToken"
    ],
    "websiteUrl": "https://www.runtoken.ai",
    "apiKeyUrl": "https://www.runtoken.ai/console/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-084-runtoken-variant-1",
        "label": "OpenAI-compatible · www.runtoken.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://www.runtoken.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-084-runtoken-variant-2",
        "label": "Anthropic Messages · www.runtoken.ai/v1",
        "adapter": "anthropic",
        "baseUrl": "https://www.runtoken.ai/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-084-runtoken-variant-3",
        "label": "Anthropic Messages · www.runtoken.ai",
        "adapter": "anthropic",
        "baseUrl": "https://www.runtoken.ai",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-086-sambanova",
    "name": "SambaNova",
    "category": "cloud_provider",
    "aliases": [
      "SambaNova"
    ],
    "websiteUrl": "https://sambanova.ai",
    "apiKeyUrl": "https://cloud.sambanova.ai/apis",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-086-sambanova-variant-1",
        "label": "OpenAI-compatible · api.sambanova.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.sambanova.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "MiniMax-M3",
          "gpt-oss-120b"
        ]
      }
    ]
  },
  {
    "id": "provider-087-shengsuanyun",
    "name": "Shengsuanyun",
    "category": "aggregator",
    "aliases": [
      "Shengsuanyun"
    ],
    "websiteUrl": "https://www.shengsuanyun.com",
    "apiKeyUrl": "https://www.shengsuanyun.com",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-087-shengsuanyun-variant-1",
        "label": "OpenAI-compatible · router.shengsuanyun.com/api/v1",
        "adapter": "openai",
        "baseUrl": "https://router.shengsuanyun.com/api/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "openai/gpt-6.2-sol",
          "openai/gpt-6-astra",
          "openai/gpt-6-luna"
        ]
      },
      {
        "id": "provider-087-shengsuanyun-variant-2",
        "label": "Anthropic Messages · router.shengsuanyun.com/api/v1",
        "adapter": "anthropic",
        "baseUrl": "https://router.shengsuanyun.com/api/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-opus-5.5",
          "anthropic/claude-fable-5.1"
        ]
      },
      {
        "id": "provider-087-shengsuanyun-variant-3",
        "label": "Anthropic Messages · router.shengsuanyun.com/api",
        "adapter": "anthropic",
        "baseUrl": "https://router.shengsuanyun.com/api",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5.5",
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-fable-5.1"
        ]
      }
    ]
  },
  {
    "id": "provider-088-soleapi",
    "name": "SoleAPI",
    "category": "aggregator",
    "aliases": [
      "SoleAPI"
    ],
    "websiteUrl": "https://soleapi.com",
    "apiKeyUrl": "https://soleapi.com/r/ccswitch",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-088-soleapi-variant-1",
        "label": "OpenAI-compatible · soleapi.com/v1",
        "adapter": "openai",
        "baseUrl": "https://soleapi.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-088-soleapi-variant-2",
        "label": "Anthropic Messages · soleapi.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://soleapi.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-088-soleapi-variant-3",
        "label": "Anthropic Messages · soleapi.com",
        "adapter": "anthropic",
        "baseUrl": "https://soleapi.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-089-soruxgpt-coding-plan",
    "name": "SoruxGPT Coding Plan",
    "category": "aggregator",
    "aliases": [
      "SoruxGPT Coding Plan"
    ],
    "websiteUrl": "",
    "apiKeyUrl": "",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-089-soruxgpt-coding-plan-variant-1",
        "label": "OpenAI-compatible · app.soruxgpt.com/api/codex",
        "adapter": "openai",
        "baseUrl": "https://app.soruxgpt.com/api/codex",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-095-soruxgpt",
    "name": "SoruxGPT（按量付费）",
    "category": "aggregator",
    "aliases": [
      "SoruxGPT（按量付费）",
      "SoruxGPT",
      "按量付费"
    ],
    "websiteUrl": "https://ai.soruxgpt.com",
    "apiKeyUrl": "https://ai.soruxgpt.com/console/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-095-soruxgpt-variant-1",
        "label": "OpenAI-compatible · ai.soruxgpt.com/v1",
        "adapter": "openai",
        "baseUrl": "https://ai.soruxgpt.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-095-soruxgpt-variant-2",
        "label": "Anthropic Messages · ai.soruxgpt.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://ai.soruxgpt.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-095-soruxgpt-variant-3",
        "label": "Anthropic Messages · ai.soruxgpt.com",
        "adapter": "anthropic",
        "baseUrl": "https://ai.soruxgpt.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-090-soshow",
    "name": "Soshow",
    "category": "aggregator",
    "aliases": [
      "Soshow"
    ],
    "websiteUrl": "https://aimarket.so-show.com",
    "apiKeyUrl": "https://aimarket.so-show.com/workbench/access-key",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-090-soshow-variant-1",
        "label": "OpenAI-compatible · maas.so-show.com/v1",
        "adapter": "openai",
        "baseUrl": "https://maas.so-show.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-090-soshow-variant-2",
        "label": "Anthropic Messages · maas.so-show.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://maas.so-show.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5",
          "claude-opus-5"
        ]
      },
      {
        "id": "provider-090-soshow-variant-3",
        "label": "Anthropic Messages · maas.so-show.com",
        "adapter": "anthropic",
        "baseUrl": "https://maas.so-show.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5",
          "claude-sonnet-5"
        ]
      }
    ]
  },
  {
    "id": "provider-085-sssaicode",
    "name": "SSSAiCode",
    "category": "third_party",
    "aliases": [
      "SSSAiCode"
    ],
    "websiteUrl": "https://sssaicodeapi.com",
    "apiKeyUrl": "https://sssaicodeapi.com/register",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-085-sssaicode-variant-1",
        "label": "OpenAI-compatible · node-hk.sssaicodeapi.com/api/v1",
        "adapter": "openai",
        "baseUrl": "https://node-hk.sssaicodeapi.com/api/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-085-sssaicode-variant-2",
        "label": "Anthropic Messages · node-hk.sssaicodeapi.com/api/v1",
        "adapter": "anthropic",
        "baseUrl": "https://node-hk.sssaicodeapi.com/api/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-sonnet-5-5",
          "claude-opus-5-5"
        ]
      },
      {
        "id": "provider-085-sssaicode-variant-3",
        "label": "Anthropic Messages · node-hk.sssaicodeapi.com/api",
        "adapter": "anthropic",
        "baseUrl": "https://node-hk.sssaicodeapi.com/api",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      }
    ]
  },
  {
    "id": "provider-091-stepfun",
    "name": "StepFun（阶跃星辰）",
    "category": "cn_official",
    "aliases": [
      "StepFun（阶跃星辰）",
      "StepFun",
      "StepFun API",
      "StepFun API en",
      "StepFun en",
      "StepFun Step Plan",
      "阶跃星辰"
    ],
    "websiteUrl": "https://platform.stepfun.ai",
    "apiKeyUrl": "https://platform.stepfun.ai/interface-key",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-091-stepfun-variant-1",
        "label": "OpenAI-compatible · api.stepfun.com/step_plan/v1",
        "adapter": "openai",
        "baseUrl": "https://api.stepfun.com/step_plan/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "step-3.5-flash-2603",
          "step-3.5-flash",
          "step-3.7-flash",
          "step-5-preview"
        ]
      },
      {
        "id": "provider-091-stepfun-variant-2",
        "label": "OpenAI-compatible · api.stepfun.ai/step_plan/v1",
        "adapter": "openai",
        "baseUrl": "https://api.stepfun.ai/step_plan/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "step-3.5-flash-2603",
          "step-3.5-flash",
          "step-3.7-flash",
          "step-5-preview"
        ]
      },
      {
        "id": "provider-091-stepfun-variant-3",
        "label": "OpenAI-compatible · api.stepfun.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.stepfun.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "step-3.5-flash",
          "step-3.7-flash",
          "step-5-preview"
        ]
      }
    ]
  },
  {
    "id": "provider-096-streamlake",
    "name": "StreamLake（快手万擎）",
    "category": "cn_official",
    "aliases": [
      "StreamLake（快手万擎）",
      "StreamLake",
      "StreamLake en",
      "快手万擎"
    ],
    "websiteUrl": "https://console.streamlake.ai",
    "apiKeyUrl": "https://console.streamlake.ai/console/api-key",
    "description": "4 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-096-streamlake-variant-1",
        "label": "OpenAI-compatible · wanqing.streamlakeapi.com/api/gateway/v1/endpoints",
        "adapter": "openai",
        "baseUrl": "https://wanqing.streamlakeapi.com/api/gateway/v1/endpoints",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "kat-coder-pro-v2.5"
        ]
      },
      {
        "id": "provider-096-streamlake-variant-2",
        "label": "OpenAI-compatible · vanchin.streamlake.ai/api/gateway/v1/endpoints",
        "adapter": "openai",
        "baseUrl": "https://vanchin.streamlake.ai/api/gateway/v1/endpoints",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "kat-coder-pro-v2.5"
        ]
      },
      {
        "id": "provider-096-streamlake-variant-3",
        "label": "Anthropic Messages · wanqing.streamlakeapi.com/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
        "adapter": "anthropic",
        "baseUrl": "https://wanqing.streamlakeapi.com/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "kat-coder-pro-v2.5"
        ]
      },
      {
        "id": "provider-096-streamlake-variant-4",
        "label": "Anthropic Messages · vanchin.streamlake.ai/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
        "adapter": "anthropic",
        "baseUrl": "https://vanchin.streamlake.ai/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "kat-coder-pro-v2.5"
        ]
      }
    ]
  },
  {
    "id": "provider-092-stringai",
    "name": "StringAI",
    "category": "aggregator",
    "aliases": [
      "StringAI"
    ],
    "websiteUrl": "https://www.string.ink",
    "apiKeyUrl": "https://www.string.ink/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-092-stringai-variant-1",
        "label": "OpenAI-compatible · www.string.ink/v1",
        "adapter": "openai",
        "baseUrl": "https://www.string.ink/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-093-subrouter",
    "name": "SubRouter",
    "category": "aggregator",
    "aliases": [
      "SubRouter"
    ],
    "websiteUrl": "https://subrouter.ai",
    "apiKeyUrl": "https://subrouter.ai/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-093-subrouter-variant-1",
        "label": "OpenAI-compatible · subrouter.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://subrouter.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-097-sudocode",
    "name": "SudoCode",
    "category": "third_party",
    "aliases": [
      "SudoCode",
      "SudoCode.chat",
      "SudoCode.us"
    ],
    "websiteUrl": "https://sudocode.chat",
    "apiKeyUrl": "https://links.sudocode.chat/cc-switch-app",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-097-sudocode-variant-1",
        "label": "OpenAI-compatible · api.sudocode.chat/v1",
        "adapter": "openai",
        "baseUrl": "https://api.sudocode.chat/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-097-sudocode-variant-2",
        "label": "OpenAI-compatible · sudocode.us/v1",
        "adapter": "openai",
        "baseUrl": "https://sudocode.us/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      }
    ]
  },
  {
    "id": "provider-098-teamorouter",
    "name": "TeamoRouter",
    "category": "aggregator",
    "aliases": [
      "TeamoRouter",
      "TeamoRouter Claude"
    ],
    "websiteUrl": "https://teamorouter.com",
    "apiKeyUrl": "https://teamorouter.com",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-098-teamorouter-variant-1",
        "label": "OpenAI-compatible · api.teamorouter.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.teamorouter.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra",
          "gpt-5.6-sol"
        ]
      },
      {
        "id": "provider-098-teamorouter-variant-2",
        "label": "Anthropic Messages · api.teamorouter.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.teamorouter.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1"
        ]
      },
      {
        "id": "provider-098-teamorouter-variant-3",
        "label": "Anthropic Messages · api.teamorouter.com",
        "adapter": "anthropic",
        "baseUrl": "https://api.teamorouter.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-099-therouter",
    "name": "TheRouter",
    "category": "aggregator",
    "aliases": [
      "TheRouter"
    ],
    "websiteUrl": "https://therouter.ai",
    "apiKeyUrl": "https://dashboard.therouter.ai",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-099-therouter-variant-1",
        "label": "OpenAI-compatible · api.therouter.ai/v1",
        "adapter": "openai",
        "baseUrl": "https://api.therouter.ai/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-sonnet-5-5",
          "anthropic/claude-fable-5-1",
          "openai/gpt-6.2-sol",
          "openai/gpt-6-astra",
          "google/gemini-4-argon",
          "google/gemini-3.8-flash",
          "qwen/qwen3.8-max"
        ]
      }
    ]
  },
  {
    "id": "provider-101-tokenfactory",
    "name": "TokenFactory",
    "category": "aggregator",
    "aliases": [
      "TokenFactory"
    ],
    "websiteUrl": "https://tokenfactory.cn",
    "apiKeyUrl": "https://console.tokenfactory.cn/login",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-101-tokenfactory-variant-1",
        "label": "OpenAI-compatible · api.tokenfactory.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.tokenfactory.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "glm-5.3",
          "kimi-k3",
          "deepseek-v4.1-flash-1017",
          "deepseek-v4.1-flash",
          "glm-5.3-flash",
          "qwen3.8-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-102-tokenflux",
    "name": "TokenFlux",
    "category": "aggregator",
    "aliases": [
      "TokenFlux"
    ],
    "websiteUrl": "https://tokenflux.com",
    "apiKeyUrl": "https://tokenflux.com/keys",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-102-tokenflux-variant-1",
        "label": "OpenAI-compatible · tokenflux.com/v1",
        "adapter": "openai",
        "baseUrl": "https://tokenflux.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-102-tokenflux-variant-2",
        "label": "Anthropic Messages · tokenflux.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://tokenflux.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-102-tokenflux-variant-3",
        "label": "Anthropic Messages · tokenflux.com",
        "adapter": "anthropic",
        "baseUrl": "https://tokenflux.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-103-tokenplus",
    "name": "TokenPlus",
    "category": "aggregator",
    "aliases": [
      "TokenPlus"
    ],
    "websiteUrl": "https://www.tokenplus.cn",
    "apiKeyUrl": "https://www.tokenplus.cn/workspace",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-103-tokenplus-variant-1",
        "label": "OpenAI-compatible · api.tokenplus.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api.tokenplus.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek/deepseek-v4.1-flash-1017",
          "z-ai/glm-5.3-flash",
          "moonshot-ai/kimi-k3.1-pro",
          "minimax/m3.1-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-104-tu-zi",
    "name": "Tu-zi",
    "category": "aggregator",
    "aliases": [
      "Tu-zi"
    ],
    "websiteUrl": "https://api.tu-zi.com",
    "apiKeyUrl": "https://api.tu-zi.com/token",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-104-tu-zi-variant-1",
        "label": "OpenAI-compatible · api.tu-zi.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.tu-zi.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-104-tu-zi-variant-2",
        "label": "Anthropic Messages · api.tu-zi.com/v1",
        "adapter": "anthropic",
        "baseUrl": "https://api.tu-zi.com/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-104-tu-zi-variant-3",
        "label": "Anthropic Messages · api.tu-zi.com",
        "adapter": "anthropic",
        "baseUrl": "https://api.tu-zi.com",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-106-vercel-ai-gateway",
    "name": "Vercel AI Gateway",
    "category": "aggregator",
    "aliases": [
      "Vercel AI Gateway"
    ],
    "websiteUrl": "https://vercel.com/ai-gateway",
    "apiKeyUrl": "https://vercel.com/d",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-106-vercel-ai-gateway-variant-1",
        "label": "OpenAI-compatible · ai-gateway.vercel.sh/coding-agent/v1",
        "adapter": "openai",
        "baseUrl": "https://ai-gateway.vercel.sh/coding-agent/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "anthropic/claude-opus-5.5",
          "anthropic/claude-sonnet-5.5",
          "anthropic/claude-haiku-5.5",
          "openai/gpt-6-astra",
          "openai/gpt-6.2-sol",
          "google/gemini-3.8-flash",
          "anthropic/claude-fable-5.1",
          "google/gemini-4-argon",
          "openai/gpt-6-luna"
        ]
      }
    ]
  },
  {
    "id": "provider-112-xiaomi-mimo",
    "name": "Xiaomi MiMo（小米）",
    "category": "cn_official",
    "aliases": [
      "Xiaomi MiMo（小米）",
      "Xiaomi MiMo",
      "Xiaomi MiMo Token Plan (China)",
      "Xiaomi",
      "MiMo",
      "小米"
    ],
    "websiteUrl": "https://platform.xiaomimimo.com",
    "apiKeyUrl": "https://platform.xiaomimimo.com",
    "description": "2 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-112-xiaomi-mimo-variant-1",
        "label": "OpenAI-compatible · api.xiaomimimo.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.xiaomimimo.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "mimo-v2.6-pro",
          "mimo-v2.6-flash",
          "mimo-v2.6-pro-ultraspeed"
        ]
      },
      {
        "id": "provider-112-xiaomi-mimo-variant-2",
        "label": "OpenAI-compatible · token-plan-cn.xiaomimimo.com/v1",
        "adapter": "openai",
        "baseUrl": "https://token-plan-cn.xiaomimimo.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "mimo-v2.6-pro",
          "mimo-v2.6-flash"
        ]
      }
    ]
  },
  {
    "id": "provider-109-xingchenagi",
    "name": "XingChenAGI",
    "category": "cn_official",
    "aliases": [
      "XingChenAGI"
    ],
    "websiteUrl": "https://www.teleai.com.cn",
    "apiKeyUrl": "https://console.teleai.com.cn/model-service-web/system-management/api-key",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-109-xingchenagi-variant-1",
        "label": "OpenAI-compatible · api-maas.teleai.com.cn/v1",
        "adapter": "openai",
        "baseUrl": "https://api-maas.teleai.com.cn/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "Xing4.1-Preview"
        ]
      }
    ]
  },
  {
    "id": "provider-110-xycai",
    "name": "XycAi",
    "category": "aggregator",
    "aliases": [
      "XycAi"
    ],
    "websiteUrl": "https://xycai.us",
    "apiKeyUrl": "https://xycai.us/register",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-110-xycai-variant-1",
        "label": "OpenAI-compatible · apicdn.xycai.us/v1",
        "adapter": "openai",
        "baseUrl": "https://apicdn.xycai.us/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol",
          "gpt-6-astra"
        ]
      }
    ]
  },
  {
    "id": "provider-113-yylx",
    "name": "YYLX",
    "category": "aggregator",
    "aliases": [
      "YYLX"
    ],
    "websiteUrl": "https://yylx.io",
    "apiKeyUrl": "https://app.yylx.io/keys",
    "description": "3 compatible API endpoints for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-113-yylx-variant-1",
        "label": "OpenAI-compatible · app.yylx.io/v1",
        "adapter": "openai",
        "baseUrl": "https://app.yylx.io/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "gpt-6.2-sol"
        ]
      },
      {
        "id": "provider-113-yylx-variant-2",
        "label": "Anthropic Messages · app.yylx.io/v1",
        "adapter": "anthropic",
        "baseUrl": "https://app.yylx.io/v1",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-fable-5-1",
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5"
        ]
      },
      {
        "id": "provider-113-yylx-variant-3",
        "label": "Anthropic Messages · app.yylx.io",
        "adapter": "anthropic",
        "baseUrl": "https://app.yylx.io",
        "protocol": "Anthropic Messages",
        "authType": "x-api-key",
        "modelDiscovery": "Anthropic /v1/models",
        "modelsUrl": null,
        "knownModels": [
          "claude-opus-5-5",
          "claude-sonnet-5-5",
          "claude-haiku-5-5",
          "claude-fable-5-1"
        ]
      }
    ]
  },
  {
    "id": "provider-115-modelark-moark",
    "name": "模力方舟（ModelArk / MoArk）",
    "category": "aggregator",
    "aliases": [
      "模力方舟（ModelArk / MoArk）",
      "模力方舟",
      "ModelArk",
      "MoArk"
    ],
    "websiteUrl": "https://moark.com",
    "apiKeyUrl": "https://moark.com/dashboard/tokens",
    "description": "1 compatible API endpoint for this provider. Verify the model directory before translating.",
    "featured": false,
    "variants": [
      {
        "id": "provider-115-modelark-moark-variant-1",
        "label": "OpenAI-compatible · api.moark.com/v1",
        "adapter": "openai",
        "baseUrl": "https://api.moark.com/v1",
        "protocol": "OpenAI-compatible",
        "authType": "bearer",
        "modelDiscovery": "OpenAI /models",
        "modelsUrl": null,
        "knownModels": [
          "deepseek-v4.1-flash",
          "GLM-5.3",
          "GLM-5.3-Flash",
          "kimi-k3.1-pro",
          "qwen3.8-max"
        ]
      }
    ]
  }
]
);

const PROVIDER_CATEGORY_INDEX = new Map(PROVIDER_CATEGORIES.map((category) => [category.id, category]));
const PROVIDER_FAMILY_INDEX = new Map(PROVIDER_FAMILIES.map((family) => [family.id, family]));
const PROVIDER_VARIANT_INDEX = new Map(PROVIDER_FAMILIES.flatMap((family) => family.variants.map((variant) => [variant.id, { family, variant }])));
const SEARCH_STOP_WORDS = new Set(['api', 'www', 'com', 'http', 'https', 'v1']);

function normalizedText(value) {
  return String(value ?? '').trim().toLowerCase();
}

function searchTokens(query) {
  return normalizedText(query)
    .split(/\s+/)
    .filter((token) => token && (!/^[a-z0-9._:/+-]+$/i.test(token) || (token.length > 2 && !SEARCH_STOP_WORDS.has(token))));
}

function familySearchText(family) {
  return [
    family.name,
    family.category,
    providerCategoryLabel(family.category),
    ...(family.aliases || []),
    ...(family.variants || []).flatMap((variant) => [
      variant.label,
      variant.baseUrl,
      variant.protocol,
      variant.adapter,
      variant.authType,
      variant.modelDiscovery,
      ...(variant.knownModels || [])
    ])
  ].join('\n').toLowerCase();
}

export function providerCategoryLabel(categoryId) {
  return PROVIDER_CATEGORY_INDEX.get(categoryId)?.label ?? 'Custom';
}

export function providerFamilyById(familyId) {
  return PROVIDER_FAMILY_INDEX.get(familyId) ?? null;
}

export function providerVariantById(variantId) {
  return PROVIDER_VARIANT_INDEX.get(variantId) ?? null;
}

/**
 * Filter the local catalogue by category and free text. Search covers provider
 * names, aliases, category labels, domains, protocols and known model ids.
 */
export function searchProviderFamilies(query = '', category = 'all') {
  const tokens = searchTokens(query);
  return PROVIDER_FAMILIES.filter((family) => {
    if (category !== 'all' && family.category !== category) return false;
    if (!tokens.length) return true;
    const haystack = familySearchText(family);
    return tokens.every((token) => haystack.includes(token));
  });
}

export function providerCategoryCounts(query = '') {
  const counts = Object.fromEntries(PROVIDER_CATEGORIES.map((category) => [category.id, 0]));
  for (const family of searchProviderFamilies(query, 'all')) counts[family.category] = (counts[family.category] || 0) + 1;
  counts.all = PROVIDER_CATEGORIES
    .filter((category) => category.id !== 'all')
    .reduce((sum, category) => sum + (counts[category.id] || 0), 0);
  return counts;
}

function normalizedBaseUrl(value) {
  return String(value || '').trim().replace(/\/+$/, '').toLowerCase();
}

function isLoopbackBaseUrl(value) {
  try {
    const hostname = new URL(value).hostname.toLowerCase();
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname.endsWith('.local');
  } catch {
    return false;
  }
}

/**
 * Resolve the catalogue variant for a saved profile. New profiles carry the
 * selected variant id; older profiles fall back to an exact adapter + URL match.
 */
export function resolveProviderVariant(profile) {
  if (!profile || typeof profile !== 'object') return null;
  const selected = providerVariantById(profile.presetId);
  if (selected) return selected;
  const adapter = String(profile.adapter || '');
  const baseUrl = normalizedBaseUrl(profile.baseUrl);
  if (!adapter || !baseUrl) return null;
  for (const family of PROVIDER_FAMILIES) {
    const variant = family.variants.find((entry) => entry.adapter === adapter && normalizedBaseUrl(entry.baseUrl) === baseUrl);
    if (variant) return { family, variant };
  }
  return null;
}

export function providerFamilyForProfile(profile) {
  return resolveProviderVariant(profile)?.family ?? null;
}

export function providerCategoryForProfile(profile) {
  const resolved = resolveProviderVariant(profile);
  if (resolved?.family?.category) return resolved.family.category;
  if (isLoopbackBaseUrl(profile?.baseUrl) || ['llamacpp', 'ollama', 'vllm', 'sglang'].includes(profile?.adapter)) return 'local';
  return 'custom';
}

/**
 * Apply a preset to a new profile without discarding the user's generation,
 * reliability or routing settings. The endpoint remains a saved snapshot.
 */
export function applyProviderPreset(profile, variantId) {
  const resolved = providerVariantById(variantId);
  if (!resolved) return profile;
  const { family, variant } = resolved;
  const duplicateProtocols = new Set(family.variants.map((entry) => entry.protocol));
  const name = duplicateProtocols.size > 1 ? `${family.name} · ${variant.protocol}` : family.name;
  return {
    ...profile,
    presetId: variant.id,
    name,
    adapter: variant.adapter,
    baseUrl: variant.baseUrl,
    modelsUrl: variant.modelsUrl || null
  };
}

export function providerVariantSummary(variant) {
  if (!variant) return '';
  return `${variant.protocol} · ${variant.authType} · ${variant.modelDiscovery}`;
}