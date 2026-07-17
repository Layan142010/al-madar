---
name: Anthropic API key
description: How this project authenticates with Anthropic for the Lian advisor chat.
---

For the Lian AI advisor chat, we use the Anthropic SDK directly with the user's own API key stored as a Replit Secret (`ANTHROPIC_API_KEY`).

**Why:** Replit AI Integrations for Anthropic requires phone verification (`awaiting_phone_verification`). The user chose to provide their own API key instead.

**How to apply:** If you need to reconfigure or replace the key, update the `ANTHROPIC_API_KEY` Replit Secret. The backend reads it from the environment. Do not use the Replit AI Integrations proxy for Anthropic in this project unless phone verification is completed.
