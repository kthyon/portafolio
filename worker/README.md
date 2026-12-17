# cris-profile-bot (Cloudflare Worker + Workers AI)

Backend del chat "Ask about Cris". Usa un modelo abierto (Llama 3.3 70B) en Workers AI, sin API key y
dentro de la asignación gratuita diaria de Cloudflare. Lee el perfil publicado (`/cris-profile.md`) y responde
en streaming. Si el Worker falla o se agota la cuota del día, el chat usa el motor local
(`src/components/profileBotEngine.ts`), así que la web nunca se rompe.

## Costo

Cero en el plan **Workers Free** (sin tarjeta): Cloudflare da 10.000 neuronas al día y, al superarlas,
las peticiones fallan en vez de cobrarse. Con Llama 3.3 70B alcanza para ~90 preguntas al día; con
`@cf/meta/llama-3.1-8b-instruct-fp8-fast` (cambia `MODEL` en wrangler.toml) para ~500, con menos calidad.
No actives Workers Paid si quieres garantizar costo cero.

## Despliegue (una vez)

```
cd worker
npm install
npx wrangler login
npx wrangler deploy
```

Copia la URL que imprime `wrangler deploy` (`https://cris-profile-bot.<cuenta>.workers.dev`) en
`src/components/botConfig.ts` → `BOT_ENDPOINT`, y haz push.

## Controles

- Solo acepta peticiones desde `ALLOWED_ORIGINS`.
- Límite por IP: 12 preguntas por minuto.
- Máximo 10 mensajes de contexto, 600 caracteres por mensaje y 300 tokens por respuesta.
