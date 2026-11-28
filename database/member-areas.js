'use strict';
const crypto=require('node:crypto');
const clean=x=>typeof x==='string'?x.trim().replace(/\s+/g,' '):'';
const AREAS=Object.freeze(['Area 1','Area 2','Area 3']);
function validateArea(area){
 const name=clean(area);
 if(!AREAS.includes(name))throw new TypeError('Invalid Area');
 return name;
}
async function listAreas(){return [...AREAS]}
async function createArea(db,area,{operatorId,actorRole,now=new Date()}={}){
 const name=validateArea(area);
 if(!['admin','superadmin'].includes(actorRole)||!operatorId)throw new TypeError('Unauthorized area request');
 throw Object.assign(new Error('Area already exists'),{code:'AREA_EXISTS'});
}
module.exports={validateArea,listAreas,createArea};
