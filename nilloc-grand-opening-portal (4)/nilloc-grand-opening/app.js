/* Nilloc Medical Center Grand Opening portal. Configure SUPABASE_URL and SUPABASE_ANON_KEY below. */
const SUPABASE_URL = 'https://xenbnipctaczabxlzvzs.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_JRzINvDDBiXvZPCo_Pgzlw_mINsdVAV';
const EVENT_START = new Date('2026-12-04T10:00:00+00:00');
// Programme and networking are scheduled to end at 12:07 PM; feedback opens 30 minutes later.
const FEEDBACK_OPENS = new Date('2026-12-04T12:37:00+00:00');
const validProjectUrl = (() => {
  try {
    const url = new URL(SUPABASE_URL);
    return url.protocol === 'https:' && url.hostname.endsWith('.supabase.co') && !url.pathname.replace(/\/$/, '');
  } catch (_) { return false; }
})();
const configured = validProjectUrl && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('YOUR_');
const db = configured && window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;
const $ = s => document.querySelector(s);
let currentGuest = null, cachedRecords = [];
const schedule = [
 {group:'PRE-CEREMONY'},
 {time:'7:00 – 9:00 AM',activity:'Set-Up & Sound Check',details:'Final set-up, sound, live streaming, and Zoom checks, seating, registration desk and media area ready. Security and ushering team in place.',lead:'NMC Team'},
 {time:'9:15 – 10:00 AM',activity:'Red Carpet',details:'Arrival and warm welcome of guests, dignitaries, partners, neighbours and media. Registration and music on arrival.',lead:'NMC Team'},
 {group:'MAIN CEREMONY'},
 {time:'10:00 AM',activity:'Opening Prayer',details:'Opening prayer to officially open the ceremony.',lead:'Clergy – Prophet Joseph'},
 {time:'10:05 AM',activity:'Introduction of Chairperson and Dignitaries & MC’s Welcome',details:'MC welcomes all and introduces Chairperson, dignitaries, partners, clergy, community leaders and special guests.',lead:'MC – Miss Effua Hayford / Kofi Tagbo'},
 {time:'10:10 AM',activity:'Welcome Address by Founder & CEO',details:'Welcome address by the Founder & CEO on behalf of the Board and Management of Nilloc Medical Center.',lead:'Founder and CEO – Dr. Collins Osei Koranteng'},
 {time:'10:25 AM',activity:'Ribbon Cutting — Chairperson, Founder, CEO, NI Medical, Israel (via Zoom)',details:'Official ribbon cutting to declare Nilloc Medical Center open, led by the Chairperson and Founder together with the CEO of NI Medical, Israel, joining live via Zoom.',lead:'Chairperson, Dr Collins Osei Koranteng; Dr Hisham Mohammed Sinare; Dr Wilhemina Esi Enning; Rev Joseph Asare Boateng; Mr Mustapha Abdul-Rafiu'},
 {time:'11:35 AM',activity:'Tour of Hub',details:'Guided tour of the Hub — NICaS Assessment Room, laboratory, Consultation Rooms and Pharmacy.',lead:'NMC Team'},
 {time:'11:45 AM',activity:'NICaS Demo — Live Demonstration by NMC Medical Team',details:'Live demonstration of the NICaS Assessment — how it works, what it measures, and why it is a game-changer for hypertension and cardiovascular care in Ghana and Africa.',lead:'Dr. Hisham Mohammed Sinare; Dr. Wilhemina Esi Enning; Nurse Cecilia Adomah Asante; Nurse Keren Asante; Nurse Marian Osei (check vitals of volunteer patients before NICaS test)'},
 {group:'CLOSING'},
 {time:'12:00 PM',activity:'Vote of Thanks & Closing Remarks',details:'Vote of thanks to guests, partners, Board, staff and community. Closing remarks and closing prayer.',lead:'Esther Boateng-Agyenim and Clergy'},
 {time:'12:07 PM',activity:'Refreshment, Networking & Media Interviews',details:'Refreshments served. Guests network, meet the medical team, interact with partners and enjoy the facility. Media interviews, group photos and one-on-one tours for interested guests.',lead:'All'}
];
function renderProgramme(){const host=$('#programmeContent');host.innerHTML=`<table class="programme-table"><thead><tr><th>TIME</th><th>ACTIVITY</th><th>DETAILS</th><th>LEAD</th></tr></thead><tbody>${schedule.map(x=>x.group?`<tr class="group-row"><td colspan="4">${x.group}</td></tr>`:`<tr><td>${x.time}</td><td>${x.activity}</td><td>${x.details}</td><td>${x.lead}</td></tr>`).join('')}</tbody></table>`}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)}
function setMessage(el,msg,error=false){el.textContent=msg;el.style.color=error?'#c33d50':''}
function fmtDate(value){return new Date(value).toLocaleString('en-GH',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Accra'})}
function updateFeedbackGate(){const open=Date.now()>=FEEDBACK_OPENS.getTime();$('#feedbackLock').classList.toggle('hidden',open);$('#feedbackForm').classList.toggle('hidden',!open);if(!open){const ms=FEEDBACK_OPENS-Date.now();const d=Math.max(0,Math.floor(ms/86400000)),h=Math.max(0,Math.floor(ms%86400000/3600000)),m=Math.max(0,Math.floor(ms%3600000/60000));$('#feedbackCountdown').textContent=ms>0?`Opens in ${d}d ${h}h ${m}m`:'Feedback is now open.'}}
function downloadProgramme(){if(!window.jspdf){window.print();return}const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});doc.setTextColor(7,27,73);doc.setFont('helvetica','bold');doc.setFontSize(19);doc.text('NILLOC MEDICAL CENTER GRAND OPENING',14,17);doc.setFontSize(10);doc.setFont('helvetica','normal');doc.text('A New Heartbeat for Ghana – First NICaS in Ghana and Africa',14,24);doc.text('Friday, 4 December 2026 | 10:00 AM – 12:00 PM | GA-286-9999, Boundary Road, East Legon, Accra',14,30);const body=schedule.map(x=>x.group?[{content:x.group,colSpan:4,styles:{fillColor:[8,190,200],textColor:[7,27,73],fontStyle:'bold'}}]:[x.time,x.activity,x.details,x.lead]);doc.autoTable({startY:36,head:[['TIME','ACTIVITY','DETAILS','LEAD']],body,theme:'grid',styles:{fontSize:7,cellPadding:2.2,overflow:'linebreak'},headStyles:{fillColor:[7,27,73]},columnStyles:{0:{cellWidth:27},1:{cellWidth:55},2:{cellWidth:105},3:{cellWidth:85}}});doc.save('Nilloc-Medical-Center-Grand-Opening-Programme.pdf')}
$('#downloadProgramme').addEventListener('click',downloadProgramme);$('#downloadProgramme2').addEventListener('click',downloadProgramme);
$('#registrationForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget; // Keep a reference: currentTarget becomes null after an async event handler yields.
  if (!db) {
    setMessage($('#registrationMessage'), 'The registration system is not connected. Please check the Supabase Project URL and publishable key in app.js.', true);
    return;
  }
  const fields = new FormData(form);
  const payload = {
    full_name: String(fields.get('full_name') || '').trim(),
    phone: String(fields.get('phone') || '').trim(),
    email: String(fields.get('email') || '').trim() || null,
    organisation: String(fields.get('organisation') || '').trim() || null
  };
  const btn = $('#registerBtn');
  btn.disabled = true;
  btn.textContent = 'Registering…';
  setMessage($('#registrationMessage'), '');
  try {
    const { data, error } = await db.rpc('register_nilloc_guest', {
      p_full_name: payload.full_name,
      p_phone: payload.phone,
      p_email: payload.email,
      p_organisation: payload.organisation
    });
    if (error) throw error;
    const confirmation = Array.isArray(data) ? data[0] : data;
    if (!confirmation?.id || !confirmation?.full_name) {
      throw new Error('The database did not return a valid registration confirmation. Check that register_nilloc_guest is installed in Supabase.');
    }
    currentGuest = confirmation;
    localStorage.setItem('nilloc_guest', JSON.stringify(confirmation));
    $('#guestGreeting').textContent = `Welcome, ${String(confirmation.full_name).trim().split(/\s+/)[0]}.`;
    $('#guestPortal').classList.remove('hidden');
    form.reset();
    setMessage($('#registrationMessage'), '');
    toast('Your registration is confirmed. Welcome!');
    $('#guestPortal').scrollIntoView({ behavior: 'smooth' });
    updateFeedbackGate();
  } catch (err) {
    console.error('Nilloc guest registration failed:', err);
    const message = err?.message || 'Registration could not be completed. Please try again.';
    setMessage($('#registrationMessage'), message, true);
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Complete registration <span>→</span>';
  }
});
$('#feedbackForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!db || !currentGuest) {
    setMessage($('#feedbackMessage'), 'Please register on this device before submitting feedback.', true);
    return;
  }
  if (Date.now() < FEEDBACK_OPENS) {
    setMessage($('#feedbackMessage'), 'The feedback form is not open yet.', true);
    return;
  }
  const fields = new FormData(form);
  try {
    const { error } = await db.from('feedback').insert({
      registration_id: currentGuest.id,
      rating: Number(fields.get('rating')),
      service_rating: Number(fields.get('service_rating')),
      comments: String(fields.get('comments') || '').trim() || null
    });
    if (error) throw error;
    form.reset();
    setMessage($('#feedbackMessage'), 'Thank you. Your feedback has been received.');
  } catch (err) {
    console.error('Nilloc feedback submission failed:', err);
    setMessage($('#feedbackMessage'), err?.message || 'Unable to submit feedback.', true);
  }
});
$('#adminOpen').addEventListener('click',()=>{$('#adminModal').classList.remove('hidden');document.body.style.overflow='hidden'});function closeAdmin(){$('#adminModal').classList.add('hidden');document.body.style.overflow=''}$('#adminClose').addEventListener('click',closeAdmin);$('#adminModal').addEventListener('click',e=>{if(e.target===$('#adminModal'))closeAdmin()});
$('#adminLogin').addEventListener('submit',async e=>{e.preventDefault();if(!db){setMessage($('#adminLoginMessage'),'Supabase has not been configured. See README.md.',true);return}const f=new FormData(e.currentTarget);const {error}=await db.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});if(error){setMessage($('#adminLoginMessage'),error.message,true);return}await loadDashboard()});
async function loadDashboard(){const {data:{user}}=await db.auth.getUser();if(!user)return;const {data:allowed,error:roleErr}=await db.from('admin_users').select('user_id').eq('user_id',user.id).maybeSingle();if(roleErr||!allowed){await db.auth.signOut();setMessage($('#adminLoginMessage'),'This account is not authorised as an administrator.',true);return}$('#adminLoginView').classList.add('hidden');$('#adminDashboard').classList.remove('hidden');await refreshRecords()}
async function refreshRecords(){setMessage($('#dashboardMessage'),'Loading records…');const {data,error}=await db.from('registrations').select('id,full_name,phone,email,organisation,created_at,feedback(rating,service_rating,comments,created_at)').order('created_at',{ascending:false});if(error){setMessage($('#dashboardMessage'),error.message,true);return}cachedRecords=data||[];renderRecords(cachedRecords);$('#guestCount').textContent=cachedRecords.length;const reviews=cachedRecords.flatMap(r=>r.feedback||[]);$('#reviewCount').textContent=reviews.length;$('#averageRating').textContent=reviews.length?(reviews.reduce((a,r)=>a+r.rating,0)/reviews.length).toFixed(1)+'/5':'—';setMessage($('#dashboardMessage'),`Last refreshed ${new Date().toLocaleTimeString('en-GH')}.`)}
function renderRecords(records){$('#recordsBody').innerHTML=records.length?records.map(r=>{const review=(r.feedback||[])[0];return `<tr><td><b>${escapeHtml(r.full_name)}</b><br><small>${escapeHtml(r.email||'')}</small></td><td>${escapeHtml(r.phone)}</td><td>${escapeHtml(r.organisation||'—')}</td><td>${fmtDate(r.created_at)}</td><td>${review?`${review.rating}/5`:'—'}</td><td><button class="btn btn-outline btn-small delete-guest" data-id="${escapeHtml(r.id)}" type="button" aria-label="Delete ${escapeHtml(r.full_name)}">Delete</button></td></tr>`}).join(''):'<tr><td colspan="6">No registrations found.</td></tr>'}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#recordSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();renderRecords(cachedRecords.filter(r=>[r.full_name,r.phone,r.email,r.organisation].some(v=>(v||'').toLowerCase().includes(q))))});
$('#recordsBody').addEventListener('click',async e=>{const btn=e.target.closest('.delete-guest');if(!btn)return;const record=cachedRecords.find(r=>r.id===btn.dataset.id);if(!record)return;if(!confirm(`Permanently delete ${record.full_name}'s registration and associated feedback? This cannot be undone.`))return;btn.disabled=true;btn.textContent='Deleting…';try{const {error}=await db.from('registrations').delete().eq('id',record.id);if(error)throw error;toast('Guest registration deleted.');await refreshRecords()}catch(err){console.error(err);toast(err.message||'Could not delete this guest.');btn.disabled=false;btn.textContent='Delete'}});
$('#exportPdf').addEventListener('click',()=>{if(!cachedRecords.length){toast('There are no records to export yet.');return}const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape'});doc.setFontSize(16);doc.setTextColor(7,27,73);doc.text('Nilloc Medical Center — Guest Registration Report',14,16);doc.setFontSize(9);doc.setTextColor(90);doc.text(`Grand Opening · 4 December 2026 · Generated ${new Date().toLocaleString('en-GH')}`,14,23);doc.autoTable({startY:29,head:[['Guest name','Phone','Email','Organisation','Arrival time','Rating','Feedback']],body:cachedRecords.map(r=>{const fb=(r.feedback||[])[0];return [r.full_name,r.phone,r.email||'—',r.organisation||'—',fmtDate(r.created_at),fb?`${fb.rating}/5`:'—',fb?.comments||'—']}),styles:{fontSize:7,cellPadding:2},headStyles:{fillColor:[7,27,73]},margin:{left:12,right:12}});doc.save('Nilloc-Grand-Opening-Guest-Records.pdf')});
$('#adminLogout').addEventListener('click',async()=>{await db.auth.signOut();$('#adminDashboard').classList.add('hidden');$('#adminLoginView').classList.remove('hidden');$('#adminLogin').reset();cachedRecords=[]});
async function init(){renderProgramme();updateFeedbackGate();setInterval(updateFeedbackGate,60000);try{const saved=JSON.parse(localStorage.getItem('nilloc_guest')||'null');if(saved&&saved.id&&saved.full_name){currentGuest=saved;$('#guestGreeting').textContent=`Welcome back, ${saved.full_name.split(' ')[0]}.` ;$('#guestPortal').classList.remove('hidden');}}catch(_){}if (!db) { console.warn('Supabase is not configured. Use the Project URL (https://PROJECT_REF.supabase.co) and publishable key in app.js, and ensure the Supabase JS CDN loaded.'); return; }const {data:{session}}=await db.auth.getSession();if(session)await loadDashboard()}
init();
