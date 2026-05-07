const GOAL=1460;
const MEALS=[
  {id:'breakfast',name:'الإفطار',emoji:'🌅',time:'8:00 صباحاً',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'b1',name:'2 بياض بيض',detail:'بديل: 30 جرام لحوم',cal:34,prot:7,carb:0,fat:0,fiber:0,sugar:0,sodium:110},
    {id:'b2',name:'لحوم / برجر مشوى / كبدة (30g)',detail:'1 علبة كبريت صغيرة',cal:65,prot:9,carb:0,fat:3,fiber:0,sugar:0,sodium:50},
    {id:'b3',name:'سجق / بط / رومى / فراخ (30g)',detail:'1 علبة كبريت صغيرة',cal:70,prot:8,carb:0,fat:4,fiber:0,sugar:0,sodium:220},
    {id:'b4',name:'معلبات أسماك مصفاة (30g)',detail:'1 علبة كبريت صغيرة',cal:55,prot:10,carb:0,fat:1,fiber:0,sugar:0,sodium:140},
    /* ── دهون (اختر واحداً) ── */
    {id:'b5',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'b6',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'b7',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'b8',name:'بذور شيا / بذور كتان (م.ك كبيرة)',detail:'15g',cal:72,prot:2,carb:4,fat:5,fiber:4,sugar:0,sodium:4},
    {id:'b9',name:'جوز الهند المبشور (م.ك كبيرة)',detail:'15g',cal:83,prot:1,carb:3,fat:8,fiber:2,sugar:1,sodium:4},
    {id:'b10',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'b11',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'b12',name:'أفوكادو (50g)',detail:'يضاف للجبن أو البيض أو الفول',cal:80,prot:1,carb:4,fat:7,fiber:3,sugar:0,sodium:4},
    /* ── خضروات ── */
    {id:'b13',name:'خضروات متنوعة (½ كوب = 100g)',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── لبن ── */
    {id:'b14',name:'لبن خالى الدسم خالى اللاكتوز (1 كوب = 250g)',detail:'كامل الكوب',cal:90,prot:9,carb:12,fat:0,fiber:0,sugar:12,sodium:130},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'b15',name:'⅓ رغيف خبز تموين بلدى',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'b16',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'b17',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'b18',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'b19',name:'شوفان مطهى / كينوا / بليلة (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:4,carb:20,fat:2,fiber:3,sugar:1,sodium:5},
    {id:'b20',name:'بطاطا / بطاطس / قرع عسلى (½ كوب = 100g)',detail:'100g مطهى',cal:86,prot:2,carb:20,fat:0,fiber:2,sugar:2,sodium:5},
  ]},
  {id:'lunch',name:'الغداء',emoji:'☀️',time:'1:00 - 2:00 م',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'l1',name:'لحوم / برجر مشوى / كبدة (60g)',detail:'2 علبة كبريت صغيرة',cal:130,prot:18,carb:0,fat:6,fiber:0,sugar:0,sodium:100},
    {id:'l2',name:'سنجق / بط / رومى / باتيه مشوى (60g)',detail:'2 علبة كبريت صغيرة',cal:140,prot:16,carb:0,fat:8,fiber:0,sugar:0,sodium:440},
    {id:'l3',name:'شاورما فراخ / حمام / أرانب (60g)',detail:'2 علبة كبريت صغيرة',cal:120,prot:17,carb:0,fat:5,fiber:0,sugar:0,sodium:80},
    {id:'l4',name:'جمبرى مخلى مسلوق / مشوى / بالفرن (60g)',detail:'2 علبة كبريت صغيرة',cal:72,prot:15,carb:0,fat:1,fiber:0,sugar:0,sodium:300},
    {id:'l5',name:'فول مدشوش (1 كوب = 200g = 8 م.ك)',detail:'بديل البروتين',cal:180,prot:12,carb:30,fat:1,fiber:8,sugar:1,sodium:400},
    {id:'l6',name:'عدس شورية (1 كوب = 200g = 8 م.ك)',detail:'بديل البروتين',cal:160,prot:12,carb:28,fat:1,fiber:8,sugar:2,sodium:10},
    /* ── دهون (اختر واحداً) ── */
    {id:'l7',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'l8',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'l9',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'l10',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'l11',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    /* ── خضروات طازجة ── */
    {id:'l12',name:'خضروات طازجة متنوعة',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── خضار مطهى ── */
    {id:'l13',name:'خضار مطهى (⅓ كوب = 50g)',detail:'ماعدا الخضروات النشوية — بدون قشور أو بذور',cal:20,prot:1,carb:4,fat:0,fiber:2,sugar:2,sodium:15},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'l14',name:'أرز (أبيض/بنى/بسمتى/كشرى) (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:2,carb:24,fat:0,fiber:0,sugar:0,sodium:0},
    {id:'l15',name:'ماكرونة / شوفان / لسان عصفور (3 م.ك)',detail:'30g',cal:105,prot:4,carb:21,fat:1,fiber:1,sugar:1,sodium:3},
    {id:'l16',name:'برغل / فريك / شعير (3 م.ك ممسوحة)',detail:'30g',cal:100,prot:3,carb:21,fat:1,fiber:3,sugar:0,sodium:5},
    {id:'l17',name:'⅓ رغيف خبز تموين بلدى كبير',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'l18',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'l19',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'l20',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'l21',name:'بطاطس / قلقاس / بسلة (½ كوب مطهى = 100g)',detail:'100g',cal:86,prot:2,carb:20,fat:0,fiber:3,sugar:2,sodium:5},
  ]},
  {id:'dinner',name:'العشاء',emoji:'🌙',time:'9:00 مساءً',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'d1',name:'2 بياض بيض',detail:'بديل: 30 جرام لحوم',cal:34,prot:7,carb:0,fat:0,fiber:0,sugar:0,sodium:110},
    {id:'d2',name:'لحوم / برجر مشوى / كبدة (30g)',detail:'1 علبة كبريت صغيرة',cal:65,prot:9,carb:0,fat:3,fiber:0,sugar:0,sodium:50},
    {id:'d3',name:'سجق / بط / رومى / فراخ (30g)',detail:'1 علبة كبريت صغيرة',cal:70,prot:8,carb:0,fat:4,fiber:0,sugar:0,sodium:220},
    {id:'d4',name:'جبنة لبن طبيعى — دومتى / شيدر / موتزيريلا (30g)',detail:'2 علبة كبريت صغيرة',cal:90,prot:6,carb:1,fat:7,fiber:0,sugar:0,sodium:180},
    {id:'d5',name:'فتيلو / جبنة مزارع دينا / لبنة (30g)',detail:'2 علبة كبريت صغيرة',cal:75,prot:5,carb:2,fat:6,fiber:0,sugar:1,sodium:200},
    {id:'d6',name:'فول سودانى / مكسرات (م.ك كبيرة)',detail:'20g — بدون سكر',cal:115,prot:4,carb:4,fat:10,fiber:2,sugar:1,sodium:5},
    {id:'d7',name:'فول مدشوش (½ كوب = 100g = 4 م.ك)',detail:'بديل البروتين',cal:90,prot:6,carb:15,fat:0,fiber:4,sugar:0,sodium:200},
    {id:'d8',name:'شورية عدس (½ كوب = 100g = 4 م.ك)',detail:'بديل البروتين',cal:80,prot:6,carb:14,fat:0,fiber:4,sugar:1,sodium:5},
    /* ── دهون (اختر واحداً) ── */
    {id:'d9',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'d10',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'d11',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'d12',name:'بذور شيا / بذور كتان (م.ك كبيرة)',detail:'15g',cal:72,prot:2,carb:4,fat:5,fiber:4,sugar:0,sodium:4},
    {id:'d13',name:'جوز الهند المبشور (م.ك كبيرة)',detail:'15g',cal:83,prot:1,carb:3,fat:8,fiber:2,sugar:1,sodium:4},
    {id:'d14',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'d15',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'d16',name:'أفوكادو (50g)',detail:'يضاف للجبن أو البيض أو الفول',cal:80,prot:1,carb:4,fat:7,fiber:3,sugar:0,sodium:4},
    /* ── خضروات ── */
    {id:'d17',name:'خضروات متنوعة',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'d18',name:'⅓ رغيف خبز تموين بلدى',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'d19',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'d20',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'d21',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'d22',name:'شوفان مطهى / كينوا / بليلة (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:4,carb:20,fat:2,fiber:3,sugar:1,sodium:5},
    {id:'d23',name:'بطاطا / بطاطس / قرع عسلى (1 كوب = 100g)',detail:'100g',cal:86,prot:2,carb:20,fat:0,fiber:2,sugar:2,sodium:5},
  ]},
  {id:'snack',name:'الوجبة البينية',emoji:'🍎',time:'موزعة على مدار اليوم',items:[
    /* ── بروتين مكمل ── */
    {id:'sn0',name:'واي بروتين إيزوليت (1 سكوب)',detail:'~30g مسحوق · يُحضّر بالماء أو اللبن الخالى الدسم · يُؤخذ سكوبان على مدار اليوم',cal:120,prot:25,carb:2,fat:1,fiber:0,sugar:1,sodium:80},
    /* ── لبن ── */
    {id:'sn1',name:'لبن كامل الدسم خالى اللاكتوز (1 كوب = 250g)',detail:'',cal:150,prot:8,carb:12,fat:8,fiber:0,sugar:12,sodium:120},
    /* ── فاكهة (اختر واحدة) ── */
    {id:'sn2',name:'موز أخضر صغير / تفاح أخضر / كمثرى / جوافة (1 ثمرة = 100g)',detail:'100g',cal:60,prot:1,carb:15,fat:0,fiber:3,sugar:10,sodium:1},
    {id:'sn3',name:'كيوى / برتقال / خوخ / برقوق / شمشم (1 ثمرة)',detail:'100g',cal:55,prot:1,carb:13,fat:0,fiber:2,sugar:9,sodium:1},
    {id:'sn4',name:'شمام / توت / فراولة / بطيخ (1 كوب مقطع = 200g)',detail:'200g',cal:60,prot:1,carb:14,fat:0,fiber:2,sugar:10,sodium:5},
    {id:'sn5',name:'كريز / رمان / مانجو (½ كوب مقطع = 100g)',detail:'100g',cal:70,prot:1,carb:17,fat:0,fiber:2,sugar:14,sodium:1},
    {id:'sn6',name:'2 برقوق / 3 مشمش / 2 تين شوكى / 1 تين برشومى',detail:'حبات صغيرة',cal:45,prot:1,carb:11,fat:0,fiber:2,sugar:8,sodium:1},
    {id:'sn7',name:'3 بلح / 10 حبة عنب',detail:'',cal:60,prot:0,carb:16,fat:0,fiber:1,sugar:13,sodium:1},
    {id:'sn8',name:'فواكه مجففة (¼ كوب = 50g)',detail:'50g',cal:120,prot:1,carb:32,fat:0,fiber:2,sugar:28,sodium:5},
    /* ── بديل الفاكهة ── */
    {id:'sn9',name:'3 م.ص سكر / عسل / مربى / تمر / ديبس تمر أو رمان',detail:'= حصة فاكهة',cal:55,prot:0,carb:15,fat:0,fiber:0,sugar:14,sodium:2},
  ]},
];
const MEDS=[
  {id:'m1',name:'Gast-Reg',dose:'قبل الإفطار',reason:'قبل الأكل',time:'صباحاً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m2',name:'Centrum',dose:'بعد الإفطار',reason:'مكمل فيتامينات',time:'صباحاً',emoji:'🌟',bg:'#FEF3E2'},
  {id:'m3',name:'Semabot',dose:'قرص — بعد الإفطار',reason:'بروبيوتيك',time:'صباحاً',emoji:'🧬',bg:'#F0EBFD'},
  {id:'m4',name:'Enterogermina',dose:'أمبول — صباحاً',reason:'بروبيوتيك معوى',time:'صباحاً',emoji:'🫙',bg:'#E6FAF4'},
  {id:'m5',name:'Gast-Reg',dose:'قبل الغداء',reason:'قبل الأكل',time:'مساءً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m6',name:'Gast-Reg',dose:'قبل العشاء',reason:'قبل الأكل',time:'مساءً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m7',name:'Semabot',dose:'قرص — بعد العشاء',reason:'بروبيوتيك',time:'مساءً',emoji:'🧬',bg:'#F0EBFD'},
];

