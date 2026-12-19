'use strict';
/*
 * Local whiteboard server. Serves a small pen/eraser/undo/clear/done canvas
 * page on localhost and the Mac's Wi-Fi address for a Surface. Ink is POSTed
 * back to OnTask. No cloud, no sound. Bound to 0.0.0.0 only on the local
 * network so the Surface can open it over Wi-Fi.
 */
const http = require('http');
const os = require('os');
const crypto = require('crypto');

const PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OnTask Whiteboard</title>
<style>
*{box-sizing:border-box}html,body{margin:0;height:100%;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;background:#f4f8f6;color:#17352d;overscroll-behavior:none}
header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#17352d;color:#fff}
header h1{font-size:16px;margin:0;font-weight:700}header p{margin:0;font-size:12px;opacity:.82}
.tools{display:flex;flex-wrap:wrap;gap:8px;padding:8px 12px;background:#fff;border-bottom:1px solid #d5e2dc;align-items:center}
button{border:1px solid #b9cdc5;background:#fff;color:#17352d;border-radius:10px;padding:9px 13px;font-size:14px;font-weight:600;min-height:44px}
button.on{background:#1f6f5c;border-color:#1f6f5c;color:#fff}button.done{background:#1f6f5c;border-color:#1f6f5c;color:#fff;margin-left:auto}
button:disabled{opacity:.45}.wrap{position:relative;height:calc(100% - 106px);padding:10px}
canvas{width:100%;height:100%;background:#fff;border:1px solid #b9cdc5;border-radius:12px;touch-action:none;display:block}
.status{font-size:12px;color:#4d665e;padding:0 14px 8px}.status strong{color:#17352d}
</style></head><body>
<header><div><h1>OnTask Whiteboard</h1><p id="sub">Write your answer with a pen, mouse or trackpad.</p></div><span id="net" style="font-size:12px;opacity:.8"></span></header>
<div class="tools">
<button id="pen" class="on" type="button">Pen</button>
<button id="eraser" type="button">Eraser</button>
<button id="undo" type="button">Undo</button>
<button id="clear" type="button">Clear</button>
<button id="done" class="done" type="button">Done</button>
</div>
<div class="wrap"><canvas id="board"></canvas></div>
<div class="status" id="status"><strong>Offline reader:</strong> When you press Done, OnTask reads your handwriting on this Mac with Tesseract. It will show the recognised text so you can fix any misread words before marking.</div>
<script>
(function(){
 const p=new URLSearchParams(location.search); const token=p.get('token')||''; const session=p.get('session')||''; const prompt=p.get('prompt')||'';
 if(prompt) document.getElementById('sub').textContent=prompt.slice(0,120);
 const c=document.getElementById('board'), ctx=c.getContext('2d',{willReadFrequently:true}); let strokes=[], cur=null, tool='pen', dpr=1;
 function resize(){ dpr=window.devicePixelRatio||1; const r=c.getBoundingClientRect(); const img=c.width?ctx.getImageData(0,0,c.width,c.height):null; c.width=Math.max(300,Math.round(r.width*dpr)); c.height=Math.max(300,Math.round(r.height*dpr)); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.fillStyle='#fff'; ctx.fillRect(0,0,r.width,r.height); if(img){ /* keep it simple: strokes redraw on resize */ } redraw(); }
 function redraw(){ const r=c.getBoundingClientRect(); ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle='#fff'; ctx.fillRect(0,0,r.width,r.height); ctx.lineCap='round'; ctx.lineJoin='round'; strokes.forEach(function(s){ ctx.beginPath(); ctx.strokeStyle=s.tool==='eraser'?'#ffffff':'#102a24'; ctx.lineWidth=s.tool==='eraser'?22:4.5; s.pts.forEach(function(pt,i){ if(i===0) ctx.moveTo(pt[0],pt[1]); else ctx.lineTo(pt[0],pt[1]); }); ctx.stroke(); }); ctx.restore(); }
 function pos(e){ const r=c.getBoundingClientRect(); return [Math.round((e.clientX-r.left)*100)/100, Math.round((e.clientY-r.top)*100)/100]; }
 c.addEventListener('pointerdown',function(e){ c.setPointerCapture&&c.setPointerCapture(e.pointerId); cur={tool:tool,pts:[pos(e)]}; strokes.push(cur); e.preventDefault(); });
 c.addEventListener('pointermove',function(e){ if(!cur)return; cur.pts.push(pos(e)); redraw(); e.preventDefault(); });
 function end(e){ if(!cur)return; cur=null; redraw(); }
 c.addEventListener('pointerup',end); c.addEventListener('pointercancel',end); c.addEventListener('pointerleave',end);
 document.getElementById('pen').onclick=function(){ tool='pen'; this.classList.add('on'); document.getElementById('eraser').classList.remove('on'); };
 document.getElementById('eraser').onclick=function(){ tool='eraser'; this.classList.add('on'); document.getElementById('pen').classList.remove('on'); };
 document.getElementById('undo').onclick=function(){ strokes.pop(); redraw(); };
 document.getElementById('clear').onclick=function(){ strokes=[]; redraw(); };
 document.getElementById('done').onclick=async function(){ const b=this; b.disabled=true; b.textContent='Saving…'; try{ const img=c.toDataURL('image/png'); const res=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:token,session:session,image:img,strokes:strokes.length,width:c.width,height:c.height})}); const j=await res.json(); if(!j.ok) throw new Error(j.error||'Could not save'); document.getElementById('status').innerHTML='<strong>Ink saved.</strong> Go back to OnTask. It is reading your handwriting now, and will show the recognised text so you can check it before marking.'; b.textContent='Saved'; }catch(err){ b.disabled=false; b.textContent='Done'; document.getElementById('status').textContent='Could not save: '+err.message; } };
 window.addEventListener('resize',resize); resize(); if(p.get('session')) document.getElementById('net').textContent='Connected to OnTask';
})();
</script></body></html>`;

function lanAddresses() {
  const out = [];
  try {
    const ifs = os.networkInterfaces();
    Object.keys(ifs).forEach(function (name) {
      (ifs[name] || []).forEach(function (x) {
        if (x && x.family === 'IPv4' && !x.internal) out.push(x.address);
      });
    });
  } catch (e) {}
  return out;
}

function start(opts) {
  const o = opts || {};
  const token = o.token || crypto.randomBytes(12).toString('hex');
  let latest = null;
  const server = http.createServer(function (req, res) {
    try {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (req.method === 'GET' && (u.pathname === '/' || u.pathname === '/whiteboard')) {
        if (u.searchParams.get('token') !== token) { res.writeHead(403, { 'Content-Type': 'text/plain' }); res.end('This whiteboard link has expired.'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(PAGE); return;
      }
      if (req.method === 'POST' && u.pathname === '/api/submit') {
        let body = '';
        req.on('data', function (chunk) { body += chunk; if (body.length > 6 * 1024 * 1024) { req.destroy(); } });
        req.on('end', function () {
          try {
            const data = JSON.parse(body || '{}');
            if (data.token !== token) { res.writeHead(403, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: false, error: 'Invalid whiteboard token.' })); return; }
            latest = { token: data.token, session: String(data.session || ''), image: String(data.image || '').slice(0, 2500000), strokes: Math.max(0, Math.round(Number(data.strokes) || 0)), width: Math.max(0, Math.round(Number(data.width) || 0)), height: Math.max(0, Math.round(Number(data.height) || 0)), at: Date.now() };
            res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: true }));
            if (typeof o.onSubmit === 'function') { try { o.onSubmit(latest); } catch (e) {} }
          } catch (e) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: false, error: 'Bad whiteboard data.' })); }
        });
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found');
    } catch (e) { res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('Whiteboard error'); }
  });
  return new Promise(function (resolve, reject) {
    server.once('error', reject);
    server.listen(o.port == null ? 0 : o.port, o.host || '0.0.0.0', function () {
      const port = server.address().port;
      const urls = ['http://127.0.0.1:' + port + '/whiteboard?token=' + token];
      lanAddresses().forEach(function (ip) { urls.push('http://' + ip + ':' + port + '/whiteboard?token=' + token); });
      resolve({
        server: server, port: port, token: token, url: urls[0], lanUrls: urls.slice(1),
        urls: urls, latest: function () { return latest; },
        close: function () { return new Promise(function (res) { try { server.close(function () { res(); }); } catch (e) { res(); } }); }
      });
    });
  });
}

module.exports = { start: start, PAGE: PAGE, lanAddresses: lanAddresses };
