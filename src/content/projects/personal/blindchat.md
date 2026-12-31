---
title: "BlindChat - End-to-End Encrypted Messenger"
description: "WhatsApp-style messenger with end-to-end encrypted chats, media and voice notes, plus peer-to-peer voice and video calls — on the web and native Kotlin Android"
pubDate: "2026-09-01"
updatedDate: "2026-12-20"
tags: ["React", "Vite", "Kotlin", "Jetpack Compose", "WebRTC", "E2EE", "ECDH", "HKDF", "AES-GCM", "Web Crypto", "WebSocket", "Android", "Play Store", "Cloudflare Workers", "FCM"]
heroImage: "/projects-blindchat.svg"
---

## 📌 Overview

BlindChat is a **WhatsApp-style messenger** where messages, photos, voice notes and videos are **end-to-end encrypted** on the device before they leave it, and voice/video calls run **peer-to-peer over WebRTC**. The server stores ciphertext only for undelivered relay (7-day / 30-day attachment retention) and never holds the keys.

It runs as a React SPA on the web and as a **native Kotlin & Jetpack Compose Android app** (`in.endra.blindchat`, v2.1.5 — rebuilt from Capacitor with 100% feature parity), currently in **alpha testing on Google Play**.

👉 Try it live: [chat.endra.in](https://chat.endra.in)

📱 Android (Play Store alpha): [play.google.com/store/apps/details?id=in.endra.blindchat](https://play.google.com/store/apps/details?id=in.endra.blindchat)

---

## 💬 What You Can Do

- **1:1 and group chats** with live presence, blue-tick read receipts, typing indicators, live Markdown formatting, replies, reactions, edits, pinned/starred messages, and admin group deletion.
- **Encrypted media & view-once security** — photos (with crop, rotate and WhatsApp-style editor), animated GIF avatars, voice notes with live waveform, video notes, documents, and **zero-compromise View-Once media** (`FLAG_SECURE`, Android 14+ screenshot detection, and immediate sandbox + cache purge).
- **Voice and video calls** with screen sharing and **Picture-in-Picture** mode; media flows peer-to-peer.
- **Device & notification privacy** — Biometric / PIN App Lock, `VISIBILITY_PRIVATE` notifications that hide sender/message body when locked, E2EE PIN key backup, and exact-alarm message reminders with inline completion actions.

---

## 🔒 Encryption Model

- Each device holds an **ECDH key pair**; peers derive a shared **AES-256-GCM** session key with **HKDF-SHA256**, plus **group sender keys** for group chats and optional **E2EE PIN backup**.
- Photos, voice notes, video notes, and documents are encrypted with a per-file media key carried inside the encrypted message envelope.
- **Envelope key pinning** — sender and recipient public keys are pinned per message, so sent history survives a peer rotating keys.
- A unique `(senderId, clientMsgId)` constraint makes sends idempotent, preventing duplicate messages across reconnects and retries.

---

## 🏗️ Architecture

BlindChat reuses two shared backend services:

| Service | Role |
|---|---|
| **arcade-server** | Shared identity, friends, encrypted message relay, group state, call history, support tickets, and real-time WebSocket |
| **BlindParty signaling** | Call room codes and WebRTC signaling; audio and video stay peer-to-peer |

- The web client is a **React 18 + Vite** SPA deployed to **Cloudflare Workers**.
- The Android client (`android-native/`, v2.1.5) is built in **Kotlin + Jetpack Compose** with Room local persistence, Coil (with GIF support), Firebase FCM push notifications, silent OTA update checks, and foreground services for active calls.

---

## 🛠️ Tech Stack

- **Web Frontend:** React 18, Vite, React Router, Web Crypto API, WebRTC
- **Native Android:** Kotlin, Jetpack Compose, Room, Coil, Firebase FCM, BiometricPrompt, Picture-in-Picture
- **Backend:** arcade-server (Node.js, Express, Prisma, PostgreSQL, WebSocket), BlindParty signaling server
- **Deployment:** Cloudflare Workers (web) · Google Play (Android, alpha)
- **GitHub:** [github.com/vijevira/BlindChat](https://github.com/vijevira/BlindChat)
