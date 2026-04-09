/**
 * 🛑 THE SOCIAL BAR TRAP (PHANTOM PROTOCOL V.3 - SMART COOLDOWN) 🛑
 */
(function() {
    // 1. GUDANG AMUNISI (MULTI-ROTASI)
    const SOCIAL_BAR_URLS = [
        "https://pl16052046.profitablecpmratenetwork.com/10/da/2e/10da2e87caf952bed030dcb23768c37b.js",
        "https://pl29046255.profitablecpmratenetwork.com/7d/7b/fe/7d7bfebee132e15a522415e8c66eb4c9.js",
        "https://pl29046249.profitablecpmratenetwork.com/1d/aa/b8/1daab851f3258227e27eb723d897be96.js"
    ];
    
    const DIRECT_LINKS = [
        "https://www.effectivegatecpm.com/s15nzb96e?key=9cc6829d33a9e899d03bb9a04d01a9b0",
        "https://www.effectivegatecpm.com/ra4reyrd9u?key=10a935ece102d81a81065359b1c7edac",
        "https://www.effectivegatecpm.com/uripphwhv?key=bf11e02d51666c17d4013cf7beec3007",
        "https://www.effectivegatecpm.com/uey8p46v?key=32e13fcec6da705b14804d4536dc76f1",
        "https://www.effectivegatecpm.com/icbwy0j7?key=eb3c170de212ff252d261c683c2a6bd8",
        "https://www.effectivegatecpm.com/t87gfc3yhi?key=2164efa91dc1c5bda338aef55de7e272",
        "https://www.profitablecpmratenetwork.com/dcy7c3jpv?key=69b42ceba8a121536e80e232dcaaaf61"
    ];
    
    const BANNER_KEYS = [
        "a572c62d1d71dd22322a118134b14691", 
        "90c0a814daf2ab1a1c10cdfdf08e53e7"  
    ];

    const PROFILE_PICS = [
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYSgOyWaIakV8zVKF7pFo5NnRUWvGLxOauPAoezNWBNAw3L_wZDteJGSYRjCf8HR49hOdgkHi1a6yfIGhs804JFctskrwj6vYL6S26uria83j5BAIgBmZMXm6P-wTLiHOeJyO8dCd1gSZivh18T4wk1lZ70uXZZZwCAKhXops7EvzsDwa-12qZKzzgdopq/s709/meeigth.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCcdl4EUPTunIcYmsahzlcbcFe6M7rCI6CLtHxZgdkQzbARNdn6kZTM3tEKM7l5EtBlneaa52pdzSkdkZ5cIkX3wSC2m2l2LExfaGpg5kedj4TL9sfG6RoTFguXI5_n4Kucr-dKyfc402maxlKnZLw3kCEzpgeDj34HsGdJ_KbhndMJakcTGMF3F04Tlhs/s850/mefive.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi04v34TxnrGTL5WZW-bwza0InVSa2UJDvBgsbtH7UNvhwMJsyfLST4DPP3eT_XWzd-qsRGAiM2ChNMnDLQaYs8O5tvVReeHaQ2xHCw0hJdIQlfdGqF1eLqv51aCB28fIepI-Qln5jBtrkoPFqButK9qM03xB93YEu_PhGPsrZaBaWjLlYjA8ct0rEIxJBz/s850/mefour.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOXRO0APjRZKuNl-VfD1iGLB_xQxZa8SUoOMOZZmBcdjOIzBEgs5t7gDuqlyxNuPP0nINFPy2oC0pw2-dJdhC4b_11tMquhCuNsm316b3nrdliGueXrk0xYTCBzYJSuFWouZif-llYeWbUmZwnIbmp4gzQ5fFA27_crX0Dsr5QhzkdjjWiGm8E7FS2a27t/s850/menine.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVTYFlRUc5KeFbH4C2JenRgyw8vtsVbSb-y3Pso5wN2_QhwWfpM10nqliTD9hVhfRIoAUyldV2B8SO-_usvAzIe5xO-LPlctshkoNEn2EAlBlVRND1MTmr_Tiuq6KE_Sbm-FziAfCgxgmG9jewrs3ZPz6W-7sjVYYid4DBqlJZLwEAxDW90dwueuFhyphenhyphen1Zv/s288/meone.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj8fgBDWK-kQblTM6hCPeoDxkfgrLsw-BEviYH9i67XJUB69ALKgq6_g_fdORQSUiICVG-xVSteNCJOBXmLCM_w5JG-qSRJ_o5y35Zo8J_srfoeEMYXsXIVz0C2Oq0tAbIwszX8vC2-uRlCGPdAcXknUxqnTevdV0D3ilywITqpo6v_Srpb6mfjiFaF0qMI/s709/meseven.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgC7cLYQO1loLamcT6KTpgOScGO0Yh3M4c1cGqdhCx2hg19tolXTaFd3wcMuAB0y5dCaOo1QLX1y-npUj0pEdhQ8z3aik6jWdCFtyp_ZNG4AvptIMBneF7yeLtKJCbbxBCPp4xwsx6-fOVJUt84qYYS4LWxA01o8kQ_gufPnnNsqGpn5JzxDnN1dZ2-p7GM/s1077/mesix.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjaw6pwEAlA7XHcQOA-7bAhKZCVuwM2riDvjY49bS85uqzoz-E4PcdWxCkXaia3dZ48tIfPzWDg0LwJpNIdkRk64goAkOYKHAx0k4aVQDdeLIMcU9nwpel8qgEuRqb2CPYD9jhBmJJLrjs2CjWmasKUk1zGf-ihhPzDhduAPhqi4lwknkDAH-YJfV1i2KdK/s992/meten.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWgxPBTHI5JUWKuu0VDXs_KQM0PKu6j9b-YqjgKZq1SBqc-F2JBlATfcvLLJXVcCGEV6hSxfux3aGA8qVl5s8oegZjzuvU8Gq0vGdf8qh5t3tWCCNZrEaoBzhrRWJfLbRWZ9CiiaTfBcYwSfqryuw2ldv8sqCQyEn1RAYIJL7qhQNR05lIix79j44droHN/s1077/metree.png",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgye95RZkuV_Wcq06zZFF6WauCla0SRjCha2GDDwD5_FhuEV_aD4KKVHBpnt1DU-RhJtSgGjo9rWzdaQ7vQfUnKcEkNd9VS1plQTUE8GxmhQ3YyE9ScgJMjndOLEwunXY_NxSpxsiMi-WkQU5REcuPLRXXtSyYNbOZ36s2UNkBkGm3bwH5TzKypyw5hJbmf/s624/metwo.png"
    ];

    // MESIN PENGACAK
    const RANDOM_SB = SOCIAL_BAR_URLS[Math.floor(Math.random() * SOCIAL_BAR_URLS.length)];
    const RANDOM_DL = DIRECT_LINKS[Math.floor(Math.random() * DIRECT_LINKS.length)];
    const RANDOM_BANNER_KEY = BANNER_KEYS[Math.floor(Math.random() * BANNER_KEYS.length)];
    const RANDOM_PROFILE = PROFILE_PICS[Math.floor(Math.random() * PROFILE_PICS.length)];

    // 2. KONFIGURASI WAKTU & COOLDOWN VIGNETTE
    const VIGNETTE_COOLDOWN_HOURS = 4; 
    const TIMER_MS = 3000; // Social Bar Muncul dalam 3 Detik!

    let isSocialBarInjected = false;
    let isVignetteShown = false;
    
    // Variabel Deteksi Bot/Human
    window.socialBarSuccess = false; 

    // 3. KAMUS UNIVERSAL
    const userLang = (navigator.language || navigator.userLanguage).slice(0, 2).toLowerCase();
    const langDict = {
        "id": ["Tunggu! Jangan pergi sebelum lihat penawaran spesial ini!", "Sabar, ada kejutan manis yang menunggumu.", "Kok buru-buru? Cek yang satu ini sebelum pergi!"],
        "en": ["Wait! Don't leave without your special offer!", "Hold on! We have something exciting just for you.", "Leaving so soon? Check this out before you go!"],
        "es": ["¡Espera! ¡No te vayas sin tu oferta especial!", "¡Un momento! Tenemos algo emocionante para ti."],
        "fr": ["Attendez ! Ne partez pas sans votre offre spéciale !", "Un instant ! Nous avons quelque chose de passionnant pour vous."],
        "de": ["Warte! Geh nicht ohne dein spezielles Angebot!", "Moment mal! Wir haben etwas Aufregendes für dich."],
        "pt": ["Espere! Não vá sem a sua oferta especial!", "Espera aí! Temos algo emocionante para você."]
    };
    
    const activePhrases = langDict[userLang] || langDict["en"];
    const randomText = activePhrases[Math.floor(Math.random() * activePhrases.length)];

    // 4. INJEKSI SOCIAL BAR (SELALU MUNCUL TANPA COOLDOWN)
    function injectSocialBar() {
        if (isSocialBarInjected) return;
        isSocialBarInjected = true;
        const scriptEl = document.createElement('script');
        scriptEl.type = 'text/javascript';
        scriptEl.src = RANDOM_SB; 
        document.body.appendChild(scriptEl);
    }
    const waitTimer = setTimeout(() => { injectSocialBar(); }, TIMER_MS);

    // 5. CSS & HTML VIGNETTE
    const styles = `
        #gh-vignette { display: none; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px); z-index: 9999999; justify-content: center; align-items: center; flex-direction: column; opacity: 0; transition: opacity 0.4s ease; }
        .gh-box { position: relative; text-align: center; transform: scale(0.8); transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .gh-avatar { width: 80px; height: 80px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 8px 20px rgba(0,0,0,0.5); position: absolute; top: -40px; left: -30px; object-fit: cover; z-index: 10; animation: gh-float 3s ease-in-out infinite; }
        .gh-bubble { background: #fff; padding: 12px 20px; border-radius: 20px; border-bottom-left-radius: 0; position: absolute; top: -60px; left: 60px; font-family: 'Segoe UI', sans-serif; font-size: 15px; font-weight: 700; color: #d32f2f; box-shadow: 0 5px 15px rgba(0,0,0,0.3); white-space: nowrap; z-index: 9; animation: gh-pulse 2s infinite; }
        .gh-banner-wrapper { background: #fff; border-radius: 12px; padding: 10px; box-shadow: 0 15px 40px rgba(0,0,0,0.5); display: inline-block; overflow: hidden; width: 300px; height: 250px; }
        .gh-close { position: absolute; top: 5px; right: -40px; font-size: 35px; color: #ccc; cursor: pointer; background: none; border: none; padding: 0; line-height: 1; transition: color 0.2s; z-index: 11;}
        .gh-close:hover { color: #fff; }
        @keyframes gh-float { 0% { transform: translateY(0px); } 50% { transform: translateY(-8px); } 100% { transform: translateY(0px); } }
        @keyframes gh-pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
        @media (max-width: 500px) { .gh-bubble { left: 40px; top: -75px; white-space: normal; width: 200px; } .gh-close { right: 0; top: -45px; } }
    `;
    const styleSheet = document.createElement("style"); styleSheet.innerText = styles; document.head.appendChild(styleSheet);

    const vignetteHTML = `
        <div id="gh-vignette">
            <div class="gh-box">
                <button class="gh-close" id="gh-close-btn">&times;</button>
                <img src="${RANDOM_PROFILE}" class="gh-avatar" alt="Admin">
                <div class="gh-bubble">${randomText}</div>
                <div class="gh-banner-wrapper" id="gh-ad-container"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', vignetteHTML);

    const vignetteEl = document.getElementById("gh-vignette");
    const vignetteBox = document.querySelector(".gh-box");
    const adContainer = document.getElementById("gh-ad-container");

    // 6. INJEKSI BANNER ADSTERRA KE DALAM VIGNETTE
    function loadRealAdsterraBanner() {
        if (adContainer.innerHTML !== "") return; 
        const iframe = document.createElement('iframe');
        iframe.width = "300"; iframe.height = "250"; iframe.frameBorder = "0"; iframe.scrolling = "no";
        adContainer.appendChild(iframe);
        const iframeDoc = iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(`
            <html><body style="margin:0;padding:0;">
            <script type="text/javascript">
                atOptions = { 'key' : '${RANDOM_BANNER_KEY}', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" src="https://www.highperformanceformat.com/${RANDOM_BANNER_KEY}/invoke.js"></scr`+`ipt>
            </body></html>
        `);
        iframeDoc.close();
    }

    // 7. LOGIKA CERDAS: COOLDOWN 4 JAM & DOUBLE POP-UNDER PREVENTION
    function triggerTrap(e) {
        e.preventDefault(); e.stopPropagation();
        vignetteEl.style.opacity = "0";
        vignetteBox.style.transform = "scale(0.8)";
        setTimeout(() => { vignetteEl.style.display = "none"; }, 400);

        // Cek status keberhasilan Pop-under Social Bar
        const sbSuccess = window.socialBarSuccess || localStorage.getItem('sb_popped') === 'true';

        // Cek Cooldown 4 Jam untuk Pop-Under Cadangan
        const nowTime = new Date().getTime();
        const lastPop = localStorage.getItem('vignette_pop_last');
        const fourHours = VIGNETTE_COOLDOWN_HOURS * 60 * 60 * 1000;
        const canPopVignette = !lastPop || (nowTime - lastPop > fourHours);

        if (sbSuccess) {
            console.log("Safe Exit. Social Bar pop-under already exploded before.");
        } else if (canPopVignette) {
            console.log("Vignette Pop-Under Executed!");
            localStorage.setItem('vignette_pop_last', nowTime);
            window.open(RANDOM_DL, '_blank'); 
        } else {
            console.log("Safe Exit. Vignette Pop-Under is on 4-hour cooldown.");
        }
    }

    // Eksekusi fungsi ini dari Console/Bot untuk mematikan pop-under cadangan permanen
    window.markSocialBarSuccess = function() {
        window.socialBarSuccess = true;
        localStorage.setItem('sb_popped', 'true');
    };

    document.getElementById("gh-close-btn").addEventListener('click', triggerTrap);
    vignetteEl.addEventListener('click', function(e) {
        if(e.target === vignetteEl) triggerTrap(e); 
    });
    
    // 8. PEMICU VIGNETTE
    function showVignette() {
        let rollDice = Math.random() < 0.5;
        // Tampilkan Vignette jika ada peluang ATAU jika Social Bar belum pernah meledak
        const sbSuccess = window.socialBarSuccess || localStorage.getItem('sb_popped') === 'true';
        if (!isVignetteShown && (rollDice || !sbSuccess)) {
            isVignetteShown = true;
            loadRealAdsterraBanner(); 
            vignetteEl.style.display = "flex";
            setTimeout(() => { vignetteEl.style.opacity = "1"; vignetteBox.style.transform = "scale(1)"; }, 10);
        }
    }

    document.addEventListener("mouseout", function(e) { if (e.clientY < 20 && !isVignetteShown) showVignette(); });
    let lastScrollTop = 0;
    window.addEventListener("scroll", function() {
        let st = window.pageYOffset || document.documentElement.scrollTop;
        if (lastScrollTop - st > 150 && !isVignetteShown) showVignette();
        lastScrollTop = st <= 0 ? 0 : st; 
    }, false);
})();
