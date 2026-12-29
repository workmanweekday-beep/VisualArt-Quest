const stages = [
 {name:"Seni Tradisional",icon:"🏯",description:"Kenali warisan seni visual tradisional Malaysia yang kaya dengan budaya, kepercayaan dan alam sekitar.",story:"Kita telah tiba di Muzium Seni. Di sini, kita akan mengenali seni tradisional Malaysia seperti batik, ukiran kayu dan wayang kulit.",heading:"Warisan seni yang penuh makna",lesson:"Seni tradisional Melayu banyak dipengaruhi oleh budaya, kepercayaan dan alam sekitar. Antara contohnya ialah batik, ukiran kayu, anyaman dan wayang kulit. Motif flora dan geometri sering digunakan sebagai hiasan.",fact:"Batik menggunakan teknik mencanting atau mengecap lilin sebelum kain diwarnakan.",art:"🌺",questions:[
  {q:"Apakah antara contoh seni visual tradisional Malaysia?",a:["Seni animasi 3D","Batik dan ukiran kayu","Reka bentuk aplikasi","Fotografi digital"],correct:1,why:"Batik dan ukiran kayu ialah contoh warisan seni tradisional Malaysia."},
  {q:"Apakah bahan utama yang digunakan untuk menghasilkan batik kain?",a:["Kain","Kaca","Simen","Plastik keras"],correct:0,why:"Kain menjadi permukaan utama untuk menghasilkan batik."},
  {q:"Motif apakah yang sering ditemui dalam seni tradisional Melayu?",a:["Kod komputer","Motif flora dan geometri","Logo teknologi","Graf carta"],correct:1,why:"Motif flora dan geometri banyak digunakan dalam seni tradisional."}
 ]},
 {name:"Seni Moden",icon:"🏙️",description:"Terokai perubahan gaya, idea dan teknik dalam perkembangan seni moden.",story:"Hebat! Kita bergerak ke bandar seni moden. Perhatikan bagaimana pelukis mula meneroka gaya dan pendekatan baharu.",heading:"Idea baharu dalam seni",lesson:"Seni moden berkembang dengan penerokaan gaya, teknik dan idea baharu. Seniman tidak semestinya menggambarkan objek secara realistik, sebaliknya menggunakan warna, bentuk dan garisan untuk menyampaikan perasaan serta pemikiran.",fact:"Seni moden sering menampilkan eksperimen terhadap bentuk, warna dan komposisi.",art:"🖌️",questions:[
  {q:"Apakah ciri penting seni moden?",a:["Hanya meniru alam","Penerokaan gaya dan idea baharu","Tidak menggunakan warna","Mesti berbentuk kraf"],correct:1,why:"Seni moden menekankan penerokaan gaya, teknik dan idea baharu."},
  {q:"Unsur seni yang boleh digunakan untuk menyampaikan emosi ialah…",a:["Warna","Nombor siri","Kod bar","Alamat"],correct:0,why:"Warna boleh mewujudkan suasana dan menyampaikan emosi."},
  {q:"Adakah karya seni moden mesti menggambarkan objek secara realistik?",a:["Ya, wajib","Tidak semestinya","Hanya hitam putih","Mesti berbentuk bulat"],correct:1,why:"Seni moden boleh bersifat abstrak dan tidak semestinya realistik."}
 ]},
 {name:"Seni Kontemporari",icon:"🗿",description:"Fahami seni masa kini yang mengangkat isu, identiti dan pengalaman masyarakat.",story:"Di ruang kontemporari, setiap karya membawa mesej. Mari lihat bagaimana seniman memberi respons terhadap isu semasa.",heading:"Seni dan isu semasa",lesson:"Seni kontemporari merujuk kepada karya seni yang dihasilkan dalam konteks masa kini. Karya boleh menggunakan pelbagai media dan pendekatan untuk menyentuh isu sosial, budaya, identiti serta alam sekitar.",fact:"Seni kontemporari boleh menggabungkan bahan tradisional dengan bahan atau teknologi baharu.",art:"🗿",questions:[
  {q:"Seni kontemporari biasanya berkait rapat dengan…",a:["Isu dan konteks masa kini","Zaman batu sahaja","Satu teknik tetap","Salinan karya lama"],correct:0,why:"Seni kontemporari sering memberi respons terhadap isu dan pengalaman semasa."},
  {q:"Antara berikut, yang manakah boleh menjadi tema seni kontemporari?",a:["Alam sekitar","Nombor telefon sahaja","Arahan mesin semata-mata","Jadual sifir"],correct:0,why:"Isu alam sekitar ialah salah satu tema yang boleh diteroka oleh seniman."},
  {q:"Seni kontemporari hanya boleh menggunakan cat minyak.",a:["Betul","Salah"],correct:1,why:"Seni kontemporari menggunakan pelbagai media, bahan dan pendekatan."}
 ]},
 {name:"Seni Digital",icon:"💻",description:"Kenali penggunaan teknologi digital dalam penghasilan karya seni visual.",story:"Dunia terakhir! Kita memasuki studio digital. Teknologi membuka pelbagai kemungkinan untuk menghasilkan karya seni.",heading:"Kreativiti dalam dunia digital",lesson:"Seni digital menggunakan teknologi seperti komputer, tablet dan perisian untuk menghasilkan atau mengolah karya visual. Contohnya termasuk ilustrasi digital, seni 3D, animasi dan manipulasi foto.",fact:"Tablet grafik membolehkan pelukis menghasilkan lakaran digital menggunakan stylus.",art:"💻",questions:[
  {q:"Apakah alat yang boleh digunakan untuk menghasilkan ilustrasi digital?",a:["Tablet grafik","Tukul besi","Cangkul","Penyapu"],correct:0,why:"Tablet grafik dan stylus membantu menghasilkan lukisan digital."},
  {q:"Antara berikut, yang manakah contoh seni digital?",a:["Ilustrasi digital","Anyaman mengkuang sahaja","Ukiran batu sahaja","Tenunan tradisional sahaja"],correct:0,why:"Ilustrasi digital dihasilkan menggunakan peranti dan perisian digital."},
  {q:"Apakah kelebihan teknologi digital dalam seni?",a:["Menyekat kreativiti","Memudahkan suntingan dan penerokaan teknik","Menghapuskan semua karya","Tidak boleh menyimpan hasil"],correct:1,why:"Teknologi digital memudahkan proses suntingan, percubaan dan penyimpanan karya."}
 ]}
];

const quizImageSets=[
 [
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Malaysian_Batik.jpg",caption:"Penghasilan batik Malaysia"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Malay_wood_carving_pattern_-_Lebah.svg",caption:"Motif ukiran kayu Melayu"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Malaysiakite.jpg",caption:"Seni wau tradisional Malaysia"}
 ],
 [
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/'Something_Else'_large_abstract_painting_on_canvas,_created_together_by_artists_Ben_Vollers_%26_Fons_Heijnsbroek_in_2008;_modern_wall_art_painting_-_free_download_art_image_CC0,_high_resolutions_TIFF.jpg",caption:"Lukisan abstrak moden"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Composition_II_in_Red,_Blue,_and_Yellow.jpg",caption:"Komposisi geometri moden"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Bauhaus_Dessau.jpg",caption:"Seni bina moden Bauhaus"}
 ],
 [
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Museum_of_Contemporary_Art,_La_Jolla,_2007.jpg",caption:"Instalasi seni kontemporari"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Turbine_Hall,_Tate_Modern.jpg",caption:"Ruang instalasi seni"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Hall_Tate_Modern_1.JPG",caption:"Karya instalasi kontemporari"}
 ],
 [
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Digital_art_classroom.webp",caption:"Studio pembelajaran seni digital"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Speed-painting-digital-photoshop-art-f1-crash-missfeldt.jpg",caption:"Proses lukisan digital"},
  {src:"https://commons.wikimedia.org/wiki/Special:FilePath/Roots_of_bassus.jpg",caption:"Contoh karya seni digital"}
 ]
];
stages.forEach((stage,si)=>stage.questions.forEach((q,qi)=>{q.visual=quizImageSets[si][qi]}));
function setQuizVisual(imgId,captionId,visual,stageIndex){const img=$(imgId),cap=$(captionId);if(!img||!visual)return;img.onerror=()=>{img.onerror=null;img.src=stageVisuals[stageIndex]||stageVisuals[0];if(cap)cap.textContent="Ilustrasi dunia seni • VisualArt Quest"};img.src=visual.src;img.alt=visual.caption;if(cap)cap.innerHTML=`${visual.caption} • <a href="${visual.src}" target="_blank" rel="noopener">Sumber Wikimedia ↗</a>`;}

