import express from 'express';
const app=express(); app.use(express.json({limit:'8mb'})); app.use(express.static('public'));
const token=process.env.BOT_TOKEN, chatId=process.env.CHAT_ID;
if(!token||!chatId) throw new Error('Set BOT_TOKEN and CHAT_ID as server environment variables.');
app.post('/send-selfie',async(req,res)=>{
 try{
  const {image,consent}=req.body||{};
  if(consent!==true) return res.status(400).json({error:'Consent required'});
  if(typeof image!=='string'||!image.startsWith('data:image/jpeg;base64,')) return res.status(400).json({error:'Invalid image'});
  const raw=image.slice('data:image/jpeg;base64,'.length); if(raw.length>7000000) return res.status(413).json({error:'Image too large'});
  const form=new FormData(); form.append('chat_id',chatId); form.append('caption','Selfie submitted with the visitor’s explicit consent.');
  form.append('photo',new Blob([Buffer.from(raw,'base64')],{type:'image/jpeg'}),'selfie.jpg');
  const r=await fetch(`https://api.telegram.org/bot${token}/sendPhoto`,{method:'POST',body:form});
  const data=await r.json(); if(!r.ok||!data.ok) throw new Error('Telegram delivery failed');
  res.json({ok:true});
 }catch(e){console.error(e.message);res.status(500).json({error:'Could not send photo'});}
});
app.listen(process.env.PORT||3000,()=>console.log('nrmnv7 running'));
