// Titvi AI proxy — Cloudflare Worker using Workers AI (free daily allowance, no API key to leak).
// Setup: Cloudflare dashboard → Workers & Pages → Create → paste this → Settings → Bindings → add "Workers AI" with variable name AI → Deploy.
// Then in Titvi set window.TITVI_AI_ENDPOINT (src/config) to the worker URL.
const CORS={"access-control-allow-origin":"*","access-control-allow-headers":"content-type","access-control-allow-methods":"POST,OPTIONS"};
const json=(o,s)=>new Response(JSON.stringify(o),{status:s||200,headers:{"content-type":"application/json",...CORS}});
export default{
  async fetch(req,env){
    if(req.method==="OPTIONS")return new Response(null,{headers:CORS});
    if(req.method!=="POST")return json({error:"POST only"},405);
    let b;try{b=await req.json()}catch(e){return json({error:"bad json"},400)}
    if(b.task==="translate"){
      // UI translation for the Titvi language system: {task:"translate",target:"gu",targetName:"Gujarati",texts:[...]} -> {texts:[...]}
      try{
        const texts=(Array.isArray(b.texts)?b.texts:[]).slice(0,60).map(x=>String(x).slice(0,400));
        const name=String(b.targetName||b.target||"").slice(0,60);if(!texts.length||!name)return json({error:"bad request"},400);
        const r=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{messages:[
          {role:"system",content:"You translate app interface text from English to "+name+". The user sends a JSON array of strings. Reply with ONLY a JSON array of the same length, same order, each string translated naturally and briefly. Keep placeholders like {0}, {1} exactly as they are. Keep emoji and punctuation. Do not add explanations."},
          {role:"user",content:JSON.stringify(texts)}],max_tokens:3500});
        let out=r.response||"";const m=/\[[\s\S]*\]/.exec(out);if(m)out=m[0];
        const arr=JSON.parse(out);
        if(!Array.isArray(arr)||arr.length!==texts.length)return json({error:"length mismatch"},502);
        return json({texts:arr.map(String)});
      }catch(e){return json({error:String(e&&e.message||e)},500)}
    }
    if(b.task==="image"){
      try{
        let p=String(b.prompt||"").slice(0,300);if(!p)return json({error:"no prompt"},400);
        // translate non-English prompts to English first (Marathi/Hindi etc.)
        if(/[^\x00-\x7F]/.test(p)){const t=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{messages:[{role:"system",content:"Translate the user's text into a short English image prompt. Output only the prompt."},{role:"user",content:p}],max_tokens:80});p=(t.response||p).slice(0,300)}
        const img=await env.AI.run("@cf/stabilityai/stable-diffusion-xl-base-1.0",{prompt:p,num_steps:20});
        const buf=new Uint8Array(await new Response(img).arrayBuffer());let bin="";for(let i=0;i<buf.length;i+=0x8000)bin+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));
        return json({image:"data:image/png;base64,"+btoa(bin),prompt:p});
      }catch(e){return json({error:String(e&&e.message||e)},500)}
    }
    const messages=(Array.isArray(b.messages)?b.messages:[]).slice(-14).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,4000)}));
    if(!messages.length)return json({error:"no messages"},400);
    try{
      if(b.image&&typeof b.image==="string"&&b.image.startsWith("data:image/")){
        const bin=Uint8Array.from(atob(b.image.split(",")[1]),c=>c.charCodeAt(0));
        const r=await env.AI.run("@cf/llava-hf/llava-1.5-7b-hf",{image:[...bin],prompt:messages[messages.length-1].content,max_tokens:400});
        return json({text:r.description||r.response||""});
      }
      const sys={role:"system",content:String(b.system||"You are a helpful assistant.").slice(0,1500)};
      const r=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{messages:[sys,...messages],max_tokens:700});
      return json({text:r.response||""});
    }catch(e){return json({error:String(e&&e.message||e)},500)}
  }
};
