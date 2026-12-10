/* X-PHONE: ميزات خاصة بالهواتف */
const PH_KEYS=[['الحالة',['جديد','مستعمل','مجدد','مفتوح الكارتون']],['الذاكرة',['32GB','64GB','128GB','256GB','512GB','1TB']],['الرام',['3GB','4GB','6GB','8GB','12GB','16GB']],['الشريحة',['شريحة واحدة','شريحتين','eSIM','شريحة + eSIM']]];
const PH_COLORS=['أسود','أبيض','ذهبي','فضي','أزرق','أخضر','بنفسجي','أحمر','وردي','تيتانيوم'];
const FAULTS=['تبديل شاشة','تبديل بطارية','منفذ الشحن','سوفتوير / تفليش','كاميرا','سماعة / مايك','زر الطاقة','فيس آي دي / بصمة','دخول ماء','لا يشتغل'];
const spGet=(t,k)=>{const m=String(t||'').split('\n').find(l=>l.split(':')[0].trim()===k);return m?m.slice(m.indexOf(':')+1).trim():''};
function spSet(t,k,v){const L=String(t||'').split('\n').filter(l=>l.trim()&&l.split(':')[0].trim()!==k);if(v)L.unshift(k+': '+v);return L.join('\n')}
function phFields(pre,specs){return`<div class="box" style="border:2px solid var(--b)"><b>📱 مواصفات الجهاز</b><div class="row">`+
 PH_KEYS.map(([k,o])=>`<select data-k="${k}" class="${pre}" style="flex:1 1 45%"><option value="">${k}</option>${o.map(x=>`<option ${spGet(specs,k)===x?'selected':''}>${x}</option>`).join('')}</select>`).join('')+
 `</div><div class="row"><input data-k="اللون" class="${pre}" list="phc" placeholder="اللون" value="${esc(spGet(specs,'اللون'))}"><datalist id="phc">${PH_COLORS.map(c=>`<option value="${c}">`).join('')}</datalist>`+
 `<input data-k="البطارية" class="${pre}" type="number" min="1" max="100" placeholder="صحة البطارية %" value="${esc(spGet(specs,'البطارية').replace('%',''))}"></div></div>`}
function phCollect(pre,base){let t=base||'';document.querySelectorAll('.'+pre).forEach(e=>{let v=e.value.trim();if(e.dataset.k==='البطارية'&&v)v=Math.min(100,Math.max(1,+v))+'%';t=spSet(t,e.dataset.k,v)});return t}

/* حقول الجهاز داخل نموذج المادة، تُكتب تلقائياً في المواصفات فتظهر بالمتجر وفلاتره */
const _e6=editItem;editItem=function(b){_e6(b);const sp=$('#esp');if(!sp)return;sp.insertAdjacentHTML('beforebegin',phFields('phf',sp.value));
 document.querySelectorAll('.phf').forEach(e=>e.addEventListener('input',()=>{sp.value=phCollect('phf',sp.value)}))};

/* أعطال جاهزة بالصيانة */
const _fx=R.fix;if(_fx)R.fix=async function(){await _fx.apply(this,arguments);const f=$('#rf1');if(!f)return;
 f.insertAdjacentHTML('beforebegin',`<div class="row" style="flex-wrap:wrap;gap:6px">${FAULTS.map(x=>`<button type="button" class="btn s" style="flex:none;min-height:44px;padding:8px 14px" onclick="const t=$('#rf1');t.value=(t.value?t.value+'، ':'')+'${x}'">${x}</button>`).join('')}</div>`)};

/* تبويب شراء مستعمل */
const _s5=start;start=async function(){await _s5();const r=$('#t-recv');if(r)r.insertAdjacentHTML('afterend','<button id="t-trade" onclick="go(\'trade\')">شراء مستعمل</button>')};
R.trade=async()=>{const l=await api('/tradein');
 $('#v').innerHTML=`<div class="box"><h3>🔄 شراء جهاز مستعمل من زبون</h3>
 <div class="row"><input id="tsl" placeholder="اسم البائع"><input id="tph" placeholder="هاتف البائع"></div>
 <input id="tdv" placeholder="الجهاز (مثلاً iPhone 13 Pro)"><input id="tim" placeholder="IMEI (اكتبه أو امسحه)">
 ${phFields('tpf','الحالة: مستعمل')}
 <div class="row"><input id="tpd" type="number" placeholder="المبلغ المدفوع للبائع (د.ع)"><input id="tpr" type="number" placeholder="سعر البيع المقترح (د.ع)"></div>
 <div class="row"><input id="twm" type="number" placeholder="كفالة عند البيع (شهر، اختياري)"><input id="tnt" placeholder="ملاحظات (خدوش، ملحقات، الكارتون...)"></div>
 <p class="sm">الجهاز يُضاف تلقائياً للمواد بقسم «مستعمل» بباركود خاص، والمبلغ المدفوع يُخصم من نقد الصندوق اليوم.</p>
 <button class="btn" style="width:100%" onclick="saveTrade()">حفظ الشراء</button></div>
 <h3>آخر الأجهزة المشتراة</h3>`+(l.length?l.map(x=>`<div class="box ${x.sold?'':'low'}" style="${x.sold?'':'box-shadow:inset 0 0 0 2px var(--b)'}"><b>${esc(x.device)}</b>${x.imei?' · IMEI '+esc(x.imei):''}
 <div class="sm">${x.at} · من ${esc(x.seller)} ${esc(x.phone||'')} · بواسطة ${esc(x.user)}</div>
 <div class="sm">${esc(String(x.specs||'').replace(/\n/g,' · '))}</div>
 <div class="row"><span>دُفع: <b>${fm(x.paid)}</b></span><span>البيع: <b>${fm(x.price)}</b></span><span class="tag">${x.sold?'✔ تم بيعه':'بالمخزن'}</span></div></div>`).join(''):'<div class="box sm">لا يوجد مشتريات بعد</div>')};
async function saveTrade(){const j=await api('/tradein',{method:'POST',body:{seller:$('#tsl').value,phone:$('#tph').value,device:$('#tdv').value,imei:$('#tim').value,
 specs:phCollect('tpf',''),paid:$('#tpd').value,price:$('#tpr').value,wm:$('#twm').value,note:$('#tnt').value}});alert('تم الحفظ — باركود الجهاز: '+j.barcode);R.trade()}
