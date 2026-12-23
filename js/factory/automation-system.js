import {MACHINE_TYPES} from '../core/state.js';
import {CPU8086} from '../assembly/cpu8086.js';
import {IOController} from '../assembly/io-controller.js';
import {parseAssembly} from '../assembly/parser.js';

const DEFAULT_PROGRAM=`START:
 MOV AL, [SENSOR]
 CMP AL, 1
 JE ACTIVE
 MOV [MOTOR], 0
 MOV [CONVEYOR], 0
 HLT
ACTIVE:
 MOV [MOTOR], 1
 MOV [CONVEYOR], 1
 HLT`;
export const IO_OFFSETS={SENSOR:0,MOTOR:1,CONVEYOR:2,LAMP:3};
export function machineIO(machine){const base=0x1100+machine.id*0x10;return Object.fromEntries(Object.entries(IO_OFFSETS).map(([name,offset])=>[name,base+offset]));}
export function ensureMachineRuntime(machine){if(!machine.inputBuffer)machine.inputBuffer={};if(!machine.outputBuffer)machine.outputBuffer={};if(!machine.direction)machine.direction='east';if(!machine.io)machine.io=machineIO(machine);if(!machine.ioState)machine.ioState={sensor:0,motor:0,conveyor:0,lamp:0};if(!machine.controller)machine.controller={source:DEFAULT_PROGRAM,status:'pronto',steps:0};return machine;}
function read(machine,address){ensureMachineRuntime(machine);const entry=Object.entries(machine.io).find(([,value])=>value===address);if(!entry)throw new Error('Endereço de I/O inexistente.');return machine.ioState[entry[0].toLowerCase()]||0;}
function write(machine,address,value){ensureMachineRuntime(machine);const entry=Object.entries(machine.io).find(([,mapped])=>mapped===address);if(!entry||entry[0]==='SENSOR')throw new Error('Sensor individual é somente leitura.');machine.ioState[entry[0].toLowerCase()]=value&255;return value&255;}
function getCPU(machine){ensureMachineRuntime(machine);if(machine.controller.cpu)return machine.controller.cpu;const parsed=parseAssembly(machine.controller.source||DEFAULT_PROGRAM),cpu=new CPU8086();cpu.load(parsed.program,parsed.labels);machine.controller.cpu=cpu;return cpu;}
export function tickMachineControllers(state){if(!state.simulation.running)return;for(const machine of state.machines){ensureMachineRuntime(machine);machine.ioState.sensor=Object.values(machine.inputBuffer).some(value=>value>0)?1:0;const cpu=getCPU(machine);cpu.attachIO(new IOController(()=>state,{io:machine.io,read:address=>read(machine,address),write:(address,value)=>write(machine,address,value)}));try{const trace=cpu.run(64);machine.controller.steps=(machine.controller.steps||0)+trace.length;machine.controller.status='executando';if(cpu.halted){const parsed=parseAssembly(machine.controller.source||DEFAULT_PROGRAM);cpu.reset();cpu.load(parsed.program,parsed.labels);}}catch(error){machine.controller.status=`erro: ${error.message}`;machine.status='Falha';machine.failureRegistered=false;}}}
export function setMachineProgram(machine,source){ensureMachineRuntime(machine);const parsed=parseAssembly(source);machine.controller.source=source;machine.controller.cpu=undefined;machine.controller.status=`compilado: ${parsed.program.length} instruções`;return parsed;}