let water=0,sel={},selTimes={},meds={},hist=[];
try{const s=JSON.parse(localStorage.getItem('abdo_v3')||'{}');water=s.w||0;sel=s.s||{};selTimes=s.st||{};meds=s.m||{};hist=s.h||[];}catch(e){}
const persist=()=>localStorage.setItem('abdo_v3',JSON.stringify({w:water,s:sel,st:selTimes,m:meds,h:hist}));
const fmtTime=()=>{const n=new Date();return n.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});}

const todayShort=()=>new Date().toLocaleDateString('ar-EG',{month:'short',day:'numeric'});
const todayFull=()=>new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
document.getElementById('hdr-date').textContent=todayShort();

const totals=()=>{
  const t={cal:0,prot:0,carb:0,fat:0,fiber:0,sugar:0,sodium:0};
  MEALS.forEach(m=>m.items.forEach(it=>{if(sel[it.id]){const q=sel[it.id];t.cal+=it.cal*q;t.prot+=it.prot*q;t.carb+=it.carb*q;t.fat+=it.fat*q;t.fiber+=it.fiber*q;t.sugar+=it.sugar*q;t.sodium+=it.sodium*q;}}));
  return t;
};
const selItems=()=>{const a=[];MEALS.forEach(m=>m.items.forEach(it=>{if(sel[it.id])a.push({...it,qty:sel[it.id]});}));return a;};

