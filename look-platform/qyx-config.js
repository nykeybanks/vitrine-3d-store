import { buildProducts } from '../data.js';
const catalog = buildProducts();
const item = sku => catalog.find(product => product.sku === sku);
const selections = [
  ['transit','The transit edit','VIS-056',['VIS-001','VIS-007','VIS-019']],
  ['tailored','Tailored movement','VIS-057',['VIS-009','VIS-012','VIS-025']],
  ['track','Track / travel','VIS-058',['VIS-018','VIS-016','VIS-027']],
  ['utility','Utility layers','VIS-059',['VIS-003','VIS-005','VIS-028']],
  ['weekend','Weekend pace','VIS-060',['VIS-015','VIS-092','VIS-024']],
  ['expedition','Expedition edit','VIS-061',['VIS-054','VIS-007','VIS-021']],
  ['bomber','After hours','VIS-063',['VIS-006','VIS-008','VIS-030']],
  ['canyon','Canyon route','VIS-064',['VIS-054','VIS-005','VIS-029']]
];
export const qyxConfig = {
  brand:'QYX', title:'The Look Platform', eyebrow:'QYXSTORE / MONOCHROME CANYON', mode:'orbit', storageKey:'qyx-look-platform:v1',
  disclaimer:'Suggested combinations · Pairings not verified against model imagery · Demo only',
  looks:selections.map(([id,title,hero,skus])=>({id,title,image:item(hero).image,collection:'QYXWEAR / QYXGEAR',description:'A suggested QYX combination. Images are editorial references; included pieces are not verified as the exact outfit shown.',products:skus.map((sku,i)=>{const p=item(sku);return{id:p.id,title:p.title,image:p.image,subtitle:`${p.color} · ${sku}`,hotspot:{x:50,y:25+i*26}};})}))
};
