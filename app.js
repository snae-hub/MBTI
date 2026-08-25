// --- EXHIBIT DATA ---
const exhibitData = {
  "exhibit-1": {
    badge: "전시실 I: 대첩의 서막",
    title: "한산도 해전: 학익진의 포효",
    date: "1592년 7월 8일 (한산도 앞바다)",
    imgSrc: "이미지1.png",
    description: `
      <p>한산도 대첩은 1592년 한산도 앞바다에서 이순신 장군이 이끄는 조선 수군이 일본 수군의 주력 함대를 물리치고 제해권을 확보한 기념비적인 해전입니다. 진주성 대첩, 행주대첩과 함께 임진왜란 3대 대첩의 으뜸으로 꼽힙니다.</p>
      <p>이순신 장군은 폭이 좁아 기동이 어려운 견내량의 왜 함대를 넓은 한산도 앞바다로 유인해 내는 지략을 발휘했습니다. 유인 작전에 말려 왜선들이 드넓은 바다로 쫓아 나오자, 아군 함대는 급선회하여 마치 학이 날개를 넓게 펼쳐 먹이를 감싸 안는 형상의 <strong>'학익진(鶴翼陣)'</strong> 전설적 대형을 구축하였습니다.</p>
      <p>포위 기동을 완수한 조선 함대는 거북선의 돌격을 시작으로 판옥선에 배치된 천자, 지자, 현자, 황자총통 등 대형 함포로 일제히 포격을 퍼부었습니다. 이 포격으로 왜 함대의 대맹선(아타케부네) 35척, 중맹선(세키부네) 17척, 소맹선 7척 등 총 59척을 격침 및 나포하며 일본 수군의 기세를 완전히 꺾었습니다.</p>
    `,
    historicalContext: "한산도 대첩의 승리는 서해를 거쳐 한양으로 향하려던 왜군 육해군 합동 진격 작전(수륙병진작전)의 보급선을 차단하여 전쟁 전체의 판도를 결정적으로 바꾸어 놓은 조선 구국의 해전입니다. 이 승리 이후 왜 수군은 조선 수군을 극도로 두려워하며 적극적인 남해 진출을 기피하게 되었습니다.",
    tactics: ["학익진 (Crane Wing)", "거북선 선봉 돌격", "판옥선 제자리 선회 포격", "천자총통 포격", "견내량 유인 전술"]
  },
  "exhibit-2": {
    badge: "전시실 II: 구국의 결의",
    title: "명량 해전: 울돌목의 기적",
    date: "1597년 9월 16일 (진도 울돌목)",
    imgSrc: "이미지2.png",
    description: `
      <p>명량 대첩은 삼도수군통제사 원균의 칠천량 해전 대패로 인해 조선 수군이 공중분해된 최악의 파국 속에서 벌어진 기적 같은 해전입니다. 당시 충무공에게 남은 유일한 전력은 낙담한 군사들과 단 13척의 판옥선뿐이었습니다. 반면 왜군은 이 기세를 몰아 서해로 진입하고자 133척의 최정예 전투함을 몰아 쳐들어왔습니다.</p>
      <p>조정에서는 수군을 해체하고 육군에 통합하라는 지시를 내렸으나 이순신 장군은 장계를 올렸습니다: <strong>"신에게는 아직 열두 척의 배가 남아 있나이다. (今臣戰船 尙有十二)"</strong> 이후 수습된 1척을 더해 총 13척으로 결전을 맞이했습니다.</p>
      <p>장군은 울돌목(명량해협)의 좁고 물살이 험한 지형적 특징을 역으로 활용했습니다. 아침의 강력한 역조(썰물) 시기를 틈타 적을 좁은 해협 안으로 가두어 선봉 판옥선 한 척으로 적 함대를 막아섰고, 물살이 다시 밀물로 바뀌어 우리 군에 유리해지는 순간 대대적인 총공세를 감행하여 왜군 돌격함선 31척을 분쇄·격침시키고 전 함대를 퇴각하게 만들었습니다.</p>
    `,
    historicalContext: "이순신 장군의 위대한 군사적 천재성과 '필사즉생 필생즉사'의 애국 정신이 합작한 승리입니다. 명량 대첩으로 조선 수군은 칠천량 해전의 충격을 지우고 다시금 남해 제해권을 재장악하여 정유재란 전황을 반전시켰습니다.",
    tactics: ["울돌목 급류 전술", "사즉생의 정신", "일자 대형 (One Line)", "대구경 함포 포격", "지형지물 협로 유인"]
  },
  "exhibit-3": {
    badge: "전시실 III: 호국의 위용",
    title: "팔도수군: 대양의 구국 대열",
    date: "임진왜란 전 시기 (조선 수군의 연합 전열)",
    imgSrc: "이미지3.png",
    description: `
      <p>조선 수군은 왜란 발발 전부터 삼도수군통제사 아래 전라, 경상, 충청, 경기 등 팔도수군의 유기적인 연합 전투를 전제로 조직되었습니다. 특히 경상수군의 전력 분쇄 이후에도 전라좌·우수영과 충청수영이 한 팀이 되어 일관된 함대 전술 통제 체제를 구축한 것이 승리의 열쇠였습니다.</p>
      <p>조선의 주력 함선인 판옥선은 선체가 높고 튼튼하여 해상 포격용으로 이상적이었으며, 평저선(바닥이 평평한 배) 구조 덕분에 빠른 제자리 회전과 기동이 가능했습니다. 조선 수군은 대포의 강한 반동을 견디는 소나무 및 참나무 조립 기법과 고부하 설계로 함선 사방에 함포를 배치해 기동 사격을 할 수 있었습니다.</p>
      <p>반면 일본 군함은 빠른 침투용 첨저선(V자형 바닥) 위주로 백병전에 강했으나 포격 시 가해지는 힘에 취약했습니다. 조선 수군은 깃발, 연막, 화포 신호를 통한 장군의 일사불란한 신호 제어 체제 아래에서 일제 사격 전술을 펼쳤고, 이는 7년 전쟁 동안 왜 함대를 압도하는 근간이 되었습니다.</p>
    `,
    historicalContext: "경상도, 전라도, 충청도의 전 해군 군인들이 하나의 신념으로 연합하고 독창적인 전선 기술과 사격 훈련을 극대화한 결과입니다. 팔도의 단결된 수군이야말로 조선 수군 불패 신화의 바탕이자 민족 구국의 힘이었습니다.",
    tactics: ["팔도수군 광역 연합", "조선 판옥선 고유 기동력", "깃발·대포 신호 전술", "일제 함포 격파", "진법 연대 대열"]
  }
};

