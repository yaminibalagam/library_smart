/* ======================= SAMPLE DATA ======================= */
const TODAY = new Date('2026-07-31');

const books = [
  {id:'B01', title:'Pride and Prejudice', author:'Jane Austen', year:1813, genre:'Classic Fiction', copies:6},
  {id:'B02', title:'1984', author:'George Orwell', year:1949, genre:'Dystopian', copies:8},
  {id:'B03', title:'To Kill a Mockingbird', author:'Harper Lee', year:1960, genre:'Classic Fiction', copies:5},
  {id:'B04', title:'The Hobbit', author:'J.R.R. Tolkien', year:1937, genre:'Fantasy', copies:7},
  {id:'B05', title:'Dune', author:'Frank Herbert', year:1965, genre:'Science Fiction', copies:6},
  {id:'B06', title:'The Great Gatsby', author:'F. Scott Fitzgerald', year:1925, genre:'Classic Fiction', copies:5},
  {id:'B07', title:'Sapiens', author:'Yuval Noah Harari', year:2011, genre:'Non-Fiction', copies:4},
  {id:'B08', title:'Atomic Habits', author:'James Clear', year:2018, genre:'Self-Help', copies:9},
  {id:'B09', title:'The Silent Patient', author:'Alex Michaelides', year:2019, genre:'Thriller', copies:5},
  {id:'B10', title:'Educated', author:'Tara Westover', year:2018, genre:'Memoir', copies:4},
  {id:'B11', title:'The Midnight Library', author:'Matt Haig', year:2020, genre:'Fantasy', copies:6},
  {id:'B12', title:'Harry Potter and the Sorcerer\'s Stone', author:'J.K. Rowling', year:1997, genre:'Fantasy', copies:10},
  {id:'B13', title:'A Brief History of Time', author:'Stephen Hawking', year:1988, genre:'Non-Fiction', copies:3},
  {id:'B14', title:'The Alchemist', author:'Paulo Coelho', year:1988, genre:'Classic Fiction', copies:6},
  {id:'B15', title:'Gone Girl', author:'Gillian Flynn', year:2012, genre:'Thriller', copies:5},
  {id:'B16', title:'Where the Crawdads Sing', author:'Delia Owens', year:2018, genre:'Fiction', copies:7},
  {id:'B17', title:'The Catcher in the Rye', author:'J.D. Salinger', year:1951, genre:'Classic Fiction', copies:4},
  {id:'B18', title:'Project Hail Mary', author:'Andy Weir', year:2021, genre:'Science Fiction', copies:5},
  {id:'B19', title:'Becoming', author:'Michelle Obama', year:2018, genre:'Memoir', copies:4},
  {id:'B20', title:'The Girl on the Train', author:'Paula Hawkins', year:2015, genre:'Thriller', copies:4},
  {id:'B21', title:'Brave New World', author:'Aldous Huxley', year:1932, genre:'Dystopian', copies:5},
  {id:'B22', title:'The Fellowship of the Ring', author:'J.R.R. Tolkien', year:1954, genre:'Fantasy', copies:6},
  {id:'B23', title:'Thinking, Fast and Slow', author:'Daniel Kahneman', year:2011, genre:'Non-Fiction', copies:3},
  {id:'B24', title:'It Ends with Us', author:'Colleen Hoover', year:2016, genre:'Romance', copies:8},
];

const members = [
  'Ananya Rao','Liam Carter','Priya Sharma','Noah Bennett','Sofia Martinez',
  'Ethan Wallace','Meera Iyer','Oliver Grant','Isabella Cruz','Aarav Mehta',
  'Grace Turner','Ravi Kapoor','Emma Sullivan','Kabir Chatterjee','Chloe Adams',
  'Dev Malhotra','Hannah Wright','Sanya Kapoor','Lucas Fernandez','Diya Nair'
];