function updateHeader(){
  const t=totals();
  const pct=Math.min(100,Math.round(t.cal/GOAL*100));
  document.getElementById('ring-num').textContent=t.cal;
  document.getElementById('hdr-con').textContent=t.cal.toLocaleString('ar');
  document.getElementById('hdr-rem').textContent=Math.max(0,GOAL-t.cal).toLocaleString('ar');
  document.getElementById('mp-p').textContent=t.prot+'g';
  document.getElementById('mp-c').textContent=t.carb+'g';
  document.getElementById('mp-f').textContent=t.fat+'g';
  const circ=194.8;
  document.getElementById('ring-arc').style.strokeDashoffset=Math.round(circ-(circ*pct/100));
}

function renderWater(){
  const c=document.getElementById('wcups');c.innerHTML='';
  for(let i=0;i<8;i++){
    const d=document.createElement('div');d.className='cup'+(i<water?' on':'');
    d.onclick=()=>{
      const prev=water;
      water=i<water?i:i+1;
      persist();
      renderWater();
      updateHeader();
      const badge=document.getElementById('wbadge');
      if(badge){
        badge.style.transform='scale(1.18)';
        badge.style.background=water>=8?'var(--blue)':'var(--blue-bg)';
        badge.style.color=water>=8?'#fff':'#004E7A';
        setTimeout(()=>{badge.style.transform='';},200);
      }
      if(water===8) showToast('🎉 أحسنت! أكملت 2 لتر ماء اليوم');
    };
    c.appendChild(d);
  }
  const badge=document.getElementById('wbadge');
  if(badge){
    badge.textContent=water+' / 8';
    badge.style.background=water>=8?'var(--blue)':'var(--blue-bg)';
    badge.style.color=water>=8?'#fff':'#004E7A';
  }
}
renderWater();

