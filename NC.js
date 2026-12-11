/* NC.js · Kern für alle Türen · XI · IX · DA · NE · BEN · ROOM · U
   Regel: Ein Kern, viele Türen. Änderst du hier, ändert sich überall.
   Kein Loop-Zwang · Takt abschaltbar · HALT löscht nichts. */
(function (root) {
"use strict";

const PFAD = [81, 9, 3, 9, 81];
const P = [
  {k:"pq1",ax:"d",lab:"PQ1 Aufbau",min:0,max:2,step:.01,u:"",f:2},
  {k:"co2",ax:"e",lab:"CO2 · OPEN",min:0,max:1200,step:10,u:" ppm",f:0},
  {k:"licht",ax:"i",lab:"Licht PAR · EYE",min:0,max:2000,step:1,u:"",f:0},
  {k:"pq2",ax:"n",lab:"PQ2 Abbau",min:0,max:2,step:.01,u:"",f:2},
  {k:"o2",ax:"o",lab:"O2",min:0,max:30,step:1,u:" %",f:0},
  {k:"temp",ax:"r",lab:"Temp",min:0,max:45,step:1,u:" °C",f:0},
  {k:"pc",ax:"s",lab:"PC Wind · Wasser",min:0,max:100,step:1,u:" %",f:0},
  {k:"pq",ax:"u",lab:"PQ Böden · Pflanzen",min:0,max:100,step:1,u:" %",f:0},
  {k:"px",ax:"w",lab:"PX Person · Haus · Licht",min:0,max:100,step:1,u:" %",f:0}];
const WZ = {k:"wurzel",ax:"∛",lab:"Wurzel 9 = 3",min:0,max:100,step:1,u:" %",f:0};
const PX = P.concat([WZ]);
const ATEM = ["pq1","co2","licht","pq2","o2","temp"];
const UMW  = ["pc","pq","px"];
const GROUPS = [[...ATEM,"i"], UMW, ["wurzel"]];
const B0 = {pq1:1,pq2:1,co2:420,licht:650,o2:21,temp:24,pc:62,pq:58,px:44,wurzel:0,i:2};

function derive(s){
  const f = PFAD[s.i]/81;
  const assim = s.pq1*(s.licht/1000)*(s.co2/(400+s.co2))*(1+f*.3);
  const desim = s.pq2*(s.temp/25)*(s.o2/(15+s.o2))*(.8+f*.2);
  const net = assim-desim, harm = (s.pc+s.pq+s.px)/3;
  const H = Math.round(harm/100*81);
  const Bw = [...ATEM,...UMW].filter(k=>s[k]>0).length;
  const T = Math.max(0,Math.min(100,Math.round(100*(1-Math.abs(net)/Math.max(assim,desim,.001)))));
  const wert = Math.round(((H/81*.45+Bw/9*.25+T/100*.30)*70+(H*Bw*T/72900*100)*.30)*100)/100;
  return {assim,desim,net,rq:desim/Math.max(assim,.001),netpq:(s.pq1+s.pq2)/2*(1+net*.1),
    harm,lba:.4*s.pc+.4*s.pq+.2*s.px,good:s.pc>68&&s.pq>68&&s.px>68,H,Bw,T,vol:H*Bw*T,wert,
    werter:wert>=68?"grün":wert>=30?"gelb":"rot",
    bew:wert<30?"ABGESOFFEN":wert<48?"SAM OK":wert<68?"NOAH OK":wert<85?"ROOT JA":"ROOT JA SAM+NOAH"};
}
function solveLicht(s){
  const f = PFAD[s.i]/81, d = derive(s).desim;
  const k = s.pq1/1000*(s.co2/(400+s.co2))*(1+f*.3);
  if(!(k>0)) return {ok:false,licht:s.licht};
  const L = Math.round(d/k);
  return {ok:L>=1&&L<=2000, licht:Math.max(1,Math.min(2000,L))};
}
const same = (a,b,keys)=>keys.every(k=>a[k]===b[k]);
function checks(R,ja){
  const rows = [
    ["A1","81 bleibt 81 · kein 0 in den 6 Atem-Achsen",(s,d)=>[ATEM.every(k=>s[k]>0),"Achse = 0: "+ATEM.filter(k=>!(s[k]>0)).join(",")]],
    ["A2","81 bleibt 81 · kein 0 in PC, PQ, PX",(s,d)=>[UMW.every(k=>s[k]>0),"Achse = 0: "+UMW.filter(k=>!(s[k]>0)).join(",")]],
    ["A3","81 bleibt 81 · 1 ≤ H ≤ 81 und B = 9 Achsen",(s,d)=>[d.H>=1&&d.H<=81&&d.Bw===9,`H=${d.H}, B=${d.Bw}`]],
    ["B1","Gravitation · Aufbau = Abbau (|Netto| ≤ 0,01)",(s,d)=>[Math.abs(d.net)<=.01,"Netto "+d.net.toFixed(3)]],
    ["B2","Gravitation · Umwelt gut (PC, PQ, PX > 68)",(s,d)=>[d.good,`PC ${s.pc} · PQ ${s.pq} · PX ${s.px}`]],
    ["B3","Gravitation · Wurzel geschlossen (9 = 3)",(s,d)=>[s.wurzel>=100,"Wurzel "+s.wurzel+" %"]]];
  const res = rows.map(([id,txt,fn])=>({id,txt,r:["a","b","g"].map(r=>{
    const s=R[r],d=derive(s),[ok,why]=fn(s,d);
    return {ok,why:ok?"erfüllt":why};})}));
  const ct = ["Atem-Änderung nur mit JA","Umwelt-Änderung nur mit JA","Wurzel-Änderung nur mit JA"];
  GROUPS.forEach((g,n)=>{
    const ch = !same(R.a,R.b,g);
    res.push({id:"C"+(n+1),txt:"HALT löscht nichts · "+ct[n],
      r:[{ok:!ch||ja,why:!ch?"unverändert":ja?"geändert, JA gegeben":"geändert, JA fehlt"},
         {ok:true,why:"nur über das Verfahren veränderbar"},
         {ok:true,why:"nur über das Verfahren veränderbar"}]});
  });
  return res;
}
const clone = o=>JSON.parse(JSON.stringify(o));
function makeG(){const g={...B0,pc:88,pq:84,px:91,wurzel:100};g.licht=solveLicht(g).licht;return g;}

/* Der Kern als Objekt — jede Tür ruft ihn */
root.NC = {PFAD,P,PX,WZ,ATEM,UMW,GROUPS,B0,derive,solveLicht,checks,same,clone,makeG};
})(typeof window!=="undefined"?window:this);
