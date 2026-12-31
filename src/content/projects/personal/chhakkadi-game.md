---
title: "Chhakkadi Online Card Games"
description: "Real-time multiplayer Indian card game platform with 4 game variants — Chhakkadi, 29 (Twenty-Nine), Dehla Pakad, and Call Break — on web, PWA, CrazyGames, and native Kotlin Android"
pubDate: "2026-05-02"
updatedDate: "2026-12-31"
tags: ["React", "Vite", "Kotlin", "Jetpack Compose", "QuickJS", "Cloudflare Workers", "Cloudflare Durable Objects", "WebSockets", "WebRTC", "Android", "Play Store", "Chhakkadi", "29 Card Game", "Dehla Pakad", "Call Break", "Bot AI"]
heroImage: "/projects-chhakkadi.png"
---

# Multiplayer Card Game Platform

## 📌 Overview
Chhakkadi is a **real-time multiplayer Indian card game platform** supporting four classic trick-taking games: **Chhakkadi**, **29 (Twenty-Nine)**, **Dehla Pakad**, and **Call Break**. Players can create private 6-character rooms, jump straight into **Play Online** quick matchmaking, watch tables in **Viewer Mode**, or play entirely offline against bots.

The web client is a **React 18 + Vite** SPA (also shipped as a PWA and CrazyGames web build), paired with **Cloudflare Workers & Durable Objects** (`RoomDO` + sharded `MatchmakerDO`) for edge-native WebSocket gameplay. The **Google Play Android app** (`in.endra.chhakkadi`, v2.1.1) was rebuilt from the ground up in **native Kotlin & Jetpack Compose** and embeds the exact same JavaScript rule engines inside **QuickJS** so online and offline rules never drift.

👉 Play the live game here: [chhakkadi.endra.in](https://chhakkadi.endra.in)

📱 Get the native Android app on Google Play: [Get it on Google Play](https://play.google.com/store/apps/details?id=in.endra.chhakkadi)

---

## 🚀 Features

### Core Multiplayer & Social Features
- **Play Online Quick Matchmaking** — Sharded `MatchmakerDO` matches players into live tables with a 15-second auto bot-fill countdown, plus mid-game bot replacement (`replaceBot`) when real players join active public rooms.
- **Private Rooms & Viewer Mode** — Shareable 6-character room codes, spectator **Viewer Mode** across tables with instant seat upgrade when a seated player leaves, and seamless mid-game reconnects.
- **In-Game Voice & Reactions** — WebRTC **voice chat** (Opus DTX/bitrate tuning, speakerphone routing, speaking indicators), in-game text chat, friends list with instant invite joins, and flying emoji reactions targeted at specific seats.
- **Shared Rule Engine (`QuickJS`)** — Both the Cloudflare Durable Object server and the native Android offline mode execute the exact same `cf-server/src/game/*.js` engines, guaranteeing zero rule drift.

---

### 🎴 Game Variants

#### Chhakkadi (6 Players, Team-Based)
- 3 vs 3 team structure with dynamic seating positions and 48-card deck (2s removed).
- Split hand distribution: 3 hidden cards, 3 visible cards, and 2 private cards per player.
- Strategic bidding (6, 7, 8, or 5 for the shuffler), trump suit selection, **Call 8** full-sweep escalation, and **Gulam/Raja** mechanics with non-blocking table celebration overlays.

#### 29 / Twenty-Nine (4 Players, Partnership)
- 32-card deck (7–A) with anticlockwise play and standard 29 point ranking (`J=3, 9=2, A=1, 10=1`, +1 for the last trick).
- **Keep/Challenge bidding** with 2-stage deal and invalid-hand redeal handling.
- **Secret Suit or 7th Card hidden trump** (visible only to the bidder until reveal, Trick 8, or One Hand).
- Full **Double / Redouble**, **Auto-Pair** (K+Q of trump), **One Hand**, ±6 match scoring, translucent center table trump watermark, and dedicated 29 profile stats (`Played`, `Won`, `Rounds`, `Bids Made`, `Pairs`).

#### Dehla Pakad (4 Players, Team-Based)
- Full 52-card deck with opposite seats as teammates.
- **Dynamic trump** determined mid-round when a player first cannot follow the leading suit.
- Capture 10-value cards (**Dehlas**) — sweeping all four 10s wins the **Court** bonus.

#### Call Break (4 Players, Individual)
- Spades are always trump; players bid exact tricks each round and score against their call with over-trick penalties and multi-round totals.

---

### UI/UX & Native Android Highlights
- Rebuilt native **Kotlin & Jetpack Compose** Android app (`in.endra.chhakkadi`) replacing the legacy Capacitor wrapper.
- Classic Oval felt table with walnut rim, custom Canvas/SVG vector icons, unified seat-targeted dealing animations, trump shockwaves, trick-win `+1` and round-score bursts.
- **Hold-to-zoom** card inspection (handy for revealed trump stacks), optional **4-colour deck**, sound & vibration toggles, and **landscape tablet layouts** with collapsible side panels.
- Static SEO rules pages for Chhakkadi, 29, Dehla Pakad, and Call Break.

---

## 🛠️ Tech Stack

- **Web Client:** React 18, Vite, PWA, CrazyGames web build
- **Native Android:** Kotlin, Jetpack Compose, embedded **QuickJS** (`:game` module), WebRTC voice chat, Baseline Profiles
- **Game Server (Edge):** Cloudflare Workers, **Cloudflare Durable Objects** (`RoomDO`, `MatchmakerDO`), Durable Object alarms, WebSockets
- **Shared Game Engines:** `GameRoom.js`, `TwentyNineRoom.js`, `DehlaRoom.js`, `CallbreakRoom.js`, `BotPlayer.js`
- **Social & Auth Backend (`arcade-server`):** Node.js, Express, Prisma, PostgreSQL, Google Sign-In, FCM push notifications

---

## 🌐 Deployment Architecture

- **Web Client:** Cloudflare Workers static assets ([chhakkadi.endra.in](https://chhakkadi.endra.in))
- **Edge Game Server:** Cloudflare Workers + Durable Objects (`chhakkadi-server`)
- **Social/Auth API:** `api.arcade.endra.in`
- **Android App:** Google Play Production ([in.endra.chhakkadi](https://play.google.com/store/apps/details?id=in.endra.chhakkadi))
- **GitHub:** [github.com/vijevira/Chhakkadi](https://github.com/vijevira/Chhakkadi)
