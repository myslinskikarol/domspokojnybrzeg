import fs from 'node:fs';import crypto from 'node:crypto';
if(!fs.existsSync('sms.json')){console.log('Brak SMS-ów do wysłania');process.exit(0)}
const {PANEL_KLUCZ:K,OVH_SMS:O,SMS_URL='https://www.ovh.com/cgi-bin/sms/http2sms.cgi'}=process.env;
if(!K||!O){console.error('Brak sekretu PANEL_KLUCZ lub OVH_SMS');process.exit(1)}
const m=O.trim().match(/^([^:]+):([^:]+):(.+):([^:]+)$/);
if(!m){console.error('OVH_SMS ma mieć postać konto:użytkownik:hasło:nadawca');process.exit(1)}
const [,account,login,password,from]=m;
const o=JSON.parse(fs.readFileSync('sms.json','utf8')),b=Buffer.from(o.ct,'base64');
const d=crypto.createDecipheriv('aes-256-gcm',Buffer.from(K.trim(),'base64url'),Buffer.from(o.iv,'base64'));
d.setAuthTag(b.subarray(-16));const Q=JSON.parse(Buffer.concat([d.update(b.subarray(0,-16)),d.final()]));
let zle=0;
for(const [i,text] of Q.sms.entries()){
  let s='brak odpowiedzi';
  try{
    const u=new URLSearchParams({account,login,password,from,to:Q.do,message:text,noStop:'1',smsCoding:'1',contentType:'application/json'});
    const r=await fetch(SMS_URL+'?'+u,{signal:AbortSignal.timeout(30000)});
    s=Number((await r.json()).status);
  }catch(e){}
  const ok=s>=100&&s<200;if(!ok)zle++;
  console.log(`SMS ${i+1} z ${Q.sms.length}: ${ok?'wysłany':'BŁĄD'} (${s})`);
}
process.exit(zle?1:0);
