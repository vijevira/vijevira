---
title: "EndraEcho - Personal Android AI Reply Bubble"
description: "Personal Android app (v1.4.0) with a floating reply-suggestion bubble across 20+ chat apps, encrypted cross-app SQLCipher memory, Calendar & Plans extraction, and opt-in auto-reply"
pubDate: "2026-10-14"
updatedDate: "2026-11-17"
tags: ["Kotlin", "Jetpack Compose", "Android", "AccessibilityService", "Room", "SQLCipher", "Groq", "Gemini", "AI"]
heroImage: "/projects-endraecho.svg"
---

## 📌 Overview

EndraEcho (v1.4.0) is a **personal, sideloaded Android AI assistant** designed to help you reply to messages in your own voice without breaking focus while working. It floats a ✨ bubble inside **20+ chat apps** (WhatsApp, WhatsApp Business, Instagram, Telegram, Snapchat, LinkedIn, Discord, SMS, and more) and maintains a unified, encrypted memory of every person across apps and accounts.

---

## 🚀 Features

### Floating Reply Bubble, Intent Pills & Draft Polish
- **3 Context-Aware Suggestions** — Tap the ✨ bubble in any open chat to get **short**, **warm**, and **playful** reply drafts grounded in conversation history and your style samples, plus **intent pills** and a **follow-up radar**.
- **Draft Polishing & Native Voice Transcripts** — Improve text already typed in the box, give quick instructions, or read incoming native voice transcripts and alerts for untranscribed audio/media. Sending stays manual unless opt-in auto-reply is enabled for that person.

### Cross-App Memory, Calendar & Plans
- **Identity Linking (`Person 1–* Handle`)** — Automatically links matching phone numbers and handles across WhatsApp, Instagram, Telegram, and dual/work accounts into one combined timeline, with keyboard-resilient overlay contact linking and expandable People/Me fact lists.
- **Calendar & Plans Tab** — Automatically extracts chat-agreed meetups and dates alongside preexisting personal plans (`CONFIRMED` vs `PROPOSED`), with deduplicated milestone reminders and 1-tap actions to jump to the chat or profile.

### Opt-In Auto-Reply & Privacy Guards
- **Self-Reply & Active Chat Protection** — Real-time `UserDraftTracker` tracks your own typing so sent messages are never misclassified before WhatsApp ticks render, and suppresses auto-replies while you're actively chatting.
- **On-Device Encryption & Strict Isolation** — Data lives in **Room on SQLCipher** with **Android Keystore** keys. The accessibility service scopes strictly to user-selected chat apps (banking apps excluded), uses anti-tapjacking overlay flags, masks OTPs/UPI/card numbers locally before calling Groq/Gemini, and blocks sensitive money auto-replies.

---

## 🛠️ Tech Stack

- **Android:** Kotlin, Jetpack Compose (overlay bubble & app UI), AccessibilityService, NotificationListenerService
- **Storage & Security:** Room + SQLCipher, Android Keystore
- **AI Inference:** Groq (primary, low-latency) with Gemini fallback directly from the phone
- **GitHub:** [github.com/vijevira/EndraEcho](https://github.com/vijevira/EndraEcho)
