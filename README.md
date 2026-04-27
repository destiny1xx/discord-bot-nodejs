# Discord BOT en Node.js 🤖

Bot de Discord para grupo de amigos. Manda fotos, frases, videos y responde preguntas random.

## Comandos

| Comando | Descripción |
|---|---|
| `/frase` | Manda una frase o meme random del grupo |
| `/randomphoto` | Manda una foto random de la galería |
| `/randomvideo` | Manda un video random de la carpeta `/videos` |
| `/guess` | El bot responde Sí / No / Tal vez |

## Instalación

```bash
git clone https://github.com/tu-usuario/discord-bot-nodejs.git
cd discord-bot-nodejs
npm install
```

## Configuración

1. Copiá el archivo de ejemplo:
   ```bash
   cp .env.example .env
   ```

2. Completá `.env` con tu token y client ID:
   ```
   TOKEN=tu_token_de_discord_aca
   CLIENT_ID=tu_client_id_aca
   ```
   Conseguís ambos en el [Discord Developer Portal](https://discord.com/developers/applications).

3. (Opcional) Para `/randomvideo`, agregá archivos `.mp4`, `.mov` o `.webm` en una carpeta `videos/` en la raíz del proyecto.

## Uso

```bash
npm start
```

## Stack

- [discord.js v14](https://discord.js.org/)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [random-memes](https://www.npmjs.com/package/random-memes)
