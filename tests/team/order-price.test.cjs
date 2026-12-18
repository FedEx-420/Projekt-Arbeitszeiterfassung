const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('app-v800.js','utf8');
const state={customerRatesReady:true,rows:{orders:[],people:[{id:'b',role:'business'},{id:'m',business_id:'b',labor_type:'meister'}],
 customerRates:[{customer_id:'c',monteur:55,meister:80}],
 materials:['Kabel','KFZ-Pauschale','Monteurstunde'].map((name,i)=>({name,business_id:'b',unit_price:[1.005,10,60][i]}))}};
const block=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const ctx={state,isManager:()=>true,workerId:()=>'b',businessId:()=>'b',planningCustomers:()=>[{name:'Test',id:'c'}],
 escape:String,teamEnabled:()=>false,collectTeamPeriods:()=>[{employee_id:'b',executed_hours:2},{employee_id:'m',executed_hours:1}]};
require('node:vm').runInNewContext([
 block('  const n = value','  const lower ='),src.split('\n').find(l=>l.includes('const lower =')),
 block('  const LABOR_TYPES','  function hourlyName(value)'),
 block('  const HOURLY_MATERIAL_KEYS','  async function ensureHourlyMaterial'),
 block('  function customerLaborPrice','  function invoiceItemName'),
 block('  function pricePanel','  for (const type of [\'click\',\'input\',\'change\'])')
].join('\n'),Object.assign(ctx,{HOURLY_MATERIALS:['Monteurstunde','Meisterstunde']}));

const input={value:'Kabel'},row={dataset:{},querySelector:s=>s.includes('material')?input:{value:'1'}};
const form={elements:{customer:{value:'Test'},hours:{value:'2'}},querySelectorAll:()=>[row],
 querySelector:s=>s.includes('team')?null:{value:s.includes('extra')?'15,50':'19'}};
const price=()=>ctx.previewOrderPrice(form);
assert.match(price(),/150,55/);
input.value='KFZ-Pauschale';
assert.match(price(),/161,25/);
ctx.teamEnabled=()=>true;
assert.match(price(),/256,45/);
state.rows.customerRates[0].meister=0;
assert.match(price(),/161,25/);
input.value='unbekannt';
assert.throws(price,/Position fehlt/);
assert.equal(ctx.pricePanel({invoiced:true}),'');
ctx.isManager=()=>false;
assert.equal(ctx.pricePanel(),'');
assert.throws(price,/Kundenaufträge/);
console.log('PASS order preview');

ctx.isManager=()=>true;
input.value='Kabel';
const manual=form.querySelector;
assert.throws(()=>ctx.previewOrderPrice(form,null,340),/bereits eingetragen/);
form.querySelector=s=>s.includes('extra')?{value:''}:manual(s);
assert.match(ctx.previewOrderPrice(form,null,340),/136,15/);
input.value='KFZ-Pauschale';
assert.throws(()=>ctx.previewOrderPrice(form,null,340),/bereits eingetragen/);
