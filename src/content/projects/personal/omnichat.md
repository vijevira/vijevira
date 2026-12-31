---
title: "OmniChat - Multi-Model AI Chat"
description: "Serverless AI chat app supporting 500+ models across OpenAI, Anthropic, Google Gemini, Meta Llama, DeepSeek, Mistral, and xAI with live streaming"
pubDate: "2026-10-18"
tags: ["TypeScript", "Cloudflare Workers", "Puter.js", "AI", "Streaming", "Gemini", "Claude", "OpenAI", "DeepSeek"]
heroImage: "/projects-omnichat.svg"
---

## 📌 Overview

OmniChat is a **serverless multi-model AI chat web application** deployed on **Cloudflare Workers**. Built with Puter.js, it lets users switch on the fly between **500+ models** across Google Gemini, OpenAI, Anthropic Claude, DeepSeek, Meta Llama, Mistral, and xAI directly in the browser — with real-time token streaming and zero API key setup.

👉 Try it live: [chat.vijevira.in](https://chat.vijevira.in)

---

## 🚀 Features

- **500+ Models in One UI** — Switch seamlessly between Claude, GPT, Gemini, DeepSeek R1/V3, Llama, Mistral, and xAI models within the same workflow.
- **Real-Time Streaming** — Live streamed responses directly in the browser.
- **Reasoning Visualization** — Collapsible thinking/reasoning view for reasoning models like DeepSeek R1 and Gemini thinking.
- **Cloud Chat Sync** — Saves and syncs conversation history across devices via Puter KV with local fallback.

---

## 🛠️ Tech Stack

- **Edge / Hosting:** Cloudflare Workers (static assets + Workers AI binding)
- **AI & Sync:** Puter.js (`puter.ai.chat`, `puter.auth`, `puter.kv`)
- **Frontend:** TypeScript, HTML, CSS
- **GitHub:** [github.com/vijevira/llm-chat-app](https://github.com/vijevira/llm-chat-app)
