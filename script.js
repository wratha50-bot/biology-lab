const lessons = [
 {n:"01",title:"กล้องจุลทรรศน์",icon:"🔬",tag:"พื้นฐาน",desc:"ชนิดของกล้องจุลทรรศน์ ส่วนประกอบ และการวัดด้วยไมโครมิเตอร์",summary:"ศึกษาการใช้กล้องจุลทรรศน์เพื่อสังเกตสิ่งมีชีวิตและโครงสร้างขนาดเล็ก รวมถึงการเปรียบเทียบกล้องชนิดต่าง ๆ",points:["Compound microscope ใช้ศึกษาแบคทีเรีย ยีสต์ และตัวอย่างที่ต้องการรายละเอียด","Stereo microscope ให้ภาพสามมิติ เหมาะกับวัตถุขนาดใหญ่กว่า เช่น ดอกไม้และแมลง","Electron microscope แบ่งเป็น TEM ซึ่งศึกษาภายในตัวอย่าง และ SEM ซึ่งแสดงพื้นผิว","ไมโครมิเตอร์ประกอบด้วย ocular micrometer และ stage micrometer"],source:"เอกสารต้นฉบับ หน้า 1"},
 {n:"02",title:"เซลล์และเนื้อเยื่อพืช",icon:"🌱",tag:"เซลล์",desc:"เซลล์โพรคาริโอต ยูคาริโอต องค์ประกอบเซลล์ และโครงสร้างพืช",summary:"เปรียบเทียบเซลล์โพรคาริโอตกับยูคาริโอต และศึกษาองค์ประกอบของเซลล์ รวมถึงเนื้อเยื่อและมัดท่อลำเลียงของพืช",points:["Prokaryotic cell ไม่มีเยื่อหุ้มนิวเคลียส ตัวอย่างเช่น แบคทีเรียและไซยาโนแบคทีเรีย","Eukaryotic cell มีเยื่อหุ้มนิวเคลียสและออร์แกเนลล์","Cell membrane ห่อหุ้มเซลล์และควบคุมการผ่านเข้าออกของสาร","ศึกษาเนื้อเยื่อพืชจากลำต้นและใบของพืชใบเลี้ยงเดี่ยวและใบเลี้ยงคู่"],source:"เอกสารต้นฉบับ หน้า 2–3"},
 {n:"03",title:"เซลล์สัตว์และเนื้อเยื่อ",icon:"🧫",tag:"เซลล์",desc:"เนื้อเยื่อบุผิว เนื้อเยื่อเกี่ยวพัน เลือด กล้ามเนื้อ และประสาท",summary:"สำรวจชนิดของเนื้อเยื่อสัตว์จากลักษณะของเซลล์และหน้าที่ รวมถึงการจำแนกเม็ดเลือดขาว",points:["เนื้อเยื่อบุผิวทำหน้าที่ปกคลุมผิวและบุผิวอวัยวะ","เนื้อเยื่อเกี่ยวพันทำหน้าที่ยึดและประสานส่วนต่าง ๆ","เม็ดเลือดแดง (RBC) ทำหน้าที่ขนส่งแก๊ส โดยมีฮีโมโกลบิน","เม็ดเลือดขาว (WBC) มีบทบาทในการป้องกันร่างกาย เช่น neutrophil, eosinophil, basophil, monocyte และ lymphocyte","กล้ามเนื้อแบ่งเป็น skeletal, smooth และ cardiac muscle"],source:"เอกสารต้นฉบับ หน้า 4–6"},
 {n:"04",title:"การแพร่ (Diffusion)",icon:"💨",tag:"กระบวนการ",desc:"การเคลื่อนที่ของอนุภาคและปัจจัยที่มีผลต่ออัตราการแพร่",summary:"การแพร่เป็นการเคลื่อนที่สุทธิของอนุภาคจากบริเวณที่มีความเข้มข้นสูงไปยังบริเวณที่มีความเข้มข้นต่ำ จนเข้าสู่สมดุล",points:["อนุภาคเคลื่อนที่จากบริเวณความเข้มข้นสูงไปต่ำ","เมื่อถึงสมดุล อนุภาคยังเคลื่อนที่อยู่ แต่ไม่มีการเคลื่อนที่สุทธิ","ปัจจัยที่มีผล ได้แก่ อุณหภูมิ ความดัน ขนาดโมเลกุล สถานะของสาร ชนิดตัวกลาง และความสามารถในการละลาย","เอกสารมีการทดลองเปรียบเทียบการแพร่ของสารและการผ่านเยื่อหุ้มเซลล์"],source:"เอกสารต้นฉบับ หน้า 7"},
 {n:"05",title:"ออสโมซิส (Osmosis)",icon:"💧",tag:"กระบวนการ",desc:"การเคลื่อนที่ของน้ำผ่านเยื่อเลือกผ่าน และสภาพสารละลาย",summary:"ออสโมซิสคือการเคลื่อนที่ของน้ำผ่านเยื่อเลือกผ่าน โดยสัมพันธ์กับความเข้มข้นของสารละลายภายในและภายนอกเซลล์",points:["Hypotonic: น้ำเข้าสู่เซลล์ เซลล์อาจเต่งขึ้น","Hypertonic: น้ำออกจากเซลล์ เซลล์อาจเหี่ยวหรือเกิด plasmolysis ในเซลล์พืช","Isotonic: น้ำเข้าและออกในอัตราสมดุล","เอกสารยกตัวอย่างการทดลองกับเซลล์พืชและเม็ดเลือดแดง"],source:"เอกสารต้นฉบับ หน้า 8"},
 {n:"06",title:"สารพันธุกรรม",icon:"🧬",tag:"เซลล์",desc:"โครงสร้าง DNA และ RNA การถอดรหัส และการแปลรหัส",summary:"ศึกษากรดนิวคลีอิกซึ่งเป็นสารพันธุกรรม เปรียบเทียบ DNA กับ RNA และทำความเข้าใจกระบวนการสร้างโปรตีน",points:["หน่วยย่อยของกรดนิวคลีอิกคือ nucleotide","DNA มีเบส A, T, C, G และน้ำตาล deoxyribose","RNA มีเบส A, U, C, G และน้ำตาล ribose","RNA มีชนิดสำคัญ ได้แก่ mRNA, tRNA และ rRNA","การแสดงออกของยีนประกอบด้วย transcription และ translation"],source:"เอกสารต้นฉบับ หน้า 9"},
 {n:"07",title:"การแบ่งเซลล์",icon:"🔁",tag:"เซลล์",desc:"วัฏจักรเซลล์ ไมโทซิส และไมโอซิส",summary:"เรียนรู้การเปลี่ยนแปลงของโครโมโซมระหว่างวัฏจักรเซลล์ และเปรียบเทียบการแบ่งเซลล์แบบไมโทซิสกับไมโอซิส",points:["Interphase ประกอบด้วย G1, S และ G2 โดยระยะ S มีการจำลอง DNA","Mitosis มีขั้นตอน prophase, metaphase, anaphase และ telophase","Mitosis ช่วยในการเจริญเติบโตและทดแทนเซลล์","Meiosis แบ่งเป็น Meiosis I และ Meiosis II ทำให้ได้เซลล์ลูก 4 เซลล์ที่มีจำนวนโครโมโซมลดลงครึ่งหนึ่ง","ใน Meiosis I มีการจับคู่โครโมโซม homologous และ crossing over"],source:"เอกสารต้นฉบับ หน้า 10–12"},
 {n:"08",title:"เอนไซม์",icon:"⚗️",tag:"กระบวนการ",desc:"สมบัติของเอนไซม์ ปัจจัยที่มีผล และการยับยั้งเอนไซม์",summary:"เอนไซม์เป็นตัวเร่งปฏิกิริยาชีวภาพ ช่วยลดพลังงานกระตุ้น โดยเอนไซม์ส่วนใหญ่เป็นโปรตีน",points:["บริเวณที่สารตั้งต้นเข้าจับเรียกว่า active site","แนวคิดการทำงานมีทั้ง lock and key และ induced fit","ปัจจัยที่มีผล ได้แก่ อุณหภูมิ pH และความเข้มข้นของเอนไซม์หรือสารตั้งต้น","ตัวช่วยของเอนไซม์อาจเป็น cofactor หรือ coenzyme","การยับยั้งแบ่งเป็น competitive และ noncompetitive inhibition"],source:"เอกสารต้นฉบับ หน้า 13–14"},
 {n:"09",title:"การสังเคราะห์ด้วยแสง",icon:"☀️",tag:"กระบวนการ",desc:"Autotrophs ปฏิกิริยาแสง วัฏจักรคัลวิน และรงควัตถุ",summary:"ศึกษากระบวนการสังเคราะห์ด้วยแสงของสิ่งมีชีวิตที่สร้างอาหารเองได้ และการทดลองเกี่ยวกับปัจจัยที่มีผลต่อกระบวนการ",points:["ปฏิกิริยาแสงเกิดที่ thylakoid และสร้าง ATP กับ NADPH","ปฏิกิริยาไม่ใช้แสงหรือ Calvin cycle ใช้ ATP และ NADPH เพื่อสร้างน้ำตาล","รงควัตถุในใบพืชสามารถสกัดและแยกด้วย paper chromatography","เอกสารกล่าวถึงการทดลองผลของแสงและปริมาณ CO₂"],source:"เอกสารต้นฉบับ หน้า 15"},
 {n:"10",title:"การหายใจระดับเซลล์",icon:"🫧",tag:"กระบวนการ",desc:"การหายใจแบบใช้ออกซิเจนและไม่ใช้ออกซิเจน รวมถึงการหมัก",summary:"ศึกษาการสลายสารอาหารเพื่อให้ได้พลังงาน และการเปลี่ยนแปลงที่เกิดขึ้นในกระบวนการหายใจของยีสต์และจุลินทรีย์",points:["Glycolysis เป็นขั้นตอนเริ่มต้นของการสลายกลูโคส","การหมักแอลกอฮอล์พบในยีสต์และให้ ethanol กับ CO₂","การหมักกรดแลกติกพบในแบคทีเรียบางชนิดและเซลล์กล้ามเนื้อเมื่อมีออกซิเจนไม่เพียงพอ","เอกสารมีการทดลองเกี่ยวกับยีสต์ การเกิดแก๊ส และการวิเคราะห์กรดแลกติกในนมกับโยเกิร์ต"],source:"เอกสารต้นฉบับ หน้า 16–17"},
 {n:"11",title:"ความหลากหลายของสิ่งมีชีวิต",icon:"🌎",tag:"สิ่งมีชีวิต",desc:"การจัดจำแนกสิ่งมีชีวิต 5 อาณาจักร แบคทีเรีย โพรทิสต์ และรา",summary:"สำรวจความหลากหลายของสิ่งมีชีวิต โดยเน้นลักษณะของสิ่งมีชีวิตในกลุ่มต่าง ๆ และตัวอย่างที่ศึกษาในห้องปฏิบัติการ",points:["เอกสารใช้การจัดจำแนกเป็น 5 Kingdom ได้แก่ Monera, Protista, Fungi, Plantae และ Animalia","แบคทีเรียมีรูปร่างได้หลายแบบ เช่น กลม แท่ง และเกลียว","โพรทิสต์มีทั้งสาหร่ายและโปรโตซัว เช่น Spirogyra, Euglena และ Amoeba","Fungi มีทั้งเห็ด รา และยีสต์ โดยเส้นใยหลายเส้นรวมกันเรียกว่า mycelium","ตัวอย่างราในเอกสาร ได้แก่ Aspergillus, Penicillium และ Rhizopus"],source:"เอกสารต้นฉบับ หน้า 18–19"}
];

