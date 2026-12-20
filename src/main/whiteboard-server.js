'use strict';
/*
 * Local whiteboard server (Round 19).
 * Serves a pen/eraser/undo/clear/done canvas page on localhost and the Mac's
 * Wi-Fi address for a Surface. Real pointer stroke points are POSTed back to
 * OnTask together with the ink image. No cloud, no sound. Bound to 0.0.0.0
 * only on the local network so the Surface can open it over Wi-Fi.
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
<div class="status" id="status"><strong>Handwriting reader:</strong> When you press Done, OnTask sends your ink to this Mac. If an AI reader is set up in OnTask Settings it reads all subjects; otherwise the offline Tesseract reader is used and OnTask says so. If the reader is unsure it says so and will not guess a mark.</div>
<script>
(function(){
 const p=new URLSearchParams(location.search); const token=p.get('token')||''; const session=p.get('session')||''; const prompt=p.get('prompt')||'';
 if(prompt) document.getElementById('sub').textContent=prompt.slice(0,120);
 const c=document.getElementById('board'), ctx=c.getContext('2d',{willReadFrequently:true}); let strokes=[], cur=null, tool='pen', dpr=1;
 function resize(){ dpr=window.devicePixelRatio||1; const r=c.getBoundingClientRect(); c.width=Math.max(300,Math.round(r.width*dpr)); c.height=Math.max(300,Math.round(r.height*dpr)); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.fillStyle='#fff'; ctx.fillRect(0,0,r.width,r.height); redraw(); }
 function redraw(){ const r=c.getBoundingClientRect(); ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle='#fff'; ctx.fillRect(0,0,r.width,r.height); ctx.lineCap='round'; ctx.lineJoin='round'; strokes.forEach(function(s){ ctx.beginPath(); ctx.strokeStyle=s.tool==='eraser'?'#ffffff':'#102a24'; ctx.lineWidth=s.tool==='eraser'?22:4.5; s.pts.forEach(function(pt,i){ if(i===0) ctx.moveTo(pt[0],pt[1]); else ctx.lineTo(pt[0],pt[1]); }); ctx.stroke(); }); ctx.restore(); }
 function pressureOf(e){ const pr=Number(e.pressure); return Number.isFinite(pr)&&pr>0&&pr<=1?Math.round(pr*1000)/1000:0; }
 function pos(e){ const r=c.getBoundingClientRect(); return [Math.round((e.clientX-r.left)*100)/100, Math.round((e.clientY-r.top)*100)/100, pressureOf(e)]; }
 function addPoint(s,e){ const pt=pos(e); const last=s.pts[s.pts.length-1]; if(!last || Math.abs(pt[0]-last[0])+Math.abs(pt[1]-last[1])>0.5) s.pts.push(pt); }
 function pointsFrom(e){ let list=[]; try{ if(typeof e.getCoalescedEvents==='function') list=e.getCoalescedEvents()||[]; }catch(err){} if(!list.length) list=[e]; return list; }
 c.addEventListener('pointerdown',function(e){ if(c.setPointerCapture) try{c.setPointerCapture(e.pointerId);}catch(err){} const evs=pointsFrom(e); cur={tool:tool,pointerType:(e.pointerType||'mouse'),pts:[],coalesced:Math.max(0,evs.length-1)}; evs.forEach(function(ev){ addPoint(cur,ev); }); strokes.push(cur); redraw(); e.preventDefault(); });
 c.addEventListener('pointermove',function(e){ if(!cur)return; const evs=pointsFrom(e); evs.forEach(function(ev){ addPoint(cur,ev); }); if(evs.length>1) cur.coalesced+=evs.length-1; redraw(); e.preventDefault(); });
 function end(e){ if(!cur)return; cur=null; redraw(); }
 c.addEventListener('pointerup',end); c.addEventListener('pointercancel',end); c.addEventListener('pointerleave',end); c.addEventListener('lostpointercapture',end);
 document.getElementById('pen').onclick=function(){ tool='pen'; this.classList.add('on'); document.getElementById('eraser').classList.remove('on'); };
 document.getElementById('eraser').onclick=function(){ tool='eraser'; this.classList.add('on'); document.getElementById('pen').classList.remove('on'); };
 document.getElementById('undo').onclick=function(){ strokes.pop(); redraw(); };
 document.getElementById('clear').onclick=function(){ strokes=[]; redraw(); };
 const doneBtn=document.getElementById('done');
 function resetDone(){ doneBtn.disabled=false; doneBtn.textContent='Done'; }
 doneBtn.onclick=async function(){ const b=this; if(b.disabled) return; if(!strokes.some(function(s){ return s.tool==='pen' && s.pts && s.pts.length; })){ document.getElementById('status').textContent='Write an answer with the pen first. OnTask has nothing to read yet.'; resetDone(); return; } b.disabled=true; b.textContent='Saving…'; try{ const img=c.toDataURL('image/png'); const strokeData=strokes.map(function(s){ return {tool:s.tool,pointerType:s.pointerType||'mouse',coalesced:s.coalesced||0,pts:s.pts}; }); const res=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:token,session:session,image:img,strokes:strokes.length,strokeData:strokeData,width:c.width,height:c.height})}); const j=await res.json(); if(!j.ok) throw new Error(j.error||'Could not save'); document.getElementById('status').innerHTML='<strong>Ink and pen strokes saved.</strong> Go back to OnTask. It is reading your handwriting now and will show the recognised answer. If it is unsure, it will say so plainly.'; }catch(err){ document.getElementById('status').textContent='Could not save: '+err.message; } finally { resetDone(); } };
 window.addEventListener('resize',resize); window.addEventListener('pageshow',function(){ resetDone(); strokes=[]; cur=null; redraw(); }); resize(); if(p.get('session')) document.getElementById('net').textContent='Connected to OnTask';
})();
</script></body></html>`;

function lanAddresses() {
  const rows = [];
  try {
    const ifs = os.networkInterfaces();
    Object.keys(ifs).forEach(function (name) {
      const low = String(name || '').toLowerCase();
      if (/(utun|awdl|llw|bridge|docker|vboxnet|vmnet|tailscale|zt|tun|tap|ipsec|ppp|lo\d)/.test(low)) return;
      (ifs[name] || []).forEach(function (x) {
        if (!x || x.family !== 'IPv4' || x.internal) return;
        const ip = String(x.address || '');
        if (/^169\.254\./.test(ip) || ip === '0.0.0.0') return;
        let score = 0;
        if (/^(en\d+|eth\d+|wlan\d+|wi-?fi|ethernet)/i.test(low)) score += 100;
        if (/^192\.168\./.test(ip)) score += 30;
        else if (/^10\./.test(ip)) score += 20;
        else if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) score += 15;
        rows.push({ ip: ip, name: name, score: score });
      });
    });
  } catch (e) {}
  rows.sort(function (a, b) { return b.score - a.score || String(a.name).localeCompare(String(b.name)); });
  const out = [];
  rows.forEach(function (r) { if (out.indexOf(r.ip) < 0) out.push(r.ip); });
  return out;
}

function cleanStrokes(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 800).map(function (s) {
    if (!s || typeof s !== 'object' || !Array.isArray(s.pts)) return null;
    const pts = s.pts.slice(0, 4000).map(function (p) {
      if (!Array.isArray(p) || p.length < 2) return null;
      const x = Number(p[0]), y = Number(p[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const pressure = Number(p[2]);
      if (Number.isFinite(pressure) && pressure > 0 && pressure <= 1) return [Math.round(x * 100) / 100, Math.round(y * 100) / 100, Math.round(pressure * 1000) / 1000];
      return [Math.round(x * 100) / 100, Math.round(y * 100) / 100];
    }).filter(Boolean);
    if (!pts.length) return null;
    const pointerType = String(s.pointerType || 'mouse').toLowerCase();
    return {
      tool: s.tool === 'eraser' ? 'eraser' : 'pen',
      pointerType: ['pen', 'touch', 'mouse'].indexOf(pointerType) >= 0 ? pointerType : 'mouse',
      pts: pts,
      coalesced: Math.max(0, Math.round(Number(s.coalesced) || 0))
    };
  }).filter(Boolean);
}

function start(opts) {
  const o = opts || {};
  const token = o.token || crypto.randomBytes(12).toString('hex');
  let latest = null;
  const server = http.createServer(function (req, res) {
    try {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (req.method === 'GET' && u.pathname === '/api/health') {
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ ok: true, service: 'ontask-whiteboard', port: server.address().port }));
        return;
      }
      if (req.method === 'GET' && (u.pathname === '/' || u.pathname === '/whiteboard')) {
        if (u.searchParams.get('token') !== token) { res.writeHead(403, { 'Content-Type': 'text/plain' }); res.end('This whiteboard link has expired.'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(PAGE); return;
      }
      if (req.method === 'POST' && u.pathname === '/api/submit') {
        const chunks = [];
        let size = 0;
        req.on('data', function (chunk) {
          size += chunk.length;
          if (size > 12 * 1024 * 1024) { try { req.destroy(); } catch (e) {} return; }
          chunks.push(chunk);
        });
        req.on('end', function () {
          try {
            const body = Buffer.concat(chunks).toString('utf8');
            const data = JSON.parse(body || '{}');
            if (data.token !== token) { res.writeHead(403, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: false, error: 'Invalid whiteboard token.' })); return; }
            const strokeData = cleanStrokes(data.strokeData);
            latest = {
              token: data.token, session: String(data.session || ''), image: String(data.image || '').slice(0, 2500000),
              strokes: Math.max(0, Math.round(Number(data.strokes) || strokeData.length)), strokeData: strokeData,
              width: Math.max(0, Math.round(Number(data.width) || 0)), height: Math.max(0, Math.round(Number(data.height) || 0)), at: Date.now()
            };
            res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: true, strokes: strokeData.length }));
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
    const host = o.host || '0.0.0.0';
    server.listen(o.port == null ? 0 : o.port, host, function () {
      const port = server.address().port;
      const urls = ['http://127.0.0.1:' + port + '/whiteboard?token=' + token];
      const lanUrls = [];
      lanAddresses().forEach(function (ip) { const u = 'http://' + ip + ':' + port + '/whiteboard?token=' + token; urls.push(u); lanUrls.push(u); });
      resolve({
        server: server, port: port, token: token, host: host, url: urls[0], lanUrls: lanUrls,
        urls: urls, latest: function () { return latest; },
        close: function () { return new Promise(function (res) { try { server.close(function () { res(); }); } catch (e) { res(); } }); }
      });
    });
  });
}

module.exports = { start: start, PAGE: PAGE, lanAddresses: lanAddresses, cleanStrokes: cleanStrokes };