const galleryItems=[
 {title:"Batik Malaysia",artist:"Seni Tradisional",type:"Tradisional",icon:"🌺",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Malaysian_Batik.jpg/960px-Malaysian_Batik.jpg",source:"https://commons.wikimedia.org/wiki/File:Malaysian_Batik.jpg",bg:"linear-gradient(135deg,#f8b45d,#d94c7d,#6945a8)"},
 {title:"Ukiran Kayu",artist:"Seni Tradisional",type:"Tradisional",icon:"🪵",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Malay_wood_carving_pattern_-_Lebah.svg",source:"https://commons.wikimedia.org/wiki/File:011_Wood_Carving_(9048499984).jpg",bg:"linear-gradient(135deg,#d99a55,#8b4f31)"},
 {title:"Wayang Kulit",artist:"Seni Tradisional",type:"Tradisional",icon:"🎭",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Wayang_Kulit.jpg",source:"https://commons.wikimedia.org/wiki/Category:Wayang_kulit",bg:"linear-gradient(135deg,#ffd26f,#7b4c9f)"},
 {title:"Lanskap Bandar",artist:"Seni Moden",type:"Moden",icon:"🏙️",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Kuala_Lumpur_skyline.jpg",source:"https://commons.wikimedia.org/wiki/Category:Skylines_of_Kuala_Lumpur",bg:"linear-gradient(135deg,#55c7d5,#f3a65c,#6352b7)"},
 {title:"Komposisi Abstrak",artist:"Seni Moden",type:"Moden",icon:"🎨",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/%27Something_Else%27_large_abstract_painting_on_canvas%2C_created_together_by_artists_Ben_Vollers_%26_Fons_Heijnsbroek_in_2008%3B_modern_wall_art_painting_-_free_download_art_image_CC0%2C_high_resolutions_TIFF.jpg/960px-thumbnail.jpg",source:"https://commons.wikimedia.org/wiki/File:%27Something_Else%27_large_abstract_painting_on_canvas",bg:"linear-gradient(135deg,#ef5e9c,#4a8ce3,#f3cf61)"},
 {title:"Seni Instalasi",artist:"Seni Kontemporari",type:"Kontemporari",icon:"🗿",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Museum_of_Contemporary_Art%2C_La_Jolla%2C_2007.jpg/960px-Museum_of_Contemporary_Art%2C_La_Jolla%2C_2007.jpg",source:"https://commons.wikimedia.org/wiki/File:Museum_of_Contemporary_Art,_La_Jolla,_2007.jpg",bg:"linear-gradient(135deg,#8ed2c1,#edbd76,#8871c9)"},
 {title:"Karya Alam",artist:"Seni Kontemporari",type:"Kontemporari",icon:"🌳",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Malaysia_Tropical_Rainforest.jpg",source:"https://commons.wikimedia.org/wiki/Category:Tropical_rainforests",bg:"linear-gradient(135deg,#7cc78e,#b4d9ec)"},
 {title:"Ilustrasi Digital",artist:"Seni Digital",type:"Digital",icon:"🖥️",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Digital_art_classroom.webp/960px-Digital_art_classroom.webp",source:"https://commons.wikimedia.org/wiki/File:Digital_art_classroom.webp",bg:"linear-gradient(135deg,#6a54d8,#55b5e8,#f18bb7)"}
];
const defaultState={name:"",gender:"male",photo:"",completed:[],stars:{},best:{},sound:true,music:false,totalCorrect:0,totalQuestions:0,secretCompleted:false,secretBestScore:0,secretXpAwarded:false};
let activeStudentKey="";
let state=loadState(),currentStage=0,questionIndex=0,score=0,answered=false,timerInterval=null,timeLeft=30;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function studentKey(name){return name.trim().toLocaleLowerCase("ms").replace(/\s+/g," ")}
function loadProfiles(){try{return JSON.parse(localStorage.getItem("vaq-student-profiles")||"{}")}catch(e){return {}}}
function loadState(){return {...defaultState}}
function saveState(){if(activeStudentKey){const profiles=loadProfiles();profiles[activeStudentKey]=state;localStorage.setItem("vaq-student-profiles",JSON.stringify(profiles));}updateHeader()}
function totalStars(){return Object.values(state.stars).reduce((a,b)=>a+b,0)}
function genderLabel(){return state.gender==="female"?"Perempuan":"Lelaki"}
function genderAvatar(){return state.gender==="female"?"assets/images/character-ayu-cutout.png":"assets/images/character-peneroka-boy-cutout.png"}
function playerInitials(name){const words=(name||"Peneroka").trim().split(/\s+/).filter(Boolean);return (words.length>1?words[0][0]+words[1][0]:words[0].slice(0,2)).toLocaleUpperCase("ms")}
function updateHeader(){
 const name=state.name||"Peneroka",gender=genderLabel();
 $("#header-name").textContent=name;$("#header-gender").textContent=gender.toLocaleUpperCase("ms");
 $("#welcome-name").textContent=name;$("#home-stars").textContent=totalStars();$("#home-level").textContent=Math.min(4,1+Math.floor(totalStars()/3));$("#home-done").textContent=`${state.completed.length}/4`;
 const greeting=$("#character-greeting");if(greeting)greeting.textContent=`Jom, ${name}!`;
 const message=$("#character-message");if(message)message.textContent=`Hai ${name}! Ayu sudah bersedia membimbing anda. Mari kita terokai dunia seni bersama-sama.`;
 const hudName=$("#hud-player-name"),hudGender=$("#hud-player-gender"),profileGender=$("#profile-gender-label");
 if(hudName)hudName.textContent=name;if(hudGender)hudGender.textContent=`${gender.toLocaleUpperCase("ms")} • PENEROKA SENI`;
 if(profileGender)profileGender.textContent=gender;
 const profileGenderInput=$("#player-gender");if(profileGenderInput)profileGenderInput.value=state.gender||"male";
 renderStudentAvatars()
}
function renderStudentAvatars(){
 const avatar=genderAvatar(),name=state.name||"Peneroka";
 const mini=$(".avatar-mini");
 if(mini){mini.classList.remove("has-photo");mini.textContent=playerInitials(name);mini.setAttribute("aria-label",`Inisial ${name}`)}
 const imageTargets=["#hud-avatar-image","#profile-avatar-image"];
 imageTargets.forEach(sel=>{const el=$(sel);if(!el)return;el.src=state.photo||avatar;el.alt=`Avatar ${genderLabel().toLowerCase()} ${name}`});
 const profile=$("#profile-avatar");if(profile)profile.classList.toggle("has-photo",!!state.photo)
}
function show(screen){clearInterval(timerInterval);$$(".screen").forEach(s=>s.classList.remove("active"));const el=$("#screen-"+screen);if(el)el.classList.add("active");if(screen!=="splash")document.body.classList.add("game-entered");const navScreen=({stage:"map",story:"map",lesson:"map",quiz:"map",result:"map",finish:"map", "secret-stage":"map", "secret-quiz":"map", "secret-result":"map", achievements:"rewards",settings:"profile"})[screen]||screen;$$(".bottom-nav [data-go]").forEach(b=>{const active=b.dataset.go===navScreen;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});window.scrollTo({top:0,behavior:"smooth"});if(screen==="map")renderMap();if(screen==="home")updateHeader();if(screen==="gallery")renderGallery("Semua");if(screen==="achievements")renderAchievements();if(screen==="profile")renderProfile();if(screen==="settings")renderSettings();if(screen==="quiz")startQuiz();if(screen==="rewards")renderRewards()}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function playTone(ok=true){if(!state.sound)return;try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);osc.frequency.value=ok?660:220;gain.gain.setValueAtTime(.08,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);osc.start();osc.stop(ctx.currentTime+.18)}catch(e){}}
function renderMap(){
 const unlocked=state.completed.length;
 const mapProgress=$("#map-progress");
 if(mapProgress)mapProgress.textContent=`⭐ ${totalStars()}/12`;
 const live=$("#map-live-status");
 if(live)live.textContent=`⭐ ${totalStars()}/12 BINTANG`;
 stages.forEach((stage,i)=>{
  const button=$(`.map-hotspot-pixel[data-stage="${i}"]`);
  const status=$(`#node-status-${i}`);
  const done=state.completed.includes(i);
  const available=i<=unlocked;
  status.textContent=done?"✓ SELESAI":available?"✓ TERBUKA":"TERKUNCI";
  button.disabled=!available;
  button.classList.toggle("is-locked",!available);
  button.classList.toggle("is-unlocked",available&&!done);
  button.classList.toggle("is-complete",done);
  status.classList.toggle("is-complete",done);
  status.classList.toggle("is-unlocked",available&&!done);
  status.classList.toggle("is-locked",!available);
  button.setAttribute("aria-label",`${stage.name}: ${done?"selesai":available?"telah dibuka":"terkunci"}`);
 });
 const secretOpen=state.completed.length===4;
 const gate=$("#secret-gate"),gateButton=$("#open-secret-stage"),gateDescription=$("#secret-gate-description");
 if(gate){gate.classList.toggle("is-open",secretOpen);gate.classList.toggle("is-complete",!!state.secretCompleted)}
 if(gateButton){gateButton.disabled=!secretOpen;gateButton.textContent=state.secretCompleted?"✓ Ulangi Stage Rahsia":secretOpen?"💎 Masuk Stage Rahsia ➜":"🔒 Stage masih terkunci"}
 if(gateDescription)gateDescription.textContent=secretOpen?(state.secretCompleted?`Ujian rahsia sudah diselesaikan. Rekod terbaik: ${state.secretBestScore}/5. Anda boleh mencabar diri sekali lagi.`:"Semua dunia utama selesai! Buktikan penguasaan anda melalui lima soalan campuran."):`Selesaikan ${4-unlocked} lagi dunia untuk membuka cabaran rahsia yang menguji semua topik.`;
 movePixelMarker(Math.min(unlocked,4),false);
}
function movePixelMarker(index,animate=true){
 const marker=$("#pixel-route-marker");
 if(!marker)return;
 marker.style.transition=animate?"left .72s steps(9,end), top .72s steps(9,end)":"none";
 const spots=[["8%","82%"],["20.5%","53%"],["49.5%","35.5%"],["45%","79.5%"],["73.5%","58%"]];
 marker.style.left=spots[index][0];marker.style.top=spots[index][1];
}
const stageVisuals=["assets/stages/traditional.jpg","assets/stages/modern.jpg","assets/stages/contemporary.jpg","assets/stages/digital.jpg"];
const lessonImageSources=[
 {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Malaysian_Batik.jpg/960px-Malaysian_Batik.jpg",alt:"Pengusaha menghasilkan corak batik Malaysia",caption:"Penghasilan batik di Jadi Batik Centre, Kuala Lumpur",credit:"Foto: Shubert Ciencia • CC BY 2.0",url:"https://commons.wikimedia.org/wiki/File:Malaysian_Batik.jpg",extra:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Malay_wood_carving_pattern_-_Lebah.svg",alt:"Ukiran kayu berhias motif flora",caption:"Contoh ukiran kayu bermotif flora",credit:"Foto: Photo Dharma • CC BY 2.0",url:"https://commons.wikimedia.org/wiki/File:011_Wood_Carving_(9048499984).jpg"}},
 {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/%27Something_Else%27_large_abstract_painting_on_canvas%2C_created_together_by_artists_Ben_Vollers_%26_Fons_Heijnsbroek_in_2008%3B_modern_wall_art_painting_-_free_download_art_image_CC0%2C_high_resolutions_TIFF.jpg/960px-thumbnail.jpg",alt:"Lukisan abstrak ekspresif dengan sapuan warna",caption:"Lukisan abstrak moden, 2008",credit:"Karya: Ben Vollers & Fons Heijnsbroek • CC0",url:"https://commons.wikimedia.org/wiki/File:'Something_Else'_large_abstract_painting_on_canvas,_created_together_by_artists_Ben_Vollers_&_Fons_Heijnsbroek_in_2008;_modern_wall_art_painting_-_free_download_art_image_CC0,_high_resolutions_TIFF.jpg"},
 {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Museum_of_Contemporary_Art%2C_La_Jolla%2C_2007.jpg/960px-Museum_of_Contemporary_Art%2C_La_Jolla%2C_2007.jpg",alt:"Instalasi arca berskala besar di muzium seni kontemporari",caption:"Instalasi Pleasure Point oleh Nancy Rubins",credit:"Foto: Invertzoo • CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Museum_of_Contemporary_Art,_La_Jolla,_2007.jpg"},
 {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Digital_art_classroom.webp/960px-Digital_art_classroom.webp",alt:"Studio pembelajaran seni digital dengan tablet grafik",caption:"Visualisasi ruang kerja seni digital",credit:"Karya: Wikideas1 • CC0",url:"https://commons.wikimedia.org/wiki/File:Digital_art_classroom.webp"}
];
const storyChapters=["BAB 1 • PANGGILAN WARISAN","BAB 2 • KOTA IDEA BAHARU","BAB 3 • GALERI MASA KINI","BAB 4 • DIMENSI DIGITAL"];
function openStage(i){if(i>state.completed.length){toast("Lengkapkan dunia sebelumnya dahulu!");return}currentStage=i;const st=stages[i];$("#stage-title").textContent=st.name;$("#stage-heading").textContent=st.name;$("#stage-description").textContent=st.description;$("#stage-illustration").innerHTML=`<img src="${stageVisuals[i]}" alt="Ilustrasi ${st.name}"><span class="stage-emoji">${st.icon}</span><span class="stage-art-label">DUNIA ${i+1}</span>`;$("#stage-number").textContent=`DUNIA ${i+1}`;$("#stage-rating").textContent=`⭐ ${state.stars[i]||0}/3 bintang`;show("stage");const panel=$("#screen-stage .stage-panel"),flash=$("#stage-portal-transition");if(panel){panel.classList.remove("stage-arrive");void panel.offsetWidth;panel.classList.add("stage-arrive")}if(flash){flash.classList.remove("play");void flash.offsetWidth;flash.classList.add("play");setTimeout(()=>flash.classList.remove("play"),1050)}playUiSound("success");}
function startStory(){
 const st=stages[currentStage];
 if(!st){toast("Sila pilih dunia seni pada peta dahulu.");show("map");return}
 try{
  $("#story-icon").textContent=st.icon;
  $("#story-title").textContent=storyChapters[currentStage];
  $("#story-chapter").textContent=storyChapters[currentStage];
  $("#story-background").src=stageVisuals[currentStage];
  $("#story-background").alt=`Latar cerita ${st.name}`;
  storyDialogueIndex=0;
  renderStageDialogue();
  show("story");
 }catch(error){console.error("Ralat memulakan cerita stage:",error);toast("Cerita tidak dapat dimuatkan. Cuba buka stage sekali lagi.");show("stage")}
}

// V26: Multi-scene dialogue storytelling for every learning stage.
const stageDialogues = [[["AYU", "Selamat datang ke Muzium Seni! Saya Ayu, penjaga galeri. Hari ini kita akan mencari rahsia di sebalik karya seni tradisional.", "ayu"], ["AYU", "Perhatikan corak yang menarik ini. Mengapa motif bunga dan daun sering muncul pada kain serta ukiran?", "ayu"], ["AYU", "Motif flora sering diilhamkan oleh alam sekitar. Setiap corak juga boleh membawa maksud dan identiti budaya masyarakat.", "ayu"], ["AYU", "Batik dan ukiran kayu bukan sekadar hiasan. Kedua-duanya menyimpan cerita dan warisan kita!", "ayu"], ["AYU", "Tepat sekali! Mari kita perhatikan contoh karya dan kenali teknik yang digunakan. Misi pertama bermula sekarang!", "ayu"]], [["AYU", "Lihat bagaimana karya seni moden kelihatan lebih bebas dan berani!", "ayu"], ["AYU", "Betul! Kita sudah tiba di Dunia Seni Moden. Seniman mula meneroka idea, gaya dan teknik baharu.", "ayu"], ["AYU", "Adakah semua lukisan perlu kelihatan sama seperti objek sebenar?", "ayu"], ["AYU", "Tidak semestinya. Seni moden boleh menggunakan bentuk, garisan dan warna untuk menyampaikan emosi atau pemikiran.", "ayu"], ["AYU", "Mari kita lihat bagaimana warna dan bentuk boleh menceritakan sesuatu!", "ayu"]], [["AYU", "Selamat datang ke Galeri Kontemporari! Di sini, karya seni banyak berbicara tentang kehidupan kita hari ini.", "ayu"], ["AYU", "Ada karya menggunakan bahan yang luar biasa. Adakah semuanya masih dianggap seni?", "ayu"], ["AYU", "Ya. Seni kontemporari boleh menggunakan pelbagai bahan dan media. Seniman juga mengangkat isu sosial, budaya dan alam sekitar.", "ayu"], ["AYU", "Karya seni juga boleh menyampaikan pandangan tentang perkara yang berlaku di sekeliling kita.", "ayu"], ["AYU", "Betul! Cuba fikirkan mesej di sebalik setiap karya. Mari kita mulakan misi seterusnya.", "ayu"]], [["AYU", "Selamat datang ke Studio Digital! Di sini, teknologi membantu kita mencipta karya yang hebat.", "ayu"], ["AYU", "Inilah Dunia Seni Digital. Teknologi membantu seniman menghasilkan ilustrasi, animasi, model 3D dan pelbagai karya visual.", "ayu"], ["AYU", "Tablet dan stylus membolehkan kita melukis tanpa kertas dan pensel.", "ayu"], ["AYU", "Sudah tentu. Perisian digital memberi ruang untuk mencuba warna, membetulkan lakaran dan menghasilkan kesan yang menarik.", "ayu"], ["AYU", "Jom buktikan kreativiti boleh berkembang dalam dunia digital!", "ayu"]]];
let storyDialogueIndex = 0;
function renderStageDialogue(){
 const lines=stageDialogues[currentStage]||stageDialogues[0],line=lines[storyDialogueIndex];
 const scene=$("#story-scene"),ayu=$("#stage-story-ayu"),speaker=$("#stage-story-speaker"),text=$("#stage-story-line"),count=$("#stage-story-count"),next=$("#stage-story-next");
 if(!line||!scene||!ayu||!speaker||!text||!next)return;
 const [who,words]=line;const poses=["wave","think","point","celebrate","cheer","present"];
 const pose=poses[(storyDialogueIndex+currentStage)%poses.length];
 scene.dataset.speaker="ayu";ayu.classList.add("is-speaking");ayu.classList.remove("pose-wave","pose-point","pose-think","pose-cheer","pose-talk","pose-listen","pose-nod","pose-curious");
 const img=ayu.querySelector("img");if(img){img.src=`assets/images/character-ayu-${pose}.png`;img.alt=`Ayu sedang bercakap dalam pose ${pose}`;img.classList.remove("pose-image-change");void img.offsetWidth;img.classList.add("pose-image-change");}
 speaker.textContent="AYU • PEMBIMBING SENI";text.textContent=words;count.textContent=`DIALOG ${storyDialogueIndex+1} / ${lines.length}`;next.textContent=storyDialogueIndex===lines.length-1?"Mulakan misi ➜":"Seterusnya ➜";
}

function advanceStageDialogue(){
 const lines = stageDialogues[currentStage] || stageDialogues[0];
 if(storyDialogueIndex < lines.length-1){
  storyDialogueIndex++;
  renderStageDialogue();
 }else{
  openLesson();
 }
}

function openLesson(){const s=stages[currentStage],img=lessonImageSources[currentStage];$("#lesson-title").textContent=s.name;$("#lesson-heading").textContent=s.heading;$("#lesson-description").textContent=s.lesson;$("#lesson-fact").textContent=s.fact;const extra=img.extra?`<div class="lesson-extra-photo"><img src="${img.extra.src}" alt="${img.extra.alt}" loading="lazy" onerror="this.onerror=null;this.src='assets/artworks/batik-pattern.svg';this.alt='Motif ukiran tradisional'"><small>${img.extra.caption} • ${img.extra.credit} • <a href="${img.extra.url}" target="_blank" rel="noopener">Sumber</a></small></div>`:"";$("#lesson-art").innerHTML=`<figure class="lesson-photo-main"><img src="${img.src}" alt="${img.alt}" loading="lazy" onerror="this.onerror=null;this.src='assets/stages/traditional.jpg';this.alt='Ilustrasi rujukan seni'"><figcaption><b>${img.caption}</b><small>${img.credit} • <a href="${img.url}" target="_blank" rel="noopener">Lihat sumber dan lesen ↗</a></small></figcaption></figure>${extra}<span class="lesson-visual-tag">RUJUKAN VISUAL • ${s.name.toUpperCase()}</span>`;show("lesson")}
function startQuiz(){questionIndex=0;score=0;answered=false;$("#quiz-score").textContent="0";$("#quiz-art").textContent=stages[currentStage].art;renderQuestion()}
function renderQuestion(){clearInterval(timerInterval);const q=stages[currentStage].questions[questionIndex];setQuizVisual("#quiz-question-image","#quiz-image-caption",q.visual||quizImageSets[currentStage][questionIndex],currentStage);answered=false;timeLeft=30;$("#timer").textContent="⏱ 00:30";$("#question-count").textContent=`Soalan ${questionIndex+1} / 3`;$("#question-progress").style.width=`${(questionIndex/3)*100}%`;$("#question-text").textContent=q.q;$("#quiz-feedback").textContent="";$("#quiz-feedback").className="quiz-feedback";$("#next-question").disabled=true;$("#next-question").textContent=questionIndex===2?"Lihat keputusan ➜":"Seterusnya ➜";$("#answer-list").innerHTML=q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}"><span class="letter">${"ABCD"[i]}</span>${a}</button>`).join("");$$(".answer-option").forEach(b=>b.addEventListener("click",()=>chooseAnswer(Number(b.dataset.answer))));timerInterval=setInterval(()=>{timeLeft--;$("#timer").textContent=`⏱ 00:${String(timeLeft).padStart(2,"0")}`;if(timeLeft<=0){clearInterval(timerInterval);if(!answered)chooseAnswer(-1,true)}},1000)}
function chooseAnswer(index,timeout=false){if(answered)return;answered=true;clearInterval(timerInterval);const q=stages[currentStage].questions[questionIndex],correct=index===q.correct;if(correct){score++;$("#quiz-score").textContent=score;playTone(true)}else playTone(false);state.totalQuestions++;if(correct)state.totalCorrect++;saveState();$$(".answer-option").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});const fb=$("#quiz-feedback");fb.className=`quiz-feedback ${correct?"good":"bad"}`;fb.textContent=timeout?"⌛ Masa tamat. "+q.why:(correct?"✓ Tepat sekali! ":"✕ Belum tepat. ")+q.why;$("#next-question").disabled=false}
function nextQuestion(){if(!answered)return;if(questionIndex<2){questionIndex++;renderQuestion()}else finishQuiz()}
function finishQuiz(){
 const passed=score>=2;
 const stars=score===3?3:score===2?2:score===1?1:0;
 const previous=state.stars[currentStage]||0;
 state.stars[currentStage]=Math.max(previous,stars);
 if(passed&&!state.completed.includes(currentStage))state.completed.push(currentStage);
 saveState();
 $("#result-title").textContent=score===3?"Hebat!":passed?"Syabas!":"Cuba lagi!";
 $("#result-message").textContent=passed?`Anda berjaya menjawab ${score} daripada 3 soalan. Dunia ini telah diselesaikan dan galeri ulang kaji kini dibuka.`:`Anda menjawab ${score} daripada 3 soalan. Anda perlu mendapat sekurang-kurangnya 2 jawapan betul untuk menyelesaikan dunia ini dan membuka galeri ulang kaji. Baca nota dan cuba lagi.`;
 $("#result-correct").textContent=`${score}/3`;$("#result-stars").textContent=`${stars} ⭐`;
 show("result");if(state.completed.length===4&&passed){$("#finish-name").textContent=state.name}
}
const secretQuestions=[
 {q:"Apakah fungsi lilin dalam proses batik canting?",visual:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Jadi_Batek_batik_workshop,_2023_(02).jpg",caption:"Pengusaha menghasilkan batik menggunakan canting"},a:["Melembutkan kain","Menghalang warna meresap pada bahagian tertentu","Menjadikan kain kalis air sepenuhnya","Mengeringkan kain"],correct:1,why:"Lilin bertindak sebagai bahan perintang warna supaya bahagian tertentu mengekalkan warna asal."},
 {q:"Seorang pelukis menggunakan bentuk geometri dan warna berani tanpa meniru objek sebenar. Pendekatan ini paling hampir dengan…",visual:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Composition_II_in_Red,_Blue,_and_Yellow.jpg",caption:"Komposisi abstrak moden"},a:["Seni moden abstrak","Anyaman tradisional","Seni dokumentari","Seni bina klasik sahaja"],correct:0,why:"Seni moden boleh meneroka bentuk, warna dan komposisi secara abstrak."},
 {q:"Sebuah karya instalasi menggunakan bahan kitar semula untuk menyampaikan mesej tentang pencemaran. Apakah ciri yang paling jelas?",visual:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Museum_of_Contemporary_Art,_La_Jolla,_2007.jpg",caption:"Instalasi di muzium seni kontemporari"},a:["Mengikut satu motif warisan sahaja","Menggunakan media dan isu semasa","Mesti dihasilkan dengan komputer","Tidak mempunyai mesej"],correct:1,why:"Seni kontemporari sering menggunakan pelbagai media untuk mengulas isu semasa seperti alam sekitar."},
 {q:"Alat manakah paling sesuai untuk melukis ilustrasi digital dengan kawalan tekanan garisan?",visual:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Digital_art_classroom.webp",caption:"Studio seni digital dan tablet"},a:["Canting batik","Tablet grafik dan stylus","Pahat kayu","Blok cetakan"],correct:1,why:"Tablet grafik bersama stylus menyokong lukisan digital dan variasi tekanan garisan."},
 {q:"Seorang pelajar mahu menghasilkan poster digital tentang motif batik dan memaparkan isu pemuliharaan warisan. Gabungan bidang yang paling tepat ialah…",visual:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Malaysian_Batik.jpg",caption:"Motif batik sebagai sumber inspirasi"},a:["Tradisional sebagai sumber motif, digital sebagai medium, kontemporari sebagai mesej","Seni moden sahaja","Seni digital sahaja tanpa rujukan","Ukiran kayu sahaja"],correct:0,why:"Idea ini menggabungkan warisan tradisional, medium digital dan isu semasa yang boleh diteroka secara kontemporari."}
];
let secretQuestionIndex=0,secretScore=0,secretAnswered=false,secretTimer=null,secretTimeLeft=30,secretRewardThisRun=0;
function openSecretStage(){if(state.completed.length<4){toast("Selesaikan keempat-empat dunia utama dahulu!");return}show("secret-stage")}
function startSecretQuiz(){if(state.completed.length<4){toast("Stage Rahsia masih terkunci.");show("map");return}secretQuestionIndex=0;secretScore=0;secretRewardThisRun=0;$("#secret-quiz-score").textContent="0";renderSecretQuestion();show("secret-quiz")}
function renderSecretQuestion(){clearInterval(secretTimer);const q=secretQuestions[secretQuestionIndex];setQuizVisual("#secret-question-image","#secret-image-caption",q.visual,secretQuestionIndex%4);secretAnswered=false;secretTimeLeft=30;$("#secret-timer").textContent="⏱ 00:30";$("#secret-question-count").textContent=`Soalan ${secretQuestionIndex+1} / 5`;$("#secret-question-progress").style.width=`${secretQuestionIndex/5*100}%`;$("#secret-question-text").textContent=q.q;$("#secret-quiz-feedback").textContent="";$("#secret-quiz-feedback").className="quiz-feedback";$("#secret-next-question").disabled=true;$("#secret-next-question").textContent=secretQuestionIndex===4?"Lihat keputusan ➜":"Seterusnya ➜";$("#secret-answer-list").innerHTML=q.a.map((a,i)=>`<button class="answer-option" data-secret-answer="${i}"><span class="letter">${"ABCD"[i]}</span>${a}</button>`).join("");$$("#secret-answer-list .answer-option").forEach(b=>b.addEventListener("click",()=>chooseSecretAnswer(Number(b.dataset.secretAnswer))));secretTimer=setInterval(()=>{secretTimeLeft--;$("#secret-timer").textContent=`⏱ 00:${String(secretTimeLeft).padStart(2,"0")}`;if(secretTimeLeft<=0){clearInterval(secretTimer);if(!secretAnswered)chooseSecretAnswer(-1,true)}},1000)}
function chooseSecretAnswer(index,timeout=false){if(secretAnswered)return;secretAnswered=true;clearInterval(secretTimer);const q=secretQuestions[secretQuestionIndex],correct=index===q.correct;if(correct){secretScore++;$("#secret-quiz-score").textContent=secretScore;playTone(true)}else playTone(false);state.totalQuestions++;if(correct)state.totalCorrect++;saveState();$$("#secret-answer-list .answer-option").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});const fb=$("#secret-quiz-feedback");fb.className=`quiz-feedback ${correct?"good":"bad"}`;fb.textContent=timeout?"⌛ Masa tamat. "+q.why:(correct?"✓ Tepat sekali! ":"✕ Belum tepat. ")+q.why;$("#secret-next-question").disabled=false}
function advanceSecretQuestion(){if(!secretAnswered)return;if(secretQuestionIndex<4){secretQuestionIndex++;renderSecretQuestion()}else finishSecretQuiz()}
function finishSecretQuiz(){clearInterval(secretTimer);const passed=secretScore>=4;state.secretBestScore=Math.max(state.secretBestScore||0,secretScore);if(passed){state.secretCompleted=true;if(!state.secretXpAwarded){state.secretXpAwarded=true;secretRewardThisRun=100;addRpgReward(100,25,"Stage Rahsia");}}saveState();$("#secret-result-title").textContent=passed?"Permata Seni Ditemui!":"Hampir berjaya!";$("#secret-result-message").textContent=passed?`Tahniah ${state.name||"Peneroka"}! Anda menjawab ${secretScore}/5 dengan betul dan berjaya menamatkan Stage Rahsia.`:`Anda mendapat ${secretScore}/5. Anda memerlukan sekurang-kurangnya 4 jawapan betul. Baca semula nota setiap dunia dan cuba lagi.`;$("#secret-result-correct").textContent=`${secretScore}/5`;$("#secret-result-xp").textContent=secretRewardThisRun?"+100 XP":"0 XP";$("#secret-result-medal").textContent=passed?"🏆":"💎";$("#secret-retry").textContent=passed?"Main semula":"Cuba lagi";show("secret-result")}
$("#open-secret-stage")?.addEventListener("click",openSecretStage);$("#start-secret-quiz")?.addEventListener("click",startSecretQuiz);$("#secret-next-question")?.addEventListener("click",advanceSecretQuestion);$("#secret-retry")?.addEventListener("click",startSecretQuiz);

function stageIndexForType(type){return ({Tradisional:0,Moden:1,Kontemporari:2,Digital:3})[type]??0}
function renderGallery(filter){
 $$(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
 const unlocked=state.completed.length;
 $("#gallery-unlock-summary").textContent=`${unlocked}/4 dunia dibuka • Selesaikan kuiz sesuatu dunia untuk membuka galeri ulang kajinya.`;
 const customItems=loadTeacherGalleryItems();
 const allItems=[...galleryItems,...customItems];
 $("#gallery-grid").innerHTML=allItems.filter(x=>filter==="Semua"||x.type===filter).map((x)=>{const stage=stageIndexForType(x.type),open=state.completed.includes(stage);const safeTitle=String(x.title).replace(/["<>]/g,"");return `<button class="gallery-card ${open?"gallery-open":"gallery-locked"}" data-gallery-title="${safeTitle}" data-gallery-type="${x.type}" ${open?"":"aria-disabled=\"true\""}><div class="gallery-art" style="background:${x.bg||"linear-gradient(135deg,#6a54d8,#55b5e8)"}">${x.image?`<img src="${x.image}" alt="${safeTitle}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">`:""}<span class="gallery-fallback" ${x.image?'style="display:none"':""}>${x.icon||"🎨"}</span><span class="gallery-lock">${open?"📖":"🔒"}</span></div><b>${safeTitle}</b><small>${open?"Buka nota ulang kaji":"Selesaikan "+x.type+" dahulu"}</small></button>`}).join("");
}
function openGalleryReview(title,type){
 const item=[...galleryItems,...loadTeacherGalleryItems()].find(x=>x.title===title);if(!item)return;
 const stageIndex=stageIndexForType(type);
 if(!state.completed.includes(stageIndex)){toast("Galeri ini terkunci. Selesaikan stage "+type+" dahulu.");return}
 const st=stages[stageIndex],q=st.questions[0];
 $("#review-art").innerHTML=item.image?`<img src="${item.image}" alt="${item.title}" style="max-width:100%;max-height:220px;object-fit:contain;border-radius:14px">`:item.icon;$("#review-title").textContent=item.title;const reviewCategory=$("#review-category");reviewCategory.textContent=`${item.artist||("Seni "+item.type)} • Bahan ulang kaji`;if(item.source){const sourceLink=document.createElement("a");sourceLink.href=item.source;sourceLink.target="_blank";sourceLink.rel="noopener noreferrer";sourceLink.textContent=" • Sumber imej";reviewCategory.append(sourceLink);}
 $("#review-note").textContent=st.lesson;$("#review-fact").textContent=st.fact;
 $("#review-question").textContent=q.q;$("#review-answer").textContent=`Jawapan: ${q.a[q.correct]}. ${q.why}`;$("#review-answer").hidden=true;$("#reveal-review-answer").textContent="Lihat jawapan";
 $("#review-modal").classList.add("open");$("#review-modal").setAttribute("aria-hidden","false");
}
$("#gallery-grid").addEventListener("click",e=>{const card=e.target.closest("[data-gallery-title]");if(card)openGalleryReview(card.dataset.galleryTitle,card.dataset.galleryType)});
const TEACHER_GALLERY_PIN="2468";
let teacherGalleryUnlocked=false;
function loadTeacherGalleryItems(){try{return JSON.parse(localStorage.getItem("vaq-teacher-gallery")||"[]")}catch(e){return []}}
function saveTeacherGalleryItems(items){localStorage.setItem("vaq-teacher-gallery",JSON.stringify(items))}
function renderTeacherGalleryManageList(){
 const list=$("#teacher-gallery-manage-list");if(!list)return;
 const items=loadTeacherGalleryItems();
 if(!items.length){list.innerHTML='<p class="teacher-manage-empty">Belum ada karya tambahan untuk dipadam.</p>';return}
 list.innerHTML=items.map((item,index)=>`<div class="teacher-manage-item"><span><b>${String(item.title).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}</b><small>${item.type}</small></span><button type="button" class="teacher-delete-btn" data-delete-teacher-art="${index}">🗑 Padam</button></div>`).join("");
}
function setTeacherGalleryUnlocked(unlocked){
 teacherGalleryUnlocked=unlocked;
 $("#teacher-gallery-tools").hidden=!unlocked;
 $("#teacher-gallery-lock").hidden=!unlocked;
 $("#teacher-gallery-unlock").hidden=unlocked;
 $("#teacher-gallery-pin").disabled=unlocked;
 if(unlocked)renderTeacherGalleryManageList();
}
$("#teacher-gallery-toggle")?.addEventListener("click",()=>{const panel=$("#teacher-gallery-content"),btn=$("#teacher-gallery-toggle");const open=panel.hidden;panel.hidden=!open;btn.setAttribute("aria-expanded",String(open));btn.querySelector("span").textContent=open?"−":"＋"});
$("#teacher-gallery-unlock")?.addEventListener("click",()=>{
 if($("#teacher-gallery-pin").value===TEACHER_GALLERY_PIN){setTeacherGalleryUnlocked(true);toast("Ruang Guru dibuka.");}
 else{toast("Kod guru tidak tepat.");$("#teacher-gallery-pin").focus();}
});
$("#teacher-gallery-lock")?.addEventListener("click",()=>{setTeacherGalleryUnlocked(false);$("#teacher-gallery-pin").value="";toast("Ruang Guru dikunci.");});
$("#teacher-gallery-manage-list")?.addEventListener("click",e=>{
 const btn=e.target.closest("[data-delete-teacher-art]");if(!btn||!teacherGalleryUnlocked)return;
 const index=Number(btn.dataset.deleteTeacherArt),items=loadTeacherGalleryItems();
 if(!Number.isInteger(index)||index<0||index>=items.length)return;
 if(!confirm(`Padam karya "${items[index].title}" daripada galeri?`))return;
 items.splice(index,1);saveTeacherGalleryItems(items);renderTeacherGalleryManageList();renderGallery($("#gallery-filters .filter.active")?.dataset.filter||"Semua");toast("Karya berjaya dipadam.");
});
$("#teacher-art-add")?.addEventListener("click",()=>{
 if(!teacherGalleryUnlocked){toast("Masukkan kod guru dahulu.");return}
 const title=$("#teacher-art-title").value.trim(),type=$("#teacher-art-type").value,image=$("#teacher-art-image").value.trim(),source=$("#teacher-art-source").value.trim();
 if(!title||!image){toast("Masukkan nama karya dan pautan imej dahulu.");return}
 try{const parsed=new URL(image);if(!/^https?:$/.test(parsed.protocol))throw new Error("URL");}catch(e){toast("Pautan imej mesti URL internet yang sah.");return}
 const items=loadTeacherGalleryItems();if(items.some(x=>x.title.toLowerCase()===title.toLowerCase())){toast("Nama karya ini sudah ada dalam galeri.");return}
 items.push({title,artist:"Ruang Guru",type,icon:"🎨",image,source,bg:"linear-gradient(135deg,#6a54d8,#55b5e8)"});
 saveTeacherGalleryItems(items);$("#teacher-art-title").value="";$("#teacher-art-image").value="";$("#teacher-art-source").value="";renderTeacherGalleryManageList();renderGallery($("#gallery-filters .filter.active")?.dataset.filter||"Semua");toast("Karya berjaya ditambah ke galeri.");
});

$("#close-review").addEventListener("click",()=>{$("#review-modal").classList.remove("open");$("#review-modal").setAttribute("aria-hidden","true")});
$("#reveal-review-answer").addEventListener("click",()=>{$("#review-answer").hidden=!$("#review-answer").hidden;$("#reveal-review-answer").textContent=$("#review-answer").hidden?"Lihat jawapan":"Sembunyikan jawapan"});
function renderAchievements(){const items=stages.map((s,i)=>({icon:s.icon,title:`Peneroka ${s.name}`,desc:state.completed.includes(i)?"Dunia berjaya diselesaikan":"Lengkapkan dunia ini",done:state.completed.includes(i)}));items.push({icon:"⭐",title:"Pengumpul Bintang",desc:totalStars()>=6?"Kumpul sekurang-kurangnya 6 bintang":"Sasaran: 6 bintang",done:totalStars()>=6},{icon:"🎯",title:"Minda Cemerlang",desc:state.totalQuestions>=4&&state.totalCorrect/state.totalQuestions>=.8?"Ketepatan sekurang-kurangnya 80%":"Sasaran: ketepatan 80%",done:state.totalQuestions>=4&&state.totalCorrect/state.totalQuestions>=.8});$("#achievement-stars").textContent=totalStars();$("#achievement-title").textContent=state.completed.length===4?"Juara VisualArt Quest!":"Setiap langkah membawa kejayaan";$("#achievement-list").innerHTML=items.map(x=>`<div class="achievement-item ${x.done?"":"locked"}"><span class="badge-icon">${x.done?"🏅":"🔒"}</span><div><b>${x.title}</b><small>${x.desc}</small></div></div>`).join("")}
function renderProfile(){const stars=totalStars();$("#profile-name").textContent=state.name;$("#profile-gender-label").textContent=genderLabel();$("#player-gender").value=state.gender||"male";$("#profile-level").textContent=Math.min(4,1+Math.floor(stars/3));$("#profile-stars").textContent=stars;$("#profile-completed").textContent=state.completed.length;$("#profile-accuracy").textContent=state.totalQuestions?Math.round(state.totalCorrect/state.totalQuestions*100)+"%":"0%";$("#profile-progress").style.width=(stars/12*100)+"%";$("#profile-progress-label").textContent=`${stars}/12 bintang`;$("#player-name").value=state.name;renderStudentAvatars();$("#profile-badges").innerHTML=stages.map((s,i)=>`<div class="achievement-item ${state.completed.includes(i)?"":"locked"}"><span class="badge-icon">${state.completed.includes(i)?"🏅":"🔒"}</span><div><b>${s.name}</b><small>${state.stars[i]||0}/3 bintang</small></div></div>`).join("")}
function renderSettings(){$("#sound-toggle").checked=state.sound;$("#music-toggle").checked=state.music}
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>{const dest=b.dataset.go;if(dest==="lesson")openLesson();else show(dest)}));

// Learning video library: local links are stored per topic; playback needs internet.
const videoTopics=["traditional","modern","contemporary","digital"];
function getYoutubeEmbedUrl(raw){
 try{
  const url=new URL(raw.trim());
  let id="";
  if(url.hostname==="youtu.be"||url.hostname.endsWith(".youtu.be")) id=url.pathname.split("/").filter(Boolean)[0]||"";
  else if(url.hostname.includes("youtube.com")){
   if(url.pathname==="/watch") id=url.searchParams.get("v")||"";
   else if(/^\/(embed|shorts|live)\//.test(url.pathname)) id=url.pathname.split("/")[2]||"";
  }
  if(!/^[A-Za-z0-9_-]{11}$/.test(id)) return "";
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
 }catch(e){return ""}
}
function initLearningVideos(){
 videoTopics.forEach(topic=>{
  const card=document.querySelector(`[data-video-topic="${topic}"]`);
  if(!card)return;
  const input=card.querySelector("input");
  const preview=card.querySelector(".video-preview");
  const frame=preview.querySelector("iframe");
  const status=card.querySelector(".video-status");
  const key=`visualArtQuestVideo_${topic}`;
  const saved=localStorage.getItem(key)||"";
  input.value=saved;
  if(saved){
   const embed=getYoutubeEmbedUrl(saved);
   if(embed){frame.src=embed;preview.hidden=false;status.textContent="Pautan video tersimpan pada peranti ini."}
   else status.textContent="Pautan tersimpan. Tekan pratonton untuk menyemak pautan.";
  }
  card.querySelector(".video-preview-btn").addEventListener("click",()=>{
   const raw=input.value.trim();
   if(!raw){status.textContent="Sila tampal pautan YouTube terlebih dahulu.";input.focus();return}
   const embed=getYoutubeEmbedUrl(raw);
   if(!embed){status.textContent="Pautan tidak sah. Gunakan pautan youtube.com/watch?v=... atau youtu.be/...";preview.hidden=true;frame.src="";return}
   localStorage.setItem(key,raw);
   frame.src=embed;
   preview.hidden=false;
   status.textContent="Pautan berjaya disimpan. Video akan dimainkan jika internet tersedia.";
  });
  card.querySelector(".video-clear-btn").addEventListener("click",()=>{
   localStorage.removeItem(key);input.value="";frame.src="";preview.hidden=true;
   status.textContent="Pautan video telah dikosongkan.";
  });
 });
}
initLearningVideos();

// Dedicated click action for the home icon drawn in the map artwork.
function returnToMainMenu(event){
 if(event){event.preventDefault();event.stopPropagation();}
 show("home");
}
const mapHomeButton=$("#map-home-button");
if(mapHomeButton){
 mapHomeButton.addEventListener("click",returnToMainMenu);
}
// Name-only student entry. Each name resumes its own saved progress on this browser.
$("#enter-game")?.addEventListener("click",enterAsStudent);
function enterAsStudent(){
 try{
  const name=($("#splash-student-name")?.value||"").trim();
  if(!name){toast("Sila masukkan nama pelajar sebelum mula.");$("#splash-student-name")?.focus();return}
  const key=studentKey(name),profiles=loadProfiles();
  activeStudentKey=key;
  state=profiles[key]?{...defaultState,...profiles[key],name,gender:profiles[key].gender||"male"}: {...defaultState,name,gender:($("#splash-student-gender")?.value||"male")};
  if(profiles[key])state.gender=$("#splash-student-gender")?.value||state.gender;
  loadStudentRpg();
  saveState();
  document.body.classList.add("game-entered");
  startDreamSequence();
 }catch(error){
  console.error("Ralat memulakan pengembaraan:",error);
  document.body.classList.remove("dream-sequence-open","story-mode-open");
  show("home");
  toast("Pengembaraan dibuka dengan mod ringkas. Sila cuba lagi.");
 }
}
let dreamSequenceTimer=null,dreamPoseTimer=null,dreamPoseIndex=0;
function startDreamPoseCycle(){
 if(dreamPoseTimer)clearInterval(dreamPoseTimer);
 const character=$("#dream-sleeper-character");
 if(!character)return;
 const poses=["assets/images/character-ayu-wave.png","assets/images/character-ayu-celebrate.png","assets/images/character-ayu-think.png","assets/images/character-ayu-point.png","assets/images/character-ayu-cheer.png","assets/images/character-ayu-present.png"];
 dreamPoseIndex=0;character.src=poses[0];character.alt="Ayu dalam pose sambutan";
 dreamPoseTimer=setInterval(()=>{
  dreamPoseIndex=(dreamPoseIndex+1)%poses.length;
  character.src=poses[dreamPoseIndex];
  character.alt=`Ayu dalam pose ${dreamPoseIndex+1}`;
  character.classList.remove("ayu-pose-pop");void character.offsetWidth;character.classList.add("ayu-pose-pop");
 },1550);
}

function startDreamSequence(){
 const overlay=$("#dream-sequence-overlay");
 if(!overlay){startCinematicStory();return}
 overlay.classList.add("is-open");overlay.setAttribute("aria-hidden","false");
 document.body.classList.add("dream-sequence-open");
 startDreamPoseCycle();
 const title=$("#dream-sequence-title"),line=$("#dream-sequence-line");
 const scenes=[
  ["Malam yang penuh imaginasi...","{name} tertidur selepas seharian meneroka karya seni. Dalam tidurnya, sesuatu yang ajaib mula berlaku."],
  ["Warna mula bercahaya!","Dari buku lakaran, muncul cahaya warna-warni. Garisan dan corak seni mula terapung di udara."],
  ["Pintu ke dunia seni terbuka!","Sebuah portal ajaib muncul. Di sebaliknya, empat dunia seni sedang menanti seorang peneroka."]
 ];
 let frame=0;
 const showDreamFrame=()=>{
  title.textContent=scenes[frame][0];
  line.textContent=scenes[frame][1].replaceAll("{name}",state.name||"Peneroka");
  overlay.dataset.frame=String(frame);
  frame++;
  if(frame<scenes.length) dreamSequenceTimer=setTimeout(showDreamFrame,2200);
  else dreamSequenceTimer=setTimeout(finishDreamSequence,2400);
 };
 showDreamFrame();
}
function finishDreamSequence(){
 if(dreamSequenceTimer)clearTimeout(dreamSequenceTimer);
 if(dreamPoseTimer)clearInterval(dreamPoseTimer);
 dreamPoseTimer=null;
 const overlay=$("#dream-sequence-overlay");
 overlay.classList.remove("is-open");overlay.setAttribute("aria-hidden","true");
 document.body.classList.remove("dream-sequence-open");
 startCinematicStory();
}
$("#dream-sequence-skip")?.addEventListener("click",finishDreamSequence);
const storyModePages=[
 {chapter:"PROLOG • EMPAT PERMATA SENI",speaker:"PENCERITA",title:"Sebuah dunia yang kehilangan warna",line:"Di sebuah alam yang dipenuhi karya dan imaginasi, empat permata seni menjaga keseimbangan dunia. Namun, cahaya permata itu semakin malap dan setiap dunia mula kehilangan kisahnya.",character:"🌌",scene:"prologue"},
 {chapter:"BAB 1 • PANGGILAN PENEROKA",speaker:"AYU • PENJAGA GALERI",title:"Akhirnya, kamu tiba!",line:"Hai, {name}! Saya Ayu, penjaga Galeri Seni. Saya telah menunggu peneroka yang berani seperti kamu. Bolehkah kamu membantu saya mengembalikan warna kepada dunia seni?",character:"👩🏻‍🎨",scene:"ayu"},
 {chapter:"BAB 2 • EMPAT DUNIA",speaker:"AYU",title:"Empat dunia, empat cabaran",line:"Kita perlu menjelajah Seni Tradisional, Seni Moden, Seni Kontemporari dan Seni Digital. Setiap dunia menyimpan ilmu, karya dan satu permata yang perlu ditemukan.",character:"🗺️",scene:"worlds"},
 {chapter:"BAB 3 • MISI BERMULA",speaker:"PENCERITA",title:"Belajar, bermain dan kumpul XP",line:"Selesaikan misi, baca kisah di sebalik karya dan jawab kuiz. Setiap usaha memberikan XP serta bintang. Gunakan XP untuk menebus kupon ganjaran yang disediakan oleh guru.",character:"✨",scene:"quest"},
 {chapter:"BAB 4 • JANJI PENEROKA",speaker:"AYU",title:"Dunia seni menanti kamu!",line:"Bersedia, {name}? Ikuti laluan pada peta, buka setiap dunia satu demi satu dan bantu saya menghidupkan semula empat permata seni. Pengembaraan kita bermula sekarang!",character:"🧑🏻‍🎨",scene:"final"}
];
let storyModeIndex=0;
function startCinematicStory(){
 storyModeIndex=0;
 const overlay=$("#story-mode-overlay");
 if(!overlay){show("home");return}
 overlay.classList.add("is-open");overlay.setAttribute("aria-hidden","false");
 document.body.classList.add("story-mode-open");
 try{renderCinematicStory()}catch(error){console.error("Ralat Story Mode:",error);overlay.classList.remove("is-open");document.body.classList.remove("story-mode-open");show("home")}
}
function renderCinematicStory(){
 const page=storyModePages[storyModeIndex];
 $("#story-mode-chapter").textContent=page.chapter;$("#story-mode-speaker").textContent="AYU • PENJAGA GALERI";$("#story-mode-title").textContent=page.title;
 $("#story-mode-line").textContent=page.line.replaceAll("{name}",state.name||"Peneroka");
 const ayu=$("#story-cast-ayu");if(ayu){ayu.classList.add("is-speaking");const img=ayu.querySelector("img"),poses=["wave","think","point","celebrate","cheer","present"];if(img){img.src=`assets/images/character-ayu-${poses[storyModeIndex%poses.length]}.png`;img.alt=`Ayu dalam pose ${poses[storyModeIndex%poses.length]}`;}}
 $("#story-mode-art").dataset.scene=page.scene;$("#story-mode-page").textContent=`${storyModeIndex+1} / ${storyModePages.length}`;
 $("#story-mode-progress").style.width=`${((storyModeIndex+1)/storyModePages.length)*100}%`;
 $("#story-mode-next").textContent=storyModeIndex===storyModePages.length-1?"MULA PENGEMBARAAN ➜":"Seterusnya ➜";
 const line=$("#story-mode-line");line.classList.remove("story-line-enter");void line.offsetWidth;line.classList.add("story-line-enter");
}

function closeCinematicStory(){
 const overlay=$("#story-mode-overlay");
 overlay.classList.remove("is-open");overlay.setAttribute("aria-hidden","true");
 document.body.classList.remove("story-mode-open");
 show("home");
}
$("#story-mode-next").addEventListener("click",()=>{
 if(storyModeIndex<storyModePages.length-1){storyModeIndex++;renderCinematicStory()}
 else closeCinematicStory();
});
$("#story-mode-skip").addEventListener("click",closeCinematicStory);
$("#splash-student-name").addEventListener("keydown",e=>{if(e.key==="Enter")enterAsStudent()});
$("#splash-student-name").addEventListener("keydown",e=>{if(e.key==="Enter")enterAsStudent()});
const introModal=$("#pixel-intro-modal");
const introTitle=$("#pixel-intro-title");
const introContent=$("#pixel-intro-content");
function openIntroPanel(kind){
 if(!introModal)return;
 if(kind==="xp"){
  introTitle.textContent="Kumpul XP & Ganjaran";
  introContent.innerHTML=`
   <div class="pixel-how-list">
    <p><b>⭐ Jawab kuiz</b><span>Setiap jawapan yang betul memberikan mata pengalaman dan bintang.</span></p>
    <p><b>🏅 Lengkapkan misi</b><span>Selesaikan aktiviti dalam setiap dunia untuk membuka laluan seterusnya.</span></p>
    <p><b>🎁 Tebus ganjaran</b><span>Kumpulkan XP dan gunakan mata tersebut untuk menuntut ganjaran yang tersedia.</span></p>
   </div>`;
 }else if(kind==="worlds"){
  introTitle.textContent="Empat Dunia Seni";
  introContent.innerHTML=`
   <div class="pixel-world-list">
    <div><span>🏯</span><section><b>Tahap 1 · Seni Tradisional</b><small>Kenali warisan, motif dan karya seni tempatan.</small></section></div>
    <div><span>🏙️</span><section><b>Tahap 2 · Seni Moden</b><small>Teroka perubahan gaya dan idea seni moden.</small></section></div>
    <div><span>🗿</span><section><b>Tahap 3 · Seni Kontemporari</b><small>Temui karya kreatif dan ekspresi masa kini.</small></section></div>
    <div><span>💻</span><section><b>Tahap 4 · Seni Digital</b><small>Kenali teknologi dan penghasilan seni digital.</small></section></div>
   </div>`;
 }else{
  introTitle.textContent="Cara Bermain";
  introContent.innerHTML=`
   <div class="pixel-how-list">
    <p><b>1. Masukkan nama</b><span>Nama anda digunakan untuk menyimpan progress permainan pada peranti ini.</span></p>
    <p><b>2. Teroka peta</b><span>Pilih stage yang telah dibuka. Selesaikan misi untuk membuka dunia seterusnya.</span></p>
    <p><b>3. Belajar dan jawab kuiz</b><span>Baca nota, ikuti storyline dan jawab soalan untuk mengumpul XP serta bintang.</span></p>
    <p><b>4. Tebus ganjaran</b><span>Gunakan XP yang dikumpul di Kedai Ganjaran dan semak lencana di Profil.</span></p>
   </div>
   <div class="pixel-control-tip">🎮 TIP: Gunakan tetikus atau sentuh butang pada skrin untuk bermain.</div>`;
 }
 introModal.classList.add("is-open");
 introModal.setAttribute("aria-hidden","false");
}
$("#open-how-to-play")?.addEventListener("click",()=>openIntroPanel("how"));
$("#open-world-guide")?.addEventListener("click",()=>openIntroPanel("worlds"));
$("#open-xp-guide")?.addEventListener("click",()=>openIntroPanel("xp"));
$("#close-intro-modal")?.addEventListener("click",()=>{
 introModal.classList.remove("is-open");introModal.setAttribute("aria-hidden","true");
});
introModal?.addEventListener("click",e=>{
 if(e.target===introModal){introModal.classList.remove("is-open");introModal.setAttribute("aria-hidden","true")}
});



$$(".map-hotspot-pixel").forEach(b=>b.addEventListener("click",()=>{
 const index=Number(b.dataset.stage);
 if(b.disabled){toast("Lengkapkan dunia sebelumnya untuk membuka laluan ini.");return}
 movePixelMarker(index,true);
 b.classList.add("is-pressed");
 setTimeout(()=>{b.classList.remove("is-pressed");openStage(index)},740);
}));
$("#start-stage")?.addEventListener("click",startStory);
$("#stage-story-next")?.addEventListener("click",advanceStageDialogue);
$("#next-question")?.addEventListener("click",nextQuestion);
$("#read-aloud").addEventListener("click",()=>{if(!("speechSynthesis"in window)){toast("Fungsi bacaan suara tidak disokong pelayar ini.");return}speechSynthesis.cancel();const text=stages[currentStage].lesson;const utter=new SpeechSynthesisUtterance(text);utter.lang="ms-MY";utter.onstart=()=>$("#audio-status").textContent="Sedang dimainkan…";utter.onend=()=>$("#audio-status").textContent="Naratif selesai";speechSynthesis.speak(utter)});
$("#gallery-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)renderGallery(b.dataset.filter)});
$("#save-name").addEventListener("click",()=>{
 const name=$("#player-name").value.trim();
 if(!name){toast("Sila masukkan nama.");return}
 state.gender=$("#player-gender")?.value||state.gender||"male";
 const oldKey=activeStudentKey,newKey=studentKey(name);
 if(oldKey!==newKey){
  const profiles=loadProfiles();
  if(profiles[newKey]){toast("Nama ini sudah digunakan oleh profil lain pada peranti ini.");return}
  profiles[oldKey]={...state,rpg:rpg};
  activeStudentKey=newKey;state.name=name;
  profiles[newKey]={...state,rpg:rpg};
  localStorage.setItem("vaq-student-profiles",JSON.stringify(profiles));
 }else{state.name=name;saveState()}
 updateHeader();renderProfile();toast("Nama pemain berjaya disimpan!")
});
$("#sound-toggle").addEventListener("change",e=>{
 state.sound=e.target.checked;saveState();syncFrontAudioButtons();
 toast(state.sound?"Kesan bunyi dihidupkan.":"Kesan bunyi dimatikan.");
});
let musicContext=null,musicTimer=null,musicStep=0;
let sfxContext=null;
function playUiSound(kind="click"){
 if(!state.sound)return;
 try{
  const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
  if(!sfxContext)sfxContext=new AudioCtx();
  if(sfxContext.state==="suspended")sfxContext.resume();
  const now=sfxContext.currentTime;
  const tones=kind==="success"?[660,880,1100]:[520,720];
  tones.forEach((freq,i)=>{
   const osc=sfxContext.createOscillator(),gain=sfxContext.createGain();
   osc.type="square";osc.frequency.setValueAtTime(freq,now+i*.075);
   gain.gain.setValueAtTime(.0001,now+i*.075);
   gain.gain.exponentialRampToValueAtTime(.035,now+i*.075+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,now+i*.075+.11);
   osc.connect(gain);gain.connect(sfxContext.destination);
   osc.start(now+i*.075);osc.stop(now+i*.075+.12);
  });
 }catch(e){}
}
function syncFrontAudioButtons(){
 const sound=$("#front-sound-toggle"),music=$("#front-music-toggle");
 if(sound){sound.setAttribute("aria-pressed",String(!!state.sound));sound.querySelector("b").textContent=state.sound?"ON":"OFF";sound.querySelector(".audio-icon").textContent=state.sound?"🔊":"🔇"}
 if(music){music.setAttribute("aria-pressed",String(!!state.music));music.querySelector("b").textContent=state.music?"ON":"OFF"}
}
function stopPixelMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}if(musicContext){musicContext.close().catch(()=>{});musicContext=null}}
function startPixelMusic(){
 try{
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx){toast("Audio tidak disokong oleh pelayar ini.");return}
  stopPixelMusic();musicContext=new AudioCtx();
  const notes=[523.25,659.25,783.99,659.25,587.33,698.46,783.99,698.46];musicStep=0;
  const playNote=()=>{if(!musicContext)return;const osc=musicContext.createOscillator(),gain=musicContext.createGain();osc.type="square";osc.frequency.value=notes[musicStep++%notes.length];gain.gain.setValueAtTime(.012,musicContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,musicContext.currentTime+.19);osc.connect(gain);gain.connect(musicContext.destination);osc.start();osc.stop(musicContext.currentTime+.2)};
  musicContext.resume();playNote();musicTimer=setInterval(playNote,260);
 }catch(err){toast("Muzik tidak dapat dimainkan pada peranti ini.")}
}
$("#music-toggle").addEventListener("change",e=>{
 state.music=e.target.checked;saveState();
 if(state.music)startPixelMusic();else stopPixelMusic();
 syncFrontAudioButtons();
 toast(state.music?"Muzik permainan dihidupkan.":"Muzik permainan dimatikan.");
});
$("#front-sound-toggle")?.addEventListener("click",()=>{
 state.sound=!state.sound;saveState();$("#sound-toggle").checked=state.sound;
 syncFrontAudioButtons();if(state.sound)playUiSound("success");
});
$("#front-music-toggle")?.addEventListener("click",()=>{
 state.music=!state.music;saveState();$("#music-toggle").checked=state.music;
 if(state.music)startPixelMusic();else stopPixelMusic();
 syncFrontAudioButtons();
});
document.addEventListener("click",event=>{
 const button=event.target.closest("button");
 if(button&&!button.disabled&&!button.matches("#front-sound-toggle,#front-music-toggle,#sound-toggle,#music-toggle"))playUiSound("click");
},true);
syncFrontAudioButtons();
$("#reset-game").addEventListener("click",()=>{if(confirm("Adakah anda pasti mahu memadam semua kemajuan permainan?")){state={...defaultState,name:state.name};rpg={...rpgDefault,motifClaimed:[],claimed:[]};saveState();saveRpg();renderSettings();show("home");toast("Kemajuan, XP dan ganjaran telah direset.")}});
updateHeader();
/* ===== RPG GAMEPLAY SYSTEM ===== */
const RPG_KEY="vaq-rpg-save";
const rpgDefault={xp:0,coins:0,hearts:5,level:1,motifClaimed:[],claimed:[],vouchers:[]};
let rpg={...rpgDefault,claimed:[]};
function loadStudentRpg(){
 const key=activeStudentKey||"guest";
 try{
  const profiles=loadProfiles();
  const saved=profiles[key]?.rpg || JSON.parse(localStorage.getItem(RPG_KEY+"-"+key)||"null");
  rpg={...rpgDefault,...(saved||{}),motifClaimed:[...((saved||{}).motifClaimed||[])],claimed:[...((saved||{}).claimed||[])],vouchers:[...((saved||{}).vouchers||[])]};
 }catch(e){rpg={...rpgDefault,motifClaimed:[],claimed:[],vouchers:[]}}
 renderRpgHud();
}
function saveRpg(){
 const key=activeStudentKey||"guest";
 localStorage.setItem(RPG_KEY+"-"+key,JSON.stringify(rpg));
 if(activeStudentKey){
  const profiles=loadProfiles();
  if(profiles[key]){profiles[key].rpg=rpg;localStorage.setItem("vaq-student-profiles",JSON.stringify(profiles))}
 }
 renderRpgHud();
}
function renderRpgHud(){const n=document.getElementById("hud-player-name");if(!n)return;n.textContent=state.name||"Ayu";document.getElementById("hud-xp").textContent=`${rpg.xp} XP`;document.getElementById("hud-coins").textContent=rpg.coins;document.getElementById("hud-hearts").textContent=`${rpg.hearts}/5`;document.getElementById("hud-level").textContent=rpg.level}
function showGameToast(message){let t=document.getElementById("game-toast");if(!t){t=document.createElement("div");t.id="game-toast";t.className="game-toast";document.body.appendChild(t)}t.textContent=message;t.classList.add("show");clearTimeout(t._timer);t._timer=setTimeout(()=>t.classList.remove("show"),2600)}
function addRpgReward(xp,coins,label){rpg.xp+=xp;rpg.coins+=coins;const lv=Math.floor(rpg.xp/100)+1;if(lv>rpg.level){rpg.level=lv;showGameToast(`🎉 Naik level! Level ${lv}`)}saveRpg();if(label)showGameToast(`✨ ${label}: +${xp} XP • +${coins} syiling`)}
const finishQuizBase=finishQuiz;
finishQuiz=function(){const firstClear=!state.completed.includes(currentStage);finishQuizBase();if(score>=2&&firstClear)addRpgReward(30+score*10,10+score*5,"Dunia diselesaikan");else if(score>=2)addRpgReward(score*5,score*2,"Percubaan kuiz");if(state.completed.length===4&&score>=2)setTimeout(()=>show("finish"),500)};
const modal=document.getElementById("motif-modal");let picks=new Set();const correctMotifs=["flora","geometri","daun"];
function openMotif(){picks.clear();document.querySelectorAll("#motif-options button").forEach(b=>b.className="");document.getElementById("motif-feedback").textContent="Pilih 3 motif yang betul.";const claimed=rpg.motifClaimed.includes(currentStage);document.getElementById("claim-motif").textContent=claimed?"Ganjaran telah dituntut":"Tuntut ganjaran";document.getElementById("claim-motif").disabled=claimed;modal.classList.add("open");modal.setAttribute("aria-hidden","false")}
document.getElementById("open-motif-game")?.addEventListener("click",openMotif);
document.getElementById("close-motif")?.addEventListener("click",()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true")});
document.getElementById("motif-options")?.addEventListener("click",e=>{const b=e.target.closest("button[data-motif]");if(!b||rpg.motifClaimed.includes(currentStage))return;const k=b.dataset.motif;if(picks.has(k)){picks.delete(k);b.className=""}else{picks.add(k);b.classList.add("selected")}if(picks.size===3){const good=[...picks].every(x=>correctMotifs.includes(x));document.getElementById("motif-feedback").textContent=good?"Hebat! Semua pilihan tepat.":"Belum tepat. Cuba lagi: flora, geometri dan daun.";document.getElementById("motif-feedback").style.color=good?"#15945e":"#c54d61";document.getElementById("claim-motif").disabled=!good;document.querySelectorAll("#motif-options button").forEach(x=>{if(picks.has(x.dataset.motif))x.classList.add(correctMotifs.includes(x.dataset.motif)?"correct-pick":"wrong-pick")})}else{document.getElementById("claim-motif").disabled=true;document.getElementById("motif-feedback").textContent=`${picks.size}/3 pilihan dibuat.`}});
document.getElementById("claim-motif")?.addEventListener("click",()=>{if(rpg.motifClaimed.includes(currentStage))return;rpg.motifClaimed.push(currentStage);addRpgReward(30,15,"Cabaran motif berjaya");document.getElementById("claim-motif").textContent="Ganjaran telah dituntut";document.getElementById("claim-motif").disabled=true});
const updateHeaderBase=updateHeader;updateHeader=function(){updateHeaderBase();renderRpgHud()};
const rewardCatalog=[
 {id:"food",name:"Kupon Makanan",cost:150,coinCost:150,icon:"🥪",description:"Kupon makanan mengikut pilihan yang disediakan oleh pihak kantin."},
 {id:"stationery",name:"Set Alat Tulis",cost:150,coinCost:150,icon:"✏️",description:"Pensel, pemadam dan pembaris untuk kegunaan pembelajaran."},
 {id:"notebook",name:"Buku Nota",cost:150,coinCost:150,icon:"📒",description:"Buku nota untuk mencatat idea dan inspirasi seni."},
 {id:"artkit",name:"Set Seni Kreatif",cost:150,coinCost:150,icon:"🎨",description:"Alatan asas untuk menghasilkan karya seni sendiri."}
];
function makeVoucherCode(){
 const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
 let part="";
 for(let i=0;i<8;i++)part+=alphabet[Math.floor(Math.random()*alphabet.length)];
 return `VAQ-${part.slice(0,4)}-${part.slice(4)}`;
}
function renderRewards(){
 const points=$("#reward-points");if(points)points.textContent=rpg.coins;
 const xpBalance=$("#exchange-xp-balance");if(xpBalance)xpBalance.textContent=rpg.xp;
 const coinBalance=$("#exchange-coin-balance");if(coinBalance)coinBalance.textContent=rpg.coins;
 const grid=$("#reward-grid");if(!grid)return;
 grid.querySelectorAll("[data-reward]").forEach(card=>{
  const item=rewardCatalog.find(x=>x.id===card.dataset.reward);if(!item)return;
  const btn=card.querySelector("[data-claim]"),claimed=(rpg.claimed||[]).includes(item.id);
  const costLabel=card.querySelector(".reward-cost");if(costLabel)costLabel.textContent=`🪙 ${item.coinCost} syiling`;
  btn.disabled=claimed||rpg.coins<item.coinCost;
  btn.textContent=claimed?"Sudah ditebus":rpg.coins<item.coinCost?`Perlu ${item.coinCost-rpg.coins} syiling lagi`:"Tebus kupon";
  card.classList.toggle("is-claimed",claimed);
 });
 renderVoucherHistory();
}
function renderVoucherHistory(){
 const list=$("#voucher-list");if(!list)return;
 const vouchers=[...(rpg.vouchers||[])].reverse();
 if(!vouchers.length){list.innerHTML='<p class="voucher-empty">Belum ada kupon ditebus.</p>';return}
 list.innerHTML=vouchers.map(v=>`<article class="voucher-history-item"><span class="voucher-history-icon">${v.icon}</span><div><b>${v.name}</b><small>${v.date} • ${v.student}</small><code>${v.code}</code><em>Menunggu pengesahan guru / kantin</em></div><button type="button" class="btn btn-secondary voucher-view" data-voucher="${v.code}">Lihat</button></article>`).join("");
}
function showVoucher(voucher){
 $("#voucher-modal-icon").textContent=voucher.icon;
 $("#voucher-modal-title").textContent="Kupon berjaya ditebus!";
 $("#voucher-modal-description").textContent="Tunjukkan kod ini kepada guru atau petugas kantin untuk pengesahan.";
 $("#voucher-modal-code").textContent=voucher.code;
 $("#voucher-modal-student").textContent=voucher.student;
 $("#voucher-modal-reward").textContent=voucher.name;
 const modal=$("#voucher-modal");modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");
}
function closeVoucher(){
 const modal=$("#voucher-modal");modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");
}
$("#reward-grid")?.addEventListener("click",e=>{
 const btn=e.target.closest("[data-claim]");if(!btn)return;
 const item=rewardCatalog.find(x=>x.id===btn.dataset.claim);if(!item)return;
 rpg.claimed=rpg.claimed||[];rpg.vouchers=rpg.vouchers||[];
 if(rpg.claimed.includes(item.id)){toast("Kupon ini sudah ditebus untuk nama pelajar ini.");return}
 if(rpg.coins<item.coinCost){toast("Syiling belum mencukupi. Tukar 10 XP kepada 150 syiling dahulu.");return}
 const voucher={id:item.id,name:item.name,icon:item.icon,code:makeVoucherCode(),student:state.name||"Peneroka",cost:item.cost,date:new Date().toLocaleDateString("ms-MY"),status:"pending"};
 rpg.coins-=item.coinCost;rpg.claimed.push(item.id);rpg.vouchers.push(voucher);
 saveRpg();renderRewards();showVoucher(voucher);
});
$("#exchange-xp-coins")?.addEventListener("click",()=>{
 if(rpg.xp<10){toast("Anda memerlukan sekurang-kurangnya 10 XP untuk ditukar.");return}
 rpg.xp-=10;rpg.coins+=5;saveRpg();renderRewards();renderRpgHud();showGameToast("🪙 10 XP berjaya ditukar kepada 150 syiling!");
});
$("#voucher-close")?.addEventListener("click",closeVoucher);
$("#voucher-close-bottom")?.addEventListener("click",closeVoucher);
$("#voucher-modal")?.addEventListener("click",e=>{if(e.target.id==="voucher-modal")closeVoucher()});
$("#voucher-list")?.addEventListener("click",e=>{
 const btn=e.target.closest("[data-voucher]");if(!btn)return;
 const v=(rpg.vouchers||[]).find(x=>x.code===btn.dataset.voucher);if(v)showVoucher(v);
});
$("#voucher-print")?.addEventListener("click",()=>window.print());
renderRpgHud();

// Accessibility: Escape closes open learning mini-game/revision dialogs.
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){
  ["motif-modal","review-modal"].forEach(id=>{const el=document.getElementById(id);if(el){el.classList.remove("open");el.setAttribute("aria-hidden","true")}});
 }
});

let homeBoyPoseIndex=0;const homeBoyPoses=["wave","walk","front","surprised"];setInterval(()=>{const img=$("#home-boy-pose");if(!img||!$("#screen-home")?.classList.contains("active"))return;homeBoyPoseIndex=(homeBoyPoseIndex+1)%homeBoyPoses.length;img.src=`assets/images/character-boy-${homeBoyPoses[homeBoyPoseIndex]}.png`;},2600);
let homeAyuPoseIndex=0;const homeAyuPoses=["wave","present","think","point","cheer","celebrate"];setInterval(()=>{const img=$("#home-ayu-pose");if(!img||!$("#screen-home")?.classList.contains("active"))return;homeAyuPoseIndex=(homeAyuPoseIndex+1)%homeAyuPoses.length;img.src=`assets/images/character-ayu-${homeAyuPoses[homeAyuPoseIndex]}.png`;img.classList.remove("ayu-pose-pop");void img.offsetWidth;img.classList.add("ayu-pose-pop")},2200);