/* ── Category config per meal ── */
const MEAL_CATS={
  breakfast:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['b1','b2','b3','b4']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['b5','b6','b7','b8','b9','b10','b11','b12']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['b13']},
    {key:'milk',label:'لبن',icon:'ti-glass',color:'#0088CC',ids:['b14']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['b15','b16','b17','b18','b19','b20']},
  ],
  lunch:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['l1','l2','l3','l4','l5','l6']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['l7','l8','l9','l10','l11']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['l12','l13']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['l14','l15','l16','l17','l18','l19','l20','l21']},
  ],
  dinner:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['d1','d2','d3','d4','d5','d6','d7','d8']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['d9','d10','d11','d12','d13','d14','d15','d16']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['d17']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['d18','d19','d20','d21','d22','d23']},
  ],
  snack:[
    {key:'supp', label:'مكمل',icon:'ti-barbell',color:'#EF4444',ids:['sn0']},
    {key:'milk',label:'لبن',icon:'ti-glass',color:'#0088CC',ids:['sn1']},
    {key:'fruit',label:'فاكهة',icon:'ti-apple',color:'#22C55E',ids:['sn2','sn3','sn4','sn5','sn6','sn7','sn8','sn9']},
  ],
};

const MEAL_COLORS={
  breakfast:{bg:'linear-gradient(135deg,#FFF7E6,#FEF3D0)',accent:'#F59E0B',iconBg:'#FEF3E2'},
  lunch:    {bg:'linear-gradient(135deg,#E6F9F0,#D0F0E4)',accent:'#00B87A',iconBg:'#E6FAF4'},
  dinner:   {bg:'linear-gradient(135deg,#EDE9FE,#DDD6FE)',accent:'#7B52CC',iconBg:'#F0EBFD'},
  snack:    {bg:'linear-gradient(135deg,#FFE4E1,#FFD6CC)',accent:'#EF4444',iconBg:'#FEECEC'},
};

const CAT_DOT_COLOR={prot:'#00B87A',fat:'#E8940A',veg:'#22C55E',carb:'#8B5CF6',milk:'#0088CC',fruit:'#EF4444'};

// Track active category filter per meal
const mealCatFilter={};

function getCatForItem(mealId,itemId){
  const cats=MEAL_CATS[mealId]||[];
  for(const c of cats){if(c.ids.includes(itemId))return c.key;}
  return null;
}

function renderMeals(){
  const w=document.getElementById('meals-wrap');w.innerHTML='';
  MEALS.forEach(m=>{
    const cnt=m.items.filter(it=>sel[it.id]).length;
    const mCal=m.items.reduce((s,it)=>s+(sel[it.id]?it.cal*sel[it.id]:0),0);
    const colors=MEAL_COLORS[m.id]||{bg:'#F7F8FA',accent:'#00B87A',iconBg:'#E6FAF4'};
    const cats=MEAL_CATS[m.id]||[];
    const activeCat=mealCatFilter[m.id]||'all';

    // Filter items
    const visibleItems=activeCat==='all'?m.items:m.items.filter(it=>{
      const cat=cats.find(c=>c.ids.includes(it.id));
      return cat&&cat.key===activeCat;
    });

    const div=document.createElement('div');div.className='meal-block';
    div.innerHTML=`
      <div class="meal-hdr" onclick="toggleMeal('${m.id}')" style="background:${colors.bg}">
        <div class="meal-emoji-wrap" style="background:${colors.iconBg}">
          <span class="meal-emoji">${m.emoji}</span>
        </div>
        <div class="meal-meta">
          <div class="meal-meta-name">${m.name}</div>
          <div class="meal-meta-sub">
            <i class="ti ti-clock" style="font-size:10px"></i>${m.time}${mCal?' · <b style="color:'+colors.accent+'">'+mCal+' kcal</b>':''}
          </div>
        </div>
        ${cnt?`<div class="meal-cnt">${cnt} ✓</div>`:''}
        <i class="ti ti-chevron-left meal-chev" id="chev-${m.id}"></i>
      </div>
      <div class="meal-items" id="mi-${m.id}">
        ${cats.length>1?`
        <div class="cat-tabs" id="tabs-${m.id}">
          <div class="cat-tab${activeCat==='all'?' active':''}" onclick="setCat('${m.id}','all',event)">
            <i class="ti ti-layout-list"></i> الكل
          </div>
          ${cats.map(c=>`
            <div class="cat-tab${activeCat===c.key?' active':''}" onclick="setCat('${m.id}','${c.key}',event)" style="${activeCat===c.key?'background:'+c.color+';border-color:'+c.color:''}">
              <i class="ti ${c.icon}"></i> ${c.label}
            </div>
          `).join('')}
        </div>`:''}
        <div class="food-grid">
          ${visibleItems.map(it=>{
            const isOn=!!sel[it.id];
            const cat=cats.find(c=>c.ids.includes(it.id));
            const dotColor=cat?cat.color:'#ccc';
            return `
            <div class="fitem${isOn?' selected':''}" onclick="toggleFood('${it.id}')">
              <div class="fchk${isOn?' on':''}" id="chk-${it.id}">${isOn?'<i class="ti ti-check"></i>':''}</div>
              <div class="fcat-dot" style="background:${dotColor}"></div>
              <div class="fitem-info">
                <div class="fitem-name${isOn?' selected-name':''}">${it.name}</div>
                <div class="fitem-detail">${it.detail}</div>
              </div>
              <div class="fitem-right">
                <div class="fitem-cal${isOn?' selected-cal':''}">${it.cal} <span style="font-size:9px;font-weight:500;color:var(--txt3)">kcal</span></div>
                <div class="fitem-macros">
                  <span class="fmacro fmacro-p">ب${it.prot}g</span>
                  <span class="fmacro fmacro-c">ك${it.carb}g</span>
                  <span class="fmacro fmacro-f">د${it.fat}g</span>
                </div>
                ${isOn?`<div class="qty-row" onclick="event.stopPropagation()"><button class="qbtn" onclick="chQty('${it.id}',-1)">−</button><div class="qnum">${sel[it.id]}</div><button class="qbtn" onclick="chQty('${it.id}',1)">+</button></div>`:''}
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
    w.appendChild(div);
  });
  renderLog();updateNF();updateHeader();
}

