// Create a single-file version for static hosting or offline opening.
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
let html=fs.readFileSync("index.html","utf8");
html=html.replace('<link rel="stylesheet" href="styles.css">',()=>"<style>\n"+fs.readFileSync("styles.css","utf8")+"\n</style>");
const scripts=[];
html=html.replace(/<script defer src="([^"]+)"><\/script>/g,(_,file)=>{
  const source=fs.readFileSync(file,"utf8").replace(/<\/script/gi,"<\\/script");
  new vm.Script(source,{filename:file});
  scripts.push("<script>\n"+source+"\n</script>");
  if(file==="config.js") {
    const track=fs.readFileSync("assets/background.m4a").toString("base64");
    scripts.push('<script>GIFT.audio.track="data:audio/mp4;base64,'+track+'";</script>');
  }
  return "";
});
html=html.replace("</body>",()=>scripts.join("\n")+"\n</body>");
fs.mkdirSync("dist",{recursive:true});
fs.writeFileSync(path.join("dist","index.html"),html,"utf8");
console.log("Built dist/index.html");
