const fs=require('fs'),e=process.env;
const stop=m=>{console.error('ERREUR : '+m);process.exit(1)};
const url=(e.SUPABASE_URL||'').trim().replace(/\/+$/,''),key=(e.SUPABASE_PUBLISHABLE_KEY||'').trim();
if(e.VERCEL_ENV==='production'&&(!url||!key))stop('SUPABASE_URL et SUPABASE_PUBLISHABLE_KEY sont obligatoires.');
let role='';try{role=JSON.parse(Buffer.from(key.split('.')[1],'base64')).role}catch{}
if(key.startsWith('sb_secret_')||role==='service_role')stop('clé secrète détectée, utilisez la clé publique.');
if(url&&!/^https:\/\/[^\/]+$/.test(url))stop('SUPABASE_URL invalide.');
const site=(e.SITE_URL||(e.VERCEL_PROJECT_PRODUCTION_URL?'https://'+e.VERCEL_PROJECT_PRODUCTION_URL:'')).replace(/\/+$/,'');
let h=fs.readFileSync('index.html','utf8');
const mark='{url:"",key:""}';if(!h.includes(mark))stop('CFG introuvable dans index.html');
h=h.replace(mark,()=>JSON.stringify({url,key}));
if(site)h=h.replace('</title>',()=>`</title><link rel="canonical" href="${site}/"><meta property="og:url" content="${site}/">`);
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
fs.writeFileSync('dist/index.html',h);
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(site?`Sitemap: ${site}/sitemap.xml\n`:''));
if(site)fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>`);
console.log('Site construit dans dist/');
