(function () {
  "use strict";
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas=document.getElementById("atmosphere"), ctx=canvas.getContext("2d");
  if(!ctx) return;
  var width=0,height=0,dpr=1,stars=[],finalStars=[],finalMode=false,sparks=[],frame=0,last=0;
  function random(a,b){return a+Math.random()*(b-a);}
  function resize() {
    width=window.innerWidth;height=window.innerHeight;dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:Math.min(125,Math.round(width*height/9000))},function(){
      return {x:Math.random()*width,y:Math.random()*height,r:random(.45,1.45),phase:random(0,6.28),speed:random(.1,.45)};
    });
    finalStars=Array.from({length:width<600?650:1200},function(){
      return {x:Math.random()*width,y:Math.random()*height,r:random(.4,1.25),phase:random(0,6.28),pink:Math.random()<.55};
    });
  }
  window.GiftAtmosphereMode=function(on){finalMode=on;if(reduced)start();};
  function fireworks() {
    if(reduced) return;
    for(var j=0;j<4;j++) {
      var x=width*random(.15,.85),y=height*random(.15,.56),color=j%2?"#f5c7d8":"#e8c58a";
      for(var i=0;i<75;i++){
        var a=i/75*Math.PI*2,v=random(35,115);
        sparks.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:random(1.1,2),max:2,color:color,delay:j*.15});
      }
    }
  }
  window.GiftFireworks=fireworks;
  function draw(t) {
    var dt=Math.min(.04,(t-last)/1000||0);last=t;
    ctx.clearRect(0,0,width,height);
    stars.forEach(function(s){
      if(!reduced) {s.y-=s.speed*dt*8;if(s.y< -3)s.y=height+3;}
      var alpha=.22+.48*(.5+.5*Math.sin(t*.0012+s.phase));
      ctx.globalAlpha=alpha;ctx.fillStyle="#e8c58a";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
      if(s.r>1.28){
        ctx.globalAlpha=alpha*.5;ctx.fillRect(s.x-3,s.y-.35,6,.7);ctx.fillRect(s.x-.35,s.y-3,.7,6);
      }
    });
    if(finalMode) {
      finalStars.forEach(function(s){
        ctx.globalAlpha=.12+.19*(.5+.5*Math.sin(t*.001+s.phase));
        ctx.fillStyle=s.pink?"#f5c7d8":"#e8c58a";
        ctx.fillRect(s.x,s.y,s.r,s.r);
      });
    }
    ctx.globalAlpha=1;
    sparks=sparks.filter(function(s){
      if(s.delay>0){s.delay-=dt;return true;}
      s.life-=dt;if(s.life<=0)return false;
      s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=25*dt;s.vx*=1-dt*.55;
      ctx.globalAlpha=Math.min(1,s.life/.8);ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(s.x,s.y,1.8,0,Math.PI*2);ctx.fill();
      return true;
    });
    ctx.globalAlpha=1;
    if(!reduced) frame=requestAnimationFrame(draw);
  }
  function start(){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(draw);}
  window.addEventListener("resize",function(){resize();if(reduced)start();});
  document.addEventListener("visibilitychange",function(){if(document.hidden)cancelAnimationFrame(frame);else start();});
  resize();start();

  // A shallow, rotating volume of luminous points, sampled inside a heart outline.
  window.drawHeart=function(el) {
    var c=el.getContext("2d");if(!c)return function(){};
    var points=[],n=window.innerWidth<600?2300:4200,raf=0,w=0,h=0,ratio=1,previous=0;
    for(var i=0;i<n;i++){
      var a=Math.random()*Math.PI*2, r=Math.sqrt(Math.random());
      var x=16*Math.pow(Math.sin(a),3)*r;
      var y=(1.5-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)))*r;
      var z=(Math.random()<.5?-1:1)*Math.sqrt(1-r*r)*7.5+random(-.6,.6);
      points.push({x:x,y:y,z:z,phase:random(0,6.28),size:random(.65,1.6),light:random(.45,1)});
    }
    var sprite=document.createElement("canvas");sprite.width=sprite.height=24;
    var sc=sprite.getContext("2d"),g=sc.createRadialGradient(12,12,0,12,12,12);
    g.addColorStop(0,"rgba(255,235,242,1)");g.addColorStop(.17,"rgba(255,164,201,.95)");
    g.addColorStop(.42,"rgba(245,91,151,.45)");g.addColorStop(1,"rgba(235,68,130,0)");
    sc.fillStyle=g;sc.fillRect(0,0,24,24);
    function size(){
      var rect=el.getBoundingClientRect();w=rect.width;h=rect.height;
      ratio=Math.min(window.devicePixelRatio||1,1.5);
      el.width=Math.round(w*ratio);el.height=Math.round(h*ratio);
      c.setTransform(ratio,0,0,ratio,0,0);
    }
    function paint(t){
      if(!reduced && t-previous<(window.innerWidth<600?32:22)) {raf=requestAnimationFrame(paint);return;}
      previous=t;
      c.clearRect(0,0,w,h);
      var time=reduced?0:t*.001,scale=Math.min(w/38,h/34),angle=Math.sin(time*.65)*.28;
      var beat=1+.035*Math.pow(Math.max(0,Math.sin(time*4.1)),8)+.018*Math.pow(Math.max(0,Math.sin(time*4.1-.8)),10);
      var co=Math.cos(angle),si=Math.sin(angle);
      c.globalCompositeOperation="lighter";
      for(var k=0;k<points.length;k++){
        var p=points[k],xx=p.x*co+p.z*si,zz=-p.x*si+p.z*co;
        var perspective=1+zz*.009;
        var px=w/2+xx*scale*beat*1.1*perspective,py=h/2+p.y*scale*beat*perspective;
        var s=p.size*(.75+perspective*.3)*3.3;
        c.globalAlpha=p.light*(.78+.22*Math.sin(time*1.7+p.phase));
        c.drawImage(sprite,px-s/2,py-s/2,s,s);
      }
      if(!reduced) {
        for(var j=0;j<55;j++) {
          var source=points[(j*71)%points.length],life=(time*.19+j*.618)%1;
          var sx=w/2+source.x*scale*1.1*(1+life*.22)+Math.sin(j*4+time)*life*6;
          var sy=h/2+source.y*scale*(1+life*.22)-life*h*.10;
          c.globalAlpha=(1-life)*.55;
          c.drawImage(sprite,sx-3,sy-3,6,6);
        }
      }
      c.globalAlpha=1;c.globalCompositeOperation="source-over";
      if(!reduced)raf=requestAnimationFrame(paint);
    }
    function onResize(){size();if(reduced)paint(0);}
    size();raf=requestAnimationFrame(paint);window.addEventListener("resize",onResize);
    return function(){cancelAnimationFrame(raf);window.removeEventListener("resize",onResize);};
  };
})();