function addDays(date, days){ const d = new Date(date); d.setDate(d.getDate()+days); return d; }
function fmt(d){ return d.toISOString().slice(0,10); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

// Deterministic-ish pseudo-random so layout stays stable across reloads
let seed = 42;
function rand(){ seed = (seed*9301+49297)%233280; return seed/233280; }
function pickR(arr){ return arr[Math.floor(rand()*arr.length)]; }
function randInt(min,max){ return Math.floor(rand()*(max-min+1))+min; }

const records = [];
let rid = 1;
// Generate checkout history over the last 7 months, weighted toward popular titles
const popularityWeights = books.map(b => (b.genre==='Fantasy'||b.genre==='Thriller'||b.genre==='Fiction') ? 3 : (b.genre==='Romance'?3:1));
const weightedBooks = [];
books.forEach((b,i) => { for(let w=0; w<popularityWeights[i]; w++) weightedBooks.push(b); });

for(let m=6; m>=0; m--){
  const monthDate = new Date(TODAY.getFullYear(), TODAY.getMonth()-m, 1);
  const numCheckouts = randInt(14,26);
  for(let i=0;i<numCheckouts;i++){
    const book = pickR(weightedBooks);
    const borrower = pickR(members);
    const dayOfMonth = randInt(1,27);
    const borrowedDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), dayOfMonth);
    if(borrowedDate > TODAY) continue;
    const loanDays = randInt(10,21);
    const dueDate = addDays(borrowedDate, loanDays);
    let returnedDate = null;
    let status = 'borrowed';
    const returnedChance = rand();
    if(m > 0 || returnedChance < 0.55){
      const returnOffset = randInt(-3, loanDays - 1);
      const rDate = addDays(borrowedDate, Math.max(1,returnOffset));
      if(rDate <= TODAY){ returnedDate = rDate; status = 'returned'; }
    }
    if(status !== 'returned'){
      status = dueDate < TODAY ? 'overdue' : 'borrowed';
    }
    records.push({
      id: 'C'+String(rid++).padStart(4,'0'),
      bookId: book.id, title: book.title, author: book.author,
      borrower, borrowedDate, dueDate, returnedDate, status
    });
  }
}
records.sort((a,b)=> b.borrowedDate - a.borrowedDate);

/* ======================= DERIVED STATS ======================= */
const totalCopies = books.reduce((s,b)=>s+b.copies,0);
const currentlyOut = records.filter(r=>r.status==='borrowed'||r.status==='overdue').length;
const overdueCount = records.filter(r=>r.status==='overdue').length;
const activeMembers = new Set(records.filter(r=>r.status!=='returned').map(r=>r.borrower)).size;

document.getElementById('asOfDate').textContent = TODAY.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
document.getElementById('bookCount').textContent = books.length;

const statsRow = document.getElementById('statsRow');
const statDefs = [
  {label:'Total copies in collection', value: totalCopies, delta: books.length+' distinct titles'},
  {label:'Currently checked out', value: currentlyOut, delta: Math.round(currentlyOut/totalCopies*100)+'% of collection'},
  {label:'Overdue right now', value: overdueCount, warn:true, delta: overdueCount>0 ? 'needs follow-up' : 'all clear'},
  {label:'Active borrowers', value: activeMembers, delta: 'have at least one book out'},
];
statsRow.innerHTML = statDefs.map(s => `
  <div class="stat-card ${s.warn?'warn':''}">
    <div class="label">${s.label}</div>
    <div class="value">${s.value}</div>
    <div class="delta">${s.delta}</div>
  </div>
`).join('');

/* ======================= LEDGER TABLE ======================= */
const ledgerBody = document.getElementById('ledgerBody');
const searchInput = document.getElementById('ledgerSearch');
const filterSelect = document.getElementById('ledgerFilter');
const resultCount = document.getElementById('resultCount');
const ledgerFootCount = document.getElementById('ledgerFootCount');

function badgeFor(status){
  if(status==='returned') return '<span class="badge returned">Returned</span>';
  if(status==='overdue') return '<span class="badge overdue">Overdue</span>';
  return '<span class="badge borrowed">Borrowed</span>';
}

function renderLedger(){
  const q = searchInput.value.trim().toLowerCase();
  const f = filterSelect.value;
  const filtered = records.filter(r=>{
    const matchesQ = !q || r.title.toLowerCase().includes(q) || r.borrower.toLowerCase().includes(q);
    const matchesF = f==='all' || r.status===f;
    return matchesQ && matchesF;
  });
  resultCount.textContent = filtered.length + ' records';
  ledgerFootCount.textContent = 'Showing ' + Math.min(filtered.length,80) + ' of ' + filtered.length;

  ledgerBody.innerHTML = filtered.slice(0,80).map(r => `
    <tr>
      <td data-label="Book"><span class="book-title">${r.title}</span><span class="book-author">${r.author}</span></td>
      <td data-label="Borrower">${r.borrower}</td>
      <td data-label="Borrowed" class="mono">${fmt(r.borrowedDate)}</td>
      <td data-label="Due back" class="mono">${fmt(r.dueDate)}</td>
      <td data-label="Returned" class="mono">${r.returnedDate ? fmt(r.returnedDate) : '—'}</td>
      <td data-label="Status">${badgeFor(r.status)}</td>
    </tr>
  `).join('');
}
searchInput.addEventListener('input', renderLedger);
filterSelect.addEventListener('change', renderLedger);
renderLedger();

