export async function contact(req, env) {
  const fail = (error,status) => Response.json({error},{status});
  if(req.method !== 'POST') return fail('method_not_allowed',405);
  if(req.headers.get('origin') !== new URL(req.url).origin) return fail('invalid_origin',403);
  if(!req.headers.get('content-type')?.startsWith('application/json')) return fail('unsupported_type',415);
  const text = await req.text(); if(text.length>20000) return fail('too_large',413);
  let data; try {data=JSON.parse(text)} catch {return fail('invalid_message',400)}
  const email=data?.email, message=typeof data?.message==='string'?data.message.trim():'';
  if(typeof email!=='string'||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||!message||message.length>4000) return fail('invalid_message',400);
  const source = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(req.headers.get('cf-connecting-ip')||'local')))).join('.'), now=Date.now();
  try { const r=await env.DB.prepare('INSERT INTO contact_messages(email,message,source,created) SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM contact_messages WHERE source=? AND email=? AND message=? AND created>?) AND (SELECT COUNT(*) FROM contact_messages WHERE source=? AND created>?)<3 AND (SELECT COUNT(*) FROM contact_messages WHERE source=? AND created>?)<12').bind(email,message,source,now,source,email,message,now-600000,source,now-600000,source,now-86400000).run();
    if(!r.meta.changes && !(await env.DB.prepare('SELECT id FROM contact_messages WHERE source=? AND email=? AND message=? AND created>?').bind(source,email,message,now-600000).first())) return fail('rate_limited',429);
    return Response.json({ok:true},{status:201});
  } catch {return fail('storage_unavailable',503)}
}
