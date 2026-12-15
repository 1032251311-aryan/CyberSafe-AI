const generateBtn=document.getElementById("generateBtn");
const downloadBtn=document.getElementById("downloadBtn");
const topicSelect=document.getElementById("topic");
const audienceSelect=document.getElementById("audience");
const customText=document.getElementById("customText");
const poster=document.getElementById("poster");
const posterTitle=document.getElementById("posterTitle");
const posterSubtitle=document.getElementById("posterSubtitle");
const posterTips=document.getElementById("posterTips");
const posterTopic=document.getElementById("posterTopic");
const posterIcon=document.getElementById("posterIcon");

const topicDetails={
  phishing:{label:"PHISHING AWARENESS",icon:"◈",title:"PHISHING"},
  password:{label:"PASSWORD SECURITY",icon:"▣",title:"PASSWORD"},
  malware:{label:"MALWARE PROTECTION",icon:"✹",title:"MALWARE"},
  banking:{label:"BANKING SAFETY",icon:"◇",title:"BANKING"},
  privacy:{label:"DATA PRIVACY",icon:"◉",title:"PRIVACY"},
  social:{label:"SOCIAL ENGINEERING",icon:"✧",title:"SOCIAL"}
};
function applyTopicTheme(){
  const topic=topicSelect.value;
  poster.className="poster theme-"+topic;
  posterTopic.textContent=topicDetails[topic].label;
  posterIcon.textContent=topicDetails[topic].icon;
}
topicSelect.addEventListener("change",applyTopicTheme);
applyTopicTheme();

generateBtn.addEventListener("click",async()=>{
  generateBtn.disabled=true;
  generateBtn.textContent="Generating your poster…";
  try{
    const response=await fetch("https://cybersafe-ai-bfsc.onrender.com/api/generate",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({topic:topicSelect.value,audience:audienceSelect.value,customText:customText.value.trim()})
    });
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"Unable to generate poster content.");
    if(!data.title||!data.subtitle||!Array.isArray(data.tips)||data.tips.length!==4)throw new Error("The AI returned an unexpected poster format.");
    posterTitle.textContent=data.title;
    posterSubtitle.textContent=data.subtitle;
    posterTips.replaceChildren(...data.tips.map(tip=>{const li=document.createElement("li");li.textContent=tip;return li;}));
    poster.dataset.audience=audienceSelect.value;
  }catch(error){
    console.error("Poster generation error:",error);
    alert(error.message+"\n\nMake sure the backend server is running.");
  }finally{
    generateBtn.disabled=false;
    generateBtn.innerHTML="<span>✦</span> Generate with AI";
  }
});

downloadBtn.addEventListener("click",()=>{
  const canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d");
  canvas.width=1080;canvas.height=1440;
  const themes={
    phishing:["#10243d","#071426","#60d8cf","#9dece4"],
    password:["#211c42","#0d1028","#b5a1ff","#d4c9ff"],
    malware:["#3b201f","#160f19","#ff987e","#ffc0ae"],
    banking:["#382b18","#151b25","#f4c66e","#ffe0a0"],
    privacy:["#142d4b","#091629","#78baff","#b4d9ff"],
    social:["#382039","#171324","#f59bd0","#ffc6e8"]
  };
  const [top,bottom,accent,light]=themes[topicSelect.value];
  const gradient=ctx.createLinearGradient(0,0,1080,1440);
  gradient.addColorStop(0,top);gradient.addColorStop(1,bottom);
  ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1440);
  ctx.strokeStyle=accent;ctx.lineWidth=12;ctx.strokeRect(24,24,1032,1392);
  ctx.strokeStyle=accent+"66";ctx.lineWidth=2;ctx.strokeRect(42,42,996,1356);
  ctx.textAlign="left";ctx.fillStyle=light;ctx.font="bold 27px Arial";
  ctx.fillText(topicDetails[topicSelect.value].icon+"  CYBERSAFE AWARENESS",90,125);
  ctx.fillStyle=accent;ctx.font="bold 22px Arial";ctx.fillText(topicDetails[topicSelect.value].label,90,330);
  ctx.fillStyle="#ffffff";ctx.font="bold 68px Arial";
  let y=430; y=wrapCanvas(ctx,posterTitle.textContent,90,y,900,82);
  ctx.fillStyle="#dce8f5";ctx.font="32px Arial";y=wrapCanvas(ctx,posterSubtitle.textContent,90,y+38,890,48);
  const tips=[...posterTips.querySelectorAll("li")].map(li=>li.textContent);
  ctx.fillStyle=light;ctx.font="bold 28px Arial";ctx.fillText("FOUR WAYS TO STAY SAFE",90,Math.max(790,y+90));
  ctx.fillStyle="#ffffff";ctx.font="27px Arial";
  let tipY=Math.max(870,y+160);
  tips.forEach(tip=>{tipY=wrapCanvas(ctx,"↗  "+tip,100,tipY,860,42)+25;});
  ctx.fillStyle=light;ctx.font="bold 26px Arial";ctx.fillText("THINK SMART. STAY SAFE.",90,1330);
  ctx.textAlign="right";ctx.font="bold 18px Arial";ctx.fillText("CYBERSAFE AI",990,1330);
  const link=document.createElement("a");link.download="CyberSafe-Awareness-Poster.png";link.href=canvas.toDataURL("image/png");link.click();
});
function wrapCanvas(ctx,text,x,y,maxWidth,lineHeight){
  const words=text.split(/\s+/);let line="";
  for(const word of words){
    const test=line?line+" "+word:word;
    if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;}
    else line=test;
  }
  if(line)ctx.fillText(line,x,y);
  return y+lineHeight;
}
