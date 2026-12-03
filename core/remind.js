/* ★ BoduareLabs Core/remind — scadenze, overdue, ICS, notifiche. MIT 2026. */
(function(){
BL.due = (items, days=30) => { const t=BL.today(); const lim=new Date(); lim.setDate(lim.getDate()+days);
  return items.filter(x=>x.scadenza && x.scadenza>=t && x.scadenza<=lim.toISOString().slice(0,10)).sort((a,b)=>a.scadenza<b.scadenza?-1:1); };
BL.overdue = items => { const t=BL.today(); return items.filter(x=>x.scadenza && x.scadenza<t).sort((a,b)=>a.scadenza<b.scadenza?-1:1); };
BL.toICS = (items, title) => ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//BoduareLabs//"+(title||"app")+"//IT",...items.filter(x=>x.scadenza).map(x=>["BEGIN:VEVENT","UID:"+x.id+"@boduarelabs","DTSTAMP:"+BL.today().replace(/-/g,"")+"T000000","DTSTART:"+x.scadenza.replace(/-/g,""),"SUMMARY:"+String(x.titolo||x.nome||"?").replace(/\n/g," "),"END:VEVENT"]),"END:VCALENDAR"].join("\r\n");
BL.askNotify = () => { try{ if("Notification" in window && Notification.permission==="default") Notification.requestPermission(); }catch(e){} };
BL.notify = (title, body) => { try{ if("Notification" in window && Notification.permission==="granted") new Notification(title,{body}); }catch(e){} };
})();
