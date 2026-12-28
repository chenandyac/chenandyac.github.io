// Edit project text here. It updates the home page, projects page and pop-ups.
const projects = [
  { id: 'blocks', title: 'Tactile Coding Blocks', meta: 'Cornell Assistive Technologies · Feb 2025 - Present',
    images: ['blocks-cover.jpg'], icon: 'blocks-icon.jpg',
    links: [
      { label: 'View Full Poster', url: 'tactile-poster.jpg' },
      { label: 'View Full Presentation', url: 'tactile-presentation.pdf' },
      { label: 'Project Website', url: 'https://tactilecodingblocks.com/' },
      { label: 'RESNA 2026 Winners', url: 'https://www.resna.org/Events/RESNA-2026-Conference-Information/New-York-Metro/2026-RESNA-Student-Design-Challenge-Winners-Finalists' }
    ],
    summary: 'Award-winning braille coding blocks that help blind and low vision students learn computer science.',
    more: [
      { h: 'Overview' },
      '2nd place, RESNA 2026 Student Design Challenge. 3D printable coding blocks with Grade 1 braille that snap together to teach blind and low vision students how to program.',
      { h: 'The Problem' },
      'The existing tools are expensive, often $500+ per set, and advanced computing concepts are rarely introduced.',
      { h: 'My Role' },
      'I designed 10+ modular tactile blocks in Fusion 360, 3D printed them as functional prototypes and validated them with BLV teachers.',
      'I created lesson plan sets, such as for loops, and looked for ways to make learning more engaging, including helping ideate a counter tool that a teammate built.',
      'I also ran much of our 3D printing on Bambu Lab H2D and A1 mini printers, with plenty of troubleshooting.',
      { photo: 'blocks.jpg' },
      { photo: 'blocks-real.jpg' },
      { photo: 'blocks-app.jpg' },
      { h: 'The Solution' },
      'Blocks that cost under $15 to manufacture, work with any language and environment, and adapt to curriculum and accessibility needs.',
      { photo: 'blocks-conference.jpg' },
      { h: 'Impact' },
      'We distributed prototypes at conferences, competitions and testing events, in collaboration with Micro:bit and MIT OctoStudio.',
      { h: 'Design Choices' },
      '<ul><li>Rounded edges</li><li>Dovetail connections</li><li>Indentations help students connect and orient blocks by touch</li></ul>',
      'We are still iterating on the design, so this will continue to be updated as progress is made.',
      { h: 'Software' },
      'The team’s autogeneration software takes Quorum code and outputs OpenSCAD files for 3D printing, so teachers can make their own lessons.',
      { h: 'User Testing' },
      'The team has gathered feedback from St. Joseph’s School for the Blind (2023), the EPIQ Conference (2024), Educational Vision Services (2025) and Micro:bit international testing (2025).',
      { h: 'What’s Next' },
      'Scan-and-run block on device to enhance user\'s ability to understand their program\'s performance, more robust autogeneration, customizable kits, and manufacturing and delivery.',
      { h: 'RESNA Presentation' },
      { pdf: 'tactile-presentation.pdf' },
      { h: 'RESNA Tabling Poster' },
      { photo: 'tactile-poster.jpg' },
      { h: 'The Team' },
      { photo: 'blocks-team.jpg' }
    ],
    skills: ['CAD', 'CAM', 'DFM', 'Human-Centered Design', 'Rapid Prototyping', 'User Testing'],
    tech: ['Fusion 360', '3D Printing', 'Braille Design'] },
  { id: 'slf', title: 'Spotted Lanternfly Lure', meta: 'MAE 2250 Mechanical Design · Team Lighthouse',
    images: ['slf.jpg'],
    summary: 'A wind-powered lure that draws spotted lanternflies away from grape harvests.',
    more: [
      'Note: In our prototype photos and video, the test tube represents a tree branch.',
      { h: 'Overview' },
      'A wind-powered diffuser that spreads a liquid lure from a container strapped to a tree or pole, drawing spotted lanternflies away from grapevines towards the lure.',
      { h: 'The Problem' },
      'Spotted lanternflies cut grape yield and quality. Our pitch cited almost $300 million in annual losses to New York’s grape and wine industry.',
      { h: 'My Contribution' },
      'I led the team as the manager and worked to design, iterate and manufacture our concepts, weighing sound frequency against scent as the way to attract lanternflies.',
      { h: 'Initial Sketches' },
      'My first sketches of the anemometer, container and lid.',
      { photo: 'slf-sketch.jpg' },
      { h: 'Concept Selection' },
      'Our early pitch explored a humidifier-style decoy with sticky tape and sound(vibrating at an attractive frequency for the spotted lanternflies). We moved to a mechanical, wind-powered diffuser.',
      { photo: 'slf-brainstorm.jpg' },
      { h: 'Why Scent Over Sound' },
      'We chose a chemical lure which was more cost-effective and required no motors or electronics. We wanted a purely mechanical solution that could be deployed easily with a quick buckle to any tree.',
      'The sticky tape stayed a part of the concept, but we did not prototype it due to time constraints whilst we focused on the gear system which was essential to the diffuser system.',
      { h: 'Key Design Choices' },
      '<ul><li>A cup anemometer with 2 in. cups turns a five-gear train that drives two internal fans.</li><li>Shafts run through bearings press-fit into the lid, joined at the top by a custom connector for six 0.25 in. shafts.</li><li>An 8 x 8 in. vented container with a built-in mount for 1 in. buckles keeps the unit simple to hang.</li></ul>',
      'We modeled everything in Solidworks and 3D printed the parts in PLA, with the exception of the bearings, hinges and screws.',
      { photo: 'slf-design.jpg' },
      { photo: 'slf-cup.jpg' },
      { photo: 'slf-top.jpg' },
      { h: 'Testing and Iteration' },
      'Our first prototype used DC cooling fan parts and no gear ratio, and it proved unstable and slow. That led us to add the gear train.',
      { photo: 'slf-cardboard.jpg' },
      { photo: 'slf-proto.jpg' },
      'We lowered the assembly on the shaft from 10 in. to 4 in. which we found to give the most stable rotation.',
      'At applied winds of 3.1 to 5.1 mph, the diffuser produced 0.6 to 0.7 mph, an efficiency of 0.14 to 0.19.',
      { photo: 'slf-functional.jpg' },
      { h: 'Final Product' },
      { photo: 'slf-mount.jpg' },
      { photo: 'slf-final.jpg' },
      'Here you can see how the gears and inside fan work together to disperse the chemical lure.',
      { video: 'slf-demo.mp4' },
      { h: 'Impact' },
      'I pitched to Cornell CALS Extension, E&J Gallo Winery and National Grape. Finalist for the Problem and Solution awards.',
      { h: 'Team' },
      'Allison Newman, Andy Chen, Olivia Tigner, Marcus Pang and Jacob Kupperman.'
    ],
    links: [
      { label: 'Project Poster', url: 'slf-poster.pdf' },
      { label: 'Budget and Order Sheet', url: 'slf-budget.xlsx' }
    ],
    skills: ['CAD', 'CAM', 'Mechanical Design', 'Prototyping', 'DFM'],
    tech: ['SolidWorks', '3D Printing'] },
  { id: 'scale', title: 'SCALE Lab Research', meta: 'Scalable Metastructures Laboratory · Sep 2026 - Present',
    images: ['scale-cover.svg'],
    summary: 'Torsion testing of 3D printed, bio-inspired helical structures.',
    more: [
      { h: 'Overview' },
      'An SLM 3D printed helical structure inspired by a Palm Tree is designed to dissipate energy and resist compression, torsion and bending. ',
      { h: 'My Role' },
      'I designed and executed 160+ static and cyclic torsional tests across 8 SLM printed bio-inspired helical structures.',
      { h: 'Analysis' },
      'I processed Instron 3000 machine data and utilized MATLAB to generate graphs to understand bidirectionality and energy dissipation.',
      { h: 'Impact' },
      'I presented methodology, key findings and takeaways to 10+ undergraduate, graduate and PhD researchers.'
    ],
    links: [
      { label: 'SCALE Lab Website', url: 'https://scalelab.engineering.cornell.edu/' }
    ],
    skills: ['Mechanical Testing', 'Data Analysis', 'Additive Manufacturing', 'Technical Presentation'],
    tech: ['SLM 3D Printing', 'MATLAB', 'Instron 3000'] },
  { id: 'wrench', title: 'Torque Wrench', meta: 'Mechanics of Materials',
    images: ['wrench.jpg'],
    summary: 'A 6061 aluminum wrench designed for high deflection at 600 in-lbf.',
    more: [
      { h: 'Overview' },
      'Design and analysis of a torque wrench with maximal deflection under load.',
      { h: 'Approach' },
      'Researched various materials and geometries. Checked the design with hand calculations and FEM analysis.',
      { photo: 'wrench-stress.jpg' },
      { h: 'Results' },
      'Material: 6061 aluminum. <br>Load point deflection: 1.41 in. <br>Maximum normal stress: 12.8 ksi.',
      { h: 'Design Decisions' },
      'The design met its performance goals while staying machinable and environmentally friendly, using 6061 aluminum, a readily available material.',
      { h: 'Final Design' },
      'CAD model and key dimensions of the final wrench.',
      { photo: 'wrench-cad.jpg' },
      { photo: 'wrench-dims.jpg' },
      { photo: 'wrench-results.jpg' }
    ],
    skills: ['FEA', 'Stress Analysis', 'CAD', 'Mechanics of Materials'],
    tech: ['Ansys', 'Fusion 360'] },
  { id: 'airplane', title: 'Aero Glider', meta: 'MAE 3050 · Team of 3 · 2026',
    images: ['glider-cover.jpg'], icon: 'glider-icon.jpg',
    video: 'glider.mp4',
    summary: 'A 1.5 m balsa and spruce glider designed to achieve the longest, stable flight across 20 meters.',
    more: [
      { h: 'Overview' },
      'For our MAE 3050 glider competition, Rishabh Dholakia, Timothy Duffy and I designed a wooden glider inspired by the unpowered gliders the Navy launches to carry small sensors. The goal was to stay in the air as long as possible while crossing more than 20 m in Duffield Hall. (We won!!)',
      { h: 'Our Approach' },
      'We wanted a slow, steady flight and a design simple enough to build the way we drew it. We picked a NACA 4412 airfoil with a 1.5 m span and 0.178 m chord, then estimated C<sub>L</sub> = 0.402 and C<sub>D</sub> = 0.0197 at 4 m/s.',
      { h: 'My Role' },
      'I Worked with a teammate in XFLR5 to set the plane layout, including the wing placement. I helped with a lot of the manufacturing: laser cutting the wood for the fuselage and airfoils.',
      { h: 'Stability' },
      'A long fuselage gave us a big moment arm, so we could balance the plane without much nose weight. Our static margin was 0.0955, with the center of gravity 0.079 m behind the leading edge.',
      { h: 'Build' },
      'We saved weight with a single spar and lightened ribs, laser cut 16 balsa airfoils, wrapped them in tissue paper and added supports to glue the wing securely to the body.',
      { photo: 'glider-cad.png' },
      { photo: 'glider-joint.png' },
      { photo: 'glider-laser.png' },
      { photo: 'glider-model.jpg' },
      { h: 'How It Flew' },
      'Our first flight veered a little to the right, likely from uneven tape. After patching and rebalancing it, the glider flew much better and stayed stable without veering.'
    ],
    skills: ['Aerodynamics', 'CAD', 'DFM', 'Stability Analysis', 'Prototyping'],
    tech: ['Fusion 360', 'XFLR5', 'Laser Cutting'] },
  { id: 'utilidors', title: 'Utilidors Research', meta: 'Arson Lab · Sep 2025 - Dec 2025',
    images: ['util-mesh.png'],
    summary: 'Research on consolidating NYC utilities into one tunnel for easier maintenance and distribution.',
    more: [
      { h: 'Overview' },
      'Recommendations for how NYC could build a utilidor, informed by utilidors worldwide and stress and strain simulations.',
      { h: 'Motivation' },
      'Reduce street disruption, improve maintenance and safety, and gain long-term cost efficiency.',
      { h: 'My Role' },
      'I used MOOSE FEM analysis to model NYC conditions, built cross-sections in Gmsh and analyzed stress and strain in ParaView.',
      { h: 'Results' },
      'Delivered a recommended cross-section geometry and optimized mesh, supported by literature and 4M Analytics data on rock elastoplasticity.',
      { h: 'Study Setup' },
      'We modeled linear elastic soil in Southwest Queens, comparing circular and square tunnels and stiff (214.5 MPa) and soft (26.8 MPa) soil under ramped loading.',
      { h: 'Key Findings' },
      'Circular tunnels showed high compressive stress on their sides, while square tunnels showed it at their corners.',
      'We recommended a rounded rectangular cross section.',
      'Even within a larger overall tunnel, separate compartments matter: internal walls help prevent cascading failures, make utilities easier to mount and support safety requirements.',
      { h: 'Simulation Studies' },
      'Parametric study from our final presentation.',
      { photo: 'util-study.png' },
      { h: 'Team' },
      'Karen Chen and Andy Chen.'
    ],
    links: [
      { label: 'Final Presentation', url: 'utilidors-presentation.pdf' }
    ],
    skills: ['FEA', 'Meshing', 'Simulation', 'Literature Review'],
    tech: ['MOOSE', 'Gmsh', 'ParaView', 'Ruby', 'VS Code'] }
];

