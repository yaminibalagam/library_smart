/* ======================= SEED MEMBERS (shown the very first time, before anyone registers) ======================= */
const SEED_MEMBERS = [
  {id: 1, name: "Ananya Reddy", email: "ananya.reddy@example.com", phone: "9876543210", type: "Premium", joinDate: "2024-03-12"},
  {id: 2, name: "Rahul Verma", email: "rahul.verma@example.com", phone: "9876543211", type: "Standard", joinDate: "2024-06-01"},
  {id: 3, name: "Sai Priya", email: "sai.priya@example.com", phone: "9876543212", type: "Student", joinDate: "2025-01-20"},
  {id: 4, name: "Karthik Rao", email: "karthik.rao@example.com", phone: "9876543213", type: "Standard", joinDate: "2025-05-15"},
];

const MEMBERS_KEY = 'smart_library_members';
const TODAY = new Date('2026-07-31');

function loadMembers(){
  try{
    const raw = localStorage.getItem(MEMBERS_KEY);
    if(raw) return JSON.parse(raw);
    // first-ever visit: seed with sample members and save them
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(SEED_MEMBERS));
    return SEED_MEMBERS.slice();
  }catch(e){
    console.warn('Could not read saved members:', e);
    return SEED_MEMBERS.slice();
  }
}

function saveMembers(list){
  try{
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(list));
    return true;
  }catch(e){
    console.warn('Could not save member — storage may be full or disabled:', e);
    return false;
  }
}

let members = loadMembers();

/* ======================= HEADER ======================= */
document.getElementById('asOfDate').textContent = TODAY.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});

function money(n){ return '₹' + n.toLocaleString('en-IN'); }

/* ======================= STATS ======================= */
const statsRow = document.getElementById('statsRow');

function renderStats(){
  document.getElementById('memberCount').textContent = members.length;
  const typeCounts = {};
  members.forEach(m => { typeCounts[m.type] = (typeCounts[m.type]||0)+1; });
  const thisMonth = members.filter(m=>{
    const d = new Date(m.joinDate);
    return d.getFullYear() === TODAY.getFullYear() && d.getMonth() === TODAY.getMonth();
  }).length;

  const statDefs = [
    {label:'Total members', value: members.length, delta: Object.keys(typeCounts).length+' membership types'},
    {label:'Standard members', value: typeCounts['Standard']||0, delta: 'regular borrowing privileges'},
    {label:'Premium members', value: typeCounts['Premium']||0, delta: 'extended borrowing limits'},
    {label:'Student members', value: typeCounts['Student']||0, delta: 'discounted membership'},
  ];
  statsRow.innerHTML = statDefs.map(s => `
    <div class="stat-card">
      <div class="label">${s.label}</div>
      <div class="value">${s.value}</div>
      <div class="delta">${s.delta}</div>
    </div>
  `).join('');
}

/* ======================= TYPE FILTER ======================= */
const typeFilter = document.getElementById('typeFilter');
function populateTypeFilter(){
  const current = typeFilter.value || 'all';
  const types = [...new Set(members.map(m=>m.type))].sort();
  typeFilter.innerHTML = '<option value="all">All membership types</option>';
  types.forEach(t=>{
    const opt = document.createElement('option');
    opt.value = t; opt.textContent = t;
    typeFilter.appendChild(opt);
  });
  typeFilter.value = [...typeFilter.options].some(o=>o.value===current) ? current : 'all';
}

/* ======================= MEMBER GRID ======================= */
const memberGrid = document.getElementById('memberGrid');
const memberSearch = document.getElementById('memberSearch');
const memberSort = document.getElementById('memberSort');
const resultCount = document.getElementById('resultCount');

function renderMembers(){
  const q = memberSearch.value.trim().toLowerCase();
  const t = typeFilter.value;
  let list = members.filter(m =>
    (!q || m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || m.phone.includes(q)) &&
    (t==='all' || m.type===t)
  );
  const sortKey = memberSort.value;
  list = [...list].sort((a,b) => {
    if(sortKey === 'name') return a.name.localeCompare(b.name);
    if(sortKey === 'joinDate') return new Date(b.joinDate) - new Date(a.joinDate);
    if(sortKey === 'type') return a.type.localeCompare(b.type);
    return 0;
  });

  if(resultCount) resultCount.textContent = list.length + ' of ' + members.length + ' members';

  memberGrid.innerHTML = list.map(m => `
    <div class="member-card">
      <button class="btn-small mc-remove" data-remove-id="${m.id}" title="Remove this member">Remove</button>
      <div class="mc-type">${m.type} member</div>
      <h4>${m.name}</h4>
      <div class="mc-detail">${m.email}</div>
      <div class="mc-detail">${m.phone}</div>
      <div class="mc-detail">Joined ${new Date(m.joinDate).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'})}</div>
    </div>
  `).join('');

  if(list.length === 0){
    memberGrid.innerHTML = '<p style="color:#B7AF95; padding:20px 0;">No members match your search.</p>';
  }

  memberGrid.querySelectorAll('[data-remove-id]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.getAttribute('data-remove-id'));
      members = members.filter(m=>m.id !== id);
      saveMembers(members);
      renderStats();
      populateTypeFilter();
      renderMembers();
    });
  });
}

memberSearch.addEventListener('input', renderMembers);
typeFilter.addEventListener('change', renderMembers);
memberSort.addEventListener('change', renderMembers);

/* ======================= ADD A NEW MEMBER ======================= */
const toggleAddMember = document.getElementById('toggleAddMember');
const addMemberPanel = document.getElementById('addMemberPanel');
const cancelAddMember = document.getElementById('cancelAddMember');
const addMemberMsg = document.getElementById('addMemberMsg');

// default the join-date field to today
document.getElementById('mJoinDate').value = TODAY.toISOString().slice(0,10);

toggleAddMember.addEventListener('click', ()=>{
  addMemberPanel.classList.toggle('open');
});
cancelAddMember.addEventListener('click', ()=>{
  addMemberPanel.classList.remove('open');
  addMemberMsg.textContent = '';
});

addMemberPanel.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('mName').value.trim();
  const email = document.getElementById('mEmail').value.trim();
  const phone = document.getElementById('mPhone').value.trim();
  const type = document.getElementById('mType').value;
  const joinDate = document.getElementById('mJoinDate').value;

  if(!name || !email || !phone || !joinDate){
    addMemberMsg.textContent = 'Please fill in every field.';
    addMemberMsg.classList.add('error');
    return;
  }
  if(!/^\d{10}$/.test(phone.replace(/\D/g,''))){
    addMemberMsg.textContent = 'Please enter a valid 10-digit phone number.';
    addMemberMsg.classList.add('error');
    return;
  }

  const newMember = { id: Date.now(), name, email, phone, type, joinDate };
  members.push(newMember);
  saveMembers(members);

  renderStats();
  populateTypeFilter();
  renderMembers();

  addMemberMsg.classList.remove('error');
  addMemberMsg.textContent = `${name} was registered and saved.`;
  document.getElementById('mName').value = '';
  document.getElementById('mEmail').value = '';
  document.getElementById('mPhone').value = '';
  document.getElementById('mJoinDate').value = TODAY.toISOString().slice(0,10);
  setTimeout(()=>{ addMemberMsg.textContent=''; }, 4000);
});

/* ======================= INITIAL RENDER ======================= */
renderStats();
populateTypeFilter();
renderMembers();