function setCat(mealId,cat,e){
  e.stopPropagation();
  mealCatFilter[mealId]=cat;
  // ensure open
  const mi=document.getElementById('mi-'+mealId);
  if(mi)mi.classList.add('open');
  const chev=document.getElementById('chev-'+mealId);
  if(chev)chev.classList.add('open');
  renderMeals();
  // re-open
  const mi2=document.getElementById('mi-'+mealId);
  if(mi2)mi2.classList.add('open');
  const chev2=document.getElementById('chev-'+mealId);
  if(chev2)chev2.classList.add('open');
}

function toggleMeal(id){
  const mi=document.getElementById('mi-'+id);
  const ch=document.getElementById('chev-'+id);
  mi.classList.toggle('open');
  ch.classList.toggle('open');
}
function toggleFood(id){
  // find which meal this item belongs to
  let mealId=null;
  MEALS.forEach(m=>m.items.forEach(it=>{if(it.id===id)mealId=m.id;}));
  const wasOn=!!sel[id];
  if(sel[id]){delete sel[id];delete selTimes[id];}else{sel[id]=1;selTimes[id]=fmtTime();}
  persist();
  renderMeals();
  if(mealId){
    const mi=document.getElementById('mi-'+mealId);
    if(mi)mi.classList.add('open');
    const ch=document.getElementById('chev-'+mealId);
    if(ch)ch.classList.add('open');
  }
  if(!wasOn){
    // brief calorie flash feedback
    const ring=document.getElementById('ring-num');
    if(ring){ring.style.transform='scale(1.15)';ring.style.color='var(--teal)';setTimeout(()=>{ring.style.transform='';},200);}
  }
}
function chQty(id,d){
  let mealId=null;
  MEALS.forEach(m=>m.items.forEach(it=>{if(it.id===id)mealId=m.id;}));
  const v=(sel[id]||1)+d;
  if(v<1)delete sel[id];else sel[id]=v;
  persist();
  renderMeals();
  if(mealId){
    const mi=document.getElementById('mi-'+mealId);
    if(mi)mi.classList.add('open');
    const ch=document.getElementById('chev-'+mealId);
    if(ch)ch.classList.add('open');
  }
}

function renderLog(){
  const list=document.getElementById('log-list');
  const items=selItems();
  if(!items.length){list.innerHTML='<div class="empty-msg"><i class="ti ti-bowl"></i>لم تختر أي وجبة بعد</div>';return;}
  list.innerHTML=items.map(it=>`
    <div class="log-item">
      <div class="log-dot"></div>
      <div class="log-name">${it.name}${selTimes[it.id]?`<span style="display:block;font-size:9.5px;color:var(--txt3);margin-top:2px;font-weight:500"><i class="ti ti-clock" style="font-size:9px"></i> ${selTimes[it.id]}</span>`:''}</div>
      <span class="log-qty">×${it.qty}</span>
      <div class="log-cal">${it.cal*it.qty} kcal</div>
      <i class="ti ti-x log-x" onclick="toggleFood('${it.id}')"></i>
    </div>
  `).join('');
}

function updateNF(){
  const t=totals();
  const pct=v=>Math.min(100,Math.round(v));
  const cp=pct(t.cal/GOAL*100);
  document.getElementById('nf-con').textContent=t.cal;
  document.getElementById('nf-rem').textContent=Math.max(0,GOAL-t.cal);
  document.getElementById('nf-cbar').style.width=cp+'%';
  document.getElementById('nf-cbar').className='prog-fill'+(t.cal>GOAL?' over':'');
  document.getElementById('nf-cpct').textContent=cp+'%';
  document.getElementById('nf-prot').textContent=t.prot+'g';
  document.getElementById('nf-carb').textContent=t.carb+'g';
  document.getElementById('nf-fat').textContent=t.fat+'g';
  document.getElementById('nf-fiber').textContent=t.fiber+'g';
  document.getElementById('nf-sugar').textContent=t.sugar+'g';
  document.getElementById('nf-sodium').textContent=t.sodium+'mg';
  document.getElementById('bar-p').style.width=pct(t.prot/120*100)+'%';
  document.getElementById('bar-c').style.width=pct(t.carb/160*100)+'%';
  document.getElementById('bar-f').style.width=pct(t.fat/50*100)+'%';
  document.getElementById('bpct-p').textContent=pct(t.prot/120*100)+'%';
  document.getElementById('bpct-c').textContent=pct(t.carb/160*100)+'%';
  document.getElementById('bpct-f').textContent=pct(t.fat/50*100)+'%';
  const bd=document.getElementById('nf-bd');
  const items=selItems();
  if(!items.length){bd.innerHTML='<div class="empty-msg"><i class="ti ti-salad"></i>لم تختر وجبات بعد</div>';return;}
  const cs=['#00B87A','#0088CC','#E8940A','#E03E3E','#7B52CC'];
  bd.innerHTML=items.map((it,i)=>`
    <div class="log-item">
      <div class="log-dot" style="background:${cs[i%cs.length]}"></div>
      <div class="log-name">${it.name}</div>
      <span class="log-qty">×${it.qty}</span>
      <div class="log-cal" style="color:${cs[i%cs.length]}">${it.cal*it.qty} kcal</div>
    </div>
  `).join('');
}

