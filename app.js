(function () {
  "use strict";
  var stage=document.getElementById("stage"), back=document.getElementById("back"),
      progress=document.getElementById("progress"), label=document.getElementById("step-label"),
      music=document.getElementById("music");
  var names=["The gift","The letter","The clock","The wishes","The surprise"];
  var state={stage:0,letter:false,opened:[]}, busy=false, clockTimer, heartStop;
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Object.keys(GIFT.colors).forEach(function(key){
    var names={burgundy:"--burgundy",wine:"--wine",cherry:"--cherry",gold:"--gold",pink:"--pink",ivory:"--ivory"};
    if(names[key]) document.documentElement.style.setProperty(names[key],GIFT.colors[key]);
  });
  function escapeText(s) { return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function copy(key) {
    var name=GIFT.name.charAt(0)+GIFT.name.slice(1).toLowerCase();
    return escapeText(GIFT.copy[key].replace(/\{name\}/g,name).replace(/\{NAME\}/g,GIFT.name).replace(/\{year\}/g,GIFT.year));
  }
  function save() { try { sessionStorage.setItem("salsabil-2027",JSON.stringify(state)); } catch(e) {} }
  function load() {
    try {
      var s=JSON.parse(sessionStorage.getItem("salsabil-2027"));
      if(s && Number.isInteger(s.stage) && s.stage>=0 && s.stage<5) {
        state={stage:s.stage,letter:!!s.letter,opened:Array.isArray(s.opened)?s.opened.filter(function(n){return Number.isInteger(n)&&n>=0&&n<12;}):[]};
      }
    } catch(e) {}
  }
  function button(text,id) { return '<button type="button" class="primary" id="'+id+'">'+text+' <span class="arrow" aria-hidden="true">→</span></button>'; }
  function eyebrow(s) { return '<p class="eyebrow">'+s+'</p>'; }
  function paragraphs(items) { return items.map(function(t){return '<p>'+escapeText(t)+'</p>';}).join(""); }
  function letterParagraphs(items) {
    return items.map(function(t,i){
      if(/^[A-Za-z]/.test(t)) {
        var text=escapeText(t);
        if(i===items.length-2) text='<strong>'+text+'</strong>';
        return '<p class="letter-english" lang="en" dir="ltr">'+text+'</p>';
      }
      return '<p>'+escapeText(t)+'</p>';
    }).join("");
  }
  function footer() {
    progress.innerHTML=names.map(function(n,i){return '<i class="'+(i===state.stage?'active':i<state.stage?'done':'')+'" aria-hidden="true"></i>';}).join("");
    label.textContent="0"+(state.stage+1)+" / 05 · "+names[state.stage];
    back.hidden=state.stage===0;
  }
  function go(n,record) {
    if(n<0||n>4) return;
    state.stage=n; busy=false; save();
    if(record!==false) { try { history.pushState({giftStage:n,giftDepth:((history.state&&history.state.giftDepth)||0)+1},"","#stage-"+(n+1)); } catch(e) {} }
    render(); window.scrollTo(0,0); stage.focus({preventScroll:true});
  }
  function burst(x,y,count) {
    if(reduced) return;
    for(var i=0;i<(count||22);i++) {
      var el=document.createElement("i"), a=Math.random()*Math.PI*2, r=25+Math.random()*100;
      el.className="burst"; el.style.left=x+"px"; el.style.top=y+"px";
      el.style.setProperty("--dx",Math.cos(a)*r+"px"); el.style.setProperty("--dy",Math.sin(a)*r+"px");
      document.body.appendChild(el); setTimeout(function(node){node.remove();},900,el);
    }
  }
  function centerBurst(n) { burst(innerWidth/2,innerHeight*.42,n); }
  function render() {
    clearInterval(clockTimer);
    if(heartStop) { heartStop(); heartStop=null; }
    if(window.GiftAtmosphereMode) window.GiftAtmosphereMode(state.stage===4);
    footer();
    if(state.stage===0) gift();
    if(state.stage===1) letter();
    if(state.stage===2) clock();
    if(state.stage===3) wishes();
    if(state.stage===4) finale();
  }
  function gift() {
    stage.innerHTML='<section class="scene gift-scene">'+eyebrow(copy("giftEyebrow"))+
      '<h1>'+escapeText(GIFT.name)+'</h1><p class="recipient-ar arabic" lang="ar" dir="rtl">'+escapeText(GIFT.arabicName)+'</p><div class="gift-art">'+GiftArt.box()+'</div>'+
      '<div class="gift-copy"><p class="subtitle">'+copy("giftSubtitle")+'</p>'+
      '<p class="welcome">'+copy("welcome")+' <span aria-hidden="true">❤️</span></p></div>'+
      button(copy("openGift"),"open-gift")+'</section>';
    document.getElementById("open-gift").onclick=function(){
      if(busy) return; busy=true; this.disabled=true;
      var art=stage.querySelector(".gift-art"); art.classList.add("shaking");
      GiftAudio.effect("gift");
      setTimeout(function(){art.classList.add("opening");centerBurst(45);},reduced?0:480);
      setTimeout(function(){if(state.stage===0&&busy) go(1);},reduced?100:1450);
    };
  }
  function letter() {
    stage.innerHTML='<section class="scene">'+eyebrow(copy("letterEyebrow"))+
      '<h2>'+copy("dear")+'</h2><div id="letter-content"></div></section>';
    var content=document.getElementById("letter-content");
    function showPaper() {
      content.innerHTML='<article class="paper arabic" lang="ar" dir="rtl">'+letterParagraphs(GIFT.letter)+'</article>'+button(copy("discover"),"discover");
      document.getElementById("discover").onclick=function(){GiftAudio.effect("card");go(2);};
    }
    if(state.letter) { showPaper(); return; }
    content.innerHTML='<div class="envelope-wrap"><div class="letter-peek" aria-hidden="true">✧</div><button class="envelope" type="button" aria-label="Open the letter">'+GiftArt.envelope()+'</button></div><p class="muted">'+copy("envelopeHint")+'</p>';
    content.querySelector("button").onclick=function(){
      if(busy) return; busy=true; this.classList.add("open"); this.parentElement.classList.add("revealing"); this.disabled=true; GiftAudio.effect("letter");
      setTimeout(function(){if(state.stage!==1||!busy)return;state.letter=true;busy=false;save();showPaper();},reduced?50:850);
    };
  }
  function clock() {
    stage.innerHTML='<section class="scene">'+eyebrow(copy("clockEyebrow"))+
      '<h2>'+copy("clockTitle")+'</h2><p class="subtitle">'+copy("clockDate")+'</p>'+
      '<div class="clock-face">'+GiftArt.clock()+'</div><div id="clock-status"></div>'+
      button(copy("makeWish"),"make-wish")+'</section>';
    var celebrated=false, firstTick=true;
    function tick() {
      var now=Date.now(), local=new Date(now+3600000), sec=local.getUTCSeconds(), min=local.getUTCMinutes(), hour=local.getUTCHours();
      [["hour-hand",(hour%12)*30+min*.5],["minute-hand",min*6+sec*.1],["second-hand",sec*6]].forEach(function(pair){
        var el=document.getElementById(pair[0]); if(el) el.setAttribute("transform","rotate("+pair[1]+" 130 130)");
      });
      var remaining=Math.max(0,Math.ceil((Date.parse(GIFT.target)-now)/1000)), status=document.getElementById("clock-status");
      if(!status) return;
      if(remaining===0) {
        if(!celebrated) {
          celebrated=true;
          status.innerHTML='<div class="celebration"><h2>'+copy("happyNewYear")+'</h2><p class="subtitle">'+copy("chapter")+'</p></div>';
          centerBurst(50); if(typeof window.GiftFireworks==="function") window.GiftFireworks();
          if(!firstTick) GiftAudio.effect("celebrate");
        }
      } else {
        var units=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60];
        if(!status.querySelector(".countdown")) status.innerHTML='<div class="countdown" aria-live="off">'+["Days","Hours","Minutes","Seconds"].map(function(u){return '<div class="count-unit"><b>00</b><small>'+u+'</small></div>';}).join("")+'</div>';
        status.querySelectorAll(".count-unit b").forEach(function(el,i){el.textContent=String(units[i]).padStart(2,"0");});
      }
      firstTick=false;
    }
    tick(); clockTimer=setInterval(tick,1000);
    document.getElementById("make-wish").onclick=function(){GiftAudio.effect("celebrate");go(3);};
  }
  function wishes() {
    var icons=["✧","♡","✿","☾","✦","❀","☼","◇","✧","❋","☆","✵"];
    stage.innerHTML='<section class="scene wishes-scene">'+eyebrow(copy("wishesEyebrow"))+
      '<h2>'+copy("wishesTitle")+'</h2><p class="subtitle">'+copy("wishesSubtitle")+'</p>'+
      '<div class="wishes-grid">'+GIFT.wishes.map(function(w,i){
        var open=state.opened.indexOf(i)!==-1;
        return '<button class="wish" type="button" data-index="'+i+'" aria-pressed="'+open+'" aria-label="'+escapeText(w[0]+(open?": "+w[1]:" wish"))+'"><span class="wish-inner">'+
          '<span class="wish-face" aria-hidden="true"><span class="symbol">'+icons[i]+'</span><span class="month">'+escapeText(w[0])+'</span></span>'+
          '<span class="wish-face wish-back" aria-hidden="true"><small>'+escapeText(w[0])+'</small><span class="arabic" lang="ar" dir="rtl">'+escapeText(w[1])+'</span></span></span></button>';
      }).join("")+'</div><p class="closing-line">'+copy("wishesClosing")+'</p>'+
      button(copy("last"),"last")+'</section>';
    stage.querySelectorAll(".wish").forEach(function(el){
      el.onclick=function(e){
        var i=Number(el.dataset.index), open=el.getAttribute("aria-pressed")!=="true";
        el.setAttribute("aria-pressed",String(open));
        el.setAttribute("aria-label",GIFT.wishes[i][0]+(open?": "+GIFT.wishes[i][1]:" wish"));
        state.opened=state.opened.filter(function(n){return n!==i;}); if(open)state.opened.push(i);
        save(); GiftAudio.effect("card");
        if(open){var r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,15);}
      };
    });
    document.getElementById("last").onclick=function(){GiftAudio.effect("celebrate");go(4);};
  }
  function finale() {
    stage.innerHTML='<section class="scene final-scene"><canvas class="heart-canvas" aria-label="Glowing three-dimensional heart made of pink particles" role="img"></canvas>'+
      '<h2>'+copy("finalTitle")+'</h2><p class="final-name">'+escapeText(GIFT.name)+' ❤️</p>'+
      '<p class="subtitle">'+copy("finalSubtitle")+'</p>'+
      '<article class="final-message"><div class="arabic" lang="ar" dir="rtl">'+paragraphs(GIFT.final)+'</div>'+
      '<p class="final-signoff">'+copy("finalSignoff")+'<br>'+copy("withLove")+'</p></article>'+
      '<div class="actions"><button class="secondary" id="replay" type="button">REPLAY YOUR GIFT</button>'+
      '<button class="secondary" id="final-music" type="button"></button></div></section>';
    heartStop=drawHeart(stage.querySelector(".heart-canvas"));
    document.getElementById("replay").onclick=function(){
      state.letter=false;state.opened=[]; go(0);
    };
    document.getElementById("final-music").onclick=toggleMusic; updateMusic();
  }
  function updateMusic() {
    var on=GiftAudio.isPlaying();
    music.setAttribute("aria-pressed",String(on));
    music.querySelector(".music-label").textContent=on?"Music on":"Music off";
    var f=document.getElementById("final-music"); if(f)f.textContent=on?"PAUSE THE MUSIC":"PLAY THE MUSIC";
  }
  function toggleMusic(){GiftAudio.toggle();updateMusic();}
  music.onclick=toggleMusic;
  window.addEventListener("giftmusicchange",updateMusic);
  back.onclick=function(){
    if(history.state&&history.state.giftDepth>0) history.back();
    else {
      go(state.stage-1,false);
      try { history.replaceState({giftStage:state.stage,giftDepth:0},"","#stage-"+(state.stage+1)); } catch(e) {}
    }
  };
  window.addEventListener("popstate",function(e){
    var n=e.state&&Number.isInteger(e.state.giftStage)?e.state.giftStage:0;go(n,false);
  });
  load();
  try { history.replaceState({giftStage:state.stage,giftDepth:0},"",state.stage?"#stage-"+(state.stage+1):location.pathname+location.search); } catch(e) {}
  render(); updateMusic();
})();
