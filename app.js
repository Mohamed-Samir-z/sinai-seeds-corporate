(function(){
var P=window.PRODUCTS,app=document.getElementById('app'),nav=document.getElementById('nav'),burger=document.getElementById('burger');
var CATS=['خضروات','فواكه','جذر التطعيم'];
var CNAME={'خضروات':'خضروات','فواكه':'شمام وبطيخ','جذر التطعيم':'جذور التطعيم'};
var FB='https://www.facebook.com/Sinai.seeds/';
var FBVID='https://www.facebook.com/Sinai.seeds/videos/';
var INTRO='https://www.facebook.com/ali.elswerky.1/videos/1846860469055126/';
var VID=[
 ['مراجعة حقل طماطم قطوف','1667647097123520','v1'],
 ['يوم حقلي لشمام كهرمان','1241861170428608','v2'],
 ['نتائج زراعة كنتلوب برنسينا','288298924327998','v3'],
 ['تغطية حقلية خيار بلسم','810825074079657','v4'],
 ['شرح أصل سينا روت','230779779711248','v5'],
 ['جولة في مشاتل سينا سيدز','1169910883690236','v6'],
 ['حصاد بطيخ النمس الملكي','609754160895134','v7'],
 ['ندوة إرشادية للمزارعين','1004025663813994','v8'],
 ['الفيلم التعريفي لسينا سيدز','https://www.facebook.com/watch/?v=2481807171973895','film'],
 ['لقاء المدير التنفيذي','https://www.facebook.com/ali.elswerky.1/videos/1846860469055126/','intro']
];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function im(p,n){return 'img/p/'+(n==null?p.imgs[0]:p.imgs[n])}
function th(p,n){return 'img/t/'+(n==null?p.imgs[0]:p.imgs[n])}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function vurl(v){return v[1].indexOf('http')===0?v[1]:FBVID+v[1]}
function vcard(v){return '<a class="vd rv" href="'+vurl(v)+'" target="_blank" rel="noopener"><span class="vp'+(v[2]?'':' nop')+'">'+(v[2]?'<img loading="lazy" decoding="async" width="640" height="360" src="img/v/'+v[2]+'.webp" alt="'+esc(v[0])+'">':'')+'<i>▶</i></span><span class="vb"><b>'+esc(v[0])+'</b><small>شاهد على فيسبوك</small></span></a>'}
function head(t,sub){
 return '<section class="phead"><div class="wrap"><span class="kicker">سينا سيدز</span><h1>'+t+'</h1>'+(sub?'<p class="lead">'+sub+'</p>':'')+'</div></section>'};
function card(p){
 return '<a class="pc rv rv-up" href="#/product/'+p.id+'"><div class="ph"><span class="badge">'+esc(p.type)+'</span><img loading="lazy" decoding="async" width="420" height="420" src="'+th(p)+'" alt="'+esc(p.name)+'"></div><div class="bd"><span class="num">صنف رقم '+ar(p.no)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.points[0]||'')+'</p><span class="go">التفاصيل ←</span></div></a>'};
function statRow(){
 return '<div class="hero-stats rv rv-up"><div class="row"><div class="hstat"><b class="cnt" data-to="35" data-plus="1">0</b><span>عاماً من الخبرة</span></div><div class="hstat"><b class="cnt" data-to="40" data-plus="1">0</b><span>صنف تقاوي مطور</span></div><div class="hstat"><b class="cnt" data-to="1000" data-plus="1">0</b><span>مزارع يثق بنا</span></div><div class="hstat"><b class="cnt" data-to="100" data-plus="1">0</b><span>موزع ووكيل معتمد</span></div></div></div>'};
var R={};
R.home=function(){
 var a=P.filter(function(x){return x.name==='شمام كهرمان'})[0];
 var top=P.slice(0,8);var tick=P.map(function(p){return '<span>'+esc(p.name)+'</span>'}).join('');
 var gal=[P[0],P[1],P[2],P[3],P[4],P[5]];
 var steps=[['جودة بذور وتقاوي معتمدة','بذور نقية ووراثية خالية من الفيروسات، تم اختبارها بعناية لتحقيق أعلى معدلات الإنتاجية للفدان.'],['تطوير أصناف هجين مبتكرة','أصناف هجين متطورة قادرة على مقاومة التقلبات المناخية والملوحة في الأراضي المصرية الجديدة.'],['دعم فني وإرشاد زراعي','برامج تسميد ووقاية مخصصة لكل صنف، لضمان الحصول على محصول زراعي عالي الجودة.']];
 return '<section class="hero2"><div class="h2-bg" data-par></div><div class="h2-g1"></div><div class="h2-g2"></div><div class="wrap h2-in">'
 +'<span class="tag ent" style="--d:.05s"><i></i>وكيل حصري · منذ 2020</span>'
 +'<h1 class="ent" style="--d:.2s">بذور هجين عالمية<span>بإنتاج <mark>مصري</mark> يليق بأرضك</span></h1>'
 +'<p class="lead ent" style="--d:.35s">سينا سيدز، الوكيل الحصري في مصر للشركة الروسية لتهجين وإنتاج بذور الخضروات. أصناف مختارة بعناية تناسب ظروف الزراعة المصرية، مع دعم فني ميداني للمزارع والموزّع.</p>'
 +'<div class="cta ent" style="--d:.5s"><a class="btn gold" href="#/products">استكشف الأصناف</a><a class="btn ghost" href="#/about">تعرّف على الشركة</a></div>'
 +'</div><div class="cue"><i></i><span>من الحقل إلى أرضك</span></div></section>'
 +'<div class="ticker" aria-hidden="true"><div>'+tick+tick+'</div></div>'
 +'<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="kicker">لماذا سينا سيدز</span><h2>ثلاثة أسباب تجعلنا الخيار الأول</h2></div>'
 +'<div class="tl" id="tl"><div class="tl-line"><i></i></div>'+steps.map(function(s,i){return '<div class="tl-step rv rv-up"><span class="tl-dot">'+ar(i+1)+'</span><b>'+s[0]+'</b><p>'+s[1]+'</p></div>'}).join('')+'</div>'
 +'<div class="sgrid">'
 +'<div class="glass rv rv-z"><b class="cnt" data-to="35" data-plus="1">0</b><span>عاماً من الخبرة</span></div>'
 +'<div class="glass rv rv-z"><b class="cnt" data-to="40" data-plus="1">0</b><span>صنف تقاوي مطور</span></div>'
 +'<div class="glass rv rv-z"><b class="cnt" data-to="1000" data-plus="1">0</b><span>مزارع يثق بنا</span></div>'
 +'<div class="glass rv rv-z"><b class="cnt" data-to="100" data-plus="1">0</b><span>موزع ووكيل معتمد</span></div></div></div></section>'
 +'<section class="sec white"><div class="wrap split"><div class="prose rv rv-l"><span class="kicker">عن سينا سيدز</span><h2 class="h2s">شريكك الموثوق في استيراد بذور الخضروات</h2>'
 +'<p style="margin-top:18px">تُعد شركة سينا سيدز من الأسماء البارزة والموثوقة في قطاع استيراد وتوزيع بذور الخضروات والفواكه داخل السوق المصري. نركّز على اختيار أفضل الأصناف الهجين من حيث الجودة والملاءمة للبيئة المحلية.</p>'
 +'<ul class="ticks"><li>خبرة تمتد لأكثر من 35 عامًا في سوق التقاوى المصري</li><li>شراكات دولية مع كبرى شركات إنتاج البذور الروسية والعالمية</li><li>دعم فني متواصل لأكثر من 10,000 مزارع وموزع</li></ul>'
 +'<p style="margin-top:26px"><a class="btn ghost" href="#/about">قصة الشركة كاملة</a></p></div>'
 +'<figure class="fig rv rv-r"><img loading="lazy" decoding="async" width="800" height="600" src="'+im(a,1)+'" alt="'+esc(a.name)+'"><figcaption>حقول شمام كهرمان · أصناف سينا سيدز في أرض مصرية</figcaption></figure></div></section>'
 +'<section class="sec dark"><div class="wrap partner"><div class="rv"><span class="kicker">شراكة استراتيجية منذ عام 2020</span><h2 class="h2s">الشركة الروسية لتهجين وإنتاج بذور الخضروات</h2><p class="soft" style="margin-top:16px">نفخر بكوننا الوكيل الحصري لأفضل تقنيات التهجين الروسية، لتوفير بذور عالية الجودة تدعم الزراعة الحديثة في مصر وتضمن محاصيل ذات إنتاجية استثنائية.</p><span class="tagline">‏#بذور_روسية_عالية_الجودة</span></div><div class="rv"><div class="seal"><i class="ring"></i><div><b>وكيل حصري<br>في مصر</b><span>EXCLUSIVE AGENT · EGYPT</span></div></div></div></div></section>'
 +'<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="kicker">الكتالوج</span><h2>أصناف مختارة بعناية للمزارع المصري</h2><p>14 صنفاً هجيناً من الخضروات والفواكه، اضغط على أي صنف لعرض المواصفات الفنية الكاملة.</p></div><div class="pgrid">'+top.map(card).join('')+'</div><p style="margin-top:34px"><a class="btn ghost" href="#/products">كل الأصناف ('+ar(P.length)+')</a></p></div></section>'
 +'<section class="sec white"><div class="wrap"><div class="sec-h rv"><span class="kicker">مركز الوسائط</span><h2>فيديوهات من الحقل</h2></div><div class="vids">'+[VID[5],VID[0],VID[6]].map(vcard).join('')+'</div><p style="margin-top:30px"><a class="btn ghost" href="#/videos">كل الفيديوهات</a></p></div></section>'
 +'<section class="sec"><div class="wrap"><div class="sec-h rv"><span class="kicker">من الحقول</span><h2>نتائج حقيقية من قلب المزارع المصرية</h2></div><div class="mas">'+gal.map(function(p){return '<button data-src="'+im(p)+'" aria-label="'+esc(p.name)+'"><img loading="lazy" decoding="async" width="420" height="420" src="'+th(p)+'" alt="'+esc(p.name)+'"></button>'}).join('')+'</div><p style="margin-top:26px"><a class="btn ghost" href="#/gallery">معرض الصور الكامل</a></p></div></section>'
 +'<section class="sec dark"><div class="wrap" style="text-align:center"><span class="kicker" style="justify-content:center">تواصل معنا</span><h2 class="h2s">تواصل مع خبراء سينا سيدز</h2><p class="soft" style="margin-top:14px">فريقنا الفني جاهز للإجابة على أسئلتك عن الأصناف والدعم الزراعي.</p><p class="ctar"><a class="btn gold" href="#/contact">بيانات التواصل</a> <a class="btn ghost" href="tel:+201222206513">اتصل الآن</a></p></div></section>'};
R.about=function(){
 var why=[['جودة بذور وتقاوي معتمدة','نضمن لك بذوراً نقية ووراثية خالية من الفيروسات، تم اختبارها بعناية لتحقيق أعلى معدلات الإنتاجية للفدان.'],['تطوير أصناف هجين مبتكرة','نوفر أصناف بذور هجين متطورة قادرة على مقاومة التقلبات المناخية والملوحة في الأراضي المصرية الجديدة.'],['دعم فني وإرشاد زراعي متكامل','نقدم للمزارعين برامج تسميد ووقاية مخصصة لكل صنف، لضمان الحصول على محصول زراعي عالي الجودة.']];
 var goals=['أصناف بذور عالية الإنتاجية','الابتكار في تقنيات الاستدامة','النقاء الوراثي ومقاومة الفيروسات','تقاوي هجين مقاومة لتغير المناخ','إرشاد زراعي متخصص للمزارعين','توسيع نطاق توزيع البذور في مصر','حلول زراعية مبتكرة لدعم المزارع المصري','ممارسات زراعية مستدامة وتقنيات حديثة','أفضل موزع بذور معتمد في مصر'];
 return head('عن الشركة','أفضل شركة استيراد بذور زراعية وتوزيع تقاوى الخضروات')
 +'<section class="sec white"><div class="wrap split"><div class="prose rv"><p>تُعد شركة سينا سيدز من الأسماء البارزة والموثوقة في قطاع استيراد وتوزيع بذور الخضروات والفواكه داخل السوق المصري. نركّز على اختيار أفضل الأصناف الهجين من حيث الجودة والملاءمة للبيئة المحلية، لتقديم حلول زراعية فعالة تُسهم في رفع كفاءة الإنتاج وتحقيق نتائج استثنائية للمزارعين. ومن خلال تعاوننا مع الشركة الروسية للتهجين، نُسهم في دعم الزراعة المستدامة وتعزيز الأمن الغذائي في مصر.</p><ul class="ticks"><li>خبرة تمتد لأكثر من 35 عامًا في سوق التقاوى المصري</li><li>شراكات دولية مع كبرى شركات إنتاج البذور الروسية والعالمية</li><li>دعم فني متواصل لأكثر من 10,000 مزارع وموزع</li></ul></div><div class="rv"><div class="panel" style="margin-top:0"><h3>رسالتنا</h3><p style="font-size:15.5px;color:#2c3f36">استطعنا ترسيخ قيمة سينا سيدز ككيان رائد في توزيع بذور الخضروات والفاكهة في كافة أرجاء مصر. نضع البحث والتطوير وانتقاء أصناف التقاوي المميزة كأولوية قصوى، حيث نجحنا في توفير بذور أحدثت فارقاً ملموساً في الإنتاجية الزراعية، مما جعلنا الشريك الموثوق للمزارع المصري في رحلة كفاحه.</p></div><div class="panel"><h3>رؤيتنا</h3><p style="font-size:15.5px;color:#2c3f36">نطمح أن تكون سينا سيدز الخيار الأول للمزارعين والموزعين عبر تقديم بذور هجين عالية الجودة تلبي احتياجات السوق المصري وتتفوق على التوقعات من حيث الأداء والموثوقية. رؤيتنا هي تشكيل مستقبل زراعي متطور ومستدام، قائم على الابتكار والنجاح المشترك مع شركائنا.</p></div></div></div></section>'
 +'<section class="sec tight"><div class="wrap"><div class="hero-stats rv rv-up" style="margin-top:0;box-shadow:none;border:1px solid var(--line);border-radius:var(--r)"><div class="row"><div class="hstat"><b class="cnt" data-to="40">0</b><span>أصناف تقاوي هجين مطورة</span></div><div class="hstat"><b class="cnt" data-to="35">0</b><span>عاماً من الخبرة الزراعية</span></div><div class="hstat"><b class="cnt" data-to="1000">0</b><span>مزارع يثق بمنتجاتنا</span></div><div class="hstat"><b class="cnt" data-to="100">0</b><span>موزع ووكيل معتمد بمصر</span></div></div></div></div></section>'
 +'<section class="sec white"><div class="wrap"><div class="sec-h rv"><span class="kicker">أهدافنا الاستراتيجية</span><h2>توفير بذور هجين تدعم الإنتاج الزراعي المستدام</h2><p>نلتزم بتوريد بذور زراعية عالية الجودة وخالية من الآفات، لمساعدة المزارع المصري على تحقيق أعلى معدلات الإنتاج وتحسين جودة المحصول النهائي.</p></div><ul class="ticks rv" style="grid-template-columns:1fr 1fr;margin-top:30px">'+goals.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul></div></section>'
 +'<section class="sec tight"><div class="wrap"><div class="sec-h rv"><span class="kicker">لماذا نحن الاختيار الأول</span><h2>مميزات بذور الخضروات الهجين من سينا سيدز</h2></div><div class="feat3">'+why.map(function(w,i){return '<div class="fcard rv rv-up"><i>'+['١','٢','٣'][i]+'</i><b>'+w[0]+'</b><p>'+w[1]+'</p></div>'}).join('')+'</div></div></section>'
 +'<section class="sec dark"><div class="wrap partner"><div class="rv"><span class="kicker">شراكة استراتيجية منذ عام 2020</span><h2 style="font-size:clamp(26px,3vw,38px);margin-top:14px">الشركة الروسية لتهجين وإنتاج بذور الخضروات</h2><p style="color:#c2d0c9;margin-top:16px">نفخر بكوننا الوكيل الحصري لأفضل تقنيات التهجين الروسية، لتوفير بذور عالية الجودة تدعم الزراعة الحديثة في مصر وتضمن محاصيل ذات إنتاجية استثنائية.</p><span class="tagline">‏#بذور_روسية_عالية_الجودة</span></div><div class="rv"><div class="seal"><i class="ring"></i><div><b>وكيل حصري<br>في مصر</b><span>EXCLUSIVE AGENT · EGYPT</span></div></div></div></div></section>'};
R.ceo=function(){
 return head('كلمة الرئيس التنفيذي','كلمة م. علي فايد، رئيس مجلس الإدارة')
 +'<section class="sec white"><div class="wrap ceo"><div class="rv"><div class="quote">نقود مستقبل الزراعة في مصر</div><div class="sig"><b>م. علي فايد</b><small>رئيس مجلس الإدارة</small></div></div><div class="prose rv"><p>بدأنا في سينا سيدز برؤية واضحة، وسعينا منذ اليوم الأول أن نخدم قطاع الزراعة بصدق وإتقان، مستمدين قوتنا من العمل الجاد والنية الخالصة. نؤمن أن البركة تكمن في جودة البذور والتقاوي، وأن خدمة المزارع المصري مسؤولية وطنية قبل أن تكون عملاً تجارياً.</p><p>تحت قيادة م. علي فايد، نسير بخطى ثابتة نحو تطوير حلول زراعية فعالة، مدفوعة بالعلم والتجربة، ومبنية على الثقة المتبادلة مع شركائنا المزارعين. هدفنا هو تحقيق أعلى إنتاجية من خلال توفير أفضل أصناف بذور الخضروات الهجين.</p><ul class="ticks"><li>أكثر من 35 عامًا من الريادة في تطوير بذور الخضروات.</li><li>شراكات موثوقة مع كبرى شركات إنتاج التقاوي العالمية.</li><li>تركيز دائم على الجودة العالية لضمان نجاح المزارعين.</li></ul></div></div></section>'
 +'<section class="sec tight"><div class="wrap"><div class="quote" style="border-color:var(--gold);text-align:center;border:0;padding:0;font-size:clamp(22px,3vw,34px)">عَيْنٌ تَرْعَى مَصالِحَنا... وَعَيْنٌ تَرْعَاكُمْ</div></div></section>'};
R.products=function(arg){
 var cur=arg?decodeURIComponent(arg):'all';
 var l=cur==='all'?P:P.filter(function(p){return p.type===cur});
 var ch=['all'].concat(CATS).map(function(k){var n=k==='all'?P.length:P.filter(function(p){return p.type===k}).length;return '<a class="chip'+(k===cur?' on':'')+'" href="#/products'+(k==='all'?'':'/'+encodeURIComponent(k))+'">'+(k==='all'?'كل الأصناف':CNAME[k])+' ('+ar(n)+')</a>'}).join('');
 return head('الأصناف','14 صنف هجيناً من الخضروات والفواكه، موثقة بالمواصفات الفنية لكل صنف.')
 +'<section class="sec white"><div class="wrap"><div class="filters">'+ch+'</div><div class="pgrid">'+l.map(card).join('')+'</div></div></section>'};
R.product=function(id){
 var p=P.filter(function(x){return String(x.id)===id})[0];if(!p)return R.products();
 var i=P.indexOf(p),pv=P[(i+P.length-1)%P.length],nx=P[(i+1)%P.length];
 var tech=Object.keys(p.tech||{});
 var thumbs=p.imgs.length>1?'<div class="thumbs">'+p.imgs.map(function(_,k){return '<button data-k="'+k+'" class="'+(k==0?'on':'')+'" aria-label="صورة '+ar(k+1)+'"><img loading="lazy" width="74" height="74" src="'+th(p,k)+'" alt=""></button>'}).join('')+'</div>':'';
 var more=P.filter(function(x){return x.type===p.type&&x!==p}).slice(0,4);
 if(more.length<4)more=more.concat(P.filter(function(x){return x.type!==p.type}).slice(0,4-more.length));
 return '<div class="wrap"><div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/products">الأصناف</a> / '+esc(p.name)+'</div><div class="pd"><div><div class="gal-main" id="mainimg"><img fetchpriority="high" width="800" height="800" src="'+im(p)+'" alt="'+esc(p.name)+'"></div>'+thumbs+'</div><div><span class="num">'+esc(p.type)+' · صنف رقم '+ar(p.no)+'</span><h1>'+esc(p.name)+'</h1><p class="lead">'+esc(p.desc)+'</p><div class="panel"><h3>أهم المميزات</h3><ul class="ticks">'+p.points.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ul></div>'
 +(tech.length?'<div class="panel"><h3>المواصفات الفنية</h3><table class="spec">'+tech.map(function(k){return '<tr><td>'+esc(k)+'</td><td dir="auto">'+esc(p.tech[k])+'</td></tr>'}).join('')+'</table></div>':'')
 +'<div class="pn"><a href="#/product/'+pv.id+'">→ '+esc(pv.name)+'</a><a href="#/product/'+nx.id+'">'+esc(nx.name)+' ←</a></div></div></div>'
 +'<div class="sec-h" style="margin-top:40px"><h2 style="font-size:26px">أصناف أخرى</h2></div><div class="pgrid" style="margin-top:24px;padding-bottom:60px">'+more.map(card).join('')+'</div></div>'};
R.gallery=function(arg){
 var cur=arg?decodeURIComponent(arg):'all';
 var items=[];P.forEach(function(p){if(cur==='all'||p.type===cur)p.imgs.forEach(function(f,k){items.push({p:p,k:k})})});
 window.__gal=items;
 var ch=['all'].concat(CATS).map(function(k){return '<a class="chip'+(k===cur?' on':'')+'" href="#/gallery'+(k==='all'?'':'/'+encodeURIComponent(k))+'">'+(k==='all'?'كل الصور':CNAME[k])+'</a>'}).join('');
 return head('معرض الصور','نتائج حقيقية لزراعة بذورنا من قلب المزارع المصرية.')
 +'<section class="sec white"><div class="wrap"><div class="filters">'+ch+'</div><div class="mas">'+items.map(function(o,i){return '<button data-i="'+i+'" aria-label="'+esc(o.p.name)+'"><img loading="lazy" decoding="async" width="'+o.p.dims[o.k][0]+'" height="'+o.p.dims[o.k][1]+'" src="'+th(o.p,o.k)+'" alt="'+esc(o.p.name)+'"></button>'}).join('')+'</div></div></section>'};
R.videos=function(){
 return head('الفيديوهات','تجارب وآراء المزارعين حول أصناف بذور سينا سيدز')
 +'<section class="sec white"><div class="wrap"><p class="lead" style="color:#2c3f36;margin-bottom:6px">شاهد مراجعات فيديو حية وتجارب ميدانية لمزارعين استخدموا بذور طماطم قطوف، بطيخ النمس، وأصناف سينا سيدز الأخرى. الفيديوهات منشورة على صفحة سينا سيدز على فيسبوك.</p><div class="vids">'+VID.map(vcard).join('')+'</div></div></section>'};
R.contact=function(){
 return head('تواصل معنا','عندك سؤال عن أصناف البذور الهجين أو محتاج دعم فني زراعي في مصر؟ متخصصونا في سينا سيدز جاهزين يقدموا لك الحلول اللي تحتاجها.')
 +'<section class="sec white"><div class="wrap"><div class="cc">'
 +'<div class="cbox"><h3>الخط الساخن</h3><a dir="ltr" href="tel:+201222206513">+20 122 220 6513</a><small>من الأحد إلى الخميس، 9 صباحاً - 5 مساءً</small></div>'
 +'<div class="cbox"><h3>البريد الإلكتروني</h3><a dir="ltr" href="mailto:info@sinai-seeds.com">info@sinai-seeds.com</a><a dir="ltr" href="mailto:alifayed@sinai-seeds.com">alifayed@sinai-seeds.com</a></div>'
 +'<div class="cbox"><h3>المقر</h3><p>الحى الحادى عشر، فوق بنك QNB، مدينة السادات، محافظة المنوفية، مصر</p><small><a href="https://www.google.com/maps/search/?api=1&query=Sinai+Seeds+Sadat+City+Menofia+Egypt" target="_blank" rel="noopener" style="display:inline;color:var(--green)">افتح الموقع على خرائط جوجل ←</a></small></div>'
 +'<div class="cbox"><h3>فيسبوك</h3><a href="'+FB+'" target="_blank" rel="noopener">صفحة سينا سيدز على فيسبوك</a><small>آخر الفيديوهات والنتائج الميدانية</small></div>'
 +'</div><p style="margin-top:30px;color:var(--muted);font-size:14px">هذا الموقع للعرض فقط. للاستفسار عن الأصناف والتوافر، تواصل معنا على الخط الساخن أو البريد الإلكتروني.</p></div></section>'};
function route(){
 var h=location.hash.replace(/^#\/?/,'')||'',parts=h.split('/'),r=parts[0]||'home';
 if(r==='leadership')r='ceo';
 var fn=R[r]||R.home;
 app.innerHTML=fn(parts[1]);
 [].forEach.call(nav.querySelectorAll('a'),function(a){a.classList.toggle('on',a.dataset.r===(r==='product'?'products':r))});
 nav.classList.remove('open');burger.setAttribute('aria-expanded','false');
 window.scrollTo(0,0);document.body.classList.toggle('no-stick',r==='contact');reveal();tick2();setTimeout(stickCheck,60);
}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function countUp(el){var to=+el.dataset.to,plus=el.dataset.plus==='1',t0=null,D=1600;el.classList.add('go');
 function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/D),e=1-Math.pow(1-k,3);el.textContent=(plus?'+':'')+fmt(Math.round(to*e));if(k<1)requestAnimationFrame(f)}
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=(plus?'+':'')+fmt(to);return}
 requestAnimationFrame(f)}
