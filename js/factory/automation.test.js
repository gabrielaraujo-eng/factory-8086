import {placeMachine,rotateMachine} from './building-system.js';
import {queueMaterial,tickLogistics} from './logistics-system.js';
import {tickMachineControllers} from './automation-system.js';
import {tickProduction} from './production-system.js';

const state={buildType:'conveyor',money:10000,machines:[],nextMachineId:1,inventory:{iron:2,copper:0,mechanical:0,electrical:0,parts:0},logistics:{items:[],pending:{},connections:[],nextId:1,transported:0,clock:0},simulation:{running:true,speed:1,elapsed:0},calendar:{day:1,month:1,year:1979,elapsed:0},energy:{capacity:100,generation:100},metrics:{producedParts:0},employees:[],research:{completed:[]}};
const belt=placeMachine(state,1,1);
if(!belt.ok)throw new Error('Não foi possível construir a esteira de integração');
state.selectedId=1;
const rotated=rotateMachine(state);
if(!rotated.ok||state.machines[0].direction!=='south')throw new Error('Rotação não alterou a direção da esteira');
for(let i=0;i<3;i++)rotateMachine(state);
if(state.machines[0].direction!=='east')throw new Error('A esteira não retornou para a direção leste');
state.buildType='lathe';
const placed=placeMachine(state,4,1);
if(!placed.ok)throw new Error('Não foi possível construir o torno de integração');
queueMaterial(state,'iron',2);
for(let i=0;i<30;i++){tickMachineControllers(state);tickLogistics(state,.5);}
const machine=state.machines[1];
if((machine.inputBuffer.iron||0)!==2)throw new Error('Material não percorreu a esteira até o buffer correto');
if(!machine.io||!machine.controller)throw new Error('I/O ou controlador individual não foi criado');
tickProduction(state,4);
if(machine.status!=='Operando'&&machine.status!=='Ociosa')throw new Error('Máquina não entrou no ciclo de produção');
if((machine.inputBuffer.iron||0)!==0)throw new Error('Produção não consumiu o buffer de entrada');
console.log('OK: automação individual, buffer, direção, transporte e produção integrados.');
