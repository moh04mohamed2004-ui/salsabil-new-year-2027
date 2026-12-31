window.GiftArt = {
  box: function () {
    return `<svg viewBox="0 0 440 320" role="img" aria-label="Burgundy gift box tied with a golden bow">
    <defs>
      <linearGradient id="front" x2=".8" y2="1"><stop stop-color="#a64661"/><stop offset=".35" stop-color="#70243e"/><stop offset="1" stop-color="#380c20"/></linearGradient>
      <linearGradient id="side" x2="1" y2="1"><stop stop-color="#76253e"/><stop offset=".6" stop-color="#471126"/><stop offset="1" stop-color="#2b0918"/></linearGradient>
      <linearGradient id="top" x2=".9" y2="1"><stop stop-color="#b4566b"/><stop offset=".6" stop-color="#7f2946"/><stop offset="1" stop-color="#55172d"/></linearGradient>
      <linearGradient id="foil" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#95602f"/><stop offset=".14" stop-color="#e6b976"/><stop offset=".32" stop-color="#fff0be"/><stop offset=".48" stop-color="#c78c48"/><stop offset=".64" stop-color="#f7d89b"/><stop offset=".83" stop-color="#b57c3b"/><stop offset="1" stop-color="#805026"/></linearGradient>
      <linearGradient id="bow" x1=".1" y1=".1" x2=".8" y2="1"><stop stop-color="#fff1c5"/><stop offset=".23" stop-color="#e8bc77"/><stop offset=".48" stop-color="#a36830"/><stop offset=".7" stop-color="#f1ce8c"/><stop offset="1" stop-color="#a36b35"/></linearGradient>
      <radialGradient id="shine"><stop stop-color="#ffe5a7" stop-opacity=".9"/><stop offset=".4" stop-color="#e7ad66" stop-opacity=".35"/><stop offset="1" stop-color="#e7ad66" stop-opacity="0"/></radialGradient>
      <pattern id="wrap" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M0 15L15 0M-4 4L4 -4M11 19L19 11" stroke="#ffc8cd" stroke-opacity=".12" stroke-width=".7"/></pattern>
      <filter id="blur"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <ellipse cx="222" cy="277" rx="139" ry="16" fill="#13040b" opacity=".65" filter="url(#blur)"/>
    <ellipse class="gift-glow" cx="218" cy="137" rx="180" ry="125" fill="url(#shine)"/>
    <path d="M89 132L245 166L245 274L89 231Z" fill="url(#front)" stroke="#b75f72" stroke-width="1"/>
    <path d="M89 132L245 166L245 274L89 231Z" fill="url(#wrap)"/>
    <path d="M245 166L350 119L350 222L245 274Z" fill="url(#side)" stroke="#8d4055"/>
    <path d="M245 166L350 119L350 222L245 274Z" fill="url(#wrap)"/>
    <path d="M143 144L172 151L172 254L143 246Z" fill="url(#foil)"/>
    <path d="M143 144L143 246M172 151L172 254" stroke="#ffe4a7" stroke-opacity=".7" stroke-width=".8"/>
    <path d="M285 148L304 140L304 245L285 254Z" fill="url(#foil)" opacity=".82"/>
    <path d="M89 132L192 90L350 119L245 166Z" fill="#290817" stroke="#b76a64" stroke-width="1"/>
    <path class="inner-light" d="M89 132L192 90L350 119L245 166Z" fill="url(#shine)"/>
    <g class="inner-light" fill="#ffe1a0">
      <path d="M157 135L128 29L182 128Z" opacity=".22"/>
      <path d="M191 137L210 12L221 142Z" opacity=".28"/>
      <path d="M232 140L301 39L250 143Z" opacity=".18"/>
    </g>
    <g class="lid">
      <path d="M75 116L188 70L365 108L245 158Z" fill="url(#top)" stroke="#c26c7e"/>
      <path d="M75 116L188 70L365 108L245 158Z" fill="url(#wrap)"/>
      <path d="M75 116L245 158L245 184L75 141Z" fill="url(#front)" stroke="#ad536a"/>
      <path d="M245 158L365 108L365 133L245 184Z" fill="url(#side)" stroke="#8d4055"/>
      <path d="M129 130L158 137L277 89L248 83Z" fill="url(#foil)"/>
      <path d="M129 130L158 137L158 162L129 155Z" fill="url(#foil)"/>
      <path d="M143 88L319 127L337 119L162 80Z" fill="url(#foil)"/>
      <path d="M319 127L337 119L337 144L319 151Z" fill="url(#foil)"/>
      <path d="M75 117L245 159L365 109" fill="none" stroke="#f4c194" stroke-opacity=".65"/>
      <path d="M211 94 C186 96 160 83 157 63 C154 42 174 36 192 49 C208 60 216 80 221 91 C205 77 194 59 177 54 C166 51 166 62 173 70 C181 81 198 85 215 87Z" fill="url(#bow)" stroke="#efc783" stroke-width="1.2"/>
      <path d="M217 92 C222 69 240 43 260 44 C281 45 286 63 270 77 C257 89 238 94 220 98 L218 89 C237 85 256 75 264 64 C271 54 261 50 252 56 C239 63 229 79 222 94Z" fill="url(#bow)" stroke="#efc783" stroke-width="1.2"/>
      <path d="M212 94 C192 93 179 100 168 112 L184 110 L188 119 C200 107 209 103 220 99Z" fill="url(#bow)"/>
      <path d="M220 96 C237 99 250 105 262 119 L249 115 L247 125 C236 112 223 106 211 100Z" fill="url(#bow)"/>
      <path d="M207 87 Q217 80 228 88 L229 100 Q218 105 207 98Z" fill="url(#foil)" stroke="#f4d69b"/>
    </g>
    <g fill="#ffe3a1"><path d="M67 83l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path d="M360 66l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>
    </svg>`;
  },
  envelope: function () {
    return `<svg viewBox="0 0 330 210" role="img" aria-label="Pink envelope with golden heart seal">
    <defs><linearGradient id="env" x2="1" y2="1"><stop stop-color="#f6d4d6"/><stop offset="1" stop-color="#c9889d"/></linearGradient>
    <linearGradient id="seal" x2="1" y2="1"><stop stop-color="#fff0bc"/><stop offset=".5" stop-color="#d6a15d"/><stop offset="1" stop-color="#986032"/></linearGradient></defs>
    <rect x="5" y="10" width="320" height="190" rx="9" fill="url(#env)" stroke="#e8c58a"/>
    <path d="M6 195L165 89L324 195" fill="#e3aebc" stroke="#bc8093"/>
    <path class="flap" d="M6 15L165 121L324 15Q321 10 314 10H16Q9 10 6 15Z" fill="url(#env)" stroke="#b47a8c"/>
    <path d="M165 133 C149 122 142 116 145 106 C148 97 159 96 165 106 C171 96 182 97 185 106 C189 116 180 124 165 133Z" fill="url(#seal)" stroke="#ffe4ac" stroke-width="1.5"/>
    </svg>`;
  },
  clock: function () {
    var numerals = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
    var ticks = "", numbers = "";
    for (var i=0;i<60;i++) {
      var a=i*Math.PI/30, r= i%5===0 ? 112 : 117;
      ticks += '<line x1="'+(130+Math.sin(a)*r)+'" y1="'+(130-Math.cos(a)*r)+'" x2="'+(130+Math.sin(a)*121)+'" y2="'+(130-Math.cos(a)*121)+'" stroke="#e8c58a" stroke-width="'+(i%5===0?2:1)+'"/>';
    }
    numerals.forEach(function(n,i){ var a=i*Math.PI/6; numbers+='<text x="'+(130+Math.sin(a)*94)+'" y="'+(136-Math.cos(a)*94)+'" text-anchor="middle" fill="#f4d59e" font-family="Georgia" font-size="17">'+n+'</text>'; });
    return `<svg viewBox="0 0 260 260" role="img" aria-label="Golden analog clock">
      <defs><linearGradient id="rim" x2="1" y2="1"><stop stop-color="#fff0bf"/><stop offset=".25" stop-color="#a46c36"/><stop offset=".5" stop-color="#f8d89a"/><stop offset=".8" stop-color="#926031"/><stop offset="1" stop-color="#efc987"/></linearGradient>
      <radialGradient id="dial"><stop stop-color="#72253e"/><stop offset="1" stop-color="#300918"/></radialGradient></defs>
      <circle cx="130" cy="130" r="128" fill="url(#rim)"/><circle cx="130" cy="130" r="123" fill="url(#dial)" stroke="#77502d"/>
      ${ticks}${numbers}
      <g id="hour-hand"><path d="M126 135L127 72L130 61L133 72L134 135Z" fill="url(#rim)"/></g>
      <g id="minute-hand"><path d="M127 139L128 45L130 34L132 45L133 139Z" fill="url(#rim)"/></g>
      <g id="second-hand"><path d="M129 151L129 31L131 31L131 151Z" fill="#f4b6c9"/></g>
      <circle cx="130" cy="130" r="5" fill="url(#rim)"/>
    </svg>`;
  }
};
