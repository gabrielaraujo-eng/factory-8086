import {CPU8086} from './cpu8086.js';
import {parseAssembly} from './parser.js';
function run(source){const cpu=new CPU8086();const parsed=parseAssembly(source);cpu.load(parsed.program,parsed.labels);cpu.run();return cpu;}
let cpu=run('MOV AX, 0x7FFF\nMOV BX, 0xFFFF\nCMP AX, BX\nJG BAD\nMOV CX, 1\nHLT\nBAD:\nMOV CX, 2\nHLT');
if(cpu.get('CX')!==2||!cpu.flags.OF)throw new Error('JG/OF não trataram overflow assinado corretamente');
cpu=run('MOV AX, 0x8000\nMOV BX, 1\nCMP AX, BX\nJL BAD\nMOV CX, 1\nHLT\nBAD:\nMOV CX, 2\nHLT');
if(cpu.get('CX')!==2||!cpu.flags.OF)throw new Error('JL/OF não trataram overflow assinado corretamente');
cpu=run('MOV AL, 20\nMOV BL, 13\nMUL BL\nHLT');
if(cpu.get('AX')!==260||cpu.get('DX')!==0)throw new Error('MUL de 8 bits não produziu AX corretamente');
cpu=run('MOV AX, 10\nMOV BL, 3\nDIV BL\nHLT');
if(cpu.get('AL')!==3||cpu.get('AH')!==1)throw new Error('DIV de 8 bits não produziu AL/AH corretamente');
console.log('OK: regressões críticas de CPU validadas.');
