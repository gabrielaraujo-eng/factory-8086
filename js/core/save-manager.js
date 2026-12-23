const SAVE_KEY='factory8086-save-v1';
export function hasSave(){return Boolean(localStorage.getItem(SAVE_KEY));}
export function saveGame(state){localStorage.setItem(SAVE_KEY,JSON.stringify({...state,savedAt:new Date().toISOString()}));}
export function loadGame(){try{const data=JSON.parse(localStorage.getItem(SAVE_KEY));if(!data||data.version!==1||!Array.isArray(data.machines))return null;return data;}catch{return null;}}
