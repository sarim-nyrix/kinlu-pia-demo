// Baggage backlog. All days are invented. Two small regressions learn tomorrow's bags and hold space from 180 past days.
const BAG=(()=>{let s=9241;const r=()=>(s=s*48271%2147483647)/2147483647,g=()=>(r()+r()+r()+r()-2)*1.73;
 const real=f=>({bags:Math.round(f.bk*(1.02+.62*f.um)+g()*15),space:Math.round(446-88*f.sm-13*f.cg+g()*15)});
 const H=[];let b=0,um=.4,cg=4;for(let i=0;i<240;i++){um=Math.max(.15,Math.min(.95,um+(r()-.5)*.22));cg=Math.max(0,Math.min(11,cg+(r()-.5)*4));const f={bk:Math.round(205+r()*75),um,cg,sm:+(r()<.2)},a=real(f);const left=Math.max(0,b+a.bags-a.space);H.push({f,...a,was:b,left});b=left>420?0:left}
 // least squares by normal equations
 const fit=(X,y)=>{const n=X[0].length,A=Array.from({length:n},(_,i)=>[...Array.from({length:n},(_,j)=>X.reduce((t,x)=>t+x[i]*x[j],0)),X.reduce((t,x,k)=>t+x[i]*y[k],0)]);for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];for(let k=0;k<n;k++)if(k!=i){const m=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=m*A[i][j]}}return A.map((q,i)=>q[n]/q[i])};
 const xb=f=>[1,f.bk,f.bk*f.um],xs=f=>[1,f.sm,f.cg],dot=(w,x)=>w.reduce((t,v,i)=>t+v*x[i],0),T=H.slice(0,180),V=H.slice(180),wb=fit(T.map(h=>xb(h.f)),T.map(h=>h.bags)),ws=fit(T.map(h=>xs(h.f)),T.map(h=>h.space));
 const pb=f=>dot(wb,xb(f)),ps=f=>dot(ws,xs(f)),sd=Math.sqrt(T.reduce((t,h)=>t+(h.bags-pb(h.f)-(h.space-ps(h.f)))**2,0)/180);
 const LIM=30,test=V.map(h=>({y:h.left>LIM,k:h.was+pb(h.f)-ps(h.f)>LIM,s:h.was>LIM,left:Math.round(h.left),was:Math.round(h.was),fc:Math.max(0,Math.round(h.was+pb(h.f)-ps(h.f)))}));
 return{pb,ps,sd,test,LIM,cargo:-ws[2]}})();
// six recorded days, then the four days ahead (bookings, Umrah share, cargo tonnes, smaller aircraft)
const BDAY=[{bags:362,space:381},{bags:389,space:371},{bags:398,space:366},{bags:404,space:358},{bags:396,space:371},{bags:412,space:360}],BNEXT=[{bk:262,um:.86,cg:6.5,sm:0},{bk:258,um:.88,cg:7,sm:0},{bk:266,um:.84,cg:6,sm:0},{bk:255,um:.8,cg:6.5,sm:0}];
// carries each day's bags as a group, so the page can show whose bag waits and for how long
function bagRun(p){const q=[],out=[];let wait=0;[...BDAY,...BNEXT].forEach((d,i)=>{const fc=i>=6,on=fc&&p,bags=Math.round(fc?BAG.pb(d)*(on&&p.warn?.92:1):d.bags),space=Math.round(fc?BAG.ps(d)+(on?p.hold/100*d.cg*BAG.cargo+(p.extra&&i==7?260:0):0):d.space);
 const mine={d:i,n:bags};let room=space;const load=[],take=c=>{const n=Math.min(room,c.n);if(n>0){load.push({d:c.d,n});c.n-=n;room-=n}};q.push(mine);(on&&p.today?[mine,...q.filter(c=>c!=mine)]:q).forEach(take);for(let k=q.length-1;k>=0;k--)if(!q[k].n)q.splice(k,1);const left=q.map(c=>({...c})),tot=left.reduce((t,c)=>t+c.n,0),own=mine.n;if(fc)left.forEach(c=>wait=Math.max(wait,i-c.d+1));out.push({fc,bags,space,load,left,tot,own})});
 const N=out.slice(6),pax=o=>Math.round(o.own/1.6);return{days:out,hit:N.reduce((t,o)=>t+pax(o),0),end:N[3].tot,wait}}
