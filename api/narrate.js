// Vercel serverless natural audiobook narration endpoint.
// Configure ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in Vercel only.
module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({error:"Method not allowed."}); }
  const key=process.env.ELEVENLABS_API_KEY, voice=process.env.ELEVENLABS_VOICE_ID;
  if(!key||!voice) return res.status(503).json({error:"Narrator setup is incomplete. Add ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in Vercel."});
  let text=req.body&&req.body.text;
  if(typeof text!=="string"||!text.trim()) return res.status(400).json({error:"No page text provided."});
  text=text.trim(); if(text.length>10000) return res.status(413).json({error:"Page text is too long."});
  try {
    const upstream=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}/stream?output_format=mp3_44100_128`,{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json","Accept":"audio/mpeg"},body:JSON.stringify({text,model_id:"eleven_v3",voice_settings:{stability:0.42,similarity_boost:0.82,style:0.38,use_speaker_boost:true}})});
    if(!upstream.ok){const detail=await upstream.text();console.error("ElevenLabs:",upstream.status,detail);return res.status(502).json({error:upstream.status===401?"Narrator API key rejected.":"Narrator service failed. Check voice ID and account limits."});}
    res.setHeader("Content-Type","audio/mpeg");res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");return res.status(200).send(Buffer.from(await upstream.arrayBuffer()));
  } catch(e){console.error(e);return res.status(500).json({error:"Narrator temporarily unavailable."});}
};
