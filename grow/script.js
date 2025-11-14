// =========================
// CHAT BOX FUNCTIONALITY
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const chatBubble = document.getElementById("chat-bubble");
  const chatBox = document.getElementById("chat-box");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.querySelector(".chat-body");

  if (chatBubble && chatBox && closeChat && sendBtn && chatInput && chatBody) {
    chatBubble.addEventListener("click", () => {
      chatBox.style.display = "flex";
      chatBubble.style.display = "none";
    });

    closeChat.addEventListener("click", () => {
      chatBox.style.display = "none";
      chatBubble.style.display = "flex";
    });

    sendBtn.addEventListener("click", () => {
      const message = chatInput.value.trim();
      if (message) {
        const userMsg = document.createElement("p");
        userMsg.textContent = "You: " + message;
        chatBody.appendChild(userMsg);
        chatInput.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    });
  }
});


// =========================
// GET FREE QUOTE POPUP
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const quoteBtn = document.querySelector(".quote-btn");
  const designerModal = document.getElementById("designerModal");
  const closeDesigner = document.getElementById("closeDesigner");

  if (quoteBtn && designerModal) {
    quoteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      designerModal.style.display = "flex";
    });
  }

  if (closeDesigner && designerModal) {
    closeDesigner.addEventListener("click", () => {
      designerModal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === designerModal) {
      designerModal.style.display = "none";
    }
  });
});


// =========================
// TWO-STEP CONSULTATION POPUP (FIXED)
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const openBtns = document.querySelectorAll(".consult-btn, .consultation-btn"); // both buttons
  const consultModal = document.getElementById("consultModal");
  const closeConsult = document.getElementById("closeConsult");
  const step1 = document.querySelector(".step-1");
  const step2 = document.querySelector(".step-2");

  const nextBtn = step1 ? step1.querySelector(".next-btn") : null;
  const backBtn = step2 ? step2.querySelector(".back-btn") : null;

  // ✅ OPEN MODAL FOR BOTH BUTTONS
  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (consultModal) {
        consultModal.style.display = "flex";
        step1.classList.add("active");
        step2.classList.remove("active");
      }
    });
  });

  // ✅ CLOSE POPUP
  if (closeConsult) {
    closeConsult.addEventListener("click", () => {
      consultModal.style.display = "none";
      step1.classList.add("active");
      step2.classList.remove("active");
    });
  }

  // ✅ STEP 1 → STEP 2
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      step1.classList.remove("active");
      step2.classList.add("active");
    });
  }

  // ✅ STEP 2 → STEP 1
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      step2.classList.remove("active");
      step1.classList.add("active");
    });
  }

  // ✅ CLOSE WHEN CLICKING OUTSIDE
  window.addEventListener("click", (e) => {
    if (e.target === consultModal) {
      consultModal.style.display = "none";
      step1.classList.add("active");
      step2.classList.remove("active");
    }
  });
});


// ==========================
// ESTIMATE CALCULATOR (ONLY ON estimate.html)
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.href.includes("estimate.html")) return;

  const steps = document.querySelectorAll(".form-step");
  const progress = document.getElementById("progress");
  const progressSteps = document.querySelectorAll(".progress-step");
  const nextBtns = document.querySelectorAll(".form-step .next-btn");
  const backBtns = document.querySelectorAll(".form-step .back-btn");

  let currentStep = 0;

  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        updateSteps();
      }
    });
  });

  backBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep--;
        updateSteps();
      }
    });
  });

  function updateSteps() {
    steps.forEach((step, index) => {
      step.classList.remove("active");
      if (index === currentStep) step.classList.add("active");
    });

    progressSteps.forEach((dot, i) => {
      dot.classList.toggle("active", i <= currentStep);
    });

    if (progress) {
      progress.style.width = ((currentStep) / (steps.length - 1)) * 100 + "%";
    }
  }
});


// ==========================
// DOWNLOAD GUIDE POPUP (NEW)
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const guideBtn = document.querySelector(".download-btn-trigger");
  const guideModal = document.getElementById("guideModal");
  const closeGuide = document.getElementById("closeGuide");

  if (guideBtn && guideModal) {
    guideBtn.addEventListener("click", (e) => {
      e.preventDefault();
      guideModal.style.display = "flex";
    });
  }

  if (closeGuide && guideModal) {
    closeGuide.addEventListener("click", () => {
      guideModal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === guideModal) {
      guideModal.style.display = "none";
    }
  });
});

// ==========================
// DOWNLOAD GUIDE POPUP
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const guideBtn = document.querySelector(".download-btn-trigger"); // The "Download Now" button
  const guideModal = document.getElementById("guideModal");
  const closeGuide = document.getElementById("closeGuide");

  if (guideBtn && guideModal) {
    guideBtn.addEventListener("click", (e) => {
      e.preventDefault();
      guideModal.style.display = "flex";
    });
  }

  if (closeGuide && guideModal) {
    closeGuide.addEventListener("click", () => {
      guideModal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === guideModal) {
      guideModal.style.display = "none";
    }
  });
});



const nextBtns = document.querySelectorAll('.next-btn');
const backBtns = document.querySelectorAll('.back-btn');
const steps = document.querySelectorAll('.form-step');
const circles = document.querySelectorAll('.step');

