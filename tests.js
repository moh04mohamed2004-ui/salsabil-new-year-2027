// Run with: node tests.js
// Exercises application behavior with a small DOM substitute.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const elements = new Map();
class Element {
  constructor(id="") {
    this.id=id; this.attributes={}; this.dataset={}; this.style={setProperty(){}};
    this.classList={add(){},remove(){}}; this.parentElement={classList:this.classList}; this._html=""; this.children=[];
  }
  set innerHTML(html) {
    this._html=html; this.children=[];
    for(const match of html.matchAll(/id="([^"]+)"/g)) elements.set(match[1],new Element(match[1]));
    if(html.includes('class="wish"')) {
      for(const match of html.matchAll(/data-index="(\d+)" aria-pressed="([^"]+)"/g)) {
        const el=new Element(); el.dataset.index=match[1]; el.attributes["aria-pressed"]=match[2]; this.children.push(el);
      }
    }
  }
  get innerHTML(){return this._html;}
  querySelector(selector) {
    if(selector===".countdown") return this._html.includes('class="countdown"')?new Element():null;
    if(selector==="button" && this._html.includes("<button")) return this._button||(this._button=new Element());
    if(selector===".gift-art" || selector===".heart-canvas" || selector===".music-label") return new Element();
    return null;
  }
  querySelectorAll(selector) {
    if(selector===".wish") return this.children;
    if(selector===".count-unit b") return Array.from({length:4},()=>new Element());
    return [];
  }
  getAttribute(k){return this.attributes[k];}
  setAttribute(k,v){this.attributes[k]=v;}
  appendChild(){}
  remove(){}
  focus(){}
  getBoundingClientRect(){return {left:0,top:0,width:100,height:100};}
}
for(const id of ["stage","back","progress","step-label","music"]) elements.set(id,new Element(id));
const storage=new Map(), timeouts=[], intervals=new Map(), events={};
let now=Date.parse("2026-12-31T22:59:58Z"), intervalId=0, fireworks=0;
class TestDate extends Date { static now(){return now;} }
const history={state:null,stack:[],
  replaceState(s){this.state=s;},
  pushState(s){this.stack.push(this.state);this.state=s;},
  back(){this.state=this.stack.pop();if(events.popstate)events.popstate({state:this.state});}
};
const document={
  documentElement:new Element(),body:new Element(),
  getElementById(id){return elements.get(id)||null;},
  createElement(){return new Element();}
};
const sandbox={
  document,history,Date:TestDate,console,innerWidth:390,innerHeight:800,
  location:{pathname:"/index.html",search:""},
  matchMedia(){return {matches:false};},scrollTo(){},
  addEventListener(name,fn){events[name]=fn;},
  setTimeout(fn,delay,...args){timeouts.push(()=>fn(...args));return timeouts.length;},
  setInterval(fn){intervals.set(++intervalId,fn);return intervalId;},
  clearInterval(id){intervals.delete(id);},
  sessionStorage:{getItem(k){return storage.get(k)||null;},setItem(k,v){storage.set(k,v);}},
  drawHeart(){return ()=>{};},GiftFireworks(){fireworks++;}
};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const file of ["config.js","art.js"]) vm.runInContext(fs.readFileSync(file,"utf8"),sandbox,{filename:file});
let playing=false;
sandbox.GiftAudio={effect(){},toggle(){playing=!playing;},isPlaying(){return playing;}};
vm.runInContext(fs.readFileSync("app.js","utf8"),sandbox,{filename:"app.js"});
function click(id){const e=elements.get(id);assert.ok(e&&e.onclick,id+" must be actionable");e.onclick({});}
function flush(){while(timeouts.length) timeouts.shift()();}
function saved(){return JSON.parse(storage.get("salsabil-2027")||'{"stage":0}');}
assert.match(elements.get("stage").innerHTML,/OPEN YOUR GIFT/);
click("open-gift");flush();assert.equal(saved().stage,1);
elements.get("letter-content").querySelector("button").onclick();flush();
assert.equal(saved().letter,true);assert.match(elements.get("letter-content").innerHTML,/إلى سلسبيل/);
click("discover");assert.equal(saved().stage,2);
assert.match(elements.get("clock-status").innerHTML,/countdown/);
now+=3000;for(const tick of intervals.values())tick();
assert.match(elements.get("clock-status").innerHTML,/HAPPY NEW YEAR 2027/);
assert.equal(fireworks,1);
click("make-wish");assert.equal(saved().stage,3);
const cards=elements.get("stage").querySelectorAll(".wish");
assert.equal(cards.length,12);
cards.forEach(card=>card.onclick({}));
assert.equal(saved().opened.length,12);
cards[0].onclick({});assert.equal(saved().opened.length,11);
click("back");assert.equal(saved().stage,2);
assert.match(elements.get("clock-status").innerHTML,/HAPPY NEW YEAR 2027/);
click("make-wish");assert.equal(saved().stage,3);
assert.equal(elements.get("stage").querySelectorAll(".wish").length,12);
click("last");assert.equal(saved().stage,4);
click("final-music");assert.equal(playing,true);click("music");assert.equal(playing,false);
click("replay");assert.equal(saved().stage,0);assert.equal(saved().opened.length,0);
assert.equal(saved().letter,false);
console.log("Passed: five stages, letter, countdown rollover, fireworks, 12 wishes, music controls, replay.");
