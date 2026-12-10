window.VET=window.VET||[];
window.vetAdd=function(subj,pref,oid,src,outline,list){
  var f=function(s){return String(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/§/g,"<br><br><b>Proč:</b> ").replace(/¶/g,"<br><b>Kontrast:</b> ").replace(/\|/g,"<br>");};
  var n=0,id=function(){n++;return pref+oid+"-"+("00"+n).slice(-3);};
  if(outline){window.VET.push({id:id(),o:oid,t:"B",q:"<b>Osnova ústní odpovědi:</b> "+f(src.replace(/^.*? \d+ – /,"")),a:outline.split("|").map(function(x){return "• "+f(x);}).join("<br>"),src:src,subj:subj,vet:true,upd:false,add:false});}
  list.forEach(function(c){
    if(c[0]==="C")window.VET.push({id:id(),o:oid,t:"C",q:f(c[1]),a:f(c[2]||""),src:src,subj:subj,vet:true,upd:false,add:false});
    else window.VET.push({id:id(),o:oid,t:"B",q:f(c[0]),a:f(c[1]),src:src,subj:subj,vet:true,upd:c[2]==="u",add:c[2]==="d"});
  });
};
window.internaAdd=function(oid,src,list){
  var f=function(s){return String(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/§/g,"<br><br><b>Proč:</b> ").replace(/¶/g,"<br><b>Kontrast:</b> ").replace(/\|/g,"<br>");};
  var n=0;
  list.forEach(function(c){n++;window.VET.push({id:"interna-o"+oid+"-"+("00"+n).slice(-3),o:oid,t:"B",q:f(c[0]),a:f(c[1]),src:src,subj:"interna",upd:c[2]==="u",add:c[2]==="d"});});
};
window.libAdd=function(subj,oid,src,list){
  var f=function(s){return String(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/§/g,"<br><br><b>Proč:</b> ").replace(/¶/g,"<br><b>Kontrast:</b> ").replace(/\|/g,"<br>");};
  var n=0;
  list.forEach(function(c){n++;window.VET.push({id:subj+"-o"+oid+"-"+("00"+n).slice(-3),o:oid,t:"B",q:f(c[0]),a:f(c[1]),src:src,subj:subj,upd:c[2]==="u",add:c[2]==="d"});});
};
