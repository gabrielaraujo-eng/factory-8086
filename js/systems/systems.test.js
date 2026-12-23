import {tickProgression} from './progression.js';
import {tickManagement,getManagementModifiers,repairMachine} from './management.js';
const state={simulation:{running:true},calendar:{elapsed:0,day:1},maintenance:{lastDay:1,failures:0},machines:[{id:1,status:'Falha',wear:100}],contracts:[],employees:[{id:1,role:'operator',salary:180},{id:2,role:'mechanic',salary:240},{id:3,role:'electrician',salary:260},{id:4,role:'technician',salary:320}],inventory:{parts:0},economy:{history:[],expenses:0,revenue:0},progression:{target:2,progress:0,producedTotal:2,completed:false,reward:100,mission:'teste'},metrics:{producedParts:2},money:10000,research:{completed:['efficient-motors'],unlocked:[],available:[]},date:'01/01/1979'};
tickProgression(state);if(!state.progression.completed||state.progression.progress!==2)throw new Error('Progresso acumulado não concluiu a missão');
tickManagement(state);tickManagement(state);if(state.maintenance.failures!==1)throw new Error('Falha foi contada mais de uma vez');
const modifiers=getManagementModifiers(state);if(modifiers.productionSpeed<=1||modifiers.wearRate>=1||modifiers.generation<=1||modifiers.repairDiscount<=0)throw new Error('Funcionários ou pesquisa não produziram modificadores reais');
const before=state.money;const repaired=repairMachine(state,1);if(!repaired.ok||state.machines[0].status!=='Ociosa'||state.machines[0].wear!==0||state.money>=before)throw new Error('Reparo não alterou a máquina e a economia');
console.log('OK: progressão, falhas, modificadores e reparo validados.');