/* ======================= LIVE CIRCULATION (real checkouts from catalog.html) ======================= */
const CHECKOUTS_KEY = 'smart_library_checkouts';
function loadLiveCheckouts(){
  try{
    const raw = localStorage.getItem(CHECKOUTS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.warn('Could not read live checkouts:', e);
    return [];
  }
}
function saveLiveCheckouts(list){
  try{
    localStorage.setItem(CHECKOUTS_KEY, JSON.stringify(list));
    return true;
  }catch(e){
    console.warn('Could not save checkout update:', e);
    return false;
  }
}
let liveCheckouts = loadLiveCheckouts();

function liveStatusFor(c){
  if(c.status === 'Returned') return 'Returned';
  const due = new Date(c.dueDate);
  if(TODAY > due) return 'Overdue';
  return 'Borrowed';
}
function liveBadgeFor(status){
  if(status==='Returned') return '<span class="badge returned">Returned</span>';
  if(status==='Overdue') return '<span class="badge overdue">Overdue</span>';
  return '<span class="badge borrowed">Borrowed</span>';
}

const liveLedgerBody = document.getElementById('liveLedgerBody');
const liveLedgerSearch = document.getElementById('liveLedgerSearch');
const liveLedgerFilter = document.getElementById('liveLedgerFilter');
const liveCcStamp = document.getElementById('liveCcStamp');
const liveLedgerFootCount = document.getElementById('liveLedgerFootCount');

function renderLiveLedger(){
  liveCheckouts = loadLiveCheckouts(); // pick up anything borrowed on catalog.html since last load
  const q = liveLedgerSearch.value.trim().toLowerCase();
  const f = liveLedgerFilter.value;

  const withStatus = liveCheckouts.map(c => ({...c, liveStatus: liveStatusFor(c)}));
  const filtered = withStatus.filter(c=>{
    const matchesQ = !q || c.bookTitle.toLowerCase().includes(q) || c.memberName.toLowerCase().includes(q);
    const matchesF = f==='all' || c.liveStatus===f;
    return matchesQ && matchesF;
  }).sort((a,b) => new Date(b.borrowedDate) - new Date(a.borrowedDate));

  liveCcStamp.textContent = filtered.length + ' records';
  liveLedgerFootCount.textContent = 'Showing ' + filtered.length + ' of ' + liveCheckouts.length;

  if(filtered.length === 0){
    liveLedgerBody.innerHTML = `<tr><td colspan="7" style="color:var(--ink-soft); padding:16px 0;">No checkouts yet — borrow a book from the <a href="catalog.html" style="color:var(--brass-dark, #8C5E3C); text-decoration:underline;">book catalog</a> to see it here.</td></tr>`;
    return;
  }

  liveLedgerBody.innerHTML = filtered.map(c => `
    <tr>
      <td data-label="Book"><span class="book-title">${c.bookTitle}</span></td>
      <td data-label="Borrower">${c.memberName}</td>
      <td data-label="Borrowed" class="mono">${c.borrowedDate}</td>
      <td data-label="Due back" class="mono">${c.dueDate}</td>
      <td data-label="Returned" class="mono">${c.returnedDate || '—'}</td>
      <td data-label="Status">${liveBadgeFor(c.liveStatus)}</td>
      <td data-label="">${c.liveStatus !== 'Returned' ? `<button class="btn-small" data-return-id="${c.id}">Mark returned</button>` : ''}</td>
    </tr>
  `).join('');

  liveLedgerBody.querySelectorAll('[data-return-id]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.getAttribute('data-return-id'));
      liveCheckouts = liveCheckouts.map(c => c.id === id
        ? {...c, status:'Returned', returnedDate: TODAY.toISOString().slice(0,10)}
        : c
      );
      saveLiveCheckouts(liveCheckouts);
      renderLiveLedger();
    });
  });
}
liveLedgerSearch.addEventListener('input', renderLiveLedger);
liveLedgerFilter.addEventListener('change', renderLiveLedger);
renderLiveLedger();

/* ======================= CHARTS ======================= */
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#4B584F';

