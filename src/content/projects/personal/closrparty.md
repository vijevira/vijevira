---
title: "ClosrParty - A Party of Two"
description: "Private long-distance couples app (Android & web companion) uniting E2EE chat, live walkie-talkie, Doodle Studio, Glance home-screen widgets, Watch & Listen Together, 14 games, and a Memory Vault"
pubDate: "2026-11-20"
updatedDate: "2026-12-31"
tags: ["Kotlin", "Jetpack Compose", "Glance Widgets", "TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Firebase", "E2EE", "Android", "Play Store"]
heroImage: "/projects-closrparty.png"
---

## 📌 Overview

ClosrParty (**`closr.party`**, v2.5.1) is a private space for two people who live apart — one partner, no feed, no followers. Instead of juggling separate apps for voice check-ins, shared doodles, watching together, music, and games, it brings everything into one shared space on **Android** and **web** (`app.closr.party` for iPhone partners), built to respect time zones and sleep.

The Android client is written natively in **Kotlin & Jetpack Compose** with **Glance home-screen widgets**, backed by **TypeScript services** for the API, real-time WebSocket relay, and quiet-hours delivery policy.

👉 Landing site: [closr.party](https://closr.party) · Web companion: [app.closr.party](https://app.closr.party)

---

## ✨ What You Can Do

- **E2EE Chat & Walkie-Talkie** — End-to-end encrypted messages, photos, and voice notes (with selectable retention: until seen, 24h, 7d, 90d, or forever). Hold to talk live like a walkie-talkie, or leave voice notes (1.5×/2× playback, raise-to-ear private listening) when they're asleep, plus expressive pokes.
- **Doodle Studio & Quick Stamps** — Draw on 16 papers/patterns with neon, spray, rainbow, ribbon, sparkle, and lightning brushes, mirror mode, stretch/turn/lock shapes, edit received doodles, and press-and-hold **fingerprint & kiss quick stamps** — all syncing straight to your partner's **Glance home-screen widget**.
- **Separate Watch Together & Listen Together Rooms** — Sync YouTube watch parties in one room and shared music/radio listening in its own room (with independent queues, chat, and voice).
- **14 Games for Two (+ Guest Links)** — Jackaroo, Ludo, Snakes & Ladders, Cabo, Four in a Row, Dots & Boxes, Checkers, Sea Battle, Reversi, Hearts & Kisses, Truth or Dare, Question deck, This or That, and *How well do you know me?* — plus shareable guest game links for friends in the browser.
- **Two Skies, Live Location & Memory Vault** — Two Skies clock widget, timezone and sleep-aware quiet hours, temporary live location (15m / 1h / 8h + *"tell me when they get home"* alerts), shared Bucket List & Watchlist, Monthly Recap Story Cards, and optional Family/Friend spaces (Closr Plus).

---

## 🏗️ Architecture

- **Android (`android/`):** Native Kotlin + Jetpack Compose with `:shared` pure-Kotlin domain logic (ready for Kotlin Multiplatform) and `:widget` Glance home-screen widgets.
- **Backend (`backend/`):** Node.js 22+ running TypeScript directly (API, real-time WebSocket relay, and delivery policy engine) with PostgreSQL and Firebase Cloud Messaging.
- **Contracts (`contracts/`):** Shared API and real-time message contracts with shared test vectors run by both Kotlin and TypeScript test suites.
- **Web (`web/`):** `closr.party` site (Firebase Hosting) and `app.closr.party` web companion.

---

## 🛠️ Tech Stack

- **Android:** Kotlin, Jetpack Compose, Glance Widgets, Material 3, Firebase (FCM, Google Sign-In, Play Billing)
- **Backend:** TypeScript, Node.js, PostgreSQL (PGlite in tests), WebSockets
- **Deployment:** Firebase Hosting (`closr.party`), Oracle VPS with PM2 & GitHub Actions, Google Play (internal testing)
- **GitHub:** [github.com/vijevira/ClosrParty](https://github.com/vijevira/ClosrParty)