// --- FAMOUS QUOTES OF ADMIRAL YI SUN-SIN ---
const quotes = [
  {
    text: `"한 번 죽는 것은 아깝지 않으나, 오직 나라의 수치와 백성의 고통을 씻지 못함이 천추의 한이로다."`,
    author: "- 이순신, 《난중일기》 중에서 -"
  },
  {
    text: `"신에게는 아직 열두 척의 배가 있나이다. 전선은 비록 적으나 신이 살아 있는 한 대적들이 감히 우리를 업신여기지 못할 것입니다."`,
    author: "- 이순신 장군, 선조 임금께 올린 상소 중에서 -"
  },
  {
    text: `"싸움이 지금 한창 급하니, 부디 나의 죽음을 사람들에게 알리지 마라."`,
    author: "- 이순신, 노량해전 마지막 전사 유언 -"
  },
  {
    text: `"가벼이 움직이지 말라. 침착하고 무겁기를 태산과 같이 하라. (勿輕動 靜重如山)"`,
    author: "- 이순신, 첫 해전인 옥포 해전을 앞두고 내린 지시 -"
  },
  {
    text: `"죽고자 하면 살고 살고자 하면 죽는다. (必死卽生 必生卽死)"`,
    author: "- 이순신, 명량해전을 앞두고 장수들의 투지를 격려하며 -"
  }
];

let currentQuoteIndex = 0;

// --- WEB AUDIO API PROCEDURAL SYNTHESIZER ---
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.drumInterval = null;
    this.nodes = [];
  }
  
  init() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    
    // 1. Noise Generator for ocean waves
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;
    
    // Wave Lowpass filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 350;
    filter.Q.value = 1.2;
    
    // Slow Modulator for Wave movement (LFO)
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08; // 12 seconds cycle
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 220; // sweep frequency range
    
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    
    // Wave volume
    const waveGain = this.ctx.createGain();
    waveGain.gain.value = 0.12;
    
    noiseNode.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(this.ctx.destination);
    
    // 2. Wind/Deep Rumble synth (Low triangle frequency)
    const rumble = this.ctx.createOscillator();
    rumble.type = 'triangle';
    rumble.frequency.value = 55; // Low A1 rumble
    
    const rumbleGain = this.ctx.createGain();
    rumbleGain.gain.value = 0.04;
    
    rumble.connect(rumbleGain);
    rumbleGain.connect(this.ctx.destination);
    
    // Start oscillators
    lfo.start();
    noiseNode.start();
    rumble.start();
    
    // Keep reference to nodes
    this.nodes = [noiseNode, lfo, rumble];
  }
  
  triggerDrumHit() {
    if (!this.ctx || this.ctx.state === 'suspended') return;
    
    const now = this.ctx.currentTime;
    
    // Heavy War Drum hit (Sine sweep)
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(85, now);
    osc.frequency.exponentialRampToValueAtTime(0.01, now + 1.4);
    
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
    
    // Lowpass filter to make it sound punchier & muddier (like real wooden drums)
    const drumFilter = this.ctx.createBiquadFilter();
    drumFilter.type = 'lowpass';
    drumFilter.frequency.value = 180;
    
    osc.connect(drumFilter);
    drumFilter.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 1.5);
    
    // Secondary echoing hit (to-dum)
    setTimeout(() => {
      if (!this.isPlaying || !this.ctx) return;
      const echoTime = this.ctx.currentTime;
      
      const echoOsc = this.ctx.createOscillator();
      const echoGain = this.ctx.createGain();
      
      echoOsc.type = 'sine';
      echoOsc.frequency.setValueAtTime(75, echoTime);
      echoOsc.frequency.exponentialRampToValueAtTime(0.01, echoTime + 1.0);
      
      echoGain.gain.setValueAtTime(0.2, echoTime);
      echoGain.gain.exponentialRampToValueAtTime(0.001, echoTime + 1.0);
      
      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 150;
      
      echoOsc.connect(echoFilter);
      echoFilter.connect(echoGain);
      echoGain.connect(this.ctx.destination);
      
      echoOsc.start(echoTime);
      echoOsc.stop(echoTime + 1.1);
    }, 380);
  }
  
  startDrums() {
    this.triggerDrumHit(); // Initial hit
    this.drumInterval = setInterval(() => {
      this.triggerDrumHit();
    }, 5000); // Repeat every 5 seconds
  }
  
  stopDrums() {
    if (this.drumInterval) {
      clearInterval(this.drumInterval);
      this.drumInterval = null;
    }
  }
  
  toggle() {
    if (!this.isPlaying) {
      if (!this.ctx) {
        this.init();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isPlaying = true;
      this.startDrums();
    } else {
      if (this.ctx) {
        this.ctx.suspend();
      }
      this.isPlaying = false;
      this.stopDrums();
    }
    return this.isPlaying;
  }
}

