const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys")
const qrcode = require("qrcode-terminal")

async function start() {
const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', (u) => { 
    if(u.connection === 'open') console.log('تم تشغيل إمبراطورية أبو عمر بنجاح!') 
})
sock.ev.on('messages.upsert', async m => {
    const msg = m.messages[0]
    if (!msg.message || msg.key.fromMe) return
    if (msg.message.conversation === 'نواف') {
        await sock.sendMessage(msg.key.remoteJid, { text: 'أمرك يا إمبراطور، البوت شغال وفداك!' })
    }
})
}
start()
