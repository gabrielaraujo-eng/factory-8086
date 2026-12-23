export function tickProgression(state){
  const p=state.progression;
  if(!p||p.completed)return;
  p.producedTotal=Math.max(p.producedTotal||0,state.metrics?.producedParts||0);
  p.progress=Math.min(p.target,p.producedTotal);
  if(p.progress>=p.target){p.completed=true;state.money+=p.reward;state.economy.revenue+=p.reward;state.economy.history.push({date:state.date,type:'income',amount:p.reward,note:'Missão concluída: '+p.mission});}
}
