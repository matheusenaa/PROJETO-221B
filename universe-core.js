/* Universo 221B: coleções virtuais, independentes do cofre financeiro. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports,B=node?require('./battle-core'):root.BattleCore;
const rewards=[
{id:'lupa',name:'Lupa de Holmes',rarity:'Comum',chapter:0,desc:'A primeira ferramenta do investigador.'},
{id:'mandado',name:'Mandado de investigação',rarity:'Comum',chapter:1,desc:'O arquivo oficial de Scotland Yard.'},
{id:'chave',name:'Chave de Baker Street',rarity:'Raro',chapter:2,desc:'A chave das evidências recuperadas.'},
{id:'relogio',name:'Relógio de Watson',rarity:'Épico',chapter:3,desc:'Cada minuto conta na investigação.'},
{id:'chapeu',name:'Chapéu do mestre',rarity:'Épico',chapter:4,desc:'Símbolo da persistência do detetive.'},
{id:'trofeu',name:'Troféu 221B',rarity:'Lendário',chapter:5,desc:'O caso dos dez mil foi resolvido.'}];
const shop=[{id:'lampada',name:'Luminária de banqueiro',cost:60,rarity:'Comum',desc:'Luz esmeralda para a estante.'},{id:'globo',name:'Globo vitoriano',cost:140,rarity:'Raro',desc:'O mundo ao alcance do investigador.'},{id:'violino',name:'Violino de Holmes',cost:260,rarity:'Épico',desc:'Uma pausa musical entre os casos.'},{id:'maquina',name:'Máquina de escrever',cost:500,rarity:'Lendário',desc:'Para registrar as crônicas de Baker Street.'}];
const wardrobe=[{id:'agent-cap',name:'Boné de detetive',cost:45},{id:'agent-watch',name:'Relógio de bolso',cost:85},{id:'agent-pin',name:'Insígnia de latão',cost:120}];
const all=[...rewards,...shop],catalog=[...shop,...wardrobe];
function unique(v,valid){return Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&valid.has(x)))]:[];}
function normalize(input){const p=input&&typeof input==='object'?input:{};return {purchases:unique(p.purchases,new Set(catalog.map(x=>x.id))),hidden:unique(p.hidden,new Set(all.map(x=>x.id))),opened:unique(p.opened,new Set(rewards.map(x=>x.id)))};}
function view(entries,prefs){const p=normalize(prefs),b=B.battle(entries);let balance=b.coins;const owned=[],suspended=[];for(const id of p.purchases){const item=catalog.find(x=>x.id===id);if(item.cost<=balance){owned.push(id);balance-=item.cost;}else suspended.push(id);}const items=all.map(item=>{const available=item.chapter!==undefined?b.total>=B.chapters[item.chapter].at:owned.includes(item.id);return {...item,available,equipped:available&&!p.hidden.includes(item.id),opened:p.opened.includes(item.id),pending:suspended.includes(item.id)};});return {earned:b.coins,spent:b.coins-balance,balance,items,owned,suspended,prefs:p};}
function toggle(entries,prefs,id){const v=view(entries,prefs),item=v.items.find(x=>x.id===id);if(!item?.available)throw Error('Item bloqueado.');return {...v.prefs,hidden:item.equipped?[...v.prefs.hidden,id]:v.prefs.hidden.filter(x=>x!==id)};}
function equip(entries,prefs,id){const v=view(entries,prefs),item=v.items.find(x=>x.id===id);if(!item?.available)throw Error('Item bloqueado.');return {...v.prefs,hidden:v.prefs.hidden.filter(x=>x!==id)};}
function buy(entries,prefs,id){const v=view(entries,prefs),item=catalog.find(x=>x.id===id);if(!item)throw Error('Item inexistente.');if(v.prefs.purchases.includes(id))throw Error('Item já registrado.');if(item.cost>v.balance)throw Error('Moedas virtuais insuficientes.');return {...v.prefs,purchases:[...v.prefs.purchases,id],hidden:v.prefs.hidden.filter(x=>x!==id)};}
function open(entries,prefs,id){const v=view(entries,prefs),item=v.items.find(x=>x.id===id);if(item?.chapter===undefined||!item.available)throw Error('Baú lacrado.');return {...v.prefs,opened:[...new Set([...v.prefs.opened,id])],hidden:v.prefs.hidden.filter(x=>x!==id)};}
const api={rewards,shop,wardrobe,normalize,view,toggle,equip,buy,open};if(node)module.exports=api;else root.UniverseCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