function reveal(){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');[].forEach.call(t.querySelectorAll('.cnt'),countUp);io.unobserve(t)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 var seen={};
 [].forEach.call(document.querySelectorAll('.rv'),function(e,i){var p=e.parentNode;seen[p]=(seen[p]||0)+1;e.style.setProperty('--d',Math.min(seen[p]-1,5)*.08+'s');io.observe(e)});
}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,raf=0;
function tick2(){raf=0;var y=window.scrollY,vh=innerHeight;
 document.getElementById('hdr').classList.toggle('sm',y>30);
 var bg=document.querySelector('[data-par]');if(bg&&!RM&&y<vh*1.4)bg.style.transform='translate3d(0,'+(y*.28)+'px,0) scale(1.12)';
 var tl=document.getElementById('tl');if(tl){var r=tl.getBoundingClientRect(),p=RM?1:Math.max(0,Math.min(1,(vh*.62-r.top)/r.height));
  tl.style.setProperty('--p',p);[].forEach.call(tl.querySelectorAll('.tl-step'),function(st){var sr=st.getBoundingClientRect();st.classList.toggle('lit',RM||sr.top<vh*.62)})}
 var ft=document.querySelector('.foot');if(ft){document.body.classList.toggle('at-foot',ft.getBoundingClientRect().top<vh)}}

