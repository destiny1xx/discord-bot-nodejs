require('dotenv').config();
const { Client, GatewayIntentBits, REST, Routes } = require('discord.js');

// ───────────────────────────────────────────────────────────────────────

const photos = [
  'INSERTA ACA URLS DE FOTOS RANDOMS',
  'INSERTA ACA URLS DE FOTOS RANDOMS',
  'INSERTA ACA URLS DE FOTOS RANDOMS',
  'INSERTA ACA URLS DE FOTOS RANDOMS',
];

const randommsg = [
  'INSERTA ACA MENSAJES RANDOMS',
  'INSERTA ACA MENSAJES RANDOMS',
  'INSERTA ACA MENSAJES RANDOMS',
  'INSERTA ACA MENSAJES RANDOMS',
  'INSERTA ACA MENSAJES RANDOMS',
  'INSERTA ACA MENSAJES RANDOMS',
];

const guessOptions = ['Si', 'No', 'Tal vez'];

// ──────────────────────────────────────────────────────────────

const commands = [
  {
    name: 'randomphoto',
    description: 'Manda una foto random',
  },
  {
    name: 'frase',
    description: 'Frases random para el grupo',
  },
  {
    name: 'randomvideo',
    description: 'Manda un video random (requiere carpeta /videos local)',
  },
  {
    name: 'guess',
    description: 'El bot responde Si / No / Tal vez',
  },
];

// ─────────────────────────────────────────────────────────────────────

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ──────────────────────────────────────────────────

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('Preparando comandos slash...');
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
    console.log('Comandos listos.');
  } catch (error) {
    console.error('Error al registrar comandos:', error);
  }
})();

// ─────────────────────────────────────────────────────────────────────

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on('ready', () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  try {
    if (commandName === 'frase') {
      await interaction.reply(random(randommsg));

    } else if (commandName === 'randomphoto') {
      await interaction.reply({ files: [random(photos)] });

    } else if (commandName === 'randomvideo') {
      const fs = require('fs');
      const path = require('path');
      const videosDir = path.join(__dirname, 'videos');

      let videoFiles;
      try {
        videoFiles = fs.readdirSync(videosDir).filter(f =>
          ['.mp4', '.mov', '.webm'].includes(path.extname(f).toLowerCase())
        );
      } catch {
        return interaction.reply({ content: 'No hay carpeta de videos configurada.', ephemeral: true });
      }

      if (videoFiles.length === 0) {
        return interaction.reply({ content: 'No hay videos en la carpeta /videos.', ephemeral: true });
      }

      const videoPath = path.join(videosDir, random(videoFiles));
      await interaction.reply({ files: [videoPath] });

    } else if (commandName === 'guess') {
      await interaction.reply(random(guessOptions));
    }

  } catch (error) {
    console.error(`Error en comando /${commandName}:`, error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: 'Ocurrió un error ejecutando el comando.', ephemeral: true });
    } else {
      await interaction.reply({ content: 'Ocurrió un error ejecutando el comando.', ephemeral: true });
    }
  }
});

client.login(process.env.TOKEN);
