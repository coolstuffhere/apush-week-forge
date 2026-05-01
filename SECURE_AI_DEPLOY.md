# Secure AI Deploy Notes

This site should not call OpenAI directly from browser JavaScript. A public frontend would expose the API key and let anyone spend tokens.

Use a serverless host such as Vercel:

1. Revoke the exposed key and create a fresh OpenAI API key.
2. Import this GitHub repository into Vercel.
3. Add the new key as an environment variable named `OPENAI_API_KEY`.
4. Optional cost controls:
   - `OPENAI_MODEL=gpt-4.1-mini`
   - `MAX_AI_REQUESTS_PER_HOUR=14`
   - `MAX_AI_OUTPUT_TOKENS=360`
5. Deploy. The frontend calls `/api/tutor`; the browser never receives the key.

Built-in guardrails in `api/tutor.js`:

- Server-side API key only.
- POST-only API route.
- Short input cap.
- Low output token cap.
- APUSH-only coaching instructions.
- Basic per-IP/per-browser request throttling.
- No full essay generation for memorization.

For a real public launch with many users, add persistent rate limiting with a hosted KV/Redis service. Serverless memory limits help with casual abuse, but persistent storage is stronger.
