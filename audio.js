// The supplied recording plays only after a tap. Effects are synthesized locally.
window.GiftAudio = (function () {
  var ctx, master, player, playing=false, request=0;
  function notify() {
    window.dispatchEvent(new Event("giftmusicchange"));
  }
  function initEffects() {
    if(!ctx) {
      var AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(!AudioContextClass) return false;
      ctx=new AudioContextClass();
      master=ctx.createGain();master.gain.value=.65;master.connect(ctx.destination);
    }
    if(ctx.state==="suspended") ctx.resume().catch(function(){});
    return true;
  }
  function tone(note,time,duration,volume) {
    var osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type="sine";osc.frequency.value=440*Math.pow(2,(note-69)/12);
    gain.gain.setValueAtTime(.0001,time);
    gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),time+.035);
    gain.gain.exponentialRampToValueAtTime(.0001,time+duration);
    osc.connect(gain);gain.connect(master);osc.start(time);osc.stop(time+duration+.03);
    osc.onended=function(){osc.disconnect();gain.disconnect();};
  }
  function toggle() {
    if(!GIFT.audio.enabled) return false;
    if(!player) {
      player=new Audio(GIFT.audio.track);
      player.loop=true;player.preload="none";
      player.volume=Math.max(0,Math.min(1,GIFT.audio.musicVolume));
      player.addEventListener("error",function(){playing=false;notify();});
      player.addEventListener("pause",function(){if(player.paused){playing=false;notify();}});
    }
    var current=++request;
    if(playing) {
      playing=false;player.pause();notify();
    } else {
      playing=true;
      var result=player.play();
      if(result && result.catch) result.catch(function(){
        if(current===request){playing=false;notify();}
      });
      notify();
    }
    return playing;
  }
  function effect(kind) {
    if(!GIFT.audio.enabled || !initEffects()) return;
    var notes=kind==="gift"?[60,67,72,76]:kind==="letter"?[64,67,72]:kind==="celebrate"?[60,64,67,72,79]:[72,76];
    notes.forEach(function(n,i){tone(n,ctx.currentTime+.015+i*.075,.55,GIFT.audio.effectsVolume*.7);});
  }
  return {toggle:toggle,effect:effect,isPlaying:function(){return playing;}};
})();
