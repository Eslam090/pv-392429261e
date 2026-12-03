import fs from 'node:fs';
import { execSync } from 'node:child_process';
const F='status.json';
const j=JSON.parse(fs.readFileSync(F,'utf8'));
const now=new Date();
const cairo=d=>new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
const iso=d=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(d);const g=t=>p.find(x=>x.type===t).value;return `${g('year')}-${g('month')}-${g('day')}T${g('hour')}:${g('minute')}:${g('second')}+02:00`};
j.generated_at=iso(now);
j.last_global_update=cairo(now);
const sh=c=>{try{return execSync(c,{encoding:'utf8'}).trim()}catch(e){return ''}};
j.build={commit:(process.env.GITHUB_SHA||sh('git rev-parse --short HEAD')).slice(0,7),message:(process.env.COMMIT_MSG||sh('git log -1 --pretty=%s')).split('\n')[0].slice(0,90)};
const stepMin=+j.step_minutes||6;
for(const t of j.tasks||[]){
  const d=+t.finished_steps||0,n=+t.total_steps||0;
  t.progress=n?Math.round(d/n*100):0;
  if(t.status==='completed'){t.eta_minutes=0;continue}
  if(t.eta_minutes==null) t.eta_minutes=Math.max(5,Math.ceil((n-d)*stepMin));
}
j.history=[{time:j.last_global_update,task:'الموقع',action:j.build.message||'نشر جديد'},...(j.history||[])].slice(0,40);
fs.writeFileSync(F,JSON.stringify(j,null,1)+'\n');
console.log('status.json updated',j.generated_at,j.build.commit);