var stk=0;
function stickCheck(){
 var s=document.querySelector('.stick');if(!s)return;
 if(document.body.classList.contains('no-stick')||document.body.classList.contains('at-foot')){document.body.classList.remove('stick-off');return}
 var bt=innerHeight-64,bb=innerHeight-12,bl=14,br=innerWidth-14,collide=false;
 var els=document.querySelectorAll('p,li,h1,h2,h3,h4,span,em,strong,a,b');
 for(var i=0;i<els.length;i++){var el=els[i];
  if(el.closest('.stick'))continue;
  if(el.querySelector('p,li,h1,h2,h3,h4,span'))continue;
  if(!(el.innerText||'').trim())continue;
  var c=getComputedStyle(el);if(c.visibility==='hidden'||parseFloat(c.opacity)<.1||c.position==='fixed')continue;
  var e=el.getBoundingClientRect();if(e.height<4)continue;
  if(e.bottom<0||e.top>innerHeight)continue;
  if(Math.min(bb,e.bottom)-Math.max(bt,e.top)>2 && Math.min(br,e.right)-Math.max(bl,e.left)>2){collide=true;break}
 }
 document.body.classList.toggle('stick-off',collide);
}
function stickSoon(){clearTimeout(stk);stk=setTimeout(stickCheck,150)}
window.addEventListener('scroll',stickSoon,{passive:true});window.addEventListener('resize',stickSoon);
window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(tick2)},{passive:true});window.addEventListener('resize',tick2);
burger.onclick=function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
var lb=document.getElementById('lb'),li=0,list=[];
function show(i){li=(i+list.length)%list.length;var o=list[li];lb.querySelector('img').src=o.src;lb.querySelector('img').alt=o.alt;lb.querySelector('figcaption').textContent=o.alt}
function open(l,i){list=l;lb.hidden=false;show(i)}
lb.addEventListener('click',function(e){if(e.target.closest('.lbx')||e.target===lb)lb.hidden=true;var d=e.target.closest('[data-d]');if(d)show(li+ +d.dataset.d)});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(li+1);if(e.key==='ArrowRight')show(li-1)});
app.addEventListener('click',function(e){
 var b=e.target.closest('.mas button');if(b){var i=+b.dataset.i;if(window.__gal&&window.__gal.length){open(window.__gal.map(function(o){return{src:im(o.p,o.k),alt:o.p.name}}),i)}else{open([{src:b.dataset.src,alt:b.getAttribute('aria-label')}],0)}return}
 var t=e.target.closest('.thumbs button');if(t){var h=location.hash.split('/')[2],p=P.filter(function(x){return String(x.id)===h})[0];document.querySelector('#mainimg img').src=im(p,+t.dataset.k);[].forEach.call(document.querySelectorAll('.thumbs button'),function(x){x.classList.toggle('on',x===t)});return}
 if(e.target.closest('#mainimg')){var h2=location.hash.split('/')[2],p2=P.filter(function(x){return String(x.id)===h2})[0];var cur=document.querySelector('.thumbs button.on');open(p2.imgs.map(function(_,k){return{src:im(p2,k),alt:p2.name}}),cur?+cur.dataset.k:0)}
});
window.addEventListener('hashchange',route);route();setTimeout(stickCheck,400);
})();
