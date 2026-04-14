const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const TARGET_VC_ID = '1493742183096782858';

client.on('ready', () => {
  console.log(`logged in as ${client.user.tag}`);
});

client.on('voiceStateUpdate', (oldState, newState) => {
  const member = newState.member;

  // user joined THIS vc specifically
  if (
    newState.channelId === TARGET_VC_ID &&
    oldState.channelId !== TARGET_VC_ID
  ) {
    newState.channel.send(
      `welcome to ronin's basement ${member.user}`
    );
  }
});

client.login(process.env.TOKEN);