const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch(),D=require('fs').mkdtempSync(require('os').tmpdir()+'/flink-');console.log('Screenshots:',D);
const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(700);await p.screenshot({path:D+'/1.png'});
// beam search: is each level completable without losing a heart?
for(let i=0;i<3;i++){console.log(i,await p.evaluate(i=>{const {fresh,step}=flink;const cl=s=>({...s,t:s.t.map(r=>r.slice()),p:{...s.p},ents:s.ents.map(e=>({...e})),ev:[]});
 const A=[{r:1},{r:1,j:1},{},{l:1},{j:1}];let beam=[fresh(i)],best=0;
 for(let d=0;d<900;d++){const m=new Map();for(const s of beam)for(const a of A){const n=cl(s);for(let k=0;k<12;k++)step(n,a);n.ev=[];if(n.won)return{won:1,time:n.time.toFixed(1),got:n.got,total:n.total,hp:n.hp};if(n.hp<3||n.over)continue;best=Math.max(best,n.p.x);
  const key=[Math.round(n.p.x*2),Math.round(n.p.y*2),n.p.vy>0,n.p.pj,n.p.cape].join();if(!m.has(key))m.set(key,n)}
  beam=[...m.values()].sort((a,b)=>b.p.x-a.p.x);beam=beam.slice(0,30).concat(beam.slice(30).filter((_,i)=>i%5==0).slice(0,20));if(!beam.length)break}
 return{won:0,best}},i))}
await p.locator('#row button').first().tap();
const cdp=await c.newCDPSession(p);const bx=async s=>{const q=await p.locator(s).boundingBox();return{x:q.x+q.width/2,y:q.y+q.height/2}};
const R=await bx('#br'),J=await bx('#bj');
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...R,id:1}]});await p.waitForTimeout(1000);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...R,id:1},{...J,id:2}]});await p.waitForTimeout(250);
console.log(await p.evaluate(()=>[flink.S.p.x,flink.S.p.y,flink.S.got]));await p.screenshot({path:D+'/2.png'});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
await p.setViewportSize({width:844,height:390});
for(const [l,x,n] of [[1,40,3],[2,62,4]]){await p.evaluate(([l,x])=>{flink.play(l);const s=flink.S;s.p.x=x;s.p.y=6;s.p.cape=true;s.p.inv=0},[l,x]);await p.waitForTimeout(600);await p.screenshot({path:`${D}/${n}.png`})}
await p.locator('#pau').tap();await p.waitForTimeout(200);await p.screenshot({path:D+'/5.png'});await b.close()})()
