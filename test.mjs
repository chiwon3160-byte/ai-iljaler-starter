// Run in a new temporary workspace. No external AI call or network access.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
const root=path.dirname(fileURLToPath(import.meta.url))
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'AI 일잘러 시험-'))
for(const f of fs.readdirSync(root))if(/\.(mjs|md|html)$/.test(f)||f==='.gitignore')fs.copyFileSync(path.join(root,f),path.join(tmp,f))
process.chdir(tmp)
const run=(ok,...args)=>{
 const r=spawnSync(process.execPath,['team.mjs',...args],{encoding:'utf8'})
 assert.equal(r.status,ok?0:1,args.join(' ')+' '+r.stderr)
 return r.stdout+r.stderr
}
const add=(name,data)=>fs.writeFileSync('work/'+name,data)
run(true,'doctor')
run(true,'status')
run(true,'add','topic','총괄','2027-01-01','주제 전환')
run(false,'add','topic','담당','2027-01-01','중복')
run(false,'review','topic','pass','review-v1.md','아직 미제출')
run(false,'submit','topic','result-v1.html')
add('BRIEF.md','주제에 따라 첫 장면이 바뀐다.')
add('SOURCES.md','동봉 가상 예시만 사용')
add('result-v1.html','<p>시안</p>')
run(true,'submit','topic','result-v1.html')
add('review-v1.md','\uFEFF \r\n\t')
run(false,'review','topic','pass','review-v1.md','공백')
add('review-v1.md','버튼이 없음')
run(true,'review','topic','fix','review-v1.md','버튼이 없음')
run(true,'feedback','topic','<b>세 버튼을 모두 확인</b>')
add('result-v2.html',fs.readFileSync('demo.html'))
run(true,'submit','topic','result-v2.html')
add('review-v2.md','가상 검토 기록')
run(true,'review','topic','pass','review-v2.md','검토 기록 입력 예시')
run(false,'submit','topic','result-v2.html')
run(true,'add','next','다음','2027-01-02','다음 업무')
add('result-v2.txt','중복')
run(false,'submit','next','result-v2.txt')
assert.match(run(true,'show','topic'),/검토 통과 기록/)
run(true,'board')
const board=fs.readdirSync('work/team').find(s=>s.endsWith('.html'))
assert(fs.readFileSync('work/team/'+board,'utf8').includes('&lt;b&gt;'))
add('BRIEF.md','D02로 기준을 바꿈')
assert.match(run(true,'show','topic'),/변경됨/)
console.log('시험 통과 · 정상과 실패, 피드백, 빈 검토, 판 번호 중복, 기준 변경, 진행판 확인')
console.log('임시 예시 폴더',tmp)
