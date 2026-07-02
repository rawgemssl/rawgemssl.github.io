// Gem Varieties Tabbed Interface
(function(){
const gemGroups = {
  Quartz:["Amethyst","Citrine","Smoky Quartz","Rose Quartz","Rock Crystal"],
  Corundum:[
    {group:'Blue Sapphire',stones:['Deep Blue','Light Blue','Dark Blue']},
    {group:'Padparadscha Sapphire',stones:['Pinkish-Orange','Salmon Color']},
    {group:'Fancy Colored Sapphires',stones:['Yellow Sapphire','Green Sapphire','Purple Sapphire','White (Colorless)','Black Sapphire']},
    {group:'Star Sapphire',stones:['Blue Star Sapphire','Black Star Sapphire']},
    {group:'Color-Change Sapphire',stones:['Daylight Blue','Incandescent Purple/Violet']},
  ],
  Beryl:["Emerald","Aquamarine","Morganite","Goshenite","Heliodor"],
  Feldspar:["Moonstone","Labradorite","Sunstone","Amazonite"],
  Garnet:["Almandine","Pyrope","Spessartite","Rhodolite","Tsavorite","Andradite"],
  Olivine:["Peridot"],
  Spinel:["Red Spinel","Blue Spinel","Pink Spinel"],
  Tourmaline:["Paraiba","Rubellite","Indicolite","Watermelon Tourmaline"],
  Zircon:["Blue Zircon","White Zircon","Yellow Zircon"],
  Topaz:["Imperial Topaz","Blue Topaz","White Topaz"],
  Chalcedony:["Agate","Carnelian","Onyx","Chrysoprase","Jasper"],
  Opal:["White Opal","Black Opal","Fire Opal"],
  "Lapis Lazuli":["Lapis (Lazurite)"],
  Turquoise:["Turquoise"],
  Diamond:["Natural Diamond","Fancy Colored Diamond"],
};
const colors={
  Quartz:'#9B7DD4',Corundum:'#4A90D9',Beryl:'#5DBD8A',Feldspar:'#E8C56A',
  Garnet:'#C94040',Olivine:'#7EC87E',Spinel:'#E05C80',Tourmaline:'#38BEB0',
  Zircon:'#70B8E8',Topaz:'#E8A855',Chalcedony:'#A0A0C8',Opal:'#D4A0C8',
  "Lapis Lazuli":'#2B5FA0',Turquoise:'#48B8A8',Diamond:'#C8E0F0',
};
function slug(s){return s.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');}

const tabsEl   = document.getElementById('gvTabs');
const contentEl= document.getElementById('gvContent');

Object.entries(gemGroups).forEach(([family, val], idx) => {
  const color = colors[family]||'#b89040';
  const isNested = Array.isArray(val) && typeof val[0]==='object';
  const count = isNested ? val.reduce((s,g)=>s+g.stones.length,0) : val.length;

  // Tab
  const tab = document.createElement('button');
  tab.className = 'gv-tab' + (idx===0?' active':'');
  tab.dataset.panel = slug(family);
  tab.innerHTML = `<span class="gv-tab-dot" style="background:${color}"></span>${family}`;
  tab.addEventListener('click', () => {
    document.querySelectorAll('.gv-tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.gv-panel').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('gvp-'+slug(family)).classList.add('active');
  });
  tabsEl.appendChild(tab);

  // Panel
  const panel = document.createElement('div');
  panel.className = 'gv-panel' + (idx===0?' active':'');
  panel.id = 'gvp-'+slug(family);

  if(isNested){
    panel.innerHTML = val.map(sg=>`
      <div class="gv-subgroup">
        <div class="gv-sublabel">${sg.group}</div>
        <div class="gv-chips">${sg.stones.map(s=>`<div class="gv-chip" style="border-left:2px solid ${color}40">${s}</div>`).join('')}</div>
      </div>`).join('');
  } else {
    panel.innerHTML = `<div class="gv-chips">${val.map(s=>`<div class="gv-chip" style="border-left:2px solid ${color}40">${s}</div>`).join('')}</div>`;
  }
  contentEl.appendChild(panel);
});
})();
