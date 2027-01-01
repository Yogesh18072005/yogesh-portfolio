import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { PNG } from "pngjs";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/about", "/projects", "/lab", "/contact", "/build", "/projects/autotubeai", "/projects/brandpulse", "/projects/viralcut"];
const sizes = [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }];
const browser = await chromium.launch({ headless: true });
const results = [];
const parseColor = value => {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const values = match[1].split(",").map(Number);
  return { rgb: values.slice(0, 3), alpha: values.length > 3 ? values[3] : 1 };
};
const luminance = rgb => {
  const c = rgb.map(value => { value /= 255; return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4; });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
};
const contrastRatio = (a,b) => {
  const x=luminance(a), y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
};

for (const size of sizes) {
  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(base + route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(async () => {
      for (let y=0; y<document.body.scrollHeight; y+=innerHeight*.8) {
        scrollTo(0,y);
        await new Promise(resolve=>setTimeout(resolve,60));
      }
      scrollTo(0,0);
      await new Promise(resolve=>setTimeout(resolve,700));
    });
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    const audit = await page.evaluate(() => {
      const visible = element => {
        const style=getComputedStyle(element), rect=element.getBoundingClientRect();
        let opacity=1;
        for(let node=element;node&&node!==document.documentElement;node=node.parentElement) opacity*=Number(getComputedStyle(node).opacity);
        const insidePage = rect.bottom>0 && rect.top<document.body.scrollHeight && rect.right>0 && rect.left<innerWidth;
        return style.display!=="none" && style.visibility!=="hidden" && opacity>0 && rect.width>0 && rect.height>0 && insidePage;
      };
      const elements=[...document.querySelectorAll("body *")].filter(element=>
        [...element.childNodes].some(node=>node.nodeType===Node.TEXT_NODE && node.textContent.trim()) &&
        (element.innerText||"").trim().length>0 && visible(element)
      );
      const text=elements.flatMap(element=>{
        const style=getComputedStyle(element);
        let opacity=1;
        for(let node=element;node&&node!==document.documentElement;node=node.parentElement) opacity*=Number(getComputedStyle(node).opacity);
        let gradientColors=[];
        const gradientNodes=[];
        for(let node=element;node&&node!==document.documentElement;node=node.parentElement){
          const ancestorStyle=getComputedStyle(node);
          if(ancestorStyle.backgroundImage!=="none"&&(ancestorStyle.backgroundClip==="text"||ancestorStyle.webkitBackgroundClip==="text")){
            gradientNodes.push(node);
            const matches=[...ancestorStyle.backgroundImage.matchAll(/rgba?\([^)]+\)/g)];
            gradientColors=matches.map(match=>match[0].match(/[\d.]+/g).slice(0,3).map(Number));
          }
        }
        gradientNodes.forEach(node=>node.style.setProperty("background-image","none","important"));
        const gradientForeground=gradientColors.length>0;
        return [...element.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE&&node.textContent.trim()).map(node=>{
          const range=document.createRange();
          range.selectNodeContents(node);
          const rect=range.getBoundingClientRect();
          return {
            text:node.textContent.trim().slice(0,90),
            tag:element.tagName.toLowerCase(),
            className:typeof element.className==="string"?element.className:"",
            fontSize:parseFloat(style.fontSize),
            weight:Number(style.fontWeight)||400,
            color:style.color,
            opacity,
            x:rect.left+scrollX,y:rect.top+scrollY,width:rect.width,height:rect.height,
            gradientForeground,gradientColors
          };
        });
      });
      const smallText=text.filter(item=>item.fontSize<12);
      const hideText=document.createElement("style");
      hideText.textContent="body *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}";
      document.head.appendChild(hideText);
      return {
        text,smallText,
        gradientForegroundCount:text.filter(item=>item.gradientForeground).length,
        scrollWidth:document.documentElement.scrollWidth,
        innerWidth,
        hamburgerVisible:!!document.querySelector(".site-nav-toggle")&&getComputedStyle(document.querySelector(".site-nav-toggle")).display!=="none"
      };
    });
    const screenshot=PNG.sync.read(await page.screenshot({fullPage:true}));
    const contrastFailures=[];
    for(const item of audit.text){
      const fg=parseColor(item.color);
      if(!item.gradientForeground&&!fg) continue;
      const alpha=(item.gradientForeground?1:(fg?.alpha??1))*item.opacity;
      const threshold=item.fontSize>=24||(item.fontSize>=18.66&&item.weight>=700)?3:4.5;
      const foregrounds=item.gradientForeground?item.gradientColors:[fg.rgb];
      const samples=[.2,.5,.8].map(fraction=>{
        const x=Math.max(0,Math.min(screenshot.width-1,Math.round(item.x+item.width*fraction)));
        const y=Math.max(0,Math.min(screenshot.height-1,Math.round(item.y+item.height*.5)));
        const index=(y*screenshot.width+x)*4;
        return [screenshot.data[index],screenshot.data[index+1],screenshot.data[index+2]];
      });
      const minimum=Math.min(...samples.flatMap(bg=>foregrounds.map(color=>{
        const blended=color.map((channel,i)=>channel*alpha+bg[i]*(1-alpha));
        return contrastRatio(blended,bg);
      })));
      if(minimum<threshold) contrastFailures.push({text:item.text,tag:item.tag,className:item.className,color:item.color,opacity:item.opacity,ratio:Number(minimum.toFixed(2)),minimum:threshold,fontSize:item.fontSize,gradientColors:item.gradientColors});
    }
    results.push({
      route,viewport:size.name,status:response?.status(),
      horizontalOverflow:audit.scrollWidth>audit.innerWidth,
      overflowPx:audit.scrollWidth-audit.innerWidth,
      sub12pxText:audit.smallText,
      pixelSampledContrastFailures:contrastFailures,
      gradientForegroundNeedsSeparateAudit:audit.gradientForegroundCount,
      axeViolations:axe.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,help:v.help,nodes:v.nodes.map(node=>({target:node.target,html:node.html,summary:node.failureSummary}))})),
      hamburgerVisible:audit.hamburgerVisible,
      pageErrors:errors
    });
    await context.close();
  }
}