function renderMeds(){
  const grid=document.getElementById('med-grid');
  const groups={};
  MEDS.forEach(m=>{if(!groups[m.time])groups[m.time]=[];groups[m.time].push(m);});
  const icons={'صباحاً':'ti-sun','مساءً':'ti-moon'};
  grid.innerHTML=Object.keys(groups).map(t=>`
    <div class="med-tg">
      <div class="med-tg-lbl"><i class="ti ${icons[t]||'ti-clock'}"></i>${t}</div>
      ${groups[t].map(m=>`
        <div class="med-card${meds[m.id]?' taken':''}" onclick="toggleMed('${m.id}')">
          <div class="med-icon" style="background:${m.bg}">${m.emoji}</div>
          <div class="med-info">
            <div class="med-name">${m.name}</div>
            <div class="med-dose">${m.dose}</div>
            <div class="med-reason">${m.reason}</div>
          </div>
          <div class="med-toggle${meds[m.id]?' on':''}">${meds[m.id]?'<i class="ti ti-check" style="font-size:13px"></i>':''}</div>
        </div>
      `).join('')}
    </div>
  `).join('');
  const done=MEDS.filter(m=>meds[m.id]).length;
  document.getElementById('med-frac').textContent=done+' / '+MEDS.length;
  document.getElementById('med-pbar').style.width=Math.round(done/MEDS.length*100)+'%';
}
function toggleMed(id){
  meds[id]=!meds[id];
  persist();
  renderMeds();
  if(meds[id]){
    showToast('✅ تم تسجيل الدواء بنجاح');
  } else {
    showToast('↩️ تم إلغاء تسجيل الدواء');
  }
}
renderMeds();

