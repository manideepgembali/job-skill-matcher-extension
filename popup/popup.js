
document.getElementById("analyzeBtn").addEventListener("click", async ()=>{
 let [tab]=await chrome.tabs.query({active:true,currentWindow:true});
 chrome.tabs.sendMessage(tab.id,{action:"GET_JOB_DESC"},(res)=>{
  if(!res||!res.jobText){alert("No job description found!");return;}
  chrome.storage.local.get(["userSkills"],data=>{
    if(!data.userSkills){alert("Add skills in Options");return;}
    let r=matchSkills(data.userSkills,res.jobText);
    document.getElementById("result").style.display="block";
    document.getElementById("score").innerText=r.score+"% Match";
    document.getElementById("progress").style.width=r.score+"%";
    let m=document.getElementById("matched");
    let ms=document.getElementById("missing");
    m.innerHTML=""; ms.innerHTML="";
    r.matched.slice(0,10).forEach(s=>m.innerHTML+=`<li>${s}</li>`);
    r.missing.slice(0,10).forEach(s=>ms.innerHTML+=`<li>${s}</li>`);
    window.summary=r;
  });
 });
});
document.getElementById("copyBtn").addEventListener("click",()=>{
 let t=`Match Score:${window.summary.score}%
Matched:${window.summary.matched.join(",")}
Missing:${window.summary.missing.join(",")}`;
 navigator.clipboard.writeText(t);
 alert("Copied!");
});