const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktopContext.newPage();
await page.goto(base,{waitUntil:"networkidle"});
await page.keyboard.press("Control+k");
const dialog=page.getByRole("dialog");
const dialogExists=await dialog.count()===1;
const ariaModal=dialogExists?await dialog.getAttribute("aria-modal"):null;
const focusInside=dialogExists?await dialog.evaluate(el=>el.contains(document.activeElement)):false;
let focusTrapHeld=false,enterNavigated=false,focusReturned=false;
if(dialogExists){
  for(let i=0;i<18;i++) await page.keyboard.press("Tab");
  focusTrapHeld=await dialog.evaluate(el=>el.contains(document.activeElement));
  await page.keyboard.press("Escape");
  focusReturned=await page.locator(".command-palette-trigger").evaluate(el=>document.activeElement===el);
  await page.keyboard.press("Control+k");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForURL(url=>url.pathname==="/about");
  enterNavigated=true;
}
const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mobile = await mobileContext.newPage();
await mobile.goto(base,{waitUntil:"networkidle"});
const toggle=mobile.locator(".site-nav-toggle");
await toggle.click();
const hamburgerOpened=await toggle.getAttribute("aria-expanded")==="true";
const hamburgerMenuVisible=await mobile.locator("#primary-navigation").isVisible();
await mobile.keyboard.press("Escape");
const hamburgerEscapeClosed=await toggle.getAttribute("aria-expanded")==="false";
const hamburgerFocusReturned=await toggle.evaluate(el=>document.activeElement===el);
await mobileContext.close();
await page.goto(base+"/about",{waitUntil:"networkidle"});
await page.keyboard.press("Tab");
await page.waitForTimeout(220);
const skipLink=page.locator(".skip-link");
const skipLinkVisible=await skipLink.evaluate(el=>document.activeElement===el&&el.getBoundingClientRect().top>=0);
const inspect=page.locator(".inspect-panel-trigger").first();
const inspectCollapsedByDefault=await inspect.getAttribute("aria-expanded")==="false";
await inspect.click();
const inspectOpens=await inspect.getAttribute("aria-expanded")==="true";
console.log(JSON.stringify({results,keyboard:{dialogExists,ariaModal,focusInside,focusTrapHeld,enterNavigated,focusReturned,hamburgerOpened,hamburgerMenuVisible,hamburgerEscapeClosed,hamburgerFocusReturned,skipLinkVisible,inspectCollapsedByDefault,inspectOpens}},null,2));
const failed=results.some(r=>r.status!==200||r.horizontalOverflow||r.sub12pxText.length||r.pixelSampledContrastFailures.length||r.axeViolations.length||r.pageErrors.length)||
  !dialogExists||ariaModal!=="true"||!focusInside||!focusTrapHeld||!enterNavigated||!focusReturned||!hamburgerOpened||!hamburgerMenuVisible||!hamburgerEscapeClosed||!hamburgerFocusReturned||!skipLinkVisible||!inspectCollapsedByDefault||!inspectOpens;
await desktopContext.close();
await browser.close();
if(failed)process.exitCode=1;