function renderHistory(){
  const sw=document.getElementById('streak-wrap');
  const list=document.getElementById('hist-list');
  if(!hist.length){
    sw.innerHTML='';
    list.innerHTML='<div class="empty-msg"><i class="ti ti-calendar-off"></i>لا يوجد سجل بعد<br><span style="display:block;margin-top:4px;font-size:11px">احفظ يومك من تبويب الوجبات</span></div>';
    return;
  }
  const s=hist.length;
  sw.innerHTML=`
    <div class="streak-banner">
      <div><div class="streak-num">${s}</div><div class="streak-txt">يوم متتالي في السجل 🔥</div></div>
      <i class="ti ti-award streak-ico"></i>
    </div>
    <div class="motive"><i class="ti ti-sparkles"></i>${s>=7?'أداء استثنائي! أنت قدوة في الالتزام الصحي 💪':s>=3?'رائع! استمر على هذا الإيقاع المنتظم ✨':'كل يوم تُسجّله هو خطوة نحو صحة أفضل 🌱'}</div>
  `;
  list.innerHTML=hist.slice().reverse().map(day=>`
    <div class="hist-day">
      <div class="hist-dhdr" onclick="this.nextElementSibling.classList.toggle('open')">
        <i class="ti ti-calendar" style="font-size:16px;color:var(--txt3)"></i>
        <div class="hist-ddate">${day.date}</div>
        <div class="hist-dcal">${day.cal} kcal</div>
        <i class="ti ti-chevron-left" style="font-size:14px;color:var(--txt3)"></i>
      </div>
      <div class="hist-dbody">
        ${day.foods.length?`<div class="hist-sec"><div class="hist-slbl">الوجبات</div>${day.foods.map(f=>`<div class="hist-frow"><span>${f.n} ×${f.q}</span><span>${f.c} kcal</span></div>`).join('')}</div>`:''}
        <div class="hist-sec">
          <div class="hist-slbl">الماء</div>
          <div class="hist-water"><i class="ti ti-droplet"></i>${day.water} أكواب من 8</div>
        </div>
        <div class="hist-sec">
          <div class="hist-slbl">الأدوية</div>
          ${MEDS.map(m=>`<div class="hist-mrow"><span style="flex:1">${m.name} ${m.dose} (${m.time})</span><span class="hpill ${day.meds[m.id]?'ok':'no'}">${day.meds[m.id]?'تم':'فائت'}</span></div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function saveDay(){
  const items=selItems();
  if(!items.length&&water===0){showToast('⚠️ سجّل وجباتك أو الماء أولاً');return;}
  const t=totals();const k=todayKey();
  const day={k,date:todayFull(),cal:t.cal,water,foods:items.map(it=>({n:it.name,q:it.qty,c:it.cal*it.qty,t:selTimes[it.id]||''})),meds:{...meds}};
  const idx=hist.findIndex(h=>h.k===k);
  if(idx>=0)hist[idx]=day;else hist.push(day);
  persist();renderHistory();showToast('✅ تم الحفظ بنجاح — أحسنت يا عبد الرحمن!');
}

function clearHistory(){
  if(!hist.length){showToast('السجل فارغ');return;}
  if(!confirm('مسح كامل السجل؟'))return;
  hist=[];persist();renderHistory();showToast('تم المسح');
}

function exportExcel(){
  if(!hist.length){showToast('⚠️ لا يوجد سجل للتصدير');return;}
  const wb=XLSX.utils.book_new();

  /* ── Sheet 1: ملخص يومي ── */
  const s1=[['📅 التاريخ','🔥 إجمالي السعرات','💧 الماء','💊 الأدوية المأخوذة']];
  hist.forEach(day=>{
    const takenMeds=MEDS.filter(m=>day.meds[m.id]).map(m=>m.name+' — '+m.dose).join(' | ');
    s1.push([day.date, day.cal+' kcal', day.water+' / 8 أكواب', takenMeds||'—']);
  });
  const ws1=XLSX.utils.aoa_to_sheet(s1);
  ws1['!cols']=[{wch:32},{wch:18},{wch:16},{wch:50}];
  XLSX.utils.book_append_sheet(wb,ws1,'ملخص يومي');

  /* ── Sheet 2: تفصيل الوجبات بالوقت ── */
  const s2=[['📅 التاريخ','⏰ وقت الاختيار','🍽️ الوجبة','🔢 الكمية','🔥 السعرات']];
  hist.forEach(day=>{
    if(!day.foods||!day.foods.length){
      s2.push([day.date,'—','لا توجد وجبات','—','—']);
    } else {
      day.foods.forEach((f,idx)=>{
        s2.push([idx===0?day.date:'', f.t||'—', f.n, '× '+f.q, f.c+' kcal']);
      });
      s2.push(['','','','','']);
    }
  });
  const ws2=XLSX.utils.aoa_to_sheet(s2);
  ws2['!cols']=[{wch:32},{wch:14},{wch:55},{wch:10},{wch:14}];
  XLSX.utils.book_append_sheet(wb,ws2,'تفصيل الوجبات');

  /* ── Sheet 3: الماء والأدوية ── */
  const s3=[['📅 التاريخ','💧 أكواب الماء','💊 الدواء','📋 الجرعة','✅ الحالة']];
  hist.forEach(day=>{
    const takenMeds=MEDS.filter(m=>day.meds[m.id]);
    if(!takenMeds.length){
      s3.push([day.date, day.water+' / 8','—','—','لم تؤخذ أدوية']);
    } else {
      takenMeds.forEach((m,idx)=>{
        s3.push([idx===0?day.date:'', idx===0?day.water+' / 8':'', m.name, m.dose, '✅ تم']);
      });
      s3.push(['','','','','']);
    }
  });
  const ws3=XLSX.utils.aoa_to_sheet(s3);
  ws3['!cols']=[{wch:32},{wch:14},{wch:18},{wch:28},{wch:14}];
  XLSX.utils.book_append_sheet(wb,ws3,'الماء والأدوية');

  XLSX.writeFile(wb,'تقرير_عبد_الرحمن_'+new Date().toISOString().slice(0,10)+'.xlsx');
  showToast('✅ تم التصدير بنجاح 📊');
}

function switchTab(name,el){
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('panel-'+name).classList.add('active');
  if(name==='hist')renderHistory();
}

let tt;
function showToast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=msg;
  t.classList.add('show');
  clearTimeout(tt);
  tt=setTimeout(()=>t.classList.remove('show'),2600);
}

renderMeals();

// ── App entrance animation ──
(function(){
  const app=document.querySelector('.app');
  app.style.cssText+='opacity:0;transform:translateY(10px)';
  setTimeout(()=>{
    app.style.transition='opacity .45s ease, transform .45s ease';
    app.style.opacity='1';
    app.style.transform='translateY(0)';
  },60);
})();

// ── Time-based greeting ──
setTimeout(()=>{
  const h=new Date().getHours();
  let greet='';
  if(h>=5&&h<12) greet='☀️ صباح الخير يا عبد الرحمن!';
  else if(h>=12&&h<18) greet='🌤️ نهارك سعيد يا عبد الرحمن!';
  else greet='🌙 مساء الخير يا عبد الرحمن!';
  showToast(greet);
},800);
/* ══════════════════════════════════════════
   ✨  CREATIVE UX ENHANCEMENTS v2
══════════════════════════════════════════ */

/* ── 1. Ripple Effect on all interactive elements ── */
function addRipple(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
  const dot = document.createElement('span');
  dot.className = 'ripple-dot';
  dot.style.cssText = `left:${x}px;top:${y}px`;
  el.appendChild(dot);
  setTimeout(() => dot.remove(), 500);
}
function attachRipples() {
  document.querySelectorAll('.cup,.nav-btn,.btn-pri,.btn-sec,.btn-del,.cat-tab,.hist-dhdr').forEach(el => {
    el.removeEventListener('click', addRipple);
    el.addEventListener('click', addRipple);
  });
}
attachRipples();

/* ── 2. Tab Switch with directional slide ── */
const TAB_ORDER = ['food','nf','med','hist'];
let currentTabIdx = 0;
const _origSwitch = switchTab;
window.switchTab = function(name, el) {
  const newIdx = TAB_ORDER.indexOf(name);
  const dir = newIdx > currentTabIdx ? 'slide-in-right' : 'slide-in-left';
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => {
    p.classList.remove('active', 'slide-in-right', 'slide-in-left');
  });
  el.classList.add('active');
  const panel = document.getElementById('panel-' + name);
  panel.classList.add('active');
  void panel.offsetWidth; // reflow
  panel.classList.add(dir);
  currentTabIdx = newIdx;
  if (name === 'hist') renderHistory();
  attachRipples();
};