let currentStep = 0;

nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    steps[currentStep].classList.remove('active');
    circles[currentStep].classList.remove('active');
    currentStep++;
    steps[currentStep].classList.add('active');
    circles[currentStep].classList.add('active');
  });
});

backBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    steps[currentStep].classList.remove('active');
    circles[currentStep].classList.remove('active');
    currentStep--;
    steps[currentStep].classList.add('active');
    circles[currentStep].classList.add('active');
  });
});



// Enable swipe scroll for mobile version
const slider = document.querySelector('.homes-container');

let isDown = false;
let startX;
let scrollLeft;

if (slider) {
  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  
  slider.addEventListener('mouseleave', () => isDown = false);
  slider.addEventListener('mouseup', () => isDown = false);
  
  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
  });
}

/* ================================
   KITCHEN CALCULATOR JS
================================ */


/* ==========================
   KITCHEN ESTIMATE CALCULATOR
   (Runs ONLY on kitchen-estimate.html)
========================== */

document.addEventListener("DOMContentLoaded", () => {

  if (!window.location.href.includes("kitchen-estimate.html")) return;

  const steps = document.querySelectorAll(".kitchen-step");
  const nextBtns = document.querySelectorAll(".kitchen-next");
  const backBtns = document.querySelectorAll(".kitchen-back");

  const progress = document.getElementById("kitchen-progress");
  const progressSteps = document.querySelectorAll(".kitchen-progress-step");

  let current = 0;

  function updateKitchenProgress() {
    progress.style.width = (current / (steps.length - 1)) * 100 + "%";

    progressSteps.forEach((dot, i) => {
      dot.classList.toggle("active", i <= current);
    });
  }

  nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      steps[current].classList.remove("active");
      current++;
      steps[current].classList.add("active");
      updateKitchenProgress();
    });
  });

  backBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      steps[current].classList.remove("active");
      current--;
      steps[current].classList.add("active");
      updateKitchenProgress();
    });
  });

});

// =======================
// KITCHEN CALCULATOR JS
// =======================
document.addEventListener("DOMContentLoaded", () => {
    
    if (!window.location.href.includes("kitchen-estimate")) return;

    const steps = document.querySelectorAll(".kitchen-step");
    const next = document.querySelectorAll(".kitchen-next");
    const back = document.querySelectorAll(".kitchen-back");

    const progress = document.getElementById("kitchen-progress");
    const dots = document.querySelectorAll(".kitchen-progress-step");

    let current = 0;

    function updateKitchen() {
        steps.forEach((s,i)=> s.classList.toggle("active", i===current));
        dots.forEach((d,i)=> d.classList.toggle("active", i<=current));
        progress.style.width = (current/(steps.length-1))*100 + "%";
    }

    next.forEach(btn=>{
        btn.addEventListener("click", ()=>{
            if(current < steps.length-1){
                current++;
                updateKitchen();
            }
        });
    });

    back.forEach(btn=>{
        btn.addEventListener("click", ()=>{
            if(current > 0){
                current--;
                updateKitchen();
            }
        });
    });

});


/* ================================
   WARDROBE CALCULATOR JS
================================ */
document.addEventListener("DOMContentLoaded", () => {

  if (!window.location.href.includes("wardrobe-estimate")) return;

  const steps = document.querySelectorAll(".wardrobe-step");
  const nextBtns = document.querySelectorAll(".wardrobe-next");
  const backBtns = document.querySelectorAll(".wardrobe-back");

  const progress = document.getElementById("wardrobe-progress");
  const progressSteps = document.querySelectorAll(".wardrobe-progress-step");

  let current = 0;

  function updateWardrobeProgress() {
    progress.style.width = (current / (steps.length - 1)) * 100 + "%";

    progressSteps.forEach((dot, index) => {
      dot.classList.toggle("active", index <= current);
    });
  }

  nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      steps[current].classList.remove("active");
      current++;
      steps[current].classList.add("active");
      updateWardrobeProgress();
    });
  });

  backBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      steps[current].classList.remove("active");
      current--;
      steps[current].classList.add("active");
      updateWardrobeProgress();
    });
  });

});


const kSteps = document.querySelectorAll(".kitchen-step");
const kNext = document.querySelectorAll(".k-next");
const kBack = document.querySelectorAll(".k-back");
const kProgressSteps = document.querySelectorAll(".k-progress-step");

let kIndex = 0;

function updateProgress() {
  kProgressSteps.forEach((dot, i) => {
    dot.classList.toggle("active", i <= kIndex);
  });
}

kNext.forEach(btn => {
  btn.addEventListener("click", () => {
    if (kIndex < kSteps.length - 1) {
      kSteps[kIndex].classList.remove("active");
      kIndex++;
      kSteps[kIndex].classList.add("active");
      updateProgress();
    }
  });
});

kBack.forEach(btn => {
  btn.addEventListener("click", () => {
    if (kIndex > 0) {
      kSteps[kIndex].classList.remove("active");
      kIndex--;
      kSteps[kIndex].classList.add("active");
      updateProgress();
    }
  });
});



