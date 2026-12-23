import {MACHINE_TYPES,GRID,footprint,canPlace,createInitialState} from './state.js';
const SAVE_KEY='factory8086-save-v4';
function isObject(value){return value&&typeof value==='object'&&!Array.isArray(value);}
export function validateSave(data){
  if(!isObject(data)||data.version!==4||!Array.isArray(data.machines)||!isObject(data.inventory)||!isObject(data.energy)||!isObject(data.economy))throw new Error('Arquivo de salvamento inválido.');
  const ids=new Set();
  for(const machine of data.machines){
    if(!isObject(machine)||!Number.isInteger(machine.id)||ids.has(machine.id)||!MACHINE_TYPES[machine.type])throw new Error('Máquina inválida no salvamento.');
    ids.add(machine.id);
    if(!Number.isInteger(machine.col)||!Number.isInteger(machine.row)||!Number.isInteger(machine.rotation)||!canPlace({...data,machines:data.machines.filter(item=>item!==machine)},machine.type,machine.col,machine.row,machine.rotation))throw new Error('Posição ou colisão inválida no salvamento.');
    if(machine.wear<0||machine.wear>100||machine.progress<0)throw new Error('Estado físico de máquina inválido.');
  }
  for(const value of Object.values(data.inventory))if(!Number.isFinite(value)||value<0)throw new Error('Inventário inválido no salvamento.');
  if(!Number.isFinite(data.money)||data.money<0||!Number.isFinite(data.energy.capacity)||data.energy.capacity<0)throw new Error('Economia ou energia inválida no salvamento.');
  return true;
}
function normalize(data){const base=createInitialState();const result={...base,...data,inventory:{...base.inventory,...data.inventory},energy:{...base.energy,...data.energy},economy:{...base.economy,...data.economy},logistics:{...base.logistics,...data.logistics},metrics:{producedParts:data.metrics?.producedParts||data.progression?.producedTotal||0},progression:{...base.progression,...data.progression}};result.nextMachineId=Math.max(result.nextMachineId,...result.machines.map(machine=>machine.id+1));return result;}
export function hasSave(){return Boolean(localStorage.getItem(SAVE_KEY));}
export function saveGame(state){localStorage.setItem(SAVE_KEY,JSON.stringify({...state,version:4,savedAt:new Date().toISOString()}));}
export function loadGame(){try{const data=JSON.parse(localStorage.getItem(SAVE_KEY));validateSave(data);return normalize(data);}catch{return null;}}
export function exportSave(state){const blob=new Blob([JSON.stringify({...state,version:4},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='factory-8086-save.json';a.click();URL.revokeObjectURL(url);}
export function importSaveFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);validateSave(data);resolve(normalize(data));}catch(error){reject(error);}};reader.onerror=()=>reject(new Error('Não foi possível ler o arquivo.'));reader.readAsText(file);});}