/* ── 3. Confetti Celebration (water 8 cups / goal reached) ── */
function launchConfetti(count = 28) {
  const colors = ['#00B87A','#0088CC','#E8940A','#7B52CC','#EF4444','#FFD700'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `
        left:${Math.random()*100}vw;
        top:-10px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        animation-duration:${0.9 + Math.random()*1.2}s;
        animation-delay:${Math.random()*0.3}s;
        transform:rotate(${Math.random()*360}deg);
        border-radius:${Math.random()>0.5?'50%':'2px'};
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }, i * 35);
  }
}

/* ── 4. Macro Pill Bump on update ── */
function bumpMacroPills() {
  ['mp-p','mp-c','mp-f'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    setTimeout(() => {
      el.classList.add('bump');
      setTimeout(() => el.classList.remove('bump'), 250);
    }, i * 60);
  });
}

/* ── 5. Override updateHeader to add visual flair ── */
const _origUpdateHeader = updateHeader;
window.updateHeader = function() {
  _origUpdateHeader();
  bumpMacroPills();
  // Goal-hit ring glow
  const t = totals();
  const arc = document.getElementById('ring-arc');
  if (arc) {
    if (t.cal >= GOAL) {
      arc.classList.add('goal-hit');
    } else {
      arc.classList.remove('goal-hit');
    }
  }
};

/* ── 6. Water: celebrate 8 cups with confetti ── */
const _origRenderWater = renderWater;
window.renderWater = function() {
  _origRenderWater();
  attachRipples();
};

// Override cup click to trigger confetti
setTimeout(() => {
  const cups = document.getElementById('wcups');
  if (cups) {
    cups.addEventListener('click', () => {
      if (water === 8) {
        setTimeout(() => launchConfetti(32), 100);
      }
    });
  }
}, 500);

/* ── 7. Card stagger animation on panel enter ── */
function staggerCards(panelId) {
  const panel = document.getElementById('panel-' + panelId);
  if (!panel) return;
  const cards = panel.querySelectorAll('.card, .meal-block, .med-card, .hist-day');
  cards.forEach((card, i) => {
    card.style.animationDelay = (i * 55) + 'ms';
    card.classList.remove('card-animate');
    void card.offsetWidth;
    card.classList.add('card-animate');
  });
}
// Stagger on initial load
setTimeout(() => staggerCards('food'), 100);

/* ── 8. Ripple on food items after render ── */
const _origRenderMeals = renderMeals;
window.renderMeals = function() {
  _origRenderMeals();
  document.querySelectorAll('.fitem,.med-card').forEach(el => {
    el.removeEventListener('click', addRipple);
    el.addEventListener('click', addRipple);
  });
  attachRipples();
};

/* ── 9. Med taken animation ── */
const _origToggleMed = toggleMed;
window.toggleMed = function(id) {
  _origToggleMed(id);
  // Animate the card
  setTimeout(() => {
    document.querySelectorAll('.med-card').forEach(c => {
      if (c.classList.contains('taken')) {
        c.classList.add('just-taken');
        setTimeout(() => c.classList.remove('just-taken'), 300);
      }
    });
    // Confetti when all meds taken
    const done = MEDS.filter(m => meds[m.id]).length;
    if (done === MEDS.length) setTimeout(() => launchConfetti(22), 200);
  }, 50);
};

/* ── 10. Save Day: confetti celebration ── */
const _origSaveDay = saveDay;
window.saveDay = function() {
  _origSaveDay();
  setTimeout(() => launchConfetti(36), 300);
};

/* ── 11. Badge pop animation ── */
function popBadge(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
  setTimeout(() => el.classList.remove('pop'), 300);
}
// Hook water badge
const _origRenderWater2 = window.renderWater;
window.renderWater = function() {
  _origRenderWater2();
  popBadge('wbadge');
};

/* ── 12. Scroll to top when switching tabs ── */
const _origSwitchFinal = window.switchTab;
window.switchTab = function(name, el) {
  _origSwitchFinal(name, el);
  const panel = document.getElementById('panel-' + name);
  if (panel) setTimeout(() => panel.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  setTimeout(() => staggerCards(name), 80);
};

/* ── 13. Long-press haptic feedback (mobile) ── */
if (navigator.vibrate) {
  document.querySelectorAll('.cup').forEach(cup => {
    cup.addEventListener('click', () => navigator.vibrate(15));
  });
  // Re-attach after renderWater calls
  const cupsEl = document.getElementById('wcups');
  if (cupsEl) {
    cupsEl.addEventListener('click', () => navigator.vibrate(15));
  }
}

/* ── 14. Pull-to-refresh hint (visual only) ── */
let ptStart = 0, ptDist = 0;
const panelsWrap = document.querySelector('.panels-wrap');
if (panelsWrap) {
  panelsWrap.addEventListener('touchstart', e => { ptStart = e.touches[0].clientY; }, { passive: true });
  panelsWrap.addEventListener('touchend', () => { ptDist = 0; }, { passive: true });
}

/* ── 15. Auto-scroll to first selected item in a meal ── */
const _origToggleFood = toggleFood;
window.toggleFood = function(id) {
  _origToggleFood(id);
  // smooth scroll to the item if it became selected
  setTimeout(() => {
    const chk = document.getElementById('chk-' + id);
    if (chk && chk.classList.contains('on')) {
      chk.closest('.fitem')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, 120);
};

