// Exercise audio scheduling and canvas rendering without a browser.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
function run(file,s){vm.runInNewContext(fs.readFileSync(file,"utf8"),s,{filename:file});}
let tones=0;
class Param {
  constructor(){this.value=0;}
  setValueAtTime(){} exponentialRampToValueAtTime(){} cancelScheduledValues(){} setTargetAtTime(){}
}
class Node {
  constructor(){this.gain=new Param();this.frequency=new Param();}
  connect(){} disconnect(){} start(){} stop(){}
}
class AudioContext {
  constructor(){this.currentTime=0;this.state="running";this.destination=new Node();}
  createGain(){return new Node();}
  createOscillator(){tones++;return new Node();}
  resume(){return Promise.resolve();}
}
class Audio {
  constructor(src){this.src=src;this.paused=true;this.listeners={};}
  addEventListener(name,fn){this.listeners[name]=fn;}
  play(){this.paused=false;return Promise.resolve();}
  pause(){this.paused=true;if(this.listeners.pause)this.listeners.pause();}
}
const audio={AudioContext,Audio,Event:class {},dispatchEvent(){},
  GIFT:{audio:{enabled:true,track:"assets/background.m4a",musicVolume:.65,effectsVolume:.12}}};
audio.window=audio;run("audio.js",audio);
assert.equal(audio.GiftAudio.isPlaying(),false);
assert.equal(audio.GiftAudio.toggle(),true);
const before=tones;
for(const kind of ["gift","letter","card","celebrate"])audio.GiftAudio.effect(kind);
assert.ok(tones>before);assert.equal(audio.GiftAudio.toggle(),false);

function testCanvas(width,height,reduced) {
  let draws=0,id=0;const frames=new Map(),listeners={};
  const context={
    setTransform(){},clearRect(){},beginPath(){},arc(){},fill(){},fillRect(){},
    drawImage(){draws++;},createRadialGradient(){return {addColorStop(){}};}
  };
  function canvas(){return {width:0,height:0,getContext(){return context;},
    getBoundingClientRect(){return {width:320,height:220};}};}
  const s={innerWidth:width,innerHeight:height,devicePixelRatio:2,
    matchMedia(){return {matches:reduced};},
    document:{getElementById(){return canvas();},createElement(){return canvas();},addEventListener(){}},
    requestAnimationFrame(fn){frames.set(++id,fn);return id;},
    cancelAnimationFrame(n){frames.delete(n);},
    addEventListener(name,fn){listeners[name]=fn;},
    removeEventListener(name){delete listeners[name];}
  };
  s.window=s;run("particles.js",s);
  function frame(t){const current=[...frames.values()];frames.clear();current.forEach(fn=>fn(t));}
  frame(40);s.GiftAtmosphereMode(true);s.GiftFireworks();frame(80);
  const stop=s.drawHeart(canvas());frame(120);
  assert.ok(draws>=2000,"Heart should render thousands of particles");
  if(listeners.resize)listeners.resize();
  stop();s.GiftAtmosphereMode(false);
}
testCanvas(390,800,false);testCanvas(1440,900,false);testCanvas(390,800,true);
console.log("Passed: synthesized audio, mobile and desktop particles, reduced-motion rendering.");
