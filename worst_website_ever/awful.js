// ==========================================
// SHARED CREATIVE ANNOYANCES
// ==========================================

// Global cursor hide enforcement
document.body.style.cursor = 'none';
document.querySelectorAll('*').forEach(n => n.style.cursor = 'none');

// 1. Fake Dust / Monitor Hairs
for (let i = 0; i < 4; i++) {
    const hair = document.createElement('svg');
    hair.setAttribute('width', '150');
    hair.setAttribute('height', '150');
    hair.style.position = 'fixed';
    hair.style.top = Math.random() * 90 + 'vh';
    hair.style.left = Math.random() * 90 + 'vw';
    hair.style.pointerEvents = 'none';
    hair.style.zIndex = '9999999';
    hair.innerHTML = `<path d="M 10 10 Q ${Math.random()*100} ${Math.random()*100} ${Math.random()*100} ${Math.random()*100}" stroke="rgba(0,0,0,0.8)" stroke-width="1.2" fill="none" />`;
    document.body.appendChild(hair);
}

// Terrible Navigation Action
function goTo(page) {
    let num = Math.random();
    if(num > 0.8) {
        alert("Server refused your request.");
    } else {
        document.body.style.transform = "rotate(1080deg) scale(0)";
        document.body.style.transition = "all 2s";
        setTimeout(() => window.location.href = page, 2000);
    }
}

// Nav Link Gaslighting (Constantly swap the button text so you mis-click)
setInterval(() => {
    let links = document.querySelectorAll('.nav a');
    if(links.length > 1 && Math.random() > 0.4) {
        let i = Math.floor(Math.random() * links.length);
        let j = Math.floor(Math.random() * links.length);
        let temp = links[i].innerText;
        links[i].innerText = links[j].innerText;
        links[j].innerText = temp;
    }
}, 4000);


// ==========================================
// PAGE SPECIFIC CREATIVE ANNOYANCES
// ==========================================
const pagePath = window.location.pathname.toLowerCase();

// --- INDEX.HTML (Home) ---
if (pagePath.includes('index.html') || pagePath.endsWith('/worst_website_ever/') || pagePath.endsWith('/')) {
    
    // Inverted Cursor Control
    const invertedCursor = document.createElement('div');
    invertedCursor.innerHTML = '↖';
    invertedCursor.style.fontSize = '80px';
    invertedCursor.style.color = 'black';
    invertedCursor.style.textShadow = '0 0 10px white';
    invertedCursor.style.position = 'fixed';
    invertedCursor.style.pointerEvents = 'none';
    invertedCursor.style.zIndex = '999999';
    document.body.appendChild(invertedCursor);

    document.addEventListener('mousemove', (e) => {
        // Moves oppositely on the X axis! Good luck clicking anything.
        invertedCursor.style.left = (window.innerWidth - e.clientX) + 'px';
        invertedCursor.style.top = e.clientY + 'px';
    });
    
    // Fake loading bar that never finishes but blocks the top of the screen
    const fakeLoader = document.createElement('div');
    fakeLoader.style.position = 'fixed';
    fakeLoader.style.top = '0';
    fakeLoader.style.left = '0';
    fakeLoader.style.height = '30px';
    fakeLoader.style.color = 'white';
    fakeLoader.style.background = 'blue';
    fakeLoader.style.zIndex = '9999';
    document.body.appendChild(fakeLoader);
    let pct = 0;
    setInterval(() => {
        if(pct < 99.9) pct += Math.random();
        fakeLoader.style.width = pct + '%';
        fakeLoader.innerText = `Loading Assets... ${pct.toFixed(2)}%`;
    }, 500);

    // Button Mitosis
    let btnsContainer = document.querySelector('.main-content');
    if (btnsContainer) {
        document.addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('runaway-btn')) {
                let clone = e.target.cloneNode(true);
                clone.style.top = (Math.random() * window.innerHeight * 1.5) + 'px';
                clone.style.left = (Math.random() * window.innerWidth * 1.5) + 'px';
                btnsContainer.appendChild(clone);
            }
        });
    }
}

