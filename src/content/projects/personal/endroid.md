---
title: "Endroid - Android Supervision & Remote Control"
description: "Private multi-module Android supervision and spare-device remote control platform (v1.3.3) with 30fps WebRTC streaming, Accessibility touch injection, app/web curfews, and E2EE relay"
pubDate: "2026-10-24"
updatedDate: "2026-12-24"
tags: ["Kotlin", "Jetpack Compose", "Android", "WebRTC", "AccessibilityService", "DevicePolicyManager", "TypeScript", "SQLite", "WebSockets", "E2EE"]
heroImage: "/projects-endroid.svg"
---

## 📌 Overview

Endroid (`in.endra.cdroid` / `in.endra.pdroid`, v1.3.3) is a **private Android supervision, safety, and remote device control platform** built for unattended spare Android devices and family oversight. It pairs an on-demand **zero-battery-drain** standby model with smooth 30fps remote screen control, remote unlock, live camera/photo capture, and per-device notification & curfew management.

---

## 🚀 Features

- **30fps Remote Control & Capture** — `ARGB_8888` fullscreen screen streaming with normalized touch/swipe injection (`dispatchGesture`) and virtual system keys (`BACK`, `HOME`, `RECENTS`, `UNLOCK`) over a WebRTC `remote_input` DataChannel, plus 1-tap PNG screenshots and high-res live camera JPEG capture saved to `Pictures/Endroid`.
- **On-Demand Media & Real Presence** — Screen capture (`MediaProjection`), `CameraX` / mic streaming, and single-shot GPS fixes spin up explicit Android 14/15 foreground services only on demand, while the relay persists authoritative `last_seen` timestamps in SQLite for accurate offline reporting.
- **Full-Screen Curfews & Permanent Notification Filters** — Configure custom app + web domain curfews (5m–24h custom stepper or bedtime curfew) and per-device notification filters populated from actual installed APKs, stored permanently in relay SQLite (`muted_notification_apps`) across sessions.
- **Mandatory 2FA & Zero-Trust E2EE Relay** — Enforces TOTP/email 2FA on every login with active session revocation, synced child accounts/PIN status, and an `AES-256-GCM` + `PBKDF2-SHA256` TypeScript WebSocket relay (`relay.endra.in`) alongside `PDroid` mobile and web (`pdroid.endra.in`) cockpits.

---

## 🛠️ Tech Stack

- **Android (Multi-Module Gradle):** Kotlin, Jetpack Compose, `:core:model`, `:core:crypto`, `:core:network`, `:app-cdroid`, `:app-pdroid`
- **System APIs:** `DevicePolicyManager`, `AccessibilityService`, `MediaProjection`, `CameraX`, `UsageStatsManager`, Notification Listener
- **Backend & Web:** TypeScript WebSocket relay (`SQLite`), WebRTC, web cockpit (`pdroid.endra.in`, `relay.endra.in`)
- **GitHub:** [github.com/vijevira/Endroid](https://github.com/vijevira/Endroid)
