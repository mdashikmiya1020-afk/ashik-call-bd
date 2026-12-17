const WebSocket=require('ws');const wss=new WebSocket.Server({port:process.env.PORT||8080});const rooms=new Map();
function send(ws,o){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(o))}
wss.on('connection',ws=>{ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
if(m.type==='join'){const room=String(m.room||'').trim().slice(0,32);if(!room)return send(ws,{type:'error',message:'Room code required'});ws.room=room;if(!rooms.has(room))rooms.set(room,new Set());const peers=rooms.get(room);if(peers.size>=2)return send(ws,{type:'error',message:'Room full'});peers.add(ws);send(ws,{type:'joined'});for(const p of peers)if(p!==ws)send(p,{type:'peer-joined'});return}
if(!ws.room)return;for(const p of rooms.get(ws.room)||[])if(p!==ws&&['offer','answer','ice','hangup'].includes(m.type))send(p,m)});
ws.on('close',()=>{if(!ws.room)return;const peers=rooms.get(ws.room);if(peers){peers.delete(ws);for(const p of peers)send(p,{type:'peer-left'});if(!peers.size)rooms.delete(ws.room)}})});
console.log('ASHIK CALL BD signaling server ready');