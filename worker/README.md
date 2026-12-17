# cris-profile-bot (Cloudflare Worker)

Backend del chat "Ask about Cris". Guarda la API key de Anthropic en el servidor, lee el perfil publicado
(`/cris-profile.md`) y responde con Claude en streaming. Si el Worker falla o no está configurado, el chat
usa el motor local (`src/components/profileBotEngine.ts`).

## Despliegue (una vez)

1. Crea una API key en https://console.anthropic.com y pon un límite de gasto mensual en *Billing → Limits*.
2. Desde esta carpeta:

   ```
   cd worker
   npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```

3. Copia la URL que imprime `wrangler deploy` (`https://cris-profile-bot.<cuenta>.workers.dev`) en
   `src/components/botConfig.ts` → `BOT_ENDPOINT`, y haz push.

## Controles

- Solo acepta peticiones desde `ALLOWED_ORIGINS` (wrangler.toml).
- Límite por IP: 12 preguntas por minuto (`[[ratelimits]]`).
- Máximo 10 mensajes de contexto, 600 caracteres por mensaje y 450 tokens por respuesta.
- Modelo configurable en `MODEL` (por defecto `claude-haiku-5-5`).
