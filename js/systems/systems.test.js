import {tickProgression} from './progression.js';
import {tickManagement} from './management.js';
const state={simulation:{running:true},calendar:{elapsed:0,day:1},maintenance:{lastDay:1,failures:0},machines:[{status:'Falha'}],contracts:[],employees:[],inventory:{parts:0},economy:{history:[],expenses:0,revenue:0},progression:{target:2,progress:0,producedTotal:2,completed:false,reward:100,mission:'teste'},metrics:{producedParts:2},money:0};
tickProgression(state);if(!state.progression.completed||state.progression.progress!==2)throw new Error('Progresso acumulado não concluiu a missão');
tickManagement(state);tickManagement(state);if(state.maintenance.failures!==1)throw new Error('Falha foi contada mais de uma vez');
console.log('OK: progresso acumulado e falhas únicas validados.');