const audio = new AudioEngine();

// --- DOCUMENT READY STUFF ---
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Custom Cursor Follower Logic
  const cursor = document.getElementById("custom-cursor");
  const follower = document.getElementById("custom-cursor-follower");
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Instant cursor position
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });
  
  // Smoothly animate follower using requestAnimationFrame
  function animateFollower() {
    // Interlacing effect: Move follower towards mouse by 15% of the distance each frame
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    
    follower.style.left = followerX + "px";
    follower.style.top = followerY + "px";
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
  
  // Hover effect scaling for links and buttons
  const interactiveElements = document.querySelectorAll("a, button, .exhibit-card, .timeline-content");
  interactiveElements.forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
      follower.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
      follower.classList.remove("hover");
    });
  });

  // 2. Header Scroll Effect
  const header = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    
    // Active navigation updating based on section visibility
    updateActiveNavLink();
  });

  // Active navigation link tracking
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveNavLink() {
    let currentSectionId = "";
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    }
  }

  // 3. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll(".scroll-reveal, .timeline-item");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.classList.add("show"); // for timeline items
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 4. Audio Playback Control
  const audioBtn = document.getElementById("audio-toggle-btn");
  audioBtn.addEventListener("click", () => {
    const isPlaying = audio.toggle();
    if (isPlaying) {
      audioBtn.classList.add("playing");
      audioBtn.querySelector(".btn-text").textContent = "소리 끄기";
    } else {
      audioBtn.classList.remove("playing");
      audioBtn.querySelector(".btn-text").textContent = "전장의 소리";
    }
  });

  // 5. Quote Rotator
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const nextQuoteBtn = document.getElementById("next-quote-btn");
  
  nextQuoteBtn.addEventListener("click", () => {
    // Fade out
    quoteText.style.opacity = 0;
    quoteAuthor.style.opacity = 0;
    
    setTimeout(() => {
      currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
      quoteText.textContent = quotes[currentQuoteIndex].text;
      quoteAuthor.textContent = quotes[currentQuoteIndex].author;
      
      // Fade back in
      quoteText.style.opacity = 1;
      quoteAuthor.style.opacity = 1;
    }, 400);
  });
  
  // Transition styles for quote fade effect
  quoteText.style.transition = "opacity 0.4s ease";
  quoteAuthor.style.transition = "opacity 0.4s ease";

  // 6. Modal Open/Close Logic
  const modal = document.getElementById("exhibit-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const cards = document.querySelectorAll(".exhibit-card");
  
  // Modal Elements
  const modalImg = document.getElementById("modal-img");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDate = document.getElementById("modal-date");
  const modalDesc = document.getElementById("modal-description");
  const modalHistText = document.getElementById("modal-historical-text");
  const modalTacticsContent = document.getElementById("modal-tactics-content");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const exhibitId = card.getAttribute("data-id");
      const data = exhibitData[exhibitId];
      
      if (data) {
        // Populate modal contents
        modalImg.src = data.imgSrc;
        modalImg.alt = data.title;
        modalBadge.textContent = data.badge;
        modalTitle.textContent = data.title;
        modalDate.textContent = data.date;
        modalDesc.innerHTML = data.description;
        modalHistText.textContent = data.historicalContext;
        
        // Populate tactics tags
        modalTacticsContent.innerHTML = "";
        data.tactics.forEach(tactic => {
          const span = document.createElement("span");
          span.className = "tactic-tag";
          span.textContent = tactic;
          modalTacticsContent.appendChild(span);
        });
        
        // Open Modal
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Prevent background scroll
      }
    });
  });

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Re-enable scroll
  }

  modalCloseBtn.addEventListener("click", closeModal);
  
  // Close modal when clicking outside the container
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
});