const techList = p => `<p class="label">Technologies used</p>
  <p class="tags tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</p>
  <p class="label">Skills utilized</p>
  <p class="tags">${(p.skills || []).map(t => `<span>${t}</span>`).join('')}</p>`;

document.querySelectorAll('[data-projects]').forEach(grid => {
  grid.innerHTML = projects.map(p => `<article tabindex="0" role="button" data-id="${p.id}">
    <img src="${p.images[0]}" alt="${p.title}">
    <h3>${p.title}</h3>
    <p class="muted">${p.summary}</p>
    ${techList(p)}
  </article>`).join('');
});

const popup = document.createElement('dialog');
document.body.append(popup);

function openProject(id) {
  const p = projects.find(item => item.id === id);
  popup.innerHTML = `<button class="close" aria-label="Close">×</button>
    <h3>${p.title}</h3>
    <p class="muted">${p.meta}</p>
    <img src="${p.images[0]}" alt="${p.title}">
    ${p.more.map(item => item.photo ? `<img src="${item.photo}" alt="${p.title}">`
      : item.pdf ? `<iframe src="${item.pdf}" title="${p.title} presentation"></iframe>`
      : item.video ? `<video controls muted playsinline src="${item.video}"></video>`
      : item.h ? `<h4>${item.h}</h4>` : `<p>${item}</p>`).join('')}
    ${p.video ? `<video controls muted playsinline><source src="${p.video}" type="video/mp4" onerror="this.closest('video').remove()"></video>` : ''}
    ${p.images.slice(1).map(src => `<img src="${src}" alt="${p.title}">`).join('')}
    <p class="tags">${(p.links || []).map(link =>
      `<a class="button small" href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`).join('')}</p>
    ${techList(p)}`;
  popup.showModal();
  popup.scrollTop = 0;
}

document.addEventListener('click', e => {
  const card = e.target.closest('[data-id]');
  if (card) openProject(card.dataset.id);
  if (e.target === popup || e.target.closest('.close')) popup.close();
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-id]')) {
    e.preventDefault();
    openProject(e.target.dataset.id);
  }
});

// Floating project previews on the home page
document.querySelectorAll('[data-featured]').forEach(box => {
  box.innerHTML = ['blocks', 'airplane', 'slf'].map(id => {
    const p = projects.find(item => item.id === id);
    return `<div class="bubble">
      <button aria-label="Preview ${p.title}"><img src="${p.icon || p.images[0]}" alt=""></button>
      <div class="preview">
        <h3>${p.title}</h3>
        <div>${p.summary}</div>
        <div class="tags tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        <a class="button small" href="projects.html#${p.id}">See More</a>
      </div>
    </div>`;
  }).join('');
  box.addEventListener('click', e => e.target.closest('button')?.focus());
});

// Open the matching project when arriving from a preview
const wanted = location.hash.slice(1);
if (document.querySelector('[data-projects]') && projects.some(p => p.id === wanted)) openProject(wanted);
