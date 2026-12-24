// A real logistic model, trained in the browser on 900 invented past flights and tested on 300 newer ones it never saw.
const SIG=[ // key, label, data group, unit
 ['ps','Public posts so far','pub',v=>v+(v==1?' post':' posts')],
 ['dl','Expected delay','ops',v=>v+' h'],['nt','Time to first message','ops',v=>v+' h'],['dn','Long delay with a slow message','ops',v=>v>=8?'yes':v>=3?'partly':'no'],['cn','Passengers with connections','ops',v=>v+'%'],['ng','Departs at night','ops',v=>v?'yes':'no'],['bl','Message in Urdu and English','ops',v=>v?'yes':'no'],['hs','Past flare-ups on this route','ops',v=>v+'%'],
 ['ct','Contacts to support per 100 passengers','con',v=>v]];
const SETS=[['pub','Public posts only',['pub']],['ops','Add delay and message logs',['pub','ops']],['con','Add contact centre',['pub','ops','con']]];
const HIST=(()=>{let s=4711;const r=()=>(s=s*48271%2147483647)/2147483647,o=[];for(let i=0;i<1200;i++){const dl=+(Math.max(.2,-Math.log(1-r()*.995)*1.9)).toFixed(1),nt=+(r()*r()*6).toFixed(1),f={dl:Math.min(12,dl),nt,cn:Math.round(r()*60),ng:+(r()<.35),bl:+(r()<.45),hs:Math.round(4+r()*r()*36)};f.dn=+(Math.min(f.dl,8)*nt/2).toFixed(1);const mood=(r()+r()+r()-1.5)*2.2,heat=.3*f.dl+.28*f.nt+.13*f.dn+.034*f.cn+.7*f.ng-.8*f.bl+.045*f.hs;f.ct=Math.max(0,Math.round(8+mood*3+heat*.7+(r()-.5)*7));f.ps=Math.max(0,Math.floor((heat+mood-3)*.3+r()*2.6-.8));f.y=+(r()<1/(1+Math.exp(-((heat+mood)*1.25-6.1))));o.push(f)}return o})();
const TRAIN=HIST.slice(0,900),TEST=HIST.slice(900);
function train(set){const K=SIG.filter(a=>SETS[set][2].includes(a[2])).map(a=>a[0]),mu={},sd={};K.forEach(k=>{mu[k]=TRAIN.reduce((s,f)=>s+f[k],0)/900;sd[k]=Math.sqrt(TRAIN.reduce((s,f)=>s+(f[k]-mu[k])**2,0)/900)||1});const X=TRAIN.map(f=>K.map(k=>(f[k]-mu[k])/sd[k])),w=K.map(()=>0);let b=-2;
 for(let it=0;it<500;it++){const g=K.map(()=>0);let gb=0;for(let i=0;i<900;i++){let z=b;const x=X[i];for(let j=0;j<w.length;j++)z+=w[j]*x[j];const e=1/(1+Math.exp(-z))-TRAIN[i].y;gb+=e;for(let j=0;j<w.length;j++)g[j]+=e*x[j]}b-=1.2*gb/900;for(let j=0;j<w.length;j++)w[j]-=1.2*(g[j]/900+.004*w[j])}
 const parts=f=>K.map((k,j)=>({k,v:w[j]*(f[k]-mu[k])/sd[k]})),risk=f=>1/(1+Math.exp(-(b+parts(f).reduce((s,p)=>s+p.v,0))));return{K,w:Object.fromEntries(K.map((k,j)=>[k,w[j]])),parts,risk,rank:TEST.slice().sort((a,b)=>risk(b)-risk(a))}}
// Flights in the next 24 hours, after Day 3, 06:00. Invented values, named after the complaint each could cause.
const NEXT=[
['Jeddah missed connections','lj',19.5,2.5,3.5,52,1,0,26,0,17,'Half the passengers have an onward journey and nobody has told them the new time.'],
['Istanbul long wait','ib',6.25,5,.5,12,0,1,9,0,6,'A five-hour wait, but passengers were told early and in both languages.'],
['Istanbul late updates','ib',13.25,3,2.5,38,0,0,30,1,15,'The gate and the app may show different times, as in the last delay.'],
['Islamabad baggage wait','ki',2,1,1.5,20,0,0,18,0,8,'Bags have arrived late on this route before.'],
['London tight connections','il',4,1.5,1,44,0,0,20,0,10,'Many passengers have little time before their next journey.'],
['Dubai slow updates','kd',9,1.5,2,34,0,0,24,0,10,'The first message is planned two hours after the delay is known.'],
['Riyadh night delay','kr',22,3.5,1,34,1,1,15,0,14,'A long night wait with few counters open.'],
['Rome late message','im',7.75,1,2,41,0,1,14,0,8,'A short delay, but the message is planned late.'],
['Nairobi long delay','lt',16,6.5,.5,8,0,1,10,1,8,'The longest delay today, but few people are calling and the message goes out in both languages.'],
['Lahore late notice','kl',11,2,3,5,0,0,11,0,8,'Passengers may reach the airport before they hear about the delay.'],
['Jeddah night connections','lj',21,.5,1,48,1,0,24,0,10,'A short delay at night with many onward journeys.'],
['Dubai short delay','kd',17.5,.5,2,10,0,0,9,0,5,'A brief delay that passengers may not notice.']]
 .map(a=>{const o={n:a[0],r:a[1],h:a[2],dl:a[3],nt:a[4],cn:a[5],ng:a[6],bl:a[7],hs:a[8],ps:a[9],ct:a[10],c:a[11]};o.nt0=o.nt;o.bl0=o.bl;return o});
