---
title: "EndraFocus - Minimalist Android Focus Launcher"
description: "Android home-screen replacement with a unified per-person message inbox and quick-reply composer — answer everyone without opening attention-hijacking feeds"
pubDate: "2026-10-23"
updatedDate: "2026-10-28"
tags: ["Kotlin", "Jetpack Compose", "Android", "Room", "SQLCipher", "Hilt", "WorkManager", "Focus", "Launcher"]
heroImage: "/projects-endrafocus.svg"
---

## 📌 Overview

EndraFocus is a **minimalist Android home-screen replacement** built around one thesis: most compulsive phone sessions start with a legitimate message — opening Instagram to answer a DM and losing 40 minutes to Reels, or opening WhatsApp to reply and drifting into Status.

Its positioning is **"Answer everyone. Open nothing."** EndraFocus intercepts that loop with a **unified, per-person message feed and quick-reply composer** across WhatsApp, Slack, Instagram, Telegram, Signal, Messenger, and SMS, while keeping utility apps (maps, UPI, camera) one tap away.

---

## 🚀 Features & Architecture

- **Unified Per-Person Inbox** — Reads incoming `MessagingStyle` notifications into an encrypted local inbox and remembers reply actions so you can read and respond right from the home screen.
- **Tiered Friction & Delay Shield** — Adds intentional pause delays and friction on distraction-heavy apps, degrading gracefully across Android permission tiers.
- **Zero-Egress Privacy** — Message content stays strictly on the device inside **Room + SQLCipher** (`inbox.db`, 16 KB page-aligned for Play `targetSdk 36`).
- **Fast First Frame & Zero Background Drain** — Designed for ≤350 ms cold HOME rendering from cached snapshots with callback-driven processing and no background wakelocks or polling.

---

## 🛠️ Tech Stack

- **Android:** Kotlin 2.x, Jetpack Compose (Material 3, predictive back, edge-to-edge), Hilt, Coroutines & Flow
- **Storage & Background:** Room + SQLCipher, DataStore (`kotlinx.serialization`), WorkManager, Play Billing 8
- **Status:** Google Play internal testing
- **GitHub:** [github.com/vijevira/EndraFocus](https://github.com/vijevira/EndraFocus)
