/* Set to your approved submission endpoint when the backend is ready.
   The form never displays success without an affirmative response. */
const CONFIG = { submissionEndpoint: '' };
const copy = {
 en:{
  heading:'Discuss Your Store Project',price:'Project Pricing',starting:'Starting from 7,000 EGP',scope:'For new Shopify store builds only.',detail:'The final quote depends on your project details, brand needs and the amount of work required.',
  steps:['About Your Brand','Your Store & Project','Budget & Contact'],back:'Back',next:'Continue',send:'Send My Project Details',sending:'Sending…',
  brand:'Brand Name',brandPh:'Enter your brand name',industry:'Brand Industry',choose:'Choose an option',industries:['Fashion & Clothing','Beauty & Skincare','Electronics & Technology','Home & Furniture','Food & Beverage','Health & Wellness','Other'],other:'Specify your industry',
  country:'Which country are you targeting?',countryPh:"Enter the country you're targeting",about:"Tell me about your brand and the customers you're targeting.",aboutPh:'Tell me about your products, target customers, their interests, needs, and anything that helps me understand your brand.',
  social:'Social Media Profiles (Optional)',socialIntro:"If your brand is on social media, I'd love to take a look. Sharing these links will help me get to know your brand, products, and style before we talk.",
  socials:['Facebook Page','Instagram Profile','TikTok Profile'],socialPh:['Paste your Facebook page link','Paste your Instagram profile link','Paste your TikTok profile link'],
  hasStore:'Do you currently have a store?',storeOptions:["Yes, it's built on Shopify",'Yes, it’s built on another platform',"No, I don't have a store yet"],storeLink:"What's your store link?",storePh:'Paste your store link',platform:'Platform name',platformPh:'e.g. WooCommerce, Zid, Salla, or another platform',
  service:'What would you like help with?',services:['Building a new Shopify store','Redesigning my existing store','Customizing and improving my store'],project:"Tell me a little about your project and what you'd like to achieve. (Optional)",projectPh:"Tell me what you'd like to build or improve in your project...",
  budget:"What's your estimated project budget?",budgets:['7,000 – 15,000 EGP','15,000 – 25,000 EGP','25,000 – 40,000 EGP','40,000+ EGP'],budgetPh:'Write your expected budget',
  improve:'What would you like to improve in your store?',improvePh:"Describe the changes or features you'd like to add to your store...",refs:'Reference links (Optional)',refsPh:"Paste links to stores or examples that show the features you'd like to add...",devBudget:"What's your expected development budget?",devPh:'Write your expected budget',
  when:'When are you looking to get started?',times:['As soon as possible','Within 2 weeks','Within 1 month','Within 2–3 months','I have a specific date in mind'],date:'Specific start date',name:'Your Name',namePh:'Enter your full name',phone:'Your WhatsApp Number',phonePh:'Phone number',phoneHint:"I'll get in touch with you on WhatsApp.",search:'Search country or dialing code',dial:'Phone country',
  required:'Please complete this field.',url:'Enter a valid website URL.',phoneError:'Enter a valid international phone number.',dateError:'Choose a valid date.',retry:'Your details could not be saved. Please try again.',unconfigured:'Submission is not configured yet. Your details have not been sent.',
  success:'Your Project Details Have Been Submitted!',thanks:"Thank you for sharing your brand and project details. I've received your submission successfully.",whatsNext:"What's Next?",nextText:"I'll review your project details and get in touch with you on WhatsApp to discuss your requirements and the next steps."
 },
 ar:{
  heading:'ناقش مشروع متجرك',price:'أسعار المشاريع',starting:'تبدأ من 7,000 جنيه',scope:'لإنشاء متجر شوبيفاي جديد فقط.',detail:'السعر النهائي بيتحدد حسب تفاصيل المشروع واحتياجات البراند وحجم الشغل المطلوب.',
  steps:['عن البراند','متجرك ومشروعك','الميزانية والتواصل'],back:'رجوع',next:'متابعة',send:'إرسال تفاصيل مشروعي',sending:'جاري الإرسال…',
  brand:'اسم البراند',brandPh:'اكتب اسم البراند',industry:'مجال البراند',choose:'اختار من القائمة',industries:['ملابس وأزياء','تجميل وعناية بالبشرة','إلكترونيات وتكنولوجيا','أثاث ومنزل','أكل ومشروبات','صحة ولياقة','أخرى'],other:'اكتب مجال البراند',
  country:'بتستهدف عملاء في أنهي دولة؟',countryPh:'اكتب اسم الدولة',about:'احكيلي عن البراند والعملاء اللي بتستهدفهم.',aboutPh:'ممكن تتكلم عن المنتجات، أعمار العملاء، اهتماماتهم واحتياجاتهم، وأي تفاصيل تساعدني أفهم البراند والجمهور.',
  social:'صفحات السوشيال ميديا (اختياري)',socialIntro:'لو البراند بتاعك موجود على السوشيال ميديا، ياريت تشاركني لينكات الصفحات. ده هيساعدني أتعرف على البراند والمنتجات وطريقة عرضها قبل ما نتكلم.',
  socials:['صفحة الفيسبوك','اكونت إنستجرام','اكونت تيك توك'],socialPh:['حط لينك صفحة الفيسبوك','حط لينك اكونت إنستجرام','حط لينك اكونت تيك توك'],
  hasStore:'عندك متجر حاليا؟',storeOptions:['أيوه، المتجر معمول على شوبيفاي','أيوه، المتجر على منصة تانية','لأ، لسه معنديش متجر'],storeLink:'لينك المتجر',storePh:'حط لينك المتجر',platform:'اسم المنصة',platformPh:'مثلاً WooCommerce أو Zid أو Salla أو منصة تانية',
  service:'حابب أساعدك في إيه؟',services:['إنشاء متجر شوبيفاي جديد','إعادة تصميم المتجر الحالي','تعديل وتطوير المتجر'],project:'احكيلي شوية عن المشروع واللي حابب تحققه (اختياري)',projectPh:'اكتبلي إيه اللي حابب تنفذه أو تطوره في مشروعك...',
  budget:'الميزانية المتوقعة للمشروع في حدود كام؟',budgets:['من 7,000 إلى 15,000 جنيه','من 15,000 إلى 25,000 جنيه','من 25,000 إلى 40,000 جنيه','40,000 جنيه أو أكثر'],budgetPh:'اكتب الميزانية المتوقعة',
  improve:'حابب تطور إيه في متجرك؟',improvePh:'اكتب بالتفصيل التعديلات أو المميزات اللي حابب تضيفها لمتجرك...',refs:'لينكات لمتاجر أو أمثلة (اختياري)',refsPh:'حط لينكات لمتاجر أو أمثلة فيها المميزات اللي حابب تضيفها...',devBudget:'الميزانية المتوقعة للتطوير؟',devPh:'اكتب الميزانية المتوقعة للتطوير',
  when:'حابب تبدأ إمتى؟',times:['في أقرب وقت','خلال أسبوعين','خلال شهر','خلال شهرين إلى 3 شهور','عندي تاريخ محدد للبدء'],date:'تاريخ البدء',name:'اسمك',namePh:'اكتب اسمك',phone:'رقم الواتساب',phonePh:'رقم الموبايل',phoneHint:'هتواصل معاك على الواتساب.',search:'ابحث باسم الدولة أو كود الاتصال',dial:'دولة رقم الموبايل',
  required:'من فضلك املا الخانة دي.',url:'اكتب لينك موقع صحيح.',phoneError:'اكتب رقم موبايل دولي صحيح.',dateError:'اختار تاريخ صحيح.',retry:'مقدرناش نحفظ التفاصيل. حاول تاني.',unconfigured:'الإرسال لسه مش متاح. بياناتك متبعتتش.',
  success:'تم إرسال تفاصيل مشروعك بنجاح!',thanks:'شكراً لمشاركة تفاصيل البراند والمشروع.',whatsNext:'إيه الخطوة الجاية؟',nextText:'هراجع تفاصيل مشروعك وهتواصل معاك على الواتساب لمناقشة الخطوات الجاية.'
 }
};
const dialData='AF:93 AL:355 DZ:213 AD:376 AO:244 AR:54 AM:374 AU:61 AT:43 AZ:994 BH:973 BD:880 BY:375 BE:32 BZ:501 BJ:229 BT:975 BO:591 BA:387 BW:267 BR:55 BN:673 BG:359 BF:226 BI:257 KH:855 CM:237 CA:1 CV:238 CF:236 TD:235 CL:56 CN:86 CO:57 KM:269 CG:242 CD:243 CR:506 CI:225 HR:385 CU:53 CY:357 CZ:420 DK:45 DJ:253 DO:1 EC:593 EG:20 SV:503 GQ:240 ER:291 EE:372 SZ:268 ET:251 FJ:679 FI:358 FR:33 GA:241 GM:220 GE:995 DE:49 GH:233 GR:30 GT:502 GN:224 GW:245 GY:592 HT:509 HN:504 HU:36 IS:354 IN:91 ID:62 IR:98 IQ:964 IE:353 IL:972 IT:39 JM:1 JP:81 JO:962 KZ:7 KE:254 KW:965 KG:996 LA:856 LV:371 LB:961 LS:266 LR:231 LY:218 LT:370 LU:352 MG:261 MW:265 MY:60 MV:960 ML:223 MT:356 MR:222 MU:230 MX:52 MD:373 MC:377 MN:976 ME:382 MA:212 MZ:258 MM:95 NA:264 NP:977 NL:31 NZ:64 NI:505 NE:227 NG:234 KP:850 MK:389 NO:47 OM:968 PK:92 PS:970 PA:507 PY:595 PE:51 PH:63 PL:48 PT:351 QA:974 RO:40 RU:7 RW:250 SA:966 SN:221 RS:381 SL:232 SG:65 SK:421 SI:386 SO:252 ZA:27 KR:82 SS:211 ES:34 LK:94 SD:249 SR:597 SE:46 CH:41 SY:963 TW:886 TJ:992 TZ:255 TH:66 TG:228 TN:216 TR:90 TM:993 UG:256 UA:380 AE:971 GB:44 US:1 UY:598 UZ:998 VE:58 VN:84 YE:967 ZM:260 ZW:263';
const countries=dialData.split(' ').map(v=>v.split(':'));
const $=id=>document.getElementById(id);
const form=$('brief'),fields=$('fields');
let lang='en',step=0,started=false,busy=false,done=false,errors={};
const state={dialCountry:'EG',industry:'',store:'',service:'',when:''};
const draftKey='shopify-project-brief-draft-v1';
function saveDraft(){
 if(done)return;
 try{sessionStorage.setItem(draftKey,JSON.stringify({lang,step,state}))}catch{}
}
function restoreDraft(){
 try{
  const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
  if(!draft)return;
  if(draft.lang==='ar'||draft.lang==='en')lang=draft.lang;
  if(Number.isInteger(draft.step)&&draft.step>=0&&draft.step<=2)step=draft.step;
  if(draft.state&&typeof draft.state==='object'){
   for(const [key,value] of Object.entries(draft.state))if(typeof value==='string'&&key!=='__proto__'&&key!=='constructor'&&key!=='prototype')state[key]=value;
  }
 }catch{}
}
const params=new URLSearchParams(location.search);
const cleanUrl=v=>{try{const u=new URL(v);return /^https?:$/.test(u.protocol)?u.origin+u.pathname:''}catch{return ''}};
const attribution=Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>[k,(params.get(k)||'').slice(0,200)]));
attribution.initial_referrer=cleanUrl(document.referrer);
attribution.landing_page_url=cleanUrl(location.href);
window.dataLayer=window.dataLayer||[];
function event(name){const e={event:name,form_language:lang};if(state.service!=='')e.project_service=['new_store','redesign','customize'][Number(state.service)];window.dataLayer.push(e)}
function start(){if(!started){started=true;event('form_start')}}
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c=()=>copy[lang];
const requiredMark=' <span class="required-mark" aria-hidden="true">*</span>';
function fitTextareas(){
 fields.querySelectorAll('textarea').forEach(el=>{
  el.style.height='auto';
  el.style.height=(el.scrollHeight+2)+'px';
 });
}
function field(key,label,placeholder='',type='text',required=true){
 const value=escape(state[key]||''),id='f-'+key;
 const attrs=' id="'+id+'" name="'+key+'" '+(required?'required ':'')+(key==='date'?'inputmode="numeric" dir="ltr" maxlength="8" ':'')+'aria-describedby="err-'+key+'" placeholder="'+escape(placeholder)+'"';
 const control=type==='textarea'?'<textarea'+attrs+'>'+value+'</textarea>':'<input type="'+type+'"'+attrs+' value="'+value+'">';
 return '<div class="field"><label for="'+id+'">'+escape(label)+(required?requiredMark:'')+'</label>'+control+'<div class="error" id="err-'+key+'">'+escape(errors[key]||'')+'</div></div>';
}
function select(key,label,options){
 const selected=state[key]===''?c().choose:options[Number(state[key])]||c().choose;
 return '<div class="field"><span class="control-label" id="label-'+key+'">'+escape(label)+requiredMark+'</span><input type="hidden" name="'+key+'" value="'+escape(state[key]||'')+'" required><details class="choice-picker"><summary aria-labelledby="label-'+key+' f-'+key+'"><span id="f-'+key+'">'+escape(selected)+'</span><i aria-hidden="true"></i></summary><div class="choice-panel">'+options.map((v,i)=>'<button type="button" data-choice="'+key+'" data-value="'+i+'" aria-pressed="'+(state[key]===String(i))+'">'+escape(v)+'</button>').join('')+'</div></details><div class="error" id="err-'+key+'">'+escape(errors[key]||'')+'</div></div>';
}
function radios(key,label,options){
 return '<fieldset><legend>'+escape(label)+requiredMark+'</legend>'+options.map((v,i)=>'<label class="option"><input type="radio" name="'+key+'" value="'+i+'" '+(state[key]===String(i)?'checked':'')+' required>'+escape(v)+'</label>').join('')+'<div class="error" id="err-'+key+'">'+escape(errors[key]||'')+'</div></fieldset>';
}
function countryName(iso){return new Intl.DisplayNames([lang],{type:'region'}).of(iso)||iso}
function flag(iso){return '<img class="flag" src="assets/flags/'+iso.toLowerCase()+'.svg" alt="" width="24" height="18">'}
function countryPicker(){
 const [selected,code]=countries.find(([iso])=>iso===state.dialCountry)||countries.find(([iso])=>iso==='EG');
 const options=countries.map(([iso,dial])=>{
  const name=countryName(iso);
  return '<button type="button" class="country-option" data-country="'+iso+'" data-search="'+escape(name+' '+iso+' +'+dial)+'" aria-pressed="'+(iso===selected)+'">'+flag(iso)+'<span>'+escape(name)+'</span><b dir="ltr">+'+dial+'</b></button>';
 }).join('');
 return '<details class="country-picker"><summary aria-label="'+escape(c().dial)+'">'+flag(selected)+'<span>'+escape(countryName(selected))+' <b dir="ltr">+'+code+'</b></span><i aria-hidden="true"></i></summary><div class="country-panel"><input id="country-search" type="search" autocomplete="off" aria-label="'+escape(c().search)+'" placeholder="'+escape(c().search)+'"><div class="country-list">'+options+'</div><p class="hint country-empty" hidden>'+(lang==='ar'?'مفيش دول مطابقة.':'No matching countries.')+'</p></div></details>';
}
function render(){
 saveDraft();
 const t=c();document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('language').textContent=lang==='en'?'العربية':'English';$('language').lang=lang==='en'?'ar':'en';
 $('heading').textContent=t.heading;$('price-title').textContent=t.price;$('price-value').textContent=t.starting;$('price-scope').textContent=t.scope;$('price-detail').textContent=t.detail;
 $('progress').innerHTML=t.steps.map((v,i)=>'<li class="'+(i===step?'active':i<step?'complete':'')+'" '+(i===step?'aria-current="step"':'')+'>'+(i+1)+'. '+escape(v)+'</li>').join('');
 $('step-title').textContent=t.steps[step];$('back').textContent=t.back;$('back').hidden=step===0;$('next').textContent=step===2?t.send:t.next;
 $('status').textContent='';
 let html='';
 if(step===0){
  html=field('brand',t.brand,t.brandPh)+select('industry',t.industry,t.industries);
  if(state.industry==='6')html+=field('other',t.other);
  html+=field('country',t.country,t.countryPh)+field('about',t.about,t.aboutPh,'textarea');
  html+='<section class="social"><h3>'+escape(t.social)+'</h3><p class="hint">'+escape(t.socialIntro)+'</p>';
  ['facebook','instagram','tiktok'].forEach((k,i)=>html+=field(k,t.socials[i],t.socialPh[i],'url',false));html+='</section>';
  if(lang==='ar')html+='<p class="hint">الخانات دي اختيارية، ابعت اللينكات المتاحة عندك.</p>';
 }else if(step===1){
  html=radios('store',t.hasStore,t.storeOptions);
  if(state.store==='1')html+=field('platform',t.platform,t.platformPh);
  if(state.store==='0'||state.store==='1')html+=field('storeUrl',t.storeLink,t.storePh,'url');
  html+=radios('service',t.service,t.services)+field('project',t.project,t.projectPh,'textarea',false);
 }else{
  if(state.service==='0')html+=radios('newBudget',t.budget,t.budgets);
  if(state.service==='1')html+=field('redesignBudget',t.budget,t.budgetPh);
  if(state.service==='2')html+=field('improve',t.improve,t.improvePh,'textarea')+field('refs',t.refs,t.refsPh,'textarea',false)+field('devBudget',t.devBudget,t.devPh);
  html+=radios('when',t.when,t.times);
  if(state.when==='4')html+=field('date',t.date,'dd/mm/yy');
  html+=field('name',t.name,t.namePh);
  html+='<fieldset><legend>'+escape(t.phone)+requiredMark+'</legend><div class="phone">'+countryPicker()+'<input type="tel" name="phone" autocomplete="tel-national" placeholder="'+escape(t.phonePh)+'" value="'+escape(state.phone||'')+'" dir="ltr" required></div><p class="hint"><svg width="18" height="18" class="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg> '+escape(t.phoneHint)+'</p><div class="error" id="err-phone">'+escape(errors.phone||'')+'</div></fieldset>';
 }
 fields.innerHTML=html;
 fitTextareas();
}
function clearKeys(keys){keys.forEach(k=>{delete state[k];delete errors[k]})}
function changed(k,v){
 const old=state[k];state[k]=v;delete errors[k];
 const err=$('err-'+k);if(err)err.textContent='';
 if(old===v)return;
 if(k==='industry'&&v!=='6')clearKeys(['other']);
 if(k==='store')clearKeys(['platform','storeUrl']);
 if(k==='service')clearKeys(['newBudget','redesignBudget','improve','refs','devBudget']);
 if(k==='when'&&v!=='4')clearKeys(['date']);
 if(['industry','store','service','when'].includes(k)){render();const el=form.querySelector(k==='industry'?'.choice-picker summary':'[name="'+k+'"]:checked');if(el)el.focus()}
 saveDraft();
}
form.addEventListener('input',e=>{
 if(e.target.name==='date'){
  const digits=e.target.value.replace(/[٠-٩۰-۹]/g,ch=>String(ch.charCodeAt(0)-(ch>='۰'&&ch<='۹'?0x6f0:0x660))).replace(/\D/g,'').slice(0,6);
  e.target.value=digits.slice(0,2)+(digits.length>2?'/'+digits.slice(2,4):'')+(digits.length>4?'/'+digits.slice(4,6):'');
 }
 if(e.target.tagName==='TEXTAREA')fitTextareas();
 if(e.target.id==='country-search'){
  const panel=e.target.closest('.country-panel'),q=e.target.value.trim().toLocaleLowerCase();
  let count=0;panel.querySelectorAll('.country-option').forEach(el=>{el.hidden=!el.dataset.search.toLocaleLowerCase().includes(q);if(!el.hidden)count++});
  panel.querySelector('.country-empty').hidden=count>0;return;
 }
 if(e.target.name){start();changed(e.target.name,e.target.value)}
});
window.addEventListener?.('resize',fitTextareas);
document.fonts?.ready.then(fitTextareas);
form.addEventListener('click',e=>{
 const choice=e.target.closest('[data-choice]');
 if(choice){start();const picker=choice.closest('.choice-picker');picker.open=false;changed(choice.dataset.choice,choice.dataset.value);form.querySelector('.choice-picker summary')?.focus();return}
 const option=e.target.closest('[data-country]');if(!option)return;
 const picker=option.closest('.country-picker'),iso=option.dataset.country;
 changed('dialCountry',iso);
 const code=countries.find(([id])=>id===iso)[1],summary=picker.querySelector('summary');
 summary.innerHTML=flag(iso)+'<span>'+escape(countryName(iso))+' <b dir="ltr">+'+code+'</b></span><i aria-hidden="true"></i>';
 picker.querySelectorAll('[data-country]').forEach(el=>el.setAttribute('aria-pressed',String(el===option)));
 picker.open=false;summary.focus();
});
form.addEventListener('keydown',e=>{
 const choice=e.target.closest('.choice-picker');
 if(choice&&e.key==='Escape'){choice.open=false;choice.querySelector('summary').focus();e.preventDefault();return}
 const picker=e.target.closest('.country-picker');if(!picker)return;
 if(e.key==='Escape'){picker.open=false;picker.querySelector('summary').focus();e.preventDefault()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();picker.open=true;
  const items=[...picker.querySelectorAll('[data-country]')].filter(el=>!el.hidden);
  const i=items.indexOf(e.target),next=e.key==='ArrowDown'?Math.min(i+1,items.length-1):Math.max(i-1,0);
  items[next]?.focus();
 }
});
form.addEventListener('focusout',e=>{
 const choice=e.target.closest('.choice-picker');
 if(choice&&(!e.relatedTarget||!choice.contains(e.relatedTarget)))choice.open=false;
 const picker=e.target.closest('.country-picker');
 if(picker&&(!e.relatedTarget||!picker.contains(e.relatedTarget)))picker.open=false;
});
form.addEventListener('change',e=>{if(e.target.name&&state[e.target.name]!==e.target.value){start();changed(e.target.name,e.target.value)}});
function validUrl(v){try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)&&!!u.hostname}catch{return false}}
function isoDate(v){
 const m=/^(\d{2})\/(\d{2})\/(\d{2})$/.exec(v||'');if(!m)return '';
 const day=Number(m[1]),month=Number(m[2]),year=2000+Number(m[3]);
 const d=new Date(year,month-1,day);
 return d.getFullYear()===year&&d.getMonth()===month-1&&d.getDate()===day?year+'-'+m[2]+'-'+m[1]:'';
}
function validate(){
 errors={};const t=c();
 const required=[...form.querySelectorAll('[required]')];
 for(const el of required){
  const k=el.name;if(k==='phone'||k==='dialCountry')continue;
  if(!String(state[k]??'').trim())errors[k]=t.required;
 }
 for(const el of form.querySelectorAll('input[type="url"]'))if(state[el.name]&&!validUrl(state[el.name]))errors[el.name]=t.url;
 if(step===2){
  const digits=(state.phone||'').replace(/\D/g,'');
  const code=countries.find(x=>x[0]===state.dialCountry)?.[1]||'';
  const national=digits.replace(/^0+/,'');
  if(national.length<6||national.length+code.length>15)errors.phone=t.phoneError;
  if(state.when==='4'&&state.date&&!isoDate(state.date))errors.date=t.dateError;
 }
 for(const [k,v] of Object.entries(errors)){const el=$('err-'+k);if(el)el.textContent=v}
 const first=Object.keys(errors)[0];if(first){const el=form.querySelector(first==='industry'?'.choice-picker summary':'[name="'+first+'"]');if(el)el.focus();return false}return true;
}
function payload(){
 const code=countries.find(x=>x[0]===state.dialCountry)?.[1]||'';
 const number=(state.phone||'').replace(/\D/g,'').replace(/^0+/,'');
 const str=k=>(state[k]||'').trim()||null;
 return {language:lang,brand_name:str('brand'),industry:copy.en.industries[Number(state.industry)],other_industry:state.industry==='6'?str('other'):null,target_country:str('country'),brand_description:str('about'),
  facebook_url:str('facebook'),instagram_url:str('instagram'),tiktok_url:str('tiktok'),
  store_status:['shopify','other','none'][Number(state.store)],store_platform:state.store==='1'?str('platform'):state.store==='0'?'Shopify':null,store_url:state.store==='2'?null:str('storeUrl'),
  requested_service:['new_store','redesign','customize'][Number(state.service)],project_description:str('project'),
  new_store_budget:state.service==='0'?copy.en.budgets[Number(state.newBudget)]:null,redesign_budget:state.service==='1'?str('redesignBudget'):null,
  improvement_description:state.service==='2'?str('improve'):null,reference_links:state.service==='2'?str('refs'):null,development_budget:state.service==='2'?str('devBudget'):null,
  expected_start:['asap','2_weeks','1_month','2_3_months','specific_date'][Number(state.when)],specific_start_date:state.when==='4'?isoDate(state.date):null,
  client_name:str('name'),whatsapp_country_code:'+'+code,whatsapp_number:number,whatsapp_e164:'+'+code+number,...attribution};
}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy||done||!validate())return;
 if(step<2){event('form_step_'+(step+1)+'_completed');step++;errors={};render();$('step-title').focus();return}
 if(!CONFIG.submissionEndpoint){$('status').textContent=c().unconfigured;event('form_submit_error');return}
 busy=true;$('next').disabled=true;$('back').disabled=true;$('language').disabled=true;$('next').textContent=c().sending;$('status').textContent='';
 try{
  const response=await fetch(CONFIG.submissionEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload())});
  const result=await response.json();
  if(!response.ok||result.saved!==true)throw Error('Save not confirmed');
  done=true;try{sessionStorage.removeItem(draftKey)}catch{}event('form_submit_success');showSuccess();
 }catch{event('form_submit_error');$('status').textContent=c().retry}
 finally{busy=false;$('next').disabled=false;$('back').disabled=false;$('language').disabled=false;if(!done)$('next').textContent=c().send}
});
function successSeal(){
 const edge=Array.from({length:240},(_,i)=>{
  const a=i*Math.PI*2/240,r=72+3.5*Math.cos(12*a);
  return (100+r*Math.cos(a)).toFixed(2)+','+(87+r*Math.sin(a)).toFixed(2);
 }).join(' ');
 return '<svg class="success-seal" viewBox="0 0 200 210" aria-hidden="true"><defs><linearGradient id="seal-red" x2=".8" y2="1"><stop stop-color="#ffb5a7"/><stop offset=".35" stop-color="#f0444e"/><stop offset="1" stop-color="#8d001b"/></linearGradient><radialGradient id="seal-center" cx=".35" cy=".25" r=".85"><stop stop-color="#ff7770"/><stop offset=".65" stop-color="#d91a36"/><stop offset="1" stop-color="#870019"/></radialGradient></defs><g fill="url(#seal-red)" stroke="#ff646d" stroke-width="2" stroke-linejoin="round"><path d="M54 125 38 184 62 177 76 198 94 146Z"/><path d="m106 146 18 52 14-21 24 7-16-59Z"/><polygon points="'+edge+'"/></g><circle cx="100" cy="87" r="59" fill="#880820" stroke="#ff807c" stroke-width="3"/><circle cx="100" cy="87" r="52" fill="url(#seal-center)" stroke="#ff5965" stroke-width="2"/><path d="m75 87 17 17 34-36" fill="none" stroke="#ffd4c9" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><g fill="#ff6265"><path d="m175 16 4 9 9 4-9 4-4 9-4-9-9-4 9-4Z"/><path d="m23 129 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z"/><circle cx="23" cy="41" r="3"/><circle cx="185" cy="65" r="3"/></g></svg>';
}
function showSuccess(){
 document.querySelector('.shell').classList.add('is-success');
 $('heading').hidden=true;document.querySelector('.price').hidden=true;
 $('form-area').hidden=true;$('success').hidden=false;
 const progress=c().steps.map((v,i)=>'<li class="complete"><span class="step-check">✓</span><span>'+escape(v)+'</span></li>').join('');
 $('success').innerHTML='<ol class="progress success-progress">'+progress+'</ol><div class="success-content">'+successSeal()+'<h2>'+escape(c().success)+'</h2><p class="success-thanks">'+escape(c().thanks)+'</p><div class="next-panel"><h3>'+escape(c().whatsNext)+'</h3><p>'+escape(c().nextText)+'</p></div></div>';
 $('success').focus();
}
$('back').addEventListener('click',()=>{if(step>0&&!busy){step--;errors={};render();$('step-title').focus()}});
$('language').addEventListener('click',()=>{if(busy)return;lang=lang==='en'?'ar':'en';errors={};render();if(done)showSuccess()});
restoreDraft();render();
