export async function api(req,env){
 const url=new URL(req.url), p=url.pathname, reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}}),fail=(error,status)=>reply({error},status);
 if(p==='/api/_site/contact' && req.method==='POST'){
 if(req.headers.get('origin')!==url.origin)return fail('invalid_origin',403);
 if(Number(req.headers.get('content-length'))>20480)return fail('body_too_large',413);
 const bytes=await req.arrayBuffer();if(bytes.byteLength>20480)return fail('body_too_large',413);
 let body;try{body=JSON.parse(new TextDecoder().decode(bytes))}catch{return fail('invalid_input',400)}
 const email=body?.email,message=typeof body?.message==='string'?body.message.trim():'';
 if(typeof email!=='string'||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||!message||message.length>4000)return fail('invalid_input',400);
 try{const hour=Math.floor(Date.now()/3600000), hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(hour+':'+(req.headers.get('cf-connecting-ip')||'local'))),bucket=hour+':'+Array.from(new Uint8Array(hash)).join('.');
 const rows=await env.DB.batch([env.DB.prepare('DELETE FROM contact_limits WHERE bucket < ?').bind(String(hour)+':'),env.DB.prepare('INSERT INTO contact_limits VALUES(?,1) ON CONFLICT(bucket) DO UPDATE SET n=n+1').bind(bucket), env.DB.prepare('INSERT INTO shipsite_contact_messages SELECT ?,?,?,? WHERE (SELECT n FROM contact_limits WHERE bucket=?)<=5').bind(crypto.randomUUID(),email,message,Date.now(),bucket)]);return rows[2].meta.changes?reply({ok:true}):fail('rate_limited',429)}catch{return fail('storage_unavailable',503)} }
 if(p==='/api/auth/config') return reply({auth_methods:['google'],google_connected:false});
 if(p==='/api/auth/me')return reply({user:null});if(p==='/api/auth/logout'&&req.method==='POST')return reply({ok:true});
 if(p.startsWith('/api/auth/google/'))return fail('google_not_connected',503);
 if(p==='/api/pay/status')return reply({keysBound:false,mode:'test'});
 if(p.startsWith('/api/pay/')||p.startsWith('/api/rebuild/'))return fail('payments_not_connected',503);
 return fail('not_found',404)
}
