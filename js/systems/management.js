function log(state,type,amount,note){
  state.economy.history.push({date:state.date,type,amount,note});
  if(state.economy.history.length>40)state.economy.history.shift();
}
export function hireEmployee(state,role){
  const salaries={operator:180,mechanic:240,electrician:260,technician:320};
  if(!salaries[role]||state.money<500)return{ok:false,message:'Saldo insuficiente para contratar.'};
  state.money-=500;state.economy.expenses+=500;
  state.employees.push({id:state.employees.length+1,role,salary:salaries[role],efficiency:1});
  log(state,'expense',500,`Contratação: ${role}`);
  return{ok:true,message:`${role} contratado.`};
}
export function research(state,id){
  const costs={'efficient-motors':1500,'advanced-control':2200};
  if(!costs[id]||state.research.completed.includes(id)||state.money<costs[id])return{ok:false,message:'Pesquisa indisponível ou saldo insuficiente.'};
  state.money-=costs[id];state.economy.expenses+=costs[id];state.research.completed.push(id);state.research.unlocked.push(id);
  log(state,'expense',costs[id],`Pesquisa concluída: ${id}`);
  return{ok:true,message:`Pesquisa ${id} concluída.`};
}
export function tickManagement(state,dt){
  if(!state.simulation.running)return;
  const day=Math.floor(state.calendar.elapsed/60)+state.calendar.day;
  if(day!==state.maintenance.lastDay){
    state.maintenance.lastDay=day;
    const salaries=state.employees.reduce((n,e)=>n+e.salary,0);
    if(salaries){state.money-=salaries;state.economy.expenses+=salaries;log(state,'expense',salaries,'Folha salarial');}
    for(const contract of state.contracts.filter(c=>c.status==='active')){
      if(contract.deadline>0)contract.deadline--;else contract.status='late';
    }
  }
  for(const machine of state.machines)if(machine.status==='Falha')state.maintenance.failures++;
  for(const contract of state.contracts.filter(c=>c.status==='active')){
    const available=state.inventory[contract.product]||0;
    const need=contract.requested-contract.delivered;
    if(available<=0||need<=0)continue;
    const amount=Math.min(available,need);
    state.inventory[contract.product]-=amount;
    contract.delivered+=amount;
    if(contract.delivered>=contract.requested){
      contract.status='completed';state.money+=contract.reward;state.economy.revenue+=contract.reward;
      log(state,'income',contract.reward,`Contrato concluído: ${contract.name}`);
    }
  }
}
