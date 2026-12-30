import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'

const base=path.dirname(fileURLToPath(import.meta.url))
process.chdir(base)
const [cmd='status',id,...args]=process.argv.slice(2)
function need(ok,message){if(!ok)throw Error(message)}
function plain(file){
 const parts=file.split('/')
 need(parts.every(p=>p&&p!=='.'&&p!=='..'&&!/[\\:<>|?*"]/.test(p)),'폴더 안의 상대 경로를 사용하세요.')
 for(let i=1;i<=parts.length;i++){
  const part=parts.slice(0,i).join('/')
  need(!fs.lstatSync(part,{throwIfNoEntry:false})?.isSymbolicLink(),'연결 경로는 사용할 수 없습니다.')
 }
 return file
}
function inspect(file){
 const name=plain('work/'+file)
 const info=fs.statSync(name,{throwIfNoEntry:false})
 need(info?.isFile()&&info.size>0&&info.size<=32*1024*1024,'파일이 없거나 비었거나 32MB를 넘습니다. '+name)
 const data=fs.readFileSync(name)
 if(/\.(md|html?|txt|csv|svg|json|xml|js|css|py|jsx?|tsx?)$/i.test(name)){
  need(data.toString('utf8').replace(/[\s\u200b\ufeff]/g,'').length>0&&!data.includes(0),'UTF-8로 저장한 실제 내용이 필요합니다. '+name)
 }
 return createHash('sha256').update(data).digest('hex')
}
const home='work/team'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function events(){
 if(!fs.existsSync(plain(home)))return []
 return fs.readdirSync(home).filter(n=>/^\d{8}\.json$/.test(n)).sort().map(n=>JSON.parse(fs.readFileSync(plain(home+'/'+n),'utf8')))
}
function latest(xs,kind){return xs.findLast(e=>e.kind===kind)}
function receipt(file){
 const facts=['BRIEF.md','SOURCES.md',file]
 return facts.map(f=>inspect(f)).join('-')
}
function state(xs){
 const s=latest(xs,'submit'),r=latest(xs,'review')
 const last=xs.at(-1)
 if(!s||last.kind==='feedback'||last.kind==='assign'||last.kind==='resume')return '진행'
 try{if(receipt(s.file)!==s.print)return '변경됨 · 재제출'}catch{return '파일 확인 필요'}
 if(!r||r.n<s.n)return '검토 대기'
 try{if(inspect(r.file)!==r.print)return '검토 기록 확인 필요'}catch{return '검토 기록 확인 필요'}
 return r.result==='pass'?'검토 통과 기록':'수정 필요'
}
function card(all,key){
 const xs=all.filter(e=>e.id===key),o=xs[0],end=xs.at(-1)
 const a=latest(xs,'assign')||o, sub=latest(xs,'submit')
 const answer=latest(xs,'feedback')
 return {id:key,title:o.title,due:o.due,owner:a.owner,stage:state(xs),last:end.at,file:sub?.file||'',note:answer?.note||'',next:end.note||'',events:xs.length}
}
function list(all){
 return [...new Set(all.map(e=>e.id))].map(k=>card(all,k)).sort((a,b)=>Number(a.stage==='검토 통과 기록')-Number(b.stage==='검토 통과 기록')||a.due.localeCompare(b.due))
}
function view(all,html){
 const rows=list(all)
 console.table(rows.map(({id,stage,due,owner,title})=>({id,stage,due,owner,title})))
 if(!html)return
 const body=rows.map(r=>'<section><b>'+esc(r.stage)+' · '+esc(r.id)+'</b><h2>'+esc(r.title)+'</h2><p>'+esc(r.due)+'　/　'+esc(r.owner)+'</p><p>결과　'+esc(r.file||'아직 없음')+'</p><p>최근 피드백　'+esc(r.note||'아직 없음')+'</p><details><summary>기록 '+r.events+'건</summary>'+all.filter(e=>e.id===r.id).map(e=>'<p>'+esc([e.at,e.kind,e.owner,e.file,e.result,e.note].filter(Boolean).join(' · '))+'</p>').join('')+'</details></section>').join('')
 const page='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>작업 진행판</title><style>body{font:16px/1.65 system-ui;word-break:keep-all;overflow-wrap:anywhere;margin:auto;padding:24px;max-width:800px;background:#f1f5f6;color:#132c35}section{background:white;border-radius:16px;padding:22px;margin:16px 0}b,summary{color:#00654f}p{margin:6px 0}h2{margin:4px 0}summary{cursor:pointer}</style><h1>작업 진행판</h1><p>마감순 · 검토 기록은 사람이 입력합니다. 다시 확인하려면 node team.mjs board를 실행하세요.</p>'+body+'</html>'
 const name=plain(home+'/board-'+Date.now()+'.html')
 fs.writeFileSync(name,page,{flag:'wx'});console.log(name)
}
function run(){
 need(Number(process.versions.node.split('.')[0])>=22,'Node.js 22 이상이 필요합니다.')
 if(cmd==='doctor'){
  for(const name of ['AGENTS.md','CLAUDE.md','MAP.md','INSTALL.md','GUIDE.md','START.md','REVIEW.md','SYSTEM.md','FIELDS.md','OPERATE.md','STATE-TEMPLATE.md','demo.html','README.md'])need(fs.statSync(plain(name)).size>0,name+' 확인 필요')
  need(fs.readFileSync('.gitignore','utf8').split(/\r?\n/).includes('work/'),'작업 폴더 제외 규칙 확인 필요')
  console.log('기본 문서와 예시 확인 완료')
  for(const item of ['git','claude','codex']){
   try{const tool=process.platform==='win32'?'where.exe':'which';execFileSync(tool,[item],{stdio:'ignore'});console.log(item,'실행 경로 발견')}
   catch{console.log(item,'경로 미확인')}
  }
  console.log('로그인과 유료 사용 가능 여부는 검사하지 않습니다.');return
 }
 const all=events()
 if(cmd==='status'){view(all,false);return}
 if(cmd==='board'){fs.mkdirSync(plain(home),{recursive:true});view(all,true);return}
 need(/^[a-z][a-z0-9-]{0,31}$/.test(id||''),'작업 번호는 영문 소문자로 시작하는 1~32자입니다.')
 const xs=all.filter(e=>e.id===id),n=(all.at(-1)?.n||0)+1
 if(cmd==='show'){need(xs.length,'해당 작업이 없습니다.');console.log(card(all,id),xs);return}
 need(args.every(x=>x.trim()&&x.length<=800&&!/[\r\n]/.test(x)),'한 줄로 적으세요. 빈 값은 쓸 수 없습니다.')
 const row={n,id,kind:cmd,at:new Date().toISOString()}
 if(cmd==='add'){
  need(!xs.length&&args.length===3,'새 작업 번호, 담당, 마감일, 제목이 필요합니다.')
  const [owner,due,title]=args
  need(/^\d{4}-\d\d-\d\d$/.test(due)&&Number.isFinite(Date.parse(due))&&new Date(due).toISOString().startsWith(due),'날짜는 YYYY-MM-DD 형식입니다.')
  Object.assign(row,{owner,due,title})
 }else{
  need(xs.length,'먼저 add로 작업을 만드세요.')
  if(cmd==='assign'){need(args.length===1,'담당 한 명을 적으세요.');row.owner=args[0]}
  else if(['feedback','resume'].includes(cmd)){need(args.length===1,'기준 또는 다음 작업을 적으세요.');row.note=args[0]}
  else if(cmd==='submit'){
   const [file]=args
   need(args.length===1&&/^result-v[1-9]\d*\.[a-z0-9]+$/.test(file),'결과 파일명 예시 result-v1.html')
   need(!all.some(e=>e.kind==='submit'&&e.file.split('.')[0]===file.split('.')[0]),'이미 제출한 번호입니다. 새 버전 번호로 결과와 검토 파일을 만드세요.')
   Object.assign(row,{file,print:receipt(file)})
  }else if(cmd==='review'){
   const [result,file,note]=args,s=latest(xs,'submit')
   need(state(xs)==='검토 대기','현재 판을 제출한 뒤 검토하세요.')
   need(args.length===3&&['pass','fix'].includes(result)&&file==='review-'+s.file.split('.')[0].slice(7)+'.md','pass 또는 fix, 판과 같은 review-v번호.md, 확인 근거가 필요합니다.')
   need(!all.some(e=>e.kind==='review'&&e.file===file),'이미 쓴 검토 기록입니다. 새 판을 제출하세요.')
   Object.assign(row,{result,file,note,print:inspect(file)})
  }else throw Error('OPERATE.md의 명령을 확인하세요.')
 }
 fs.mkdirSync(plain(home),{recursive:true})
 fs.writeFileSync(plain(home+'/'+String(n).padStart(8,'0')+'.json'),JSON.stringify(row,null,2)+'\n',{flag:'wx'})
 view(events(),false)
}
try{run()}catch(e){console.error('확인 필요 ·',e.message);process.exitCode=1}