// --- ABOUT.HTML ---
if (pagePath.includes('about.html')) {
    // Web Speech API Gaslighting (Creepy slow whisper)
    let voiceActive = false;
    document.addEventListener('click', () => {
        if(!voiceActive) {
            voiceActive = true;
            setInterval(() => {
                try {
                    let msg = new SpeechSynthesisUtterance("Why are you here? Please leave the website.");
                    msg.volume = 1;
                    msg.rate = 0.3; // Extra slow and creepy
                    msg.pitch = 0; // Very deep voice
                    window.speechSynthesis.speak(msg);
                } catch(e) {}
            }, 12000);
        }
    });

    // Relentless Padding Crush
    let borderThickness = 0;
    setInterval(() => {
        borderThickness += 5;
        document.body.style.border = `${borderThickness}px solid black`;
    }, 100);

    // Bouncing DVD Logo Cursor
    const dvdCursor = document.createElement('div');
    dvdCursor.innerText = 'DVD';
    dvdCursor.style.fontWeight = 'bold';
    dvdCursor.style.fontFamily = 'Arial';
    dvdCursor.style.fontSize = '30px';
    dvdCursor.style.color = 'cyan';
    dvdCursor.style.position = 'fixed';
    dvdCursor.style.pointerEvents = 'none';
    dvdCursor.style.zIndex = '999999';
    document.body.appendChild(dvdCursor);
    document.addEventListener('mousemove', (e) => {
        // Revolves wildly AROUND the real cursor position
        dvdCursor.style.left = (e.clientX + Math.sin(Date.now()/200)*150) + 'px';
        dvdCursor.style.top = (e.clientY + Math.cos(Date.now()/200)*150) + 'px';
    });
}

// --- CONTACT.HTML ---
if (pagePath.includes('contact.html')) {
    // MUDDLED MIDDLE FINGER CURSOR (Gigantic, offensive, spinning)
    const fingerCursor = document.createElement('div');
    fingerCursor.innerHTML = '🖕'; 
    fingerCursor.style.fontSize = '150px'; // GIGANTIC
    fingerCursor.style.position = 'fixed';
    fingerCursor.style.pointerEvents = 'none';
    fingerCursor.style.zIndex = '999999';
    fingerCursor.style.animation = 'spin 0.5s linear infinite';
    document.body.appendChild(fingerCursor);

    document.addEventListener('mousemove', (e) => {
        // Offset so clicking is impossible to aim
        fingerCursor.style.left = (e.clientX - 75) + 'px';
        fingerCursor.style.top = (e.clientY - 75) + 'px';
    });

    let style = document.createElement('style');
    style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
    document.head.appendChild(style);

    // Typing changes page background color abruptly
    document.addEventListener('input', (e) => {
        document.body.style.background = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
        if(e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
            e.target.value = e.target.value.split('').reverse().join('');
        }
    });
}

// --- SHOP.HTML ---
if (pagePath.includes('shop.html')) {

    // 1. VIRUS POPUPS ARE BACK! 
    // Constrained fully to just the Shop page and set to a 4 second interval.
    setInterval(() => {
        const popup = document.createElement('div');
        popup.style.position = 'fixed';
        popup.style.top = Math.random() * 80 + 'vh';
        popup.style.left = Math.random() * 80 + 'vw';
        popup.style.background = `rgb(${Math.random()*200}, 0, 0)`; // Mostly red
        popup.style.color = '#fff';
        popup.style.border = '10px double yellow';
        popup.style.padding = '30px';
        popup.style.zIndex = Math.floor(Math.random() * 100000);
        popup.style.fontSize = '25px';
        
        popup.innerHTML = "<strong>🛑 CRITICAL VIRUS DETECTED!</strong><br><br><button style='padding:20px;font-size:20px;cursor:none;' onclick='this.parentNode.remove()'>Download Antivirus Now</button>";
        document.body.appendChild(popup);
    }, 4000); // Once every 4 seconds

    // 2. Heavy Input Lag Engine
    // Force the main thread to hang randomly to simulate a potato dial-up processor
    setInterval(() => {
        if(Math.random() > 0.6) {
            // Block main thread for 500ms
            const start = Date.now();
            while(Date.now() - start < 500) {} 
        }
    }, 3000);

    // 3. Invisible Premium Hitboxes
    for(let i=0; i<20; i++) {
        let block = document.createElement('div');
        block.style.position = 'absolute';
        block.style.width = '150px';
        block.style.height = '150px';
        block.style.background = 'transparent';
        block.style.zIndex = '9999998'; 
        block.style.left = Math.random() * window.innerWidth + 'px';
        block.style.top = Math.random() * window.innerHeight + 'px';
        
        block.addEventListener('click', (e) => {
            e.stopPropagation();
            alert("PAYWALL ERROR: You clicked a premium pixel.");
        });
        document.body.appendChild(block);
    }
}
