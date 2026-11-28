'use strict';
const assert=require('node:assert/strict');
const {validateArea,listAreas,createArea}=require('../database/member-areas');
(async()=>{
 const allowed=['Area 1','Area 2','Area 3'];
 for(const area of allowed)assert.equal(validateArea(area),area);
 for(const invalid of ['North','Area One','Area 4','',null,'<script>'])assert.throws(()=>validateArea(invalid),/Invalid Area/);
 assert.deepEqual(await listAreas(),allowed);
 await assert.rejects(createArea(null,'East',{actorRole:'admin',operatorId:'ADM-1'}),/Invalid Area/);
 await assert.rejects(createArea(null,'Area 1',{actorRole:'member',operatorId:'MEM-1'}),TypeError);
 await assert.rejects(createArea(null,'Area 1',{actorRole:'admin',operatorId:'ADM-1'}),e=>e.code==='AREA_EXISTS');
 console.log('PASS: fixed three areas, invalid area rejection and no new catalog entries');
})().catch(e=>{console.error(e);process.exitCode=1});