// Monthly trend
const monthLabels = [];
const monthCounts = [];
for(let m=6; m>=0; m--){
  const d = new Date(TODAY.getFullYear(), TODAY.getMonth()-m, 1);
  const label = d.toLocaleDateString('en-US',{month:'short'});
  monthLabels.push(label);
  const count = records.filter(r => r.borrowedDate.getFullYear()===d.getFullYear() && r.borrowedDate.getMonth()===d.getMonth()).length;
  monthCounts.push(count);
}
new Chart(document.getElementById('trendChart'), {
  type:'line',
  data:{ labels: monthLabels, datasets:[{
    label:'Checkouts',
    data: monthCounts,
    borderColor:'#B8863F',
    backgroundColor:'rgba(184,134,63,0.15)',
    fill:true, tension:0.35, pointRadius:4, pointBackgroundColor:'#A63D33', pointBorderColor:'#F2EAD3', pointBorderWidth:1.5
  }]},
  options:{
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{display:false} },
    scales:{ y:{ beginAtZero:true, grid:{color:'#E5DCC0'} }, x:{ grid:{display:false} } }
  }
});

// Genre distribution
const genreCounts = {};
records.forEach(r=>{
  const book = books.find(b=>b.id===r.bookId);
  genreCounts[book.genre] = (genreCounts[book.genre]||0)+1;
});
const genreLabels = Object.keys(genreCounts);
const genreValues = Object.values(genreCounts);
const genrePalette = ['#B8863F','#5C7F5F','#A63D33','#6E8F72','#D8B074','#8C5E3C','#3E5C48','#C97B63','#7A6B45'];
new Chart(document.getElementById('genreChart'), {
  type:'doughnut',
  data:{ labels: genreLabels, datasets:[{ data: genreValues, backgroundColor: genrePalette, borderColor:'#F2EAD3', borderWidth:2 }]},
  options:{
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{ position:'right', labels:{ boxWidth:12, font:{size:11} } } }
  }
});

// Demand ranking
const demandCounts = {};
records.forEach(r=>{ demandCounts[r.title] = (demandCounts[r.title]||0)+1; });
const demandSorted = Object.entries(demandCounts).sort((a,b)=>b[1]-a[1]).slice(0,10);
new Chart(document.getElementById('demandChart'), {
  type:'bar',
  data:{
    labels: demandSorted.map(d=>d[0]),
    datasets:[{ label:'Checkouts', data: demandSorted.map(d=>d[1]), backgroundColor:'#5C7F5F', borderRadius:3, maxBarThickness:22 }]
  },
  options:{
    indexAxis:'y',
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{display:false} },
    scales:{ x:{ beginAtZero:true, grid:{color:'#E5DCC0'} }, y:{ grid:{display:false} } }
  }
});

/* ======================= FULL CATALOG TABLE ======================= */
const catalogBody = document.getElementById('catalogBody');
const catalogSearch = document.getElementById('catalogSearch');
const catalogSort = document.getElementById('catalogSort');
document.getElementById('catalogCount').textContent = books.length;

function renderCatalog(){
  const q = catalogSearch.value.trim().toLowerCase();
  let list = books.filter(b =>
    !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.genre.toLowerCase().includes(q)
  );
  const sortKey = catalogSort.value;
  list = [...list].sort((a,b) => {
    if(sortKey === 'year') return a.year - b.year;
    if(typeof a[sortKey] === 'string') return a[sortKey].localeCompare(b[sortKey]);
    return a[sortKey] - b[sortKey];
  });
  catalogBody.innerHTML = list.map(b => `
    <tr>
      <td data-label="Title"><span class="book-title">${b.title}</span></td>
      <td data-label="Author">${b.author}</td>
      <td data-label="Year published" class="mono">${b.year}</td>
      <td data-label="Genre">${b.genre}</td>
      <td data-label="Copies owned" class="mono">${b.copies}</td>
    </tr>
  `).join('');
}
catalogSearch.addEventListener('input', renderCatalog);
catalogSort.addEventListener('change', renderCatalog);
renderCatalog();

/* ======================= INVENTORY GRID ======================= */
const inventoryGrid = document.getElementById('inventoryGrid');
inventoryGrid.innerHTML = books.map(b=>{
  const outNow = records.filter(r=> r.bookId===b.id && (r.status==='borrowed'||r.status==='overdue')).length;
  const available = Math.max(0, b.copies - outNow);
  const pct = Math.round((available/b.copies)*100);
  const low = pct <= 25;
  const demand = demandCounts[b.title] || 0;
  return `
    <div class="book-card ${low?'low':''}">
      <div class="bc-genre">${b.genre}</div>
      <h4>${b.title}</h4>
      <div class="bc-author">${b.author} · ${b.year}</div>
      <div class="bc-stock">
        <span>${available} / ${b.copies} available</span>
        <span>${demand} checkouts</span>
      </div>
      <div class="bc-bar"><div class="bc-bar-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}).join('');