const grid = document.getElementById('lessonGrid');
const search = document.getElementById('searchInput');
const empty = document.getElementById('emptyState');
let activeFilter = 'all';

function renderLessons(){
  const q = search.value.trim().toLowerCase();
  const shown = lessons.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.tag === activeFilter;
    const text = `${item.title} ${item.desc} ${item.points.join(' ')}`.toLowerCase();
    return matchesFilter && text.includes(q);
  });
  grid.innerHTML = shown.map(item => `
    <button class="lesson-card" data-number="${item.n}">
      <div class="card-top"><span class="card-number">LAB ${item.n}</span><span class="card-icon">${item.icon}</span></div>
      <h3>${item.title}</h3><p>${item.desc}</p><span class="card-tag">${item.tag}</span>
    </button>`).join('');
  empty.hidden = shown.length !== 0;
}
function openLesson(number){
  const item = lessons.find(x => x.n === number);
  if(!item) return;
  document.getElementById('dialogNumber').textContent = `LABORATORY ${item.n}`;
  document.getElementById('dialogTitle').textContent = item.title;
  document.getElementById('dialogSummary').textContent = item.summary;
  document.getElementById('dialogPoints').innerHTML = item.points.map(p => `<li>${p}</li>`).join('');
  document.getElementById('dialogSource').textContent = item.source + ' · สรุปจากเอกสารที่ได้รับ';
  document.getElementById('lessonDialog').showModal();
}
grid.addEventListener('click', e => {
  const card = e.target.closest('.lesson-card');
  if(card) openLesson(card.dataset.number);
});
search.addEventListener('input', renderLessons);
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if(!btn) return;
  activeFilter = btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(x => x.classList.toggle('active', x === btn));
  renderLessons();
});
document.getElementById('dialogClose').addEventListener('click', () => document.getElementById('lessonDialog').close());
document.getElementById('lessonDialog').addEventListener('click', e => {
  if(e.target.id === 'lessonDialog') e.target.close();
});
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => document.getElementById('mainNav').classList.remove('open')));
renderLessons();
