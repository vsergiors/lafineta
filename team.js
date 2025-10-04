const data = [
  { group: "Owners", members: ["Sebas", "SrSamuGod"] },
  { group: "Head Manager", members: ["Oswii"] },
  { group: "Configuradores", members: ["SrSamuGod"] },
  { group: "Builders", members: ["AlexGod", "Xopi_Turbo", "Stevennn"] },
  { group: "Jefe de builders", members: ["Day J"] },
  { group: "Beta testers", members: ["Lucia", "Julen300", "MessiLover", "Adeyemi"] },
  { group: "Event Organizations", members: ["Marta"] },
  { group: "Diseñador del logo", members: ["ToroMucSotoTV"] },
  { group: "Diseñador de la página web", members: ["Spectre", "Octavio", "vSergiors"] },
    { group: "Diseñador de la tienda", members: ["vSergiors"] }
];

const mount = document.getElementById('team');
if (mount) {
  mount.innerHTML = data.map(g => `
    <div class="group">
      <h2>${g.group}</h2>
      <div class="members">
        ${g.members.map(m => `<span class="member">→ ${m}</span>`).join('')}
      </div>
    </div>
  `).join('');
}