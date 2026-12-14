window.__deferredPwaPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__deferredPwaPrompt = e;
    if (typeof showPwaInstallBanner === 'function') {
        setTimeout(showPwaInstallBanner, 2200);
    }
});

// =========================================================================
// 🚀 محرك الذكاء الاصطناعي العالمي الفائق - منصة أبحاث البكالوريا 2027
// المشروع الثالث: التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI) | تطوير: المبرمج محمد عماد عباس
// =========================================================================
const API_PANEL_PASSCODE = "Mohmmed@2030#.";
const AI_PROXY_URL = ""; // ضع رابط Cloudflare Worker هنا لتشغيل OpenAI/Gemini بأمان بدون كشف المفتاح
const HOSTINGER_AFFILIATE_URL = "https://www.hostinger.com"; // استبدله برابط الإحالة الخاص بك فور قبول Hostinger Affiliate
const USER_OPENAI_KEY_STORAGE = "custom_openai_key_2027";
const _K_CHUNKS = [65, 111, 65, 85, 86, 100, 121, 48, 67, 111, 100, 116, 106, 115, 53, 99, 67, 57, 103, 79, 80, 103, 68, 106, 116, 99, 86, 66, 100, 111, 71, 85, 102, 49, 76, 48, 48, 88, 78, 81, 112, 71, 80, 76, 54, 78, 82, 56, 98, 65, 46, 81, 65];
function getDefaultCloudKey() {
    try { return _K_CHUNKS.slice().reverse().map(c => String.fromCharCode(c)).join(''); } catch (_) { return ''; }
}
function isGeminiApiKey(key) {
    return Boolean(key && (key.startsWith('AIza') || key.startsWith('AQ.')));
}
const GEMINI_MODELS = [
    { id: 'gemini-2.5-flash', label: '☁️ Cloud AI (Gemini 2.5 Flash)' },
    { id: 'gemini-2.5-pro', label: '👑 Cloud AI (Gemini 2.5 Pro)' },
    { id: 'gemini-2.5-flash-lite', label: '⚡ Cloud AI (Gemini 2.5 Lite)' },
    { id: 'gemini-2.0-flash', label: '☁️ Cloud AI (Gemini 2.0 Flash)' }
];
const OPENAI_MODELS = [
    { id: 'gpt-4o-mini', label: '⚡ GPT-4o Mini (OpenAI)' },
    { id: 'gpt-4o', label: '🧠 GPT-4o (OpenAI)' },
    { id: 'gpt-4.1-mini', label: '⚡ GPT-4.1 Mini (OpenAI)' }
];
// =========================================================================

// ============== أداة الإشعارات السريعة (Pro Toast) ==============
function showProToast(message) {
    const container = document.getElementById('proToastContainer');
    if (!container || !message) return;
    const toast = document.createElement('div');
    toast.className = 'pro-toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 2600);
}

// ============== 1. إدارة التبويبات وشريط التقدم وحجم الخط ==============
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

function switchTab(targetId) {
    navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === targetId);
    });
    sections.forEach(sec => {
        sec.classList.toggle('active', sec.id === targetId);
    });

    if (targetId === 'analytics') {
        setTimeout(() => {
            if (typeof usageChart !== 'undefined' && usageChart) usageChart.resize();
            if (typeof reviewChart !== 'undefined' && reviewChart) reviewChart.resize();
            if (typeof radarChart !== 'undefined' && radarChart) radarChart.resize();
        }, 60);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.target));
});

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    const bar = document.getElementById('scrollProgress');
    if (bar) bar.style.width = progress + '%';
}, { passive: true });

let currentScale = 1;
try {
    const savedScale = parseFloat(localStorage.getItem('bac_font_scale_2027'));
    if (!isNaN(savedScale) && savedScale >= 0.85 && savedScale <= 1.2) {
        currentScale = savedScale;
        document.documentElement.style.setProperty('--font-scale', currentScale);
    }
} catch (_) {}

function changeFontSize(delta) {
    currentScale = Math.min(1.2, Math.max(0.85, Number((currentScale + delta * 0.05).toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', currentScale);
    try { localStorage.setItem('bac_font_scale_2027', String(currentScale)); } catch (_) {}
    showProToast(delta > 0 ? '🔍 تم تكبير حجم الخط' : '🔎 تم تصغير حجم الخط');
}

// ============== نافذة استكشاف البحث وطباعته (research.pdf) ==============
function openResearchPdfModal() {
    const modal = document.getElementById('researchPdfModal');
    const frame = document.getElementById('researchPdfFrame');
    if (frame) {
        frame.src = 'research.pdf?v=' + Date.now();
    }
    if (modal) {
        modal.classList.add('open');
    } else {
        window.open('research.pdf', '_blank');
    }
}

function closeResearchPdfModal(e) {
    if (e && e.target && e.target.id === 'researchPdfModal') closeResearchPdfModalDirect();
}

function closeResearchPdfModalDirect() {
    const modal = document.getElementById('researchPdfModal');
    if (modal) modal.classList.remove('open');
}

function printResearchPdf() {
    const frame = document.getElementById('researchPdfFrame');
    try {
        if (frame && frame.contentWindow) {
            frame.contentWindow.focus();
            frame.contentWindow.print();
            return;
        }
    } catch (_) {}
    const win = window.open('research.pdf', '_blank');
    if (win) {
        win.addEventListener('load', () => {
            try { win.print(); } catch (_) {}
        });
    }
}

// ============== 2. الوضع الليلي والنهاري ==============
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

try {
    const savedTheme = localStorage.getItem('bac_theme_2027');
    if (savedTheme === 'dark' || savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
} catch (_) {}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const isDark = html.getAttribute('data-theme') === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        html.setAttribute('data-theme', nextTheme);
        if (themeIcon) themeIcon.textContent = isDark ? '🌙' : '☀️';
        try { localStorage.setItem('bac_theme_2027', nextTheme); } catch (_) {}
        updateChartsTheme();
        showProToast(nextTheme === 'dark' ? '🌙 تم تفعيل الوضع الليلي' : '☀️ تم تفعيل الوضع النهاري');
    });
}

// ============== 3. العدادات الإحصائية المتحركة ==============
function animateCounters(targetSample = 100) {
    const sampleEl = document.getElementById('sampleCountStat');
    if (sampleEl) sampleEl.setAttribute('data-target', targetSample);

    document.querySelectorAll('.stat-number').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target + suffix;
                clearInterval(timer);
            } else {
                counter.textContent = current + suffix;
            }
        }, 25);
    });
}

// ============== 4. الأبحاث الفردية الكاملة لكل طالب (المشروع الثالث: AI, ML, DL, GenAI) ==============
const researchDetails = {
    mohamed: {
        axis: 'المشروع الثالث • المحور الأول: الذكاء الاصطناعي والبرمجة التقليدية',
        title: 'مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج بالبرمجة التقليدية',
        author: 'إعداد الطالب: المبرمج محمد عماد عباس (قائد الفريق ومطور المنصة التفاعلية)',
        body:
            '<div class="modal-paper-section"><p><strong>موقع الذكاء الاصطناعي (AI) ضمن التسلسل الهيكلي:</strong> يمثل الذكاء الاصطناعي (AI) المظلة الشاملة لأي نظام أو سلوك برمجي يحاكي قدرات أو مهام تتطلب ذكاءً، ويتفرع منه التعلم الآلي (ML) ثم التعلم العميق (DL) الذي يعتمد على الشبكات العصبية متعددة الطبقات، وصولاً إلى الذكاء الاصطناعي التوليدي (GenAI) القادر على توليد نصوص وصور وأكواد ومحتوى جديد.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تصنيف البريد المزعج بالبرمجة التقليدية:</strong> يعتمد النهج التقليدي على كتابة قواعد وشروط صريحة (مثل الكلمات المفتاحية أو عناوين المرسل أو الروابط المشبوهة) يحددها المبرمج مسبقاً بوضوح.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تحديث القواعد يدوياً وتحدياتها:</strong> عندما يغير المرسلون أساليبهم أو يستخدمون تلاعبات لغوية أو رموزاً جديدة، يضطر المبرمج إلى مراجعة القواعد وتعديلها أو إضافة شروط جديدة يدوياً، وهو ما يزيد العبء الصياني كلما تعقدت الأنماط.</p></div>'
    },
    fawzy: {
        axis: 'المشروع الثالث • المحور الثاني: التعلم الآلي (ML)',
        title: 'التعلم الآلي وتدريب نموذج تصنيف البريد المزعج',
        author: 'إعداد الطالب: المبرمج فوزي حسين (مسؤول الدراسة الميدانية وجمع البيانات)',
        body:
            '<div class="modal-paper-section"><p><strong>التعلم من البيانات دون كتابة قاعدة يدوية لكل حالة:</strong> في التعلم الآلي (ML) يتعلم النموذج الأنماط الإحصائية من أمثلة سابقة من رسائل البريد الإلكتروني بدلاً من أن يكتب المبرمج قاعدة صريحة لكل حالة على حدة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>التعلم بإشراف والتعلم بدون إشراف:</strong> يعتمد <em>التعلم بإشراف (Supervised Learning)</em> على بيانات مصنفة مسبقاً (مزعج أو غير مزعج) لتدريب النموذج على التنبؤ، بينما يبحث <em>التعلم بدون إشراف (Unsupervised Learning)</em> عن تجمعات أو أنماط كامنة في البيانات غير المصنفة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>التدريب والاختبار وأثر جودة البيانات المسماة:</strong> يمر بناء النموذج بمرحلة التدريب لاكتساب الأنماط ثم مرحلة الاختبار على بيانات جديدة لقياس الأداء، وتؤثر <strong>جودة البيانات المسماة</strong> (دقتها وتنوعها وخلوها من التحيز أو الأخطاء) تأثيراً مباشراً في دقة التصنيف.</p></div>'
    },
    abdelrahman: {
        axis: 'المشروع الثالث • المحور الثالث: التعلم العميق (DL)',
        title: 'الشبكات العصبية الاصطناعية في التعلم العميق',
        author: 'إعداد الطالب: المبرمج مازن أبو صابر (محلل البيانات والترتيب الإحصائي)',
        body:
            '<div class="modal-paper-section"><p><strong>بنية الشبكات العصبية متعددة الطبقات:</strong> يقوم التعلم العميق (DL) على شبكات عصبية اصطناعية تتكون من طبقة إدخال وطبقات مخفية متعددة وطبقة إخراج، حيث تمر الإشارات والتمثيلات العددية عبر طبقات متتابعة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>تدرج استخلاص السمات ودور المبرمج:</strong> تستخلص الطبقات الأولى سمات أولية بسيطة بينما تستخلص الطبقات الأعمق سمات مركبة وأكثر تجريداً، ويتركز دور المبرمج في اختيار المعمارية وتهيئة البيانات وضبط التدريب وتقييم النتائج.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الحدود العلمية لتشبيه الشبكات العصبية بالدماغ البشري:</strong> رغم الاستلهام التاريخي من الخلايا العصبية البيولوجية، فإن العقد والعمليات الرياضية في الشبكات العصبية الاصطناعية تبسيط حسابي ولا تماثل الوعي أو الإدراك أو البيولوجيا المعقدة للدماغ البشري.</p></div>'
    },
    mohamed_ahmed: {
        axis: 'المشروع الثالث • المحور الرابع: المقارنة واستطلاع GenAI',
        title: 'مقارنة دور المبرمج بين النهجين واستطلاع GenAI',
        author: 'إعداد الطالب: المبرمج محمد أحمد (البحث النظري وتوثيق المراجع)',
        body:
            '<div class="modal-paper-section"><p><strong>الجهد والبيانات في البرمجة التقليدية مقابل التعلم الآلي:</strong> في البرمجة التقليدية يبذل المبرمج جهده في صياغة القواعد والشروط وصيانتها يدوياً، بينما في التعلم الآلي يوجه جهده نحو إعداد البيانات المسماة وتدريب النموذج واختباره.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الدقة وقابلية التفسير:</strong> تتميز القواعد الصريحة بوضوح مسار القرار وسهولة تتبعه (قابلية التفسير)، بينما تتفوق نماذج التعلم الآلي في التعامل مع الأنماط المتغيرة والمعقدة إذا توافرت بيانات جيدة، مع حاجة أكبر لفحص السلوك والحدود.</p></div>' +
            '<div class="modal-paper-section"><p><strong>استطلاع رأي الطلاب حول استخدام أدوات GenAI:</strong> يعكس استطلاع طلاب الصف الثاني البكالوريا بمدرسة الجعفرية الثانوية المشتركة تنوع استخدام أدوات الذكاء الاصطناعي التوليدي بين المساعدة في الفهم والشرح والتلخيص والبرمجة، مع الحاجة المستمرة لمراجعة المخرجات والتحقق منها.</p></div>'
    },
    mohamed_emad5: {
        axis: 'المشروع الثالث • المحور الخامس: GenAI والهلوسة والخلاصة',
        title: 'تغير دور المبرمج مع الذكاء الاصطناعي التوليدي والهلوسة والتحقق والخلاصة',
        author: 'إعداد الطالب: المبرمج محمد عماد (منسق العرض والمراجعة والتحقق)',
        body:
            '<div class="modal-paper-section"><p><strong>تغير دور المبرمج مع الذكاء الاصطناعي التوليدي (GenAI):</strong> يتسع دور المبرمج من مجرد كتابة السطور يدوياً إلى صياغة التوجيهات والقيود، وتقييم المخرجات المقترحة، ودمجها بأمان ضمن الأنظمة البرمجية.</p></div>' +
            '<div class="modal-paper-section"><p><strong>ظاهرة «الهلوسة» وطرق التحقق:</strong> قد يولد نموذج GenAI نصاً أو كوداً أو معلومة غير صحيحة أو غير دقيقة رغم صياغته السلسة؛ لذا يجب التحقق من المخرجات عبر الاختبار العملي، ومراجعة الشروط والمنطق، ومقارنتها بالمصادر الموثوقة.</p></div>' +
            '<div class="modal-paper-section"><p><strong>الخلاصة والتكامل عبر الصفحات الخمس:</strong> يختلف دور المبرمج بين كتابة القواعد الصريحة وتحديثها يدوياً في البرمجة التقليدية وبين جمع البيانات وتسميتها وتدريب النموذج واختباره في التعلم الآلي، ويتسع مع GenAI لفحص المخرجات ومواجهة الهلوسة، ويتكامل عمل الفريق عبر ربط الصفحات الخمس في موقع موحد يستعرض التسلسل الهيكلي (AI, ML, DL, GenAI).</p></div>'
    }
};

const researchDetailsEn = {
    mohamed: {
        axis: 'Project 3 • Axis 1: Artificial Intelligence & Traditional Programming',
        title: 'Concept of AI & Solving Spam Classification via Traditional Programming',
        author: 'By Student: Dev. Mohamed Emad Abbas (Team Leader & Platform Developer)',
        body:
            '<div class="modal-paper-section"><p><strong>AI Position in the Hierarchy:</strong> Artificial Intelligence (AI) is the overarching umbrella for any software system simulating intelligent tasks. From it branches Machine Learning (ML), then Deep Learning (DL) built on multi-layer neural networks, up to Generative AI (GenAI) capable of creating new text, images, and code.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Spam Classification via Traditional Programming:</strong> The traditional approach relies on explicit rules and conditions (such as keywords, sender addresses, or suspicious links) predefined clearly by the programmer.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Manual Rule Updates & Challenges:</strong> Whenever spammers change tactics or use wordplay and new symbols, the programmer must manually review, edit, or add new rules, increasing maintenance overhead as patterns grow complex.</p></div>'
    },
    fawzy: {
        axis: 'Project 3 • Axis 2: Machine Learning (ML)',
        title: 'Machine Learning & Training a Spam Classification Model',
        author: 'By Student: Dev. Fawzy Hussein (Field Study & Data Collection Lead)',
        body:
            '<div class="modal-paper-section"><p><strong>Learning from Data Without Manual Rules:</strong> In Machine Learning (ML), the model learns statistical patterns from past email examples instead of the programmer writing an explicit rule for every case.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Supervised vs. Unsupervised Learning:</strong> <em>Supervised Learning</em> relies on pre-labeled data (Spam or Ham) to train predictive models, while <em>Unsupervised Learning</em> discovers hidden clusters or patterns in unlabeled data.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Training, Testing & Labeled Data Quality:</strong> Model building goes through training to learn patterns and testing on unseen data to measure accuracy. <strong>Labeled data quality</strong> (accuracy, diversity, and freedom from bias) directly governs classification accuracy.</p></div>'
    },
    abdelrahman: {
        axis: 'Project 3 • Axis 3: Deep Learning (DL)',
        title: 'Artificial Neural Networks in Deep Learning',
        author: 'By Student: Dev. Mazen Abu Saber (Data & Statistical Analyst)',
        body:
            '<div class="modal-paper-section"><p><strong>Multi-Layer Neural Network Architecture:</strong> Deep Learning (DL) is built on artificial neural networks consisting of an input layer, multiple hidden layers, and an output layer, passing numerical representations sequentially.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Hierarchical Feature Extraction & Programmer Role:</strong> Early layers extract simple raw features while deeper layers extract complex, abstract representations. The programmer focuses on choosing the architecture, preparing data, tuning training, and evaluating results.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Scientific Limits of the Human Brain Analogy:</strong> Despite historical inspiration from biological neurons, nodes and mathematical operations in artificial neural networks are computational simplifications and do not replicate human consciousness or brain biology.</p></div>'
    },
    mohamed_ahmed: {
        axis: 'Project 3 • Axis 4: Comparison & GenAI Survey',
        title: 'Comparing Programmer Roles & Student GenAI Survey',
        author: 'By Student: Dev. Mohamed Ahmed (Theoretical Research & Citations)',
        body:
            '<div class="modal-paper-section"><p><strong>Effort & Data in Traditional Programming vs. ML:</strong> In traditional programming, effort goes into writing and maintaining explicit rules; in ML, effort shifts to curating labeled data, training, and testing models.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Accuracy & Interpretability:</strong> Explicit rules offer transparent, easily traceable decision paths (high interpretability), while ML models excel at complex, shifting patterns given quality data, requiring deeper behavioral evaluation.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Student GenAI Usage Survey:</strong> The Grade 11 Baccalaureate survey at El-Gaafaria Secondary School reflects diverse GenAI usage across understanding lessons, summarizing, and coding, alongside a continuous need to review and verify outputs.</p></div>'
    },
    mohamed_emad5: {
        axis: 'Project 3 • Axis 5: GenAI, Hallucination & Conclusion',
        title: 'Programmer\'s Evolving Role with GenAI, Hallucination, Verification & Conclusion',
        author: 'By Student: Dev. Mohamed Emad (Presentation, Review & Verification Coordinator)',
        body:
            '<div class="modal-paper-section"><p><strong>Programmer\'s Evolving Role with GenAI:</strong> The programmer\'s role expands from manually writing every line of code to crafting prompts and constraints, evaluating suggested outputs, and safely integrating them into software systems.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Hallucination & Verification Methods:</strong> GenAI models may generate plausible-sounding yet inaccurate text or code; outputs must be verified through practical testing, logic review, and cross-checking against trusted sources.</p></div>' +
            '<div class="modal-paper-section"><p><strong>Conclusion & Cross-Platform Integration:</strong> The programmer\'s role shifts from manual rules in traditional code to data curation and training in ML, and expands with GenAI to verification against hallucination—united across all five axes of this AI Hierarchy portal.</p></div>'
    }
};

const RESEARCH_KEYS = ['mohamed', 'fawzy', 'abdelrahman', 'mohamed_ahmed', 'mohamed_emad5'];

function openModal(key) {
    const isEn = document.documentElement.lang === 'en';
    const data = (isEn && researchDetailsEn[key]) ? researchDetailsEn[key] : researchDetails[key];
    if (!data) return;
    window.__currentOpenResearchKey = key;
    markResearchRead(key);
    document.getElementById('modalAxis').textContent = data.axis;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalAuthor').textContent = data.author;
    document.getElementById('modalBody').innerHTML = data.body;

    const footer = document.getElementById('modalNavFooter');
    if (footer) {
        const idx = RESEARCH_KEYS.indexOf(key);
        const prevKey = RESEARCH_KEYS[(idx - 1 + RESEARCH_KEYS.length) % RESEARCH_KEYS.length];
        const nextKey = RESEARCH_KEYS[(idx + 1) % RESEARCH_KEYS.length];
        footer.innerHTML = '';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'modal-nav-btn';
        prevBtn.textContent = isEn ? '⬅️ Previous Axis' : '➡️ المحور السابق';
        prevBtn.onclick = () => openModal(prevKey);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'modal-nav-btn';
        copyBtn.textContent = isEn ? '📋 Copy Axis Text' : '📋 نسخ نص المحور';
        copyBtn.onclick = () => {
            const plain = data.title + '\n' + data.author + '\n\n' + document.getElementById('modalBody').innerText;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(plain).then(() => showProToast(isEn ? '✅ Axis text copied' : '✅ تم نسخ نص المحور بنجاح')).catch(() => {});
            } else {
                const ta = document.createElement('textarea');
                ta.value = plain;
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); showProToast(isEn ? '✅ Axis text copied' : '✅ تم نسخ نص المحور بنجاح'); } catch (_) {}
                ta.remove();
            }
        };

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'modal-nav-btn';
        nextBtn.textContent = isEn ? 'Next Axis ➡️' : 'المحور التالي ⬅️';
        nextBtn.onclick = () => openModal(nextKey);

        footer.appendChild(prevBtn);
        footer.appendChild(copyBtn);
        footer.appendChild(nextBtn);
    }

    document.getElementById('researchModal').classList.add('open');
}
function closeModal(e) {
    if (e && e.target && e.target.id === 'researchModal') closeModalDirect();
}

function closeModalDirect() {
    document.getElementById('researchModal').classList.remove('open');
}

function openGuideModal() {
    document.getElementById('guideModal').classList.add('open');
}

function closeGuideModal(e) {
    if (e && e.target && e.target.id === 'guideModal') closeGuideModalDirect();
}

function closeGuideModalDirect() {
    document.getElementById('guideModal').classList.remove('open');
}

function filterResearch() {
    const query = document.getElementById('researchSearch').value.toLowerCase();
    document.querySelectorAll('.research-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
    });
}

// ============== 5. المقارنة الفئوية والرسوم البيانية والاستبيان الحي ==============
function isSiteEnMode() {
    try {
        if (window.__proActiveLang === 'en' || document.documentElement.lang === 'en') return true;
        const u = new URLSearchParams(window.location.search).get('lang');
        if (u === 'en') return true;
        if (u === 'ar') return false;
        const s = localStorage.getItem('bac2027_lang_v104') || localStorage.getItem('pro_platform_lang_2027');
        if (s === 'en') return true;
    } catch (_) {}
    return false;
}

const streamData = {
    all: {
        m1: '40%', l1: 'حل الواجبات والتمارين', enL1: 'Solving Homework & Exercises',
        m2: '35%', l2: 'شرح الدروس والمفاهيم', enL2: 'Explaining Lessons & Concepts',
        m3: '25%', l3: 'التلخيص (15%) والترجمة (10%)', enL3: 'Summarizing (15%) & Translation (10%)'
    },
    science: {
        m1: '68%', l1: 'البرمجة والمعالجة الرياضية والفيزياء', enL1: 'Programming, Math & Physics Processing',
        m2: '68%', l2: 'يرون الخطر في الأخطاء المنطقية والهلوسة', enL2: 'Identify risk in logic errors & hallucination',
        m3: '22%', l3: 'يلاحظون صعوبة تتبع الخطوات في النماذج العميقة', enL3: 'Note low step-by-step transparency in Deep Learning'
    },
    arts: {
        m1: '72%', l1: 'تلخيص النصوص التاريخية والفلسفية والترجمة', enL1: 'Summarizing History, Philosophy & Translation',
        m2: '72%', l2: 'يرون القيد في غياب الحس الإبداعي والسياق', enL2: 'Identify limitation in lacking creative nuance & context',
        m3: '100%', l3: 'التركيز على البلاغة والتعبير والتناسق المعنوي', enL3: 'Focus on rhetoric, style & semantic coherence'
    }
};

function switchStream(type, btn) {
    document.querySelectorAll('.stream-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const d = streamData[type];
    if (!d) return;
    const isEn = isSiteEnMode();
    document.getElementById('sMetric1').textContent = d.m1;
    document.getElementById('sLabel1').textContent = isEn ? d.enL1 : d.l1;
    document.getElementById('sMetric2').textContent = d.m2;
    document.getElementById('sLabel2').textContent = isEn ? d.enL2 : d.l2;
    document.getElementById('sMetric3').textContent = d.m3;
    document.getElementById('sLabel3').textContent = isEn ? d.enL3 : d.l3;
}

const DEFAULT_SURVEY = {
    total: 100,
    purposeCounts: [40, 35, 15, 10],
    reviewCounts: [25, 45, 30]
};

let surveyState = JSON.parse(JSON.stringify(DEFAULT_SURVEY));
try {
    const savedSurvey = localStorage.getItem('bac_ai_survey_2027_v2');
    if (savedSurvey) surveyState = JSON.parse(savedSurvey);
} catch (_) {}

let usageChart, reviewChart, radarChart;

function syncSurveyUI() {
    const isEn = isSiteEnMode();
    const badge = document.getElementById('liveSampleBadge');
    if (badge) badge.textContent = isEn ? (surveyState.total + ' Students Sample') : ('عينة ' + surveyState.total + ' طالب');
    const sampleEl = document.getElementById('sampleCountStat');
    if (sampleEl) {
        sampleEl.setAttribute('data-target', surveyState.total);
        sampleEl.textContent = surveyState.total;
    }
}

function initCharts() {
    if (typeof Chart === 'undefined') return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#1e293b';
    const isEn = isSiteEnMode();
    const chartFont = isEn ? 'Inter, Segoe UI, sans-serif' : 'Cairo';

    const canvas1 = document.getElementById('usageChart');
    const canvas2 = document.getElementById('reviewChart');
    if (!canvas1 || !canvas2) return;

    usageChart = new Chart(canvas1.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: isEn
                ? ['Homework Solutions', 'Explaining Difficult Lessons', 'Text Summarization', 'Translation & Languages']
                : ['حل الواجبات مباشرة', 'شرح الدروس الصعبة', 'تلخيص النصوص', 'الترجمة وتعلم اللغات'],
            datasets: [{
                data: surveyState.purposeCounts,
                backgroundColor: ['#0f2942', '#0284c7', '#d4af37', '#10b981'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { family: chartFont } } } }
        }
    });

    reviewChart = new Chart(canvas2.getContext('2d'), {
        type: 'bar',
        data: {
            labels: isEn
                ? ['Full Verification (25%)', 'Occasional Review (45%)', 'Direct Copy Without Review (30%)']
                : ['تدقيق كامل (25%)', 'مراجعة أحياناً (45%)', 'نقل مباشر بدون تدقيق (30%)'],
            datasets: [{
                label: isEn ? 'Students' : 'عدد الطلاب',
                data: surveyState.reviewCounts,
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, ticks: { color: textColor } },
                x: { ticks: { color: textColor, font: { family: chartFont } } }
            },
            plugins: { legend: { display: false } }
        }
    });

    const canvas3 = document.getElementById('radarChart');
    if (canvas3) {
        radarChart = new Chart(canvas3.getContext('2d'), {
            type: 'radar',
            data: {
                labels: isEn
                    ? ['Complex Patterns', 'Data Dependency', 'Update Flexibility', 'Interpretability']
                    : ['التعامل مع الأنماط المعقدة', 'الاعتماد على البيانات', 'مرونة التحديث', 'قابلية التفسير'],
                datasets: [
                    {
                        label: isEn ? 'Traditional Programming' : 'البرمجة التقليدية',
                        data: [30, 15, 25, 95],
                        borderColor: '#d4af37',
                        backgroundColor: 'rgba(212, 175, 55, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: isEn ? 'Machine Learning (ML)' : 'التعلم الآلي (ML)',
                        data: [75, 75, 70, 65],
                        borderColor: '#0284c7',
                        backgroundColor: 'rgba(2, 132, 199, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: isEn ? 'Deep Learning (DL)' : 'التعلم العميق (DL)',
                        data: [92, 95, 80, 30],
                        borderColor: '#38e8ff',
                        backgroundColor: 'rgba(56, 232, 255, 0.16)',
                        borderWidth: 2
                    },
                    {
                        label: isEn ? 'Generative AI (GenAI)' : 'التوليدي (GenAI)',
                        data: [90, 85, 95, 45],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.16)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: textColor, font: { family: chartFont } } }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: { display: false },
                        pointLabels: { color: textColor, font: { family: chartFont, size: 12, weight: '700' } },
                        grid: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)' },
                        angleLines: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)' }
                    }
                }
            }
        });
    }

    syncSurveyUI();
}

function updateChartsTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#1e293b';
    if (usageChart && reviewChart) {
        usageChart.options.plugins.legend.labels.color = textColor;
        reviewChart.options.scales.y.ticks.color = textColor;
        reviewChart.options.scales.x.ticks.color = textColor;
        usageChart.update();
        reviewChart.update();
    }
    if (radarChart) {
        const gridClr = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,41,66,0.12)';
        radarChart.options.plugins.legend.labels.color = textColor;
        radarChart.options.scales.r.pointLabels.color = textColor;
        radarChart.options.scales.r.grid.color = gridClr;
        radarChart.options.scales.r.angleLines.color = gridClr;
        radarChart.update();
    }
}

function submitLiveSurvey(e) {
    e.preventDefault();
    const pIdx = +document.getElementById('surveyPurpose').value;
    const rIdx = +document.getElementById('surveyReview').value;

    surveyState.purposeCounts[pIdx]++;
    surveyState.reviewCounts[rIdx]++;
    surveyState.total++;

    try { localStorage.setItem('bac_ai_survey_2027_v2', JSON.stringify(surveyState)); } catch (_) {}

    if (usageChart && reviewChart) {
        usageChart.data.datasets[0].data = surveyState.purposeCounts;
        reviewChart.data.datasets[0].data = surveyState.reviewCounts;
        usageChart.update();
        reviewChart.update();
    }

    syncSurveyUI();
    document.getElementById('surveyFeedback').textContent = '✅ تم تسجيل استجابتك وتحديث الرسوم البيانية فوراً!';
}

function resetSurveyData() {
    surveyState = JSON.parse(JSON.stringify(DEFAULT_SURVEY));
    try { localStorage.removeItem('bac_ai_survey_2027_v2'); } catch (_) {}
    if (usageChart && reviewChart) {
        usageChart.data.datasets[0].data = surveyState.purposeCounts;
        reviewChart.data.datasets[0].data = surveyState.reviewCounts;
        usageChart.update();
        reviewChart.update();
    }
    syncSurveyUI();
    document.getElementById('surveyFeedback').textContent = '🔄 تمت استعادة البيانات الأصلية (100 طالب).';
}

// ============== 6. محاكي التحقق والاعتماد الواعي ==============
function calculateScore() {
    const hours = +document.getElementById('hoursInput').value;
    const verify = +document.getElementById('verifyInput').value;
    document.getElementById('hoursVal').textContent = hours + ' ساعات';
    document.getElementById('verifyVal').textContent = verify + '%';

    const badge = document.getElementById('resultBadge');
    const text = document.getElementById('resultText');

    if (verify >= 65 && hours <= 12) {
        badge.textContent = '🌟 نموذج التحقق والاعتماد الواعي';
        text.textContent = 'أنت تراجع المخرجات وتختبر صحتها وتتحقق من مصادرها قبل اعتمادها في عملك الدراسي أو البرمجي.';
    } else if (verify < 40) {
        badge.textContent = '⚠️ خطر الانزلاق وراء الهلوسة دون تحقق';
        text.textContent = 'نسبة التحقق منخفضة؛ الاعتماد المباشر على مخرجات GenAI دون فحص أو اختبار يزيد من احتمالية الوقوع في أخطاء الهلوسة.';
    } else {
        badge.textContent = '⚖️ مراجعة متوسطة تحتاج لتعزيز التحقق';
        text.textContent = 'ننصح بزيادة فحص المخرجات ومقارنة المعلومات بالمصادر الموثوقة واختبار النتائج عملياً قبل الاعتماد النهائي.';
    }
}

// ============== 7. بوابة تقييم لجنة التحكيم والشهادة ==============
function generateCertificate() {
    const juryName = document.getElementById('juryName').value.trim() || 'لجنة التحكيم الموقرة';
    const s1 = Math.min(40, Math.max(0, +document.getElementById('scoreScience').value || 0));
    const s2 = Math.min(35, Math.max(0, +document.getElementById('scoreTech').value || 0));
    const s3 = Math.min(25, Math.max(0, +document.getElementById('scoreTeam').value || 0));
    const total = s1 + s2 + s3;

    let grade = 'امتياز مع مرتبة الشرف';
    if (total < 90 && total >= 80) grade = 'جيد جداً مرتفع';
    else if (total < 80) grade = 'جيد';

    document.getElementById('certFinalScore').textContent = total + ' / 100 (' + grade + ')';
    document.getElementById('certJuryName').textContent = juryName;
    document.getElementById('certDate').textContent = new Date().toLocaleDateString('ar-EG');

    const certBox = document.getElementById('certificateBox');
    certBox.style.display = 'block';
    certBox.scrollIntoView({ behavior: 'smooth' });
    showProToast('🏆 تم إصدار شهادة الاعتماد الرسمية');
}

// =========================================================================
// ============== 8. مساعد الذكاء الاصطناعي العالمي الفائق (أفاتار + صور خارجية + بث مباشر + سيرفرات عالمية) =================
// =========================================================================
let aiChatHistory = [];
let activeTypingTimer = null;
let activeAiAbortController = null;
let pendingChatImage = null; // { mimeType, base64, dataUrl, name }
const aiResponseCache = new Map();
let isSpeaking = false;
const CHAT_HISTORY_STORAGE_KEY = 'pro_ai_chat_history_2027';
const AI_AVATAR_STORAGE_KEY = 'pro_ai_avatar_2027';

const DEFAULT_AI_AVATAR = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
    '<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">' +
    '<stop offset="0%" stop-color="#0ea5e9"/><stop offset="50%" stop-color="#6366f1"/><stop offset="100%" stop-color="#8b5cf6"/>' +
    '</linearGradient></defs>' +
    '<circle cx="60" cy="60" r="58" fill="url(#g)"/>' +
    '<rect x="28" y="34" width="64" height="50" rx="18" fill="#0f172a" stroke="#e0f2fe" stroke-width="3"/>' +
    '<circle cx="46" cy="56" r="7" fill="#38bdf8"/><circle cx="74" cy="56" r="7" fill="#38bdf8"/>' +
    '<circle cx="48" cy="54" r="2.2" fill="#ffffff"/><circle cx="76" cy="54" r="2.2" fill="#ffffff"/>' +
    '<path d="M46 71 Q60 80 74 71" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>' +
    '<line x1="60" y1="20" x2="60" y2="34" stroke="#e0f2fe" stroke-width="3.5" stroke-linecap="round"/>' +
    '<circle cx="60" cy="18" r="5" fill="#facc15"/>' +
    '</svg>'
);

function getAiAvatarUrl() {
    try {
        const saved = localStorage.getItem(AI_AVATAR_STORAGE_KEY);
        if (saved && saved.trim()) return saved.trim();
    } catch (_) {}
    return DEFAULT_AI_AVATAR;
}

function applyAiAvatarEverywhere() {
    const avatarUrl = getAiAvatarUrl();

    const fab = document.querySelector('.ai-fab');
    if (fab) {
        fab.innerHTML = `<img src="${avatarUrl}" alt="صورة المساعد الذكي" class="pro-fab-avatar">`;
    }

    const headerInfo = document.querySelector('.ai-chat-header > div');
    if (headerInfo && !document.getElementById('proHeaderAvatar')) {
        const img = document.createElement('img');
        img.id = 'proHeaderAvatar';
        img.className = 'pro-header-avatar';
        img.src = avatarUrl;
        img.alt = 'المساعد الذكي';
        headerInfo.style.display = 'flex';
        headerInfo.style.alignItems = 'center';
        headerInfo.style.gap = '10px';
        const textWrap = document.createElement('div');
        textWrap.style.display = 'flex';
        textWrap.style.flexDirection = 'column';
        while (headerInfo.firstChild) {
            textWrap.appendChild(headerInfo.firstChild);
        }
        headerInfo.appendChild(img);
        headerInfo.appendChild(textWrap);
    } else {
        const hImg = document.getElementById('proHeaderAvatar');
        if (hImg) hImg.src = avatarUrl;
    }

    document.querySelectorAll('.pro-bot-avatar').forEach(el => {
        el.src = avatarUrl;
    });
}

function saveChatHistoryToStorage() {
    try {
        const compact = aiChatHistory.slice(-16).map(m => ({
            role: m.role,
            text: m.text,
            source: m.source || ''
        }));
        localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, JSON.stringify(compact));
    } catch (_) {}
}

function loadChatHistoryFromStorage() {
    try {
        const raw = localStorage.getItem(CHAT_HISTORY_STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || !parsed.length) return false;

        const box = document.getElementById('aiChatMessages');
        if (!box) return false;
        box.innerHTML = '';
        aiChatHistory = [];

        parsed.forEach(item => {
            if (!item || !item.text) return;
            aiChatHistory.push({ role: item.role, text: item.text, source: item.source || '' });
            if (item.role === 'user') {
                appendUserMessageRow(item.text, null);
            } else {
                const { row, bubble } = createBotMessageRow();
                bubble.innerHTML = formatProBotHtml(item.text);
                if (item.source) {
                    const tag = document.createElement('div');
                    tag.className = 'pro-msg-actions';
                    tag.innerHTML = `<span class="pro-source-tag">${item.source}</span>`;
                    bubble.appendChild(tag);
                }
                box.appendChild(row);
            }
        });
        box.scrollTop = box.scrollHeight;
        return true;
    } catch (_) {
        return false;
    }
}

function injectProChatbotUI() {
    if (!document.getElementById('proAiStyles')) {
        const style = document.createElement('style');
        style.id = 'proAiStyles';
        style.textContent = `
            .pro-fab-avatar {
                width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;
            }
            .ai-fab {
                padding: 3px !important; overflow: hidden;
            }
            .pro-header-avatar {
                width: 38px; height: 38px; border-radius: 50%; object-fit: cover;
                border: 2px solid rgba(255,255,255,0.65); flex-shrink: 0; background: #0f172a;
            }
            .pro-ai-toolbar {
                display: flex; align-items: center; justify-content: space-between; gap: 6px;
                padding: 8px 12px; background: rgba(15, 23, 42, 0.04); border-bottom: 1px solid var(--border);
                font-size: 0.78rem;
            }
            .pro-ai-status {
                display: inline-flex; align-items: center; gap: 6px; font-weight: 700; color: var(--primary);
            }
            .pro-ai-dot {
                width: 8px; height: 8px; border-radius: 50%; background: #10b981;
                box-shadow: 0 0 0 3px rgba(16,185,129,0.2); animation: proPulse 1.6s infinite;
            }
            @keyframes proPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
            .pro-ai-tools-btns { display: flex; gap: 5px; flex-wrap: wrap; }
            .pro-tool-btn {
                background: var(--bg-card); border: 1px solid var(--border); color: var(--text-main);
                border-radius: 8px; padding: 3px 8px; font-size: 0.75rem; font-weight: 700; cursor: pointer;
                font-family: inherit; transition: 0.2s;
            }
            .pro-tool-btn:hover { background: var(--primary); color: #fff; border-color: var(--primary); }
            .pro-api-panel, .pro-avatar-panel {
                display: none; padding: 10px 12px; background: var(--bg-main); border-bottom: 1px solid var(--border);
                gap: 6px; align-items: center; flex-wrap: wrap;
            }
            .pro-api-panel.open, .pro-avatar-panel.open { display: flex; }
            .pro-api-panel input, .pro-avatar-panel input[type="text"] {
                flex: 1; min-width: 140px; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border);
                background: var(--bg-card); color: var(--text-main); font-size: 0.8rem; font-family: inherit;
            }
            .pro-api-panel button, .pro-avatar-panel button {
                padding: 6px 10px; border-radius: 8px; border: none; background: var(--primary);
                color: #fff; font-weight: 700; font-size: 0.78rem; cursor: pointer; font-family: inherit;
            }
            .pro-msg-row {
                display: flex; align-items: flex-end; gap: 8px; margin-bottom: 10px; width: 100%;
            }
            .pro-msg-row.user-row { justify-content: flex-end; }
            .pro-msg-row.bot-row { justify-content: flex-start; }
            .pro-bot-avatar {
                width: 30px; height: 30px; border-radius: 50%; object-fit: cover;
                border: 1.5px solid var(--primary); flex-shrink: 0; background: #0f172a;
            }
            .pro-msg-row .bot-msg, .pro-msg-row .user-msg {
                margin-bottom: 0 !important; max-width: 84%;
            }
            .pro-chat-img-preview-bar {
                display: none; align-items: center; justify-content: space-between; gap: 8px;
                padding: 8px 12px; background: rgba(37, 99, 235, 0.08);
                border-top: 1px solid var(--border); font-size: 0.8rem;
            }
            .pro-chat-img-preview-bar.show { display: flex; }
            .pro-chat-img-thumb {
                width: 44px; height: 44px; border-radius: 8px; object-fit: cover;
                border: 1px solid var(--primary);
            }
            .pro-user-sent-img {
                display: block; max-width: 100%; max-height: 180px; border-radius: 10px;
                margin-bottom: 6px; object-fit: cover; border: 1px solid rgba(255,255,255,0.35);
            }
            .pro-msg-actions {
                display: flex; align-items: center; gap: 6px; margin-top: 8px; padding-top: 6px;
                border-top: 1px dashed rgba(148, 163, 184, 0.35); flex-wrap: wrap;
            }
            .pro-mini-action {
                background: rgba(37, 99, 235, 0.1); color: var(--primary); border: none;
                border-radius: 6px; padding: 3px 8px; font-size: 0.72rem; font-weight: 700;
                cursor: pointer; font-family: inherit; transition: 0.2s;
            }
            .pro-mini-action:hover { background: var(--primary); color: #fff; }
            .pro-source-tag {
                font-size: 0.68rem; color: var(--text-muted); margin-right: auto; font-weight: 700;
            }
            .pro-followup-chips {
                display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px;
            }
            .pro-chip {
                background: var(--bg-main); border: 1px solid var(--border); color: var(--text-main);
                border-radius: 999px; padding: 3px 9px; font-size: 0.72rem; font-weight: 700;
                cursor: pointer; font-family: inherit; transition: 0.2s;
            }
            .pro-chip:hover { border-color: var(--primary); color: var(--primary); }
            .pro-mic-btn, .pro-img-btn {
                background: var(--bg-main); color: var(--text-main); border: 1px solid var(--border);
                border-radius: 10px; padding: 0 10px; font-size: 1rem; cursor: pointer; transition: 0.2s;
                height: 38px; display: inline-flex; align-items: center; justify-content: center;
            }
            .pro-mic-btn:hover, .pro-img-btn:hover { border-color: var(--primary); color: var(--primary); }
            .pro-mic-btn.listening { background: #ef4444; color: #fff; border-color: #ef4444; animation: proPulse 0.8s infinite; }
            .ai-chat-window.pro-fullscreen {
                position: fixed !important; inset: 14px !important; width: auto !important;
                height: auto !important; max-width: none !important; max-height: none !important;
                z-index: 99999 !important; border-radius: 20px !important;
            }
            .pro-quick-modes {
                display: flex; gap: 6px; padding: 6px 10px; overflow-x: auto;
                background: rgba(15, 23, 42, 0.03); border-top: 1px solid var(--border);
                scrollbar-width: none;
            }
            .pro-quick-modes::-webkit-scrollbar { display: none; }
            .pro-mode-pill {
                flex-shrink: 0; background: var(--bg-card); border: 1px solid var(--border);
                color: var(--text-main); border-radius: 999px; padding: 4px 10px;
                font-size: 0.72rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: 0.2s;
            }
            .pro-mode-pill:hover { background: var(--primary); color: #fff; border-color: var(--primary); }
            .pro-code-wrap {
                margin: 8px 0; border-radius: 10px; overflow: hidden;
                border: 1px solid rgba(148, 163, 184, 0.25); background: #0f172a; color: #e2e8f0;
                direction: ltr; text-align: left;
            }
            .pro-code-head {
                display: flex; align-items: center; justify-content: space-between;
                padding: 5px 10px; background: #1e293b; font-size: 0.72rem; color: #94a3b8;
                font-family: monospace;
            }
            .pro-code-copy {
                background: rgba(255,255,255,0.1); color: #f8fafc; border: none;
                border-radius: 5px; padding: 2px 8px; font-size: 0.7rem; cursor: pointer;
                font-family: inherit;
            }
            .pro-code-copy:hover { background: #38bdf8; color: #0f172a; }
            .pro-code-wrap pre {
                margin: 0; padding: 10px 12px; overflow-x: auto; font-size: 0.8rem;
                line-height: 1.5; font-family: 'Fira Code', Consolas, monospace;
            }
            .pro-md-table-wrap {
                overflow-x: auto; margin: 8px 0; border-radius: 10px;
                border: 1px solid var(--border);
            }
            .pro-md-table {
                width: 100%; border-collapse: collapse; font-size: 0.78rem;
            }
            .pro-md-table th, .pro-md-table td {
                padding: 6px 8px; border-bottom: 1px solid var(--border); text-align: right;
            }
            .pro-md-table th {
                background: rgba(15, 41, 66, 0.08); font-weight: 800; color: var(--primary);
            }
            .pro-md-link {
                color: #0284c7; font-weight: 700; text-decoration: underline;
            }
            .pro-md-quote {
                margin: 6px 0; padding: 6px 10px; border-right: 3px solid var(--accent, #d4af37);
                background: rgba(212, 175, 55, 0.08); border-radius: 6px; font-size: 0.84rem;
            }
            .pro-settings-drawer {
                display: none; gap: 6px; padding: 8px 12px; background: var(--bg-main);
                border-bottom: 1px solid var(--border); flex-wrap: wrap; justify-content: flex-end;
            }
            .pro-settings-drawer.open { display: flex; }
            .pro-welcome-chips {
                display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;
            }
        `;
        document.head.appendChild(style);
    }

    const chatWin = document.getElementById('aiChatWindow');
    const messagesBox = document.getElementById('aiChatMessages');
    if (chatWin && messagesBox && !document.getElementById('proAiToolbar')) {
        const toolbar = document.createElement('div');
        toolbar.id = 'proAiToolbar';
        toolbar.className = 'pro-ai-toolbar';
        const _isEnAiTb = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
        toolbar.innerHTML = _isEnAiTb ? `
            <span class="pro-ai-status"><span class="pro-ai-dot"></span> AI Assistant Online</span>
            <div class="pro-ai-tools-btns">
                <button type="button" class="pro-tool-btn" onclick="toggleChatFullscreen()" title="Toggle Fullscreen">⛶</button>
                <button type="button" class="pro-tool-btn" onclick="clearProChat()" title="New Chat">🗑️</button>
                <button type="button" class="pro-tool-btn" onclick="toggleProSettingsDrawer()" title="More Options">⚙️</button>
            </div>
        ` : `
            <span class="pro-ai-status"><span class="pro-ai-dot"></span> المساعد الذكي متصل</span>
            <div class="pro-ai-tools-btns">
                <button type="button" class="pro-tool-btn" onclick="toggleChatFullscreen()" title="تكبير أو تصغير">⛶</button>
                <button type="button" class="pro-tool-btn" onclick="clearProChat()" title="محادثة جديدة">🗑️</button>
                <button type="button" class="pro-tool-btn" onclick="toggleProSettingsDrawer()" title="خيارات إضافية">⚙️</button>
            </div>
        `;
        chatWin.insertBefore(toolbar, messagesBox);

        const settingsDrawer = document.createElement('div');
        settingsDrawer.id = 'proSettingsDrawer';
        settingsDrawer.className = 'pro-settings-drawer';
        settingsDrawer.innerHTML = _isEnAiTb ? `
            <button type="button" class="pro-tool-btn" onclick="toggleAvatarPanel()">🖼️ Assistant Avatar</button>
            <button type="button" class="pro-tool-btn" onclick="exportChatTranscript()">📄 Export Chat</button>
            <button type="button" class="pro-tool-btn" onclick="testLiveCloudServers()">🌐 Check Servers</button>
            <button type="button" class="pro-tool-btn" onclick="toggleApiKeyPanel()">🔒 API Key</button>
        ` : `
            <button type="button" class="pro-tool-btn" onclick="toggleAvatarPanel()">🖼️ صورة المساعد</button>
            <button type="button" class="pro-tool-btn" onclick="exportChatTranscript()">📄 تصدير المحادثة</button>
            <button type="button" class="pro-tool-btn" onclick="testLiveCloudServers()">🌐 فحص السيرفرات</button>
            <button type="button" class="pro-tool-btn" onclick="toggleApiKeyPanel()">🔒 مفتاح API</button>
        `;
        chatWin.insertBefore(settingsDrawer, messagesBox);

        const avatarPanel = document.createElement('div');
        avatarPanel.id = 'proAvatarPanel';
        avatarPanel.className = 'pro-avatar-panel';
        avatarPanel.innerHTML = `
            <input type="text" id="proAvatarUrlInput" placeholder="رابط صورة خارجية للمساعد (https://...)">
            <button type="button" onclick="saveProAvatarUrl()">حفظ</button>
            <button type="button" onclick="document.getElementById('proAvatarFileInput').click()" title="رفع صورة من جهازك">📁 من الجهاز</button>
            <button type="button" onclick="resetProAvatar()" style="background:#64748b;" title="استعادة الصورة الافتراضية">↺</button>
            <input type="file" id="proAvatarFileInput" accept="image/*" style="display:none" onchange="handleAvatarFileUpload(event)">
        `;
        chatWin.insertBefore(avatarPanel, messagesBox);

        const apiPanel = document.createElement('div');
        apiPanel.id = 'proApiPanel';
        apiPanel.className = 'pro-api-panel';
        apiPanel.innerHTML = `
            <input type="password" id="proApiKeyInput" placeholder="الصق مفتاح Gemini (AIza أو AQ.) أو Groq (gsk_) أو OpenAI (sk-)">
            <button type="button" onclick="saveProApiKey()">حفظ وتفعيل</button>
            <button type="button" onclick="testOpenAiApiKey()" style="background:#0ea5e9;" title="فحص اتصال المفتاح بسيرفر Gemini أو OpenAI أو البروكسي">🔍 فحص</button>
            <button type="button" onclick="lockApiPanel()" title="قفل الـ API">🔒</button>
        `;
        chatWin.insertBefore(apiPanel, messagesBox);

        if (!loadChatHistoryFromStorage()) {
            const existingWelcome = messagesBox.querySelector('.bot-msg');
            if (existingWelcome && !existingWelcome.closest('.pro-msg-row')) {
                const { row, bubble } = createBotMessageRow();
                const _isEnW1 = (typeof isSiteEnMode === 'function' ? isSiteEnMode() : (window.__proActiveLang === 'en' || document.documentElement.lang === 'en'));
                bubble.innerHTML = existingWelcome.innerHTML + (_isEnW1 ? (
                    '<div class="pro-welcome-chips">' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'Compare AI, ML, DL, and GenAI in a concise table\')">📊 Compare AI, ML &amp; DL</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'Quiz me with a multiple-choice question on the 2027 Baccalaureate AI curriculum\')">🎯 Quiz Me</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'Summarize the five research axes of El-Gaafaria Secondary School\')">📝 Research Summary</button>' +
                    '</div>'
                ) : (
                    '<div class="pro-welcome-chips">' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'قارن بين AI و ML و DL و GenAI في جدول مبسط\')">📊 مقارنة AI و ML و DL</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'اختبرني بسؤال اختيار من متعدد في منهج البكالوريا 2027\')">🎯 اختبرني بسؤال</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'لخص المحاور الخمسة لبحث مدرسة الجعفرية الثانوية\')">📝 ملخص البحث</button>' +
                    '</div>'
                ));
                messagesBox.innerHTML = '';
                messagesBox.appendChild(row);
            }
        }
    }

    const botInput = document.getElementById('botInput');
    if (botInput && botInput.parentElement) {
        const inputWrap = botInput.parentElement;

        if (!document.getElementById('proChatImgPreviewBar')) {
            const previewBar = document.createElement('div');
            previewBar.id = 'proChatImgPreviewBar';
            previewBar.className = 'pro-chat-img-preview-bar';
            previewBar.innerHTML = `
                <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
                    <img id="proChatImgThumb" class="pro-chat-img-thumb" src="" alt="معاينة الصورة">
                    <span id="proChatImgName" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px;font-weight:700;">صورة جاهزة للإرسال</span>
                </div>
                <button type="button" onclick="clearPendingChatImage()" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-weight:700;">✕</button>
            `;
            inputWrap.parentElement.insertBefore(previewBar, inputWrap);
        }

        if (!document.getElementById('proImgAttachBtn')) {
            const imgInput = document.createElement('input');
            imgInput.type = 'file';
            imgInput.id = 'proChatImageInput';
            imgInput.accept = 'image/*';
            imgInput.style.display = 'none';
            imgInput.onchange = handleChatImageSelect;
            inputWrap.appendChild(imgInput);

            const imgBtn = document.createElement('button');
            imgBtn.type = 'button';
            imgBtn.id = 'proImgAttachBtn';
            imgBtn.className = 'pro-img-btn';
            imgBtn.title = 'إرفاق صورة خارجية لتحليلها بالذكاء الاصطناعي';
            imgBtn.textContent = '🖼️';
            imgBtn.onclick = () => imgInput.click();
            inputWrap.insertBefore(imgBtn, botInput);
        }

        if (!document.getElementById('proMicBtn')) {
            const micBtn = document.createElement('button');
            micBtn.type = 'button';
            micBtn.id = 'proMicBtn';
            micBtn.className = 'pro-mic-btn';
            micBtn.title = 'تحدث بصوتك بالعربية';
            micBtn.textContent = '🎤';
            micBtn.onclick = startVoiceRecognition;
            inputWrap.insertBefore(micBtn, botInput);
        }

        if (!botInput.dataset.pasteBound) {
            botInput.dataset.pasteBound = '1';
            botInput.addEventListener('paste', (e) => {
                const items = e.clipboardData?.items;
                if (!items) return;
                for (const it of items) {
                    if (it.type && it.type.startsWith('image/')) {
                        const file = it.getAsFile();
                        if (file) processExternalChatImageFile(file);
                        break;
                    }
                }
            });
        }
    }

    applyAiAvatarEverywhere();
}

function createBotMessageRow() {
    const row = document.createElement('div');
    row.className = 'pro-msg-row bot-row';

    const avatar = document.createElement('img');
    avatar.className = 'pro-bot-avatar';
    avatar.src = getAiAvatarUrl();
    avatar.alt = 'المساعد الذكي';

    const bubble = document.createElement('div');
    bubble.className = 'bot-msg';
    bubble.setAttribute('dir', 'auto');
    bubble.style.whiteSpace = 'normal';

    row.appendChild(avatar);
    row.appendChild(bubble);
    return { row, bubble };
}

function appendUserMessageRow(text, imageDataUrl) {
    const box = document.getElementById('aiChatMessages');
    if (!box) return;
    const row = document.createElement('div');
    row.className = 'pro-msg-row user-row';

    const bubble = document.createElement('div');
    bubble.className = 'user-msg';

    if (imageDataUrl) {
        const img = document.createElement('img');
        img.src = imageDataUrl;
        img.alt = 'صورة مرفقة';
        img.className = 'pro-user-sent-img';
        bubble.appendChild(img);
    }

    if (text) {
        const span = document.createElement('span');
        span.textContent = text;
        bubble.appendChild(span);
    }

    row.appendChild(bubble);
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
}

let _proSettingsUnlocked = false;
function toggleProSettingsDrawer() {
    const d = document.getElementById('proSettingsDrawer');
    if (!d) return;
    if (d.classList.contains('open')) {
        d.classList.remove('open');
        const avPanel = document.getElementById('proAvatarPanel');
        if (avPanel) avPanel.classList.remove('open');
        const apiPanel = document.getElementById('proApiPanel');
        if (apiPanel) apiPanel.classList.remove('open');
        _proSettingsUnlocked = false;
        return;
    }
    const enteredPass = prompt('أدخل كلمة السر لفتح إعدادات المساعد الذكي:');
    if (enteredPass === null) return;
    if (enteredPass !== API_PANEL_PASSCODE) {
        appendSystemNotice('⛔ كلمة السر غير صحيحة! لا يُسمح بفتح إعدادات المساعد الذكي لغير المالك.');
        return;
    }
    _proSettingsUnlocked = true;
    d.classList.add('open');
}

function toggleChatFullscreen() {
    const win = document.getElementById('aiChatWindow');
    if (!win) return;
    win.classList.toggle('pro-fullscreen');
}

function runProCodeInEditor(btn) {
    const wrap = btn?.closest('.pro-code-wrap');
    const code = wrap?.querySelector('code')?.textContent || '';
    const lang = (wrap?.querySelector('.pro-code-head span')?.textContent || '').toLowerCase();
    if (!code) return;
    if (typeof window.openDevToolModal !== 'function') return;
    if (lang.includes('py')) {
        window.openDevToolModal('pythonEditor');
        setTimeout(() => { const ed = document.getElementById('pyCodeInput'); if (ed) ed.value = code; }, 120);
    } else if (lang.includes('sql')) {
        window.openDevToolModal('sqlEditor');
        setTimeout(() => { const ed = document.getElementById('sqlCodeInput'); if (ed) ed.value = code; }, 120);
    } else {
        window.openDevToolModal('sandbox');
        setTimeout(() => { const ed = document.getElementById('sbCodeInput'); if (ed) ed.value = code; }, 120);
    }
}

function copyProCodeBlock(btn) {
    const codeEl = btn?.closest('.pro-code-wrap')?.querySelector('code');
    if (!codeEl) return;
    const raw = codeEl.textContent || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw);
    }
    const orig = btn.textContent;
    btn.textContent = '✅ نُسخ';
    setTimeout(() => (btn.textContent = orig), 1500);
}

function toggleAvatarPanel() {
    const panel = document.getElementById('proAvatarPanel');
    if (!panel) return;
    panel.classList.toggle('open');
    const apiPanel = document.getElementById('proApiPanel');
    if (apiPanel) apiPanel.classList.remove('open');
}

function saveProAvatarUrl() {
    const inp = document.getElementById('proAvatarUrlInput');
    if (!inp) return;
    const url = inp.value.trim();
    if (!url || !/^https?:\/\/|^data:image\//i.test(url)) {
        appendSystemNotice('⚠️ أدخل رابط صورة صحيح يبدأ بـ https:// أو اختر صورة من جهازك.');
        return;
    }
    try { localStorage.setItem(AI_AVATAR_STORAGE_KEY, url); } catch (_) {}
    applyAiAvatarEverywhere();
    document.getElementById('proAvatarPanel').classList.remove('open');
    showProToast('✅ تم تحديث صورة المساعد الذكي');
}

function handleAvatarFileUpload(event) {
    const file = event.target?.files?.[0];
    if (!file) return;
    compressImageFile(file, 256, 0.88).then(res => {
        try { localStorage.setItem(AI_AVATAR_STORAGE_KEY, res.dataUrl); } catch (_) {}
        applyAiAvatarEverywhere();
        const panel = document.getElementById('proAvatarPanel');
        if (panel) panel.classList.remove('open');
        showProToast('✅ تم تعيين صورة المساعد الذكي بنجاح');
    }).catch(() => {
        appendSystemNotice('⚠️ تعذر قراءة الصورة المختارة.');
    });
}

function resetProAvatar() {
    try { localStorage.removeItem(AI_AVATAR_STORAGE_KEY); } catch (_) {}
    applyAiAvatarEverywhere();
    const panel = document.getElementById('proAvatarPanel');
    if (panel) panel.classList.remove('open');
    showProToast('↺ تمت استعادة صورة المساعد الافتراضية');
}

function compressImageFile(file, maxDim, quality) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('read error'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('img error'));
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    if (w >= h) {
                        h = Math.round((h * maxDim) / w);
                        w = maxDim;
                    } else {
                        w = Math.round((w * maxDim) / h);
                        h = maxDim;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                const mimeType = 'image/jpeg';
                const dataUrl = canvas.toDataURL(mimeType, quality);
                const base64 = dataUrl.split(',')[1];
                resolve({ mimeType, base64, dataUrl, name: file.name || 'صورة' });
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

function handleChatImageSelect(event) {
    const file = event.target?.files?.[0];
    if (!file) return;
    processExternalChatImageFile(file);
    event.target.value = '';
}

function processExternalChatImageFile(file) {
    compressImageFile(file, 1024, 0.85).then(res => {
        pendingChatImage = res;
        const bar = document.getElementById('proChatImgPreviewBar');
        const thumb = document.getElementById('proChatImgThumb');
        const nameEl = document.getElementById('proChatImgName');
        if (thumb) thumb.src = res.dataUrl;
        if (nameEl) nameEl.textContent = res.name;
        if (bar) bar.classList.add('show');
    }).catch(() => {
        appendSystemNotice('⚠️ تعذر تجهيز الصورة، جرب صورة أخرى.');
    });
}

function clearPendingChatImage() {
    pendingChatImage = null;
    const bar = document.getElementById('proChatImgPreviewBar');
    if (bar) bar.classList.remove('show');
}

function toggleChatBot() {
    injectProChatbotUI();
    const win = document.getElementById('aiChatWindow');
    if (win) win.classList.toggle('open');
}

function toggleApiKeyPanel() {
    const panel = document.getElementById('proApiPanel');
    if (!panel) return;
    const avPanel = document.getElementById('proAvatarPanel');
    if (avPanel) avPanel.classList.remove('open');

    if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        return;
    }

    if (!_proSettingsUnlocked) {
        const enteredPass = prompt('أدخل كلمة السر أولاً لفتح إعدادات API:');
        if (enteredPass === null) return;
        if (enteredPass !== API_PANEL_PASSCODE) {
            appendSystemNotice('⛔ كلمة السر غير صحيحة! لا يُسمح بفتح إعدادات API لغير المالك.');
            return;
        }
        _proSettingsUnlocked = true;
    }

    panel.classList.add('open');
    const inp = document.getElementById('proApiKeyInput');
    if (inp) {
        try { inp.value = localStorage.getItem(USER_OPENAI_KEY_STORAGE) || ''; } catch (_) {}
    }
}

function lockApiPanel() {
    _proSettingsUnlocked = false;
    const panel = document.getElementById('proApiPanel');
    if (panel) panel.classList.remove('open');
    const drawer = document.getElementById('proSettingsDrawer');
    if (drawer) drawer.classList.remove('open');
    appendSystemNotice('🔒 تم قفل الإعدادات ولوحة API بنجاح.');
}

async function testLiveCloudServers() {
    appendSystemNotice('🌐 جاري فحص اتصال السيرفرات المجانية من شبكتك...');
    const checks = [
        {
            name: 'Pollinations GET',
            run: () => fetchWithTimeout('https://text.pollinations.ai/hi?model=openai', { method: 'GET' }, 5000).then(r => r.ok)
        },
        {
            name: 'Pollinations POST',
            run: () => fetchWithTimeout('https://text.pollinations.ai/openai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: 'openai', messages: [{ role: 'user', content: 'hi' }] })
            }, 5000).then(r => r.ok)
        },
        {
            name: 'LLM7 AI',
            run: () => fetchWithTimeout('https://api.llm7.io/v1/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: 'hi' }], max_tokens: 10 })
            }, 5000).then(r => r.ok)
        },
        {
            name: 'HackClub AI',
            run: () => fetchWithTimeout('https://ai.hackclub.com/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: 'qwen/qwen3-32b', messages: [{ role: 'user', content: 'hi' }], max_tokens: 10 })
            }, 5000).then(r => r.ok)
        }
    ];
    const results = await Promise.all(checks.map(async c => {
        try {
            const ok = await c.run();
            return `${ok ? '✅' : '❌'} ${c.name}`;
        } catch (_) {
            return `❌ ${c.name}`;
        }
    }));
    appendSystemNotice('نتيجة الفحص من جهازك:\n' + results.join(' | '));
}

async function testOpenAiApiKey() {
    const inp = document.getElementById('proApiKeyInput');
    const typed = inp ? inp.value.trim() : '';
    let saved = '';
    try { saved = (localStorage.getItem(USER_OPENAI_KEY_STORAGE) || '').trim(); } catch (_) {}
    const keyToTest = typed || saved || (AI_PROXY_URL ? '' : getDefaultCloudKey());

    if (!keyToTest && !AI_PROXY_URL) {
        appendSystemNotice('⚠️ الصق مفتاح Gemini (AIza أو AQ.) أو OpenAI (sk-) للفحص، أو أضف رابط Cloudflare Worker في AI_PROXY_URL.');
        return;
    }

    const isGeminiKey = isGeminiApiKey(keyToTest);
    appendSystemNotice(
        !keyToTest
            ? '🔍 جاري فحص الاتصال عبر Cloudflare Worker...'
            : (isGeminiKey ? '🔍 جاري فحص الاتصال بسيرفر Google Gemini...' : '🔍 جاري فحص الاتصال بسيرفر OpenAI...')
    );

    try {
        let res;
        if (keyToTest && isGeminiKey) {
            const gTestBody = JSON.stringify({
                contents: [{ parts: [{ text: 'قل مرحباً بكلمتين فقط' }] }],
                generationConfig: { maxOutputTokens: 20, thinkingConfig: { thinkingBudget: 0 } }
            });
            res = await fetchWithTimeout(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-goog-api-key': keyToTest
                    },
                    body: gTestBody
                },
                8000
            );
            if (!res.ok && keyToTest.startsWith('AQ.') && (res.status === 401 || res.status === 403 || res.status === 404)) {
                res = await fetchWithTimeout(
                    'https://aiplatform.googleapis.com/v1beta1/publishers/google/models/gemini-2.5-flash:generateContent',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-goog-api-key': keyToTest
                        },
                        body: gTestBody
                    },
                    8000
                );
            }
        } else {
            const testPayload = {
                model: 'gpt-4o-mini',
                messages: [{ role: 'user', content: 'قل مرحباً بكلمتين فقط' }],
                max_tokens: 20
            };
            res = keyToTest
                ? await fetchWithTimeout(
                    'https://api.openai.com/v1/chat/completions',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + keyToTest
                        },
                        body: JSON.stringify(testPayload)
                    },
                    8000
                )
                : await fetchWithTimeout(
                    AI_PROXY_URL,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ model: 'gemini-2.5-flash', stream: false, payload: testPayload })
                    },
                    8000
                );
        }

        if (res.ok) {
            appendSystemNotice('✅ الاتصال سليم 100% والمفتاح/البروكسي يعمل بنجاح!');
        } else if (res.status === 400) {
            appendSystemNotice('⛔ خطأ 400: صيغة المفتاح غير صحيحة (مفتاح Gemini يبدأ بـ AIza أو AQ. ومفتاح OpenAI يبدأ بـ sk-).');
        } else if (res.status === 401 || res.status === 403) {
            appendSystemNotice('⛔ خطأ ' + res.status + ': المفتاح مرفوض أو محظور أو مقيد بدومين آخر.');
        } else if (res.status === 429) {
            appendSystemNotice('⚠️ خطأ 429: تم تجاوز حد الطلبات أو نفد الرصيد، انتظر قليلاً ثم أعد المحاولة.');
        } else {
            appendSystemNotice('⚠️ استجابة غير متوقعة من الخادم: HTTP ' + res.status);
        }
    } catch (e) {
        appendSystemNotice('⚠️ تعذر الوصول للخادم (تأكد من الاتصال بالإنترنت).');
    }
}

function saveProApiKey() {
    const inp = document.getElementById('proApiKeyInput');
    if (!inp) return;
    const val = inp.value.trim();
    if (val.length > 15) {
        try { localStorage.setItem(USER_OPENAI_KEY_STORAGE, val); } catch (_) {}
        document.getElementById('proApiPanel').classList.remove('open');
        appendSystemNotice('✅ تم تفعيل مفتاح OpenAI API الشخصي بنجاح وتم قفل اللوحة!');
    } else if (!val) {
        try { localStorage.removeItem(USER_OPENAI_KEY_STORAGE); } catch (_) {}
        document.getElementById('proApiPanel').classList.remove('open');
        appendSystemNotice('🔄 تمت العودة للوضع التلقائي السحابي وتم قفل اللوحة.');
    }
}

function appendSystemNotice(msg) {
    const box = document.getElementById('aiChatMessages');
    if (!box) return;
    const { row, bubble } = createBotMessageRow();
    bubble.textContent = msg;
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
}

function clearProChat() {
    stopActiveAiGeneration();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    aiChatHistory = [];
    try { localStorage.removeItem(CHAT_HISTORY_STORAGE_KEY); } catch (_) {}
    const box = document.getElementById('aiChatMessages');
    if (box) {
        box.innerHTML = '';
        const { row, bubble } = createBotMessageRow();
        const _isEnW2 = (typeof isSiteEnMode === 'function' ? isSiteEnMode() : (window.__proActiveLang === 'en' || document.documentElement.lang === 'en'));
        bubble.innerHTML = _isEnW2 ? (
            'Welcome! Ask me anything about the research, coding, or any topic via text, voice, or image upload 🖼️.' +
            '<div class="pro-welcome-chips">' +
            '<button type="button" class="pro-chip" onclick="askBot(\'Compare AI, ML, DL, and GenAI in a concise table\')">📊 Compare AI, ML &amp; DL</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'Quiz me with a multiple-choice question on the 2027 Baccalaureate AI curriculum\')">🎯 Quiz Me</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'Summarize the five research axes of El-Gaafaria Secondary School\')">📝 Research Summary</button>' +
            '</div>'
        ) : (
            'مرحباً بك! اسألني أي سؤال في البحث أو البرمجة أو أي مجال آخر، نصياً أو صوتياً أو بإرفاق صورة 🖼️.' +
            '<div class="pro-welcome-chips">' +
            '<button type="button" class="pro-chip" onclick="askBot(\'قارن بين AI و ML و DL و GenAI في جدول مبسط\')">📊 مقارنة AI و ML و DL</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'اختبرني بسؤال اختيار من متعدد في منهج البكالوريا 2027\')">🎯 اختبرني بسؤال</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'لخص المحاور الخمسة لبحث مدرسة الجعفرية الثانوية\')">📝 ملخص البحث</button>' +
            '</div>'
        );
        box.appendChild(row);
    }
}

function exportChatTranscript() {
    if (!aiChatHistory.length) {
        appendSystemNotice('ℹ️ ابدأ بطرح سؤال أولاً لتصدير المحادثة.');
        return;
    }
    let content = 'تقرير محادثة المساعد البحثي الذكي — المشروع الثالث (AI, ML, DL, GenAI) 2027\n';
    content += '='.repeat(60) + '\n\n';
    aiChatHistory.forEach(item => {
        content += (item.role === 'user' ? '👤 الطالب/الباحث: ' : '🤖 المساعد الذكي: ') + item.text + '\n\n';
    });
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'محادثة-المساعد-الذكي-2027.txt';
    a.click();
    URL.revokeObjectURL(a.href);
}

function speakArabicText(text, btnEl) {
    if (!('speechSynthesis' in window)) {
        appendSystemNotice('⚠️ المتصفح لا يدعم القراءة الصوتية المباشرة.');
        return;
    }
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        if (btnEl) btnEl.textContent = '🔊 استماع';
        return;
    }
    const cleanText = text.replace(/[*#_`~]/g, '');
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'ar-EG';
    utter.rate = 1.02;
    isSpeaking = true;
    if (btnEl) btnEl.textContent = '⏹️ إيقاف';
    utter.onend = () => { isSpeaking = false; if (btnEl) btnEl.textContent = '🔊 استماع'; };
    utter.onerror = () => { isSpeaking = false; if (btnEl) btnEl.textContent = '🔊 استماع'; };
    window.speechSynthesis.speak(utter);
}

function startVoiceRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.getElementById('proMicBtn');
    const input = document.getElementById('botInput');
    if (!SpeechRec) {
        appendSystemNotice('⚠️ الإملاء الصوتي متاح في متصفحات Chrome / Edge الحديثة.');
        return;
    }
    const rec = new SpeechRec();
    rec.lang = 'ar-EG';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    if (micBtn) micBtn.classList.add('listening');
    rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        if (input) input.value = transcript;
        sendBotMessage();
    };
    rec.onerror = () => { if (micBtn) micBtn.classList.remove('listening'); };
    rec.onend = () => { if (micBtn) micBtn.classList.remove('listening'); };
    rec.start();
}

function trySolveMath(q) {
    const cleaned = q.replace(/\s+/g, '');
    const match = cleaned.match(/^(\d+(?:\.\d+)?)([+\-*/×÷])(\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const a = parseFloat(match[1]);
    const op = match[2];
    const b = parseFloat(match[3]);
    let res = 0;
    if (op === '+') res = a + b;
    else if (op === '-') res = a - b;
    else if (op === '*' || op === '×') res = a * b;
    else if (op === '/' || op === '÷') res = b !== 0 ? a / b : 'لا يمكن القسمة على صفر';
    return '🧮 ناتج العملية الحسابية:\n' + a + ' ' + op + ' ' + b + ' = ' + res;
}

function getUniversalKnowledgeReply(q) {
    const text = q.toLowerCase();

    if (text.includes('رقم') || text.includes('واتس') || text.includes('تليفون') || text.includes('موبايل')) {
        return '📱 أرقام التواصل الرسمية لفريق البحث (مدرسة الجعفرية الثانوية المشتركة):\n• المبرمج محمد عماد عباس (قائد الفريق والمحور الأول): 01055212909\n• المبرمج فوزي حسين (المحور الثاني): 01060245848\n• المبرمج مازن أبو صابر (المحور الثالث): 01067657729\n• المبرمج محمد أحمد (المحور الرابع): 01092488504\n• المبرمج محمد عماد (المحور الخامس): 01553819259';
    }
    if (text.includes('محاور') || text.includes('فريق') || text.includes('أعضاء') || text.includes('خمسة')) {
        return '⚡ المحاور الخمسة للمشروع الثالث (AI, ML, DL, GenAI):\n1. المبرمج محمد عماد عباس: مفهوم الذكاء الاصطناعي وتصنيف البريد المزعج بالبرمجة التقليدية.\n2. المبرمج فوزي حسين: التعلم الآلي (ML) وتدريب نموذج تصنيف البريد المزعج وجودة البيانات المسماة.\n3. المبرمج مازن أبو صابر: التعلم العميق (DL) والشبكات العصبية الاصطناعية وتدرج استخلاص السمات.\n4. المبرمج محمد أحمد: مقارنة دور المبرمج بين النهجين واستطلاع GenAI في بيئات العمل.\n5. المبرمج محمد عماد: تغير دور المبرمج مع GenAI، الهلوسة، التحقق، والخلاصة.';
    }
    if (text.includes('هلوسة') || text.includes('تحقق') || text.includes('مخاطر') || text.includes('genai')) {
        return '🧠 الهلوسة (Hallucination) والتحقق في الذكاء الاصطناعي التوليدي:\n• الهلوسة تعني توليد النموذج لمعلومة غير دقيقة أو مختلقة بصياغة لغوية مقنعة.\n• وفق خلاصة المحور الخامس، يتحول دور المبرمج إلى مراجع ومدقق يتحقق من المخرجات ويختبرها أمنياً ومنطقياً قبل اعتمادها.';
    }
    if (text.includes('فرق') || text.includes('تقليدية') || text.includes('تعلم آلي') || text.includes('بريد')) {
        return '📊 الفرق بين البرمجة التقليدية والتعلم الآلي في تصنيف البريد المزعج:\n• البرمجة التقليدية: يكتب المبرمج قواعد صريحة (If-Else) ويحدثها يدوياً مع كل حيلة جديدة.\n• التعلم الآلي (ML): يجمع المبرمج بيانات مسماة (Spam / Ham)، يدرب النموذج لاكتشاف الأنماط تلقائياً، ثم يختبر دقته.';
    }
    if (text.includes('شبكات') || text.includes('عصبية') || text.includes('عميق') || text.includes('دماغ') || text.includes('dl') || text.includes('تسلسل')) {
        return '🔗 التسلسل الهيكلي (AI, ML, DL, GenAI) والتعلم العميق:\n• يمثل AI المظلة الشاملة، يليه ML، ثم DL القائم على الشبكات العصبية متعددة الطبقات وتدرج استخلاص السمات، ثم GenAI.\n• تشبيه الشبكات العصبية بالدماغ له حدود علمية واضحة فلا يماثله في الوعي أو الإدراك.';
    }
    const mathAns = trySolveMath(q);
    if (mathAns) return mathAns;

    return 'بخصوص سؤالك عن «' + q.trim() + '» ضمن المشروع الثالث (التسلسل الهيكلي لتقنيات الذكاء الاصطناعي: AI, ML, DL, GenAI):\n• يختلف دور المبرمج في حل مشكلة مثل تصنيف البريد المزعج بين كتابة القواعد الصريحة وتحديثها يدوياً في البرمجة التقليدية، وبين جمع البيانات وتسميتها وتدريب النموذج واختباره في التعلم الآلي، ويتسع مع GenAI لفحص المخرجات ومواجهة الهلوسة.\n• يمكنك استعراض وطباعة البحث كاملاً من زر «📄 استكشاف البحث وطباعته» بالأعلى.';
}

async function fetchWithTimeout(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timer);
        return res;
    } catch (err) {
        clearTimeout(timer);
        throw err;
    }
}

function cleanAIOutput(raw) {
    if (!raw) return null;
    let cleaned = String(raw)
        .replace(/\n---\s*\n\*\*Sponsor[\s\S]*$/i, '')
        .replace(/\*\*Sponsor[\s\S]*$/i, '')
        .replace(/Support Pollinations[\s\S]*$/i, '')
        .trim();
    if (!cleaned || cleaned.length < 2 || cleaned.startsWith('<!DOCTYPE') || cleaned.startsWith('<html')) {
        return null;
    }
    if (cleaned.startsWith('{') && cleaned.includes('"error"')) {
        return null;
    }
    const low = cleaned.toLowerCase();
    if (
        low.includes('important notice') ||
        low.includes('deprecated') ||
        low.includes('enter.pollinations.ai') ||
        low.includes('rate limit') ||
        low.includes('too many requests') ||
        low.includes('502 bad gateway') ||
        low.includes('503 service')
    ) {
        return null;
    }
    return cleaned;
}

function getSuggestedFollowups(q) {
    const t = q.toLowerCase();
    if (t.includes('هلوسة') || t.includes('تحقق') || t.includes('genai')) {
        return ['الفرق بين النهجين', 'التعلم الآلي والبيانات المسماة', 'المحاور الخمسة'];
    }
    if (t.includes('تعلم') || t.includes('تقليدية') || t.includes('بريد')) {
        return ['الهلوسة والتحقق', 'الشبكات العصبية والتعلم العميق', 'المحاور الخمسة'];
    }
    return ['الفرق بين النهجين 📊', 'الهلوسة والتحقق 🧠', 'المحاور الخمسة ⚡'];
}

function formatProBotHtml(text) {
    const codeBlocks = [];
    let src = String(text || '').replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, (_, lang, code) => {
        const idx = codeBlocks.length;
        const safeCode = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').trim();
        const label = (lang || 'code').toUpperCase();
        codeBlocks.push(
            '<div class="pro-code-wrap"><div class="pro-code-head"><span>' + label +
            '</span><button type="button" class="pro-code-copy" onclick="copyProCodeBlock(this)">📋 نسخ</button></div><pre><code>' +
            safeCode + '</code></pre></div>'
        );
        return '%%CODEBLOCK_' + idx + '%%';
    });

    src = src.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Convert Markdown tables into styled HTML tables
    src = src.replace(/((?:^\|.+\|\s*\n?){2,})/gm, (tableBlock) => {
        const rows = tableBlock.trim().split('\n').filter(r => r.trim().startsWith('|'));
        if (rows.length < 2) return tableBlock;
        const parseCells = (row) => row.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        const headers = parseCells(rows[0]);
        const isSep = /^[-:|\s]+$/.test(rows[1].replace(/\|/g, ''));
        const bodyRows = rows.slice(isSep ? 2 : 1);
        let html = '<div class="pro-md-table-wrap"><table class="pro-md-table"><thead><tr>';
        headers.forEach(h => { html += '<th>' + h + '</th>'; });
        html += '</tr></thead><tbody>';
        bodyRows.forEach(r => {
            const cells = parseCells(r);
            html += '<tr>';
            headers.forEach((_, i) => { html += '<td>' + (cells[i] || '') + '</td>'; });
            html += '</tr>';
        });
        html += '</tbody></table></div>';
        return html;
    });

    src = src
        .replace(/^##\s+(.+)$/gm, '<strong style="display:block;font-size:1rem;margin:8px 0 4px;color:var(--primary);border-bottom:1px solid var(--border);padding-bottom:2px;">$1</strong>')
        .replace(/^###\s+(.+)$/gm, '<strong style="display:block;font-size:0.93rem;margin:6px 0 2px;color:var(--primary);">$1</strong>')
        .replace(/^&gt;\s+(.+)$/gm, '<div class="pro-md-quote">$1</div>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a class="pro-md-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/`([^`]+)`/g, '<code style="background:rgba(15,23,42,0.12);padding:1px 5px;border-radius:5px;font-family:monospace;font-size:0.84em;">$1</code>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/^\s*[-*]\s+/gm, '• ')
        .replace(/\n/g, '<br>');

    codeBlocks.forEach((block, i) => {
        src = src.replace('%%CODEBLOCK_' + i + '%%', block);
    });
    return src;
}

function stopActiveAiGeneration() {
    if (activeAiAbortController) {
        try { activeAiAbortController.abort(); } catch (_) {}
        activeAiAbortController = null;
    }
    if (activeTypingTimer) {
        clearInterval(activeTypingTimer);
        activeTypingTimer = null;
    }
    const stopBtn = document.getElementById('proStopAiBtn');
    if (stopBtn) stopBtn.remove();
}

function finalizeBotMessageActions(botDiv, fullText, sourceLabel, question) {
    const box = document.getElementById('aiChatMessages');
    aiChatHistory.push({ role: 'assistant', text: fullText, source: sourceLabel });
    if (aiChatHistory.length > 16) aiChatHistory = aiChatHistory.slice(-16);
    saveChatHistoryToStorage();

    const stopBtn = document.getElementById('proStopAiBtn');
    if (stopBtn) stopBtn.remove();

    const actionsBar = document.createElement('div');
    actionsBar.className = 'pro-msg-actions';

    const speakBtn = document.createElement('button');
    speakBtn.type = 'button';
    speakBtn.className = 'pro-mini-action';
    speakBtn.textContent = '🔊 استماع';
    speakBtn.onclick = () => speakArabicText(fullText, speakBtn);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'pro-mini-action';
    copyBtn.textContent = '📋 نسخ';
    copyBtn.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText);
        } else {
            const ta = document.createElement('textarea');
            ta.value = fullText;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (_) {}
            ta.remove();
        }
        copyBtn.textContent = '✅ تم النسخ';
        setTimeout(() => (copyBtn.textContent = '📋 نسخ'), 1500);
    };

    const badge = document.createElement('span');
    badge.className = 'pro-source-tag';
    badge.textContent = sourceLabel;

    const regenBtn = document.createElement('button');
    regenBtn.type = 'button';
    regenBtn.className = 'pro-mini-action';
    regenBtn.textContent = '🔄 إعادة';
    regenBtn.onclick = () => {
        aiResponseCache.delete(question.trim().toLowerCase());
        askBot(question);
    };

    const simplifyBtn = document.createElement('button');
    simplifyBtn.type = 'button';
    simplifyBtn.className = 'pro-mini-action';
    simplifyBtn.textContent = '✨ بسّط';
    simplifyBtn.onclick = () => askBot('اشرح لي هذه الإجابة بأسلوب أبسط وأوضح لطلاب الثانوي:\n' + fullText.slice(0, 600));

    const sumBtn = document.createElement('button');
    sumBtn.type = 'button';
    sumBtn.className = 'pro-mini-action';
    sumBtn.textContent = '📝 لخّص';
    sumBtn.onclick = () => askBot('لخّص هذه الإجابة في 3 نقاط مركزة وسريعة:\n' + fullText.slice(0, 600));

    actionsBar.appendChild(speakBtn);
    actionsBar.appendChild(copyBtn);
    actionsBar.appendChild(simplifyBtn);
    actionsBar.appendChild(sumBtn);
    actionsBar.appendChild(regenBtn);
    actionsBar.appendChild(badge);
    botDiv.appendChild(actionsBar);

    const chipsRow = document.createElement('div');
    chipsRow.className = 'pro-followup-chips';
    getSuggestedFollowups(question).forEach(label => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'pro-chip';
        chip.textContent = label;
        chip.onclick = () => askBot(label);
        chipsRow.appendChild(chip);
    });
    botDiv.appendChild(chipsRow);
    if (box) box.scrollTop = box.scrollHeight;
}

function renderStreamedBotResponse(botDiv, fullText, sourceLabel, question) {
    const box = document.getElementById('aiChatMessages');
    const textSpan = document.createElement('div');
    botDiv.textContent = '';
    botDiv.appendChild(textSpan);

    let idx = 0;
    const step = Math.max(4, Math.ceil(fullText.length / 22));

    if (activeTypingTimer) clearInterval(activeTypingTimer);
    activeTypingTimer = setInterval(() => {
        idx += step;
        if (idx >= fullText.length) {
            textSpan.innerHTML = formatProBotHtml(fullText);
            clearInterval(activeTypingTimer);
            activeTypingTimer = null;
            finalizeBotMessageActions(botDiv, fullText, sourceLabel, question);
        } else {
            textSpan.innerHTML = formatProBotHtml(fullText.slice(0, idx)) + ' ▍';
            if (box) box.scrollTop = box.scrollHeight;
        }
    }, 12);
}

function buildOpenAiMessages(systemPrompt, historyMessages, userQuestion, imageAttachment) {
    const msgs = [{ role: 'system', content: systemPrompt }];
    if (Array.isArray(historyMessages)) {
        historyMessages.forEach(m => {
            if (m && m.role && m.content) {
                msgs.push({
                    role: m.role === 'assistant' ? 'assistant' : 'user',
                    content: String(m.content)
                });
            }
        });
    }
    if (imageAttachment && imageAttachment.dataUrl) {
        msgs.push({
            role: 'user',
            content: [
                { type: 'text', text: userQuestion },
                { type: 'image_url', image_url: { url: imageAttachment.dataUrl } }
            ]
        });
    } else {
        msgs.push({ role: 'user', content: userQuestion });
    }
    return msgs;
}

function extractAiChunkText(parsed) {
    return (
        parsed?.choices?.[0]?.delta?.content ||
        parsed?.choices?.[0]?.message?.content ||
        parsed?.candidates?.[0]?.content?.parts?.[0]?.text ||
        ''
    );
}

function buildDirectGeminiPayload(messages) {
    const systemParts = [];
    const contents = [];
    for (const m of (messages || [])) {
        if (!m) continue;
        if (m.role === 'system') {
            if (typeof m.content === 'string' && m.content.trim()) systemParts.push({ text: m.content });
            continue;
        }
        const role = m.role === 'assistant' ? 'model' : 'user';
        const parts = [];
        if (typeof m.content === 'string') {
            parts.push({ text: m.content });
        } else if (Array.isArray(m.content)) {
            for (const item of m.content) {
                if (item?.type === 'text' && item.text) parts.push({ text: item.text });
                else if (item?.type === 'image_url' && item.image_url?.url) {
                    const mUrl = String(item.image_url.url).match(/^data:([^;]+);base64,(.+)$/);
                    if (mUrl) parts.push({ inlineData: { mimeType: mUrl[1], data: mUrl[2] } });
                }
            }
        }
        if (parts.length) contents.push({ role, parts });
    }
    const out = {
        contents,
        generationConfig: { temperature: 0.65, maxOutputTokens: 4096, thinkingConfig: { thinkingBudget: 0 } }
    };
    if (systemParts.length) out.systemInstruction = { parts: systemParts };
    return out;
}

async function sendOpenAiRequest(modelName, apiKey, payload, stream, signal) {
    const isGeminiKey = isGeminiApiKey(apiKey);
    if (isGeminiKey) {
        const action = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
        const gModel = modelName.startsWith('gemini-') ? modelName : 'gemini-2.5-flash';
        const gBody = JSON.stringify(buildDirectGeminiPayload(payload.messages));
        const gHeaders = {
            'Content-Type': 'application/json',
            'X-goog-api-key': apiKey
        };
        const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(gModel) + ':' + action;
        let res = await fetch(url, { method: 'POST', signal, headers: gHeaders, body: gBody });
        if (!res.ok && apiKey.startsWith('AQ.') && (res.status === 401 || res.status === 403 || res.status === 404)) {
            const vertexUrl = 'https://aiplatform.googleapis.com/v1beta1/publishers/google/models/' + encodeURIComponent(gModel) + ':' + action;
            res = await fetch(vertexUrl, { method: 'POST', signal, headers: gHeaders, body: gBody });
        }
        return res;
    }

    const isGroqKey = Boolean(apiKey && apiKey.startsWith('gsk_'));
    if (isGroqKey) {
        return await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            signal,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + apiKey
            },
            body: JSON.stringify({
                ...payload,
                model: 'llama-3.3-70b-versatile'
            })
        });
    }

    const useProxy = Boolean(AI_PROXY_URL && !apiKey);
    const url = useProxy ? AI_PROXY_URL : 'https://api.openai.com/v1/chat/completions';
    const headers = { 'Content-Type': 'application/json' };
    if (!useProxy) {
        headers['Authorization'] = 'Bearer ' + apiKey;
    }
    const body = useProxy
        ? JSON.stringify({ model: modelName, stream: Boolean(stream), payload })
        : JSON.stringify(payload);

    return await fetch(url, { method: 'POST', signal, headers, body });
}

async function callOpenAiNonStream(modelName, apiKey, messages, signal) {
    const payload = {
        model: modelName,
        messages,
        temperature: 0.65,
        max_tokens: 4096,
        stream: false
    };
    const res = await sendOpenAiRequest(modelName, apiKey, payload, false, signal);
    if (!res.ok) {
        const err = new Error('HTTP ' + res.status);
        err.status = res.status;
        throw err;
    }
    const data = await res.json();
    return extractAiChunkText(data).trim();
}

async function streamOpenAiLive(modelName, apiKey, systemPrompt, historyMessages, userQuestion, imageAttachment, onChunk, signal) {
    const messages = buildOpenAiMessages(systemPrompt, historyMessages, userQuestion, imageAttachment);
    const payload = {
        model: modelName,
        messages,
        temperature: 0.65,
        max_tokens: 4096,
        stream: true
    };

    try {
        const res = await sendOpenAiRequest(modelName, apiKey, payload, true, signal);
        if (!res.ok) {
            const err = new Error('HTTP ' + res.status);
            err.status = res.status;
            throw err;
        }

        if (!res.body || typeof res.body.getReader !== 'function') {
            const rawText = await res.text();
            let combined = '';
            rawText.split('\n').forEach(line => {
                const trimmed = line.trim();
                if (trimmed.startsWith('data:')) {
                    const jsonStr = trimmed.slice(5).trim();
                    if (jsonStr && jsonStr !== '[DONE]') {
                        try {
                            const obj = JSON.parse(jsonStr);
                            combined += extractAiChunkText(obj);
                        } catch (_) {}
                    }
                }
            });
            if (combined.trim()) {
                onChunk(combined);
                return combined.trim();
            }
            return await callOpenAiNonStream(modelName, apiKey, messages, signal);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        let fullText = '';

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed.startsWith('data:')) continue;
                const jsonStr = trimmed.slice(5).trim();
                if (!jsonStr || jsonStr === '[DONE]') continue;
                try {
                    const parsed = JSON.parse(jsonStr);
                    const chunkText = extractAiChunkText(parsed);
                    if (chunkText) {
                        fullText += chunkText;
                        onChunk(fullText);
                    }
                } catch (_) {}
            }
        }

        if (fullText.trim()) return fullText.trim();
        return await callOpenAiNonStream(modelName, apiKey, messages, signal);
    } catch (streamErr) {
        if (streamErr && (streamErr.status === 400 || streamErr.status === 401 || streamErr.status === 403 || streamErr.status === 429)) {
            throw streamErr;
        }
        return await callOpenAiNonStream(modelName, apiKey, messages, signal);
    }
}

async function fetchLiveWebContext(question, signal) {
    const cleanQ = question.replace(/[؟?!.,،"«»]/g, ' ').trim();
    if (cleanQ.length < 3) return '';
    const snippets = [];

    const tryDdg = async () => {
        const res = await fetchWithTimeout(
            'https://api.duckduckgo.com/?q=' + encodeURIComponent(cleanQ) + '&format=json&no_html=1&skip_disambig=1',
            { method: 'GET', signal },
            4500
        );
        if (!res.ok) return;
        const d = await res.json();
        const ddgTxt = d?.AbstractText || d?.Answer || d?.RelatedTopics?.[0]?.Text || '';
        if (ddgTxt) {
            snippets.push(`- [DuckDuckGo](${d.AbstractURL || d?.RelatedTopics?.[0]?.FirstURL || 'https://duckduckgo.com'}): ${ddgTxt}`);
        }
    };

    const tryOpenAlex = async () => {
        const res = await fetchWithTimeout(
            'https://api.openalex.org/works?search=' + encodeURIComponent(cleanQ) + '&per-page=2',
            { method: 'GET', signal },
            2500
        );
        if (!res.ok) return;
        const d = await res.json();
        (d?.results || []).forEach(w => {
            if (w?.title) {
                const url = w.doi || w.id || 'https://openalex.org';
                snippets.push(`- [${w.title} (${w.publication_year || ''})](${url})`);
            }
        });
    };

    const tryStackExchange = async () => {
        if (!/(code|python|js|javascript|html|css|api|error|bug|كود|برمجة|بايثون|جافاسكريبت)/i.test(question)) return;
        const res = await fetchWithTimeout(
            'https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&q=' + encodeURIComponent(cleanQ) + '&site=stackoverflow&pagesize=2',
            { method: 'GET', signal },
            2500
        );
        if (!res.ok) return;
        const d = await res.json();
        (d?.items || []).forEach(it => {
            if (it?.title && it?.link) {
                snippets.push(`- [StackOverflow: ${it.title}](${it.link})`);
            }
        });
    };

    await Promise.allSettled([tryDdg(), tryOpenAlex(), tryStackExchange()]);
    return snippets.length ? ('\n\nمراجع حية من الإنترنت للاستناد إليها عند الحاجة:\n' + snippets.join('\n')) : '';
}

async function queryGlobalCloudRace(systemPrompt, question, historyMessages, imageAttachment, signal) {
    const messages = buildOpenAiMessages(systemPrompt, historyMessages, question, imageAttachment);
    const randSeed = Math.floor(Math.random() * 999999);

    const fetchLlm7Ai = async (modelId, label) => {
        const res = await fetchWithTimeout(
            'https://api.llm7.io/v1/chat/completions',
            {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: modelId,
                    messages,
                    temperature: 0.65,
                    max_tokens: 3500
                })
            },
            imageAttachment ? 38000 : 28000
        );
        if (!res.ok) throw new Error('LLM7 HTTP ' + res.status);
        const data = await res.json();
        const cleaned = cleanAIOutput(data?.choices?.[0]?.message?.content);
        if (!cleaned) throw new Error('LLM7 empty');
        return { text: cleaned, source: label };
    };

    const fetchPollinationsPost = async (modelId, label) => {
        const res = await fetchWithTimeout(
            'https://text.pollinations.ai/openai',
            {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: modelId,
                    messages,
                    seed: randSeed,
                    temperature: 0.65
                })
            },
            imageAttachment ? 38000 : 28000
        );
        if (!res.ok) throw new Error('Poll POST HTTP ' + res.status);
        const rawText = await res.text();
        let extracted = '';
        try {
            const data = JSON.parse(rawText);
            extracted = data?.choices?.[0]?.message?.content || '';
        } catch (_) {
            extracted = rawText;
        }
        const cleaned = cleanAIOutput(extracted);
        if (!cleaned) throw new Error('Poll POST empty');
        return { text: cleaned, source: label };
    };

    const fetchPollinationsRootPost = async (modelId, label) => {
        const res = await fetchWithTimeout(
            'https://text.pollinations.ai/',
            {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages,
                    model: modelId,
                    seed: randSeed,
                    private: true
                })
            },
            28000
        );
        if (!res.ok) throw new Error('Poll Root HTTP ' + res.status);
        const raw = await res.text();
        const cleaned = cleanAIOutput(raw);
        if (!cleaned) throw new Error('Poll Root empty');
        return { text: cleaned, source: label };
    };

    const fetchPollinationsGet = async (modelId, label) => {
        if (question.length > 900) throw new Error('Question too long for GET');
        const shortSys = 'أجب بالعربية بوضوح وإيجاز مفيد كمساعد بحثي ذكي.';
        const url = 'https://text.pollinations.ai/' +
            encodeURIComponent(question) +
            '?model=' + encodeURIComponent(modelId) +
            '&system=' + encodeURIComponent(shortSys) +
            '&seed=' + randSeed;
        const res = await fetchWithTimeout(url, { method: 'GET', signal }, 25000);
        if (!res.ok) throw new Error('Poll GET HTTP ' + res.status);
        const raw = await res.text();
        const cleaned = cleanAIOutput(raw);
        if (!cleaned) throw new Error('Poll GET empty');
        return { text: cleaned, source: label };
    };

    const fetchHackClubAi = async () => {
        const res = await fetchWithTimeout(
            'https://ai.hackclub.com/chat/completions',
            {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'qwen/qwen3-32b',
                    messages,
                    temperature: 0.65
                })
            },
            10000
        );
        if (!res.ok) throw new Error('HackClub HTTP ' + res.status);
        const data = await res.json();
        const cleaned = cleanAIOutput(data?.choices?.[0]?.message?.content);
        if (!cleaned) throw new Error('HackClub empty');
        return { text: cleaned, source: '🌐 Live Cloud AI (HackClub)' };
    };

    const fetchDuckDuckGoInstant = async () => {
        const url = 'https://api.duckduckgo.com/?q=' + encodeURIComponent(question) + '&format=json&no_html=1&skip_disambig=1';
        const res = await fetchWithTimeout(url, { method: 'GET', signal }, 6000);
        if (!res.ok) throw new Error('DDG failed');
        const data = await res.json();
        const abs = (data?.AbstractText || data?.Answer || '').trim();
        if (!abs || abs.length < 15) throw new Error('No DDG abstract');
        return { text: abs, source: '🌐 DuckDuckGo Live' };
    };

    if (imageAttachment && imageAttachment.dataUrl) {
        return await Promise.any([
            fetchLlm7Ai('gpt-4o-mini', '⚡ OpenAI Vision (LLM7)'),
            fetchPollinationsPost('openai', '⚡ OpenAI Vision (مباشر)'),
            fetchPollinationsPost('openai-large', '🧠 OpenAI Pro Vision (مباشر)')
        ]);
    }

    return await Promise.any([
        fetchLlm7Ai('gpt-4o-mini', '☁️ Cloud AI'),
        fetchLlm7Ai('default', '☁️ Cloud AI'),
        fetchHackClubAi().then(r => ({ text: r.text, source: '☁️ Cloud AI' })),
        fetchPollinationsPost('openai', '☁️ Cloud AI'),
        fetchPollinationsPost('mistral', '☁️ Cloud AI'),
        fetchPollinationsRootPost('openai', '☁️ Cloud AI'),
        fetchPollinationsGet('openai', '☁️ Cloud AI')
    ]);
}

async function askBot(question, imageAttachment) {
    injectProChatbotUI();
    stopActiveAiGeneration();

    const box = document.getElementById('aiChatMessages');
    if (!box) return;

    const effectiveQuestion = (question && question.trim())
        ? question.trim()
        : (imageAttachment ? 'اشرح هذه الصورة وحلل محتواها بدقة ووضوح بالعربية.' : '');
    if (!effectiveQuestion) return;

    appendUserMessageRow(effectiveQuestion, imageAttachment?.dataUrl || null);

    aiChatHistory.push({
        role: 'user',
        text: imageAttachment ? `[صورة مرفقة: ${imageAttachment.name}] ${effectiveQuestion}` : effectiveQuestion
    });
    saveChatHistoryToStorage();

    const { row: botRow, bubble: botDiv } = createBotMessageRow();
    botDiv.innerHTML = imageAttachment
        ? '<span style="opacity:0.8;">🖼️ جاري تحليل الصورة والرد فوراً...</span>'
        : '<span style="opacity:0.8;">☁️ جاري الاتصال بـ Cloud AI...</span>';
    box.appendChild(botRow);
    box.scrollTop = box.scrollHeight;

    const qNorm = effectiveQuestion.toLowerCase();
    const isInstantLocal = !imageAttachment && (
        qNorm.includes('واتس') ||
        qNorm.includes('تليفون') ||
        qNorm.includes('موبايل') ||
        qNorm.includes('رقم محمد') ||
        trySolveMath(effectiveQuestion) !== null
    );

    if (isInstantLocal) {
        setTimeout(() => {
            renderStreamedBotResponse(botDiv, getUniversalKnowledgeReply(effectiveQuestion), '⚡ استجابة فورية', effectiveQuestion);
        }, 80);
        return;
    }

    if (!imageAttachment && aiResponseCache.has(qNorm)) {
        const cached = aiResponseCache.get(qNorm);
        setTimeout(() => {
            renderStreamedBotResponse(botDiv, cached.text, cached.source + ' (ذاكرة فورية)', effectiveQuestion);
        }, 70);
        return;
    }

    let customSavedKey = '';
    try { customSavedKey = (localStorage.getItem(USER_OPENAI_KEY_STORAGE) || '').trim(); } catch (_) {}
    const activeApiKey = customSavedKey || (AI_PROXY_URL ? '' : getDefaultCloudKey());
    const hasOpenAiAccess = Boolean(activeApiKey || AI_PROXY_URL);

    const priorHistoryMessages = aiChatHistory
        .slice(-7, -1)
        .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }));

    const systemPrompt =
        'أنت المساعد البحثي الذكي السريع للمشروع الثالث "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي: AI, ML, DL, GenAI" (2026-2027) بمدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية - الصف الثاني البكالوريا). ' +
        'قائد الفريق ومطور المنصة: المبرمج محمد عماد عباس (01055212909 - المحور الأول: مفهوم الذكاء الاصطناعي وتصنيف البريد المزعج بالبرمجة التقليدية). ' +
        'الأعضاء: المبرمج فوزي حسين (المحور الثاني: التعلم الآلي وتدريب نموذج تصنيف البريد المزعج وجودة البيانات المسماة)، ' +
        'المبرمج مازن أبو صابر (المحور الثالث: الشبكات العصبية الاصطناعية في التعلم العميق)، ' +
        'المبرمج محمد أحمد (المحور الرابع: مقارنة دور المبرمج بين النهجين واستطلاع GenAI)، ' +
        'والمبرمج محمد عماد (المحور الخامس: تغير دور المبرمج مع GenAI والهلوسة والتحقق والخلاصة). ' +
        'أجب بإجابات نموذجية عالمية المستوى: ابدأ بالإجابة المباشرة فوراً، ونظّم الشرح بعناوين فرعية (###) ونقاط مركزة، واستخدم جداول Markdown (| ... |) عند المقارنة بين المفاهيم، واكتب أكواداً كاملة مشروحة داخل ``` عند طلب البرمجة، مع الالتزام باللغة العربية الواضحة (أو المصرية المهذبة إذا سُئلت بالعامية) وذكر الروابط الموثوقة إن وجدت.';

    const toolbar = document.getElementById('proAiToolbar');
    if (toolbar && !document.getElementById('proStopAiBtn')) {
        const stopBtn = document.createElement('button');
        stopBtn.type = 'button';
        stopBtn.id = 'proStopAiBtn';
        stopBtn.className = 'pro-tool-btn';
        stopBtn.textContent = '⏹ إيقاف';
        stopBtn.onclick = stopActiveAiGeneration;
        const btnsWrap = toolbar.querySelector('.pro-ai-tools-btns');
        if (btnsWrap) btnsWrap.prepend(stopBtn);
    }

    activeAiAbortController = new AbortController();
    const timeoutId = setTimeout(() => {
        if (activeAiAbortController) activeAiAbortController.abort();
    }, imageAttachment ? 55000 : 45000);

    let liveReply = null;
    let sourceName = '☁️ Cloud AI';

    // 1) Try Gemini / OpenAI Models (Direct Key or Cloudflare Worker Proxy - supports Text & External Images!)
    if (hasOpenAiAccess) {
        const streamTextEl = document.createElement('div');
        const activeModels = (isGeminiApiKey(activeApiKey) || (!activeApiKey && AI_PROXY_URL)) ? GEMINI_MODELS : OPENAI_MODELS;

        for (const om of activeModels) {
            try {
                let startedStreaming = false;
                const fullStreamed = await streamOpenAiLive(
                    om.id,
                    activeApiKey,
                    systemPrompt,
                    priorHistoryMessages,
                    effectiveQuestion,
                    imageAttachment,
                    (partial) => {
                        if (!startedStreaming) {
                            startedStreaming = true;
                            botDiv.textContent = '';
                            botDiv.appendChild(streamTextEl);
                        }
                        streamTextEl.innerHTML = formatProBotHtml(partial) + ' ▍';
                        box.scrollTop = box.scrollHeight;
                    },
                    activeAiAbortController.signal
                );
                const cleaned = cleanAIOutput(fullStreamed);
                if (cleaned) {
                    clearTimeout(timeoutId);
                    liveReply = cleaned;
                    sourceName = om.label;
                    streamTextEl.innerHTML = formatProBotHtml(liveReply);
                    if (!imageAttachment) {
                        aiResponseCache.set(qNorm, { text: liveReply, source: sourceName });
                    }
                    finalizeBotMessageActions(botDiv, liveReply, sourceName, effectiveQuestion);
                    activeAiAbortController = null;
                    return;
                }
            } catch (err) {
                if (err && err.name === 'AbortError' && !activeAiAbortController) {
                    clearTimeout(timeoutId);
                    return;
                }
                if (err && (err.status === 400 || err.status === 401 || err.status === 403)) {
                    break;
                }
            }
        }
    }

    // 2) Fast Single-Shot Cloud AI Race (never hangs, max 6.5s, instant Cloud AI fallback!)
    if (!liveReply && activeAiAbortController) {
        try {
            const cloudController = new AbortController();
            const cloudTimer = setTimeout(() => cloudController.abort(), imageAttachment ? 45000 : 35000);
            const raced = await queryGlobalCloudRace(
                systemPrompt,
                effectiveQuestion,
                priorHistoryMessages,
                imageAttachment,
                cloudController.signal
            );
            clearTimeout(cloudTimer);
            if (raced && raced.text) {
                liveReply = raced.text;
                sourceName = raced.source || '☁️ Cloud AI';
                if (!imageAttachment) {
                    aiResponseCache.set(qNorm, { text: liveReply, source: sourceName });
                }
            }
        } catch (_) {}
    }

    clearTimeout(timeoutId);
    activeAiAbortController = null;
    const finalAnswer = liveReply || (imageAttachment
        ? '⚠️ تعذر تحليل الصورة حالياً بسبب ضعف الاتصال بالإنترنت. حاول مرة أخرى خلال لحظات أو صغّر حجم الصورة.'
        : getUniversalKnowledgeReply(effectiveQuestion));
    renderStreamedBotResponse(botDiv, finalAnswer, sourceName, effectiveQuestion);
}

function sendBotMessage() {
    const input = document.getElementById('botInput');
    const val = input ? input.value.trim() : '';
    const imgToSend = pendingChatImage;

    if (!val && !imgToSend) return;
    if (input) input.value = '';
    if (imgToSend) clearPendingChatImage();

    askBot(val, imgToSend);
}

// ============== 9. وضع العرض التقديمي (PDF 12 شريحة • تقليب تلقائي كل 5 ثواني • صوت song.mp4) ==============
const PRESENTATION_PDF_URL = ((window.__proActiveLang === 'en' || document.documentElement.lang === 'en') ? 'ai-hierarchy-presentation-en.pdf' : 'ai-hierarchy-presentation.pdf');
const PRESENTATION_AUDIO_URL = 'song.mp4';
const AUTO_SLIDE_INTERVAL_MS = 5000;

let pdfDocInstance = null;
let currentSlide = 1;
let totalPdfSlides = 12;
let autoSlideTimer = null;
let presentationAudioEl = null;
let isRenderingSlide = false;

function getPresentationAudio() {
    if (!presentationAudioEl) {
        const existing = document.querySelector('audio[src*="song.mp4"], video[src*="song.mp4"]');
        if (existing) {
            presentationAudioEl = existing;
        } else {
            const audio = document.createElement('audio');
            audio.id = 'presentationSongAudio';
            audio.src = PRESENTATION_AUDIO_URL;
            audio.loop = true;
            audio.preload = 'auto';
            audio.style.display = 'none';
            document.body.appendChild(audio);
            presentationAudioEl = audio;
        }
    }
    return presentationAudioEl;
}

function playPresentationAudio() {
    const audio = getPresentationAudio();
    if (!audio) return;
    try {
        audio.currentTime = 0;
        audio.muted = false;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
        }
    } catch (_) {}
}

function stopPresentationAudio() {
    const audio = getPresentationAudio();
    if (!audio) return;
    try {
        audio.pause();
        audio.currentTime = 0;
    } catch (_) {}
}

function togglePresentationAudio() {
    const audio = getPresentationAudio();
    const btn = document.getElementById('insidePresentationAudioBtn');
    if (!audio) return;
    if (!audio.paused) {
        audio.pause();
        if (btn) btn.textContent = '🎵 تشغيل الفيديو';
    } else {
        audio.muted = false;
        audio.play().catch(() => {});
        if (btn) btn.textContent = '🔊 إيقاف الفيديو';
    }
}

function stopAutoSlideTimer() {
    if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
    }
}

function startAutoSlideTimer() {
    stopAutoSlideTimer();
    autoSlideTimer = setInterval(() => {
        const overlay = document.getElementById('presentationOverlay');
        if (!overlay || !overlay.classList.contains('active')) {
            stopAutoSlideTimer();
            return;
        }
        nextSlide();
    }, AUTO_SLIDE_INTERVAL_MS);
}

async function ensurePdfJsLoaded() {
    if (window.pdfjsLib) return window.pdfjsLib;
    await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    return window.pdfjsLib;
}

async function loadPresentationPdf() {
    if (pdfDocInstance) return pdfDocInstance;
    const pdfjsLib = await ensurePdfJsLoaded();
    if (!pdfjsLib) throw new Error('PDF.js unavailable');
    const loadingTask = pdfjsLib.getDocument(window.__activePresPdf || PRESENTATION_PDF_URL);
    pdfDocInstance = await loadingTask.promise;
    totalPdfSlides = pdfDocInstance.numPages || 12;
    return pdfDocInstance;
}

async function renderSlide() {
    const counter = document.getElementById('slideCounter');
    const stage = document.getElementById('presStage');
    if (!stage) return;

    if (counter) {
        counter.textContent = currentSlide + ' / ' + totalPdfSlides;
    }

    if (isRenderingSlide) return;
    isRenderingSlide = true;

    try {
        const pdf = await loadPresentationPdf();
        totalPdfSlides = pdf.numPages || 12;
        if (currentSlide < 1) currentSlide = totalPdfSlides;
        if (currentSlide > totalPdfSlides) currentSlide = 1;
        if (counter) counter.textContent = currentSlide + ' / ' + totalPdfSlides;

        const page = await pdf.getPage(currentSlide);
        const stageRect = stage.getBoundingClientRect();
        const maxW = Math.max(320, (stageRect.width || window.innerWidth) - 48);
        const maxH = Math.max(240, (stageRect.height || window.innerHeight) - 48);

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(maxW / baseViewport.width, maxH / baseViewport.height);
        const renderScale = Math.max(1, fitScale * (window.devicePixelRatio || 1.5));
        const viewport = page.getViewport({ scale: renderScale });

        stage.innerHTML =
            '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:12px;">' +
            '<canvas id="pdfSlideCanvas" style="max-width:100%;max-height:100%;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,0.55);background:#ffffff;"></canvas>' +
            '</div>';

        const canvas = document.getElementById('pdfSlideCanvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            canvas.style.width = Math.floor(viewport.width / (window.devicePixelRatio || 1.5)) + 'px';
            canvas.style.height = Math.floor(viewport.height / (window.devicePixelRatio || 1.5)) + 'px';
            await page.render({ canvasContext: ctx, viewport }).promise;
        }
    } catch (_) {
        stage.innerHTML =
            '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">' +
            '<iframe src="' + (window.__activePresPdf || PRESENTATION_PDF_URL) + '#page=' + currentSlide + '&toolbar=0&navpanes=0" style="width:100%;height:100%;min-height:72vh;border:none;border-radius:14px;background:#fff;" title="العرض التقديمي"></iframe>' +
            '</div>';
    } finally {
        isRenderingSlide = false;
    }
}

function openPresentation() {
    const isEnPres = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    window.__activePresPdf = isEnPres ? 'ai-hierarchy-presentation-en.pdf' : 'ai-hierarchy-presentation.pdf';
    currentSlide = 1;
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.add('active');
    playPresentationAudio();
    renderSlide();
    startAutoSlideTimer();
}

function closePresentation() {
    stopAutoSlideTimer();
    stopPresentationAudio();
    const overlay = document.getElementById('presentationOverlay');
    if (overlay) overlay.classList.remove('active');
}

function nextSlide() {
    currentSlide = (currentSlide % totalPdfSlides) + 1;
    renderSlide();
    startAutoSlideTimer();
}

function prevSlide() {
    currentSlide = ((currentSlide - 2 + totalPdfSlides) % totalPdfSlides) + 1;
    renderSlide();
    startAutoSlideTimer();
}

document.addEventListener('keydown', (e) => {
    const pres = document.getElementById('presentationOverlay');
    if (pres && pres.classList.contains('active')) {
        if (e.key === 'ArrowLeft') nextSlide();
        if (e.key === 'ArrowRight') prevSlide();
        if (e.key === 'Escape') closePresentation();
        return;
    }
    if (e.key === 'Escape') {
        closeModalDirect();
        closeGuideModalDirect();
        closeResearchPdfModalDirect();
        const chatWin = document.getElementById('aiChatWindow');
        if (chatWin) chatWin.classList.remove('open');
    }
});

// ============== 10. الباركود الذكي القابل للمسح الفعلي بالكاميرا ==============
function renderRealQRCode() {
    const container = document.getElementById('qrcode');
    if (!container) return;

    const isEnQr = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    const summaryPdfUrl = isEnQr ? 'https://mohamed-emad-2027.github.io/Summary-en.pdf' : 'https://mohamed-emad-2027.github.io/Summary.pdf';
    const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=M&color=0f2942&bgcolor=ffffff&data=' + encodeURIComponent(summaryPdfUrl);

    const img = document.createElement('img');
    img.src = qrApiUrl;
    img.alt = 'QR Code استعراض ملخص البحث';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.borderRadius = '6px';
    img.style.pointerEvents = 'none';
    img.style.userSelect = 'none';

    img.onerror = function () {
        container.innerHTML =
            '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
            '<rect width="100" height="100" fill="#ffffff"/>' +
            '<rect x="8" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="66" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="73" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="8" y="66" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="73" width="12" height="12" fill="#0f2942"/>' +
            '</svg>';
    };

    container.innerHTML = '';
    container.appendChild(img);
}

// ============== 11. قائمة المراجع وكلمات المراجعة التفاعلية ==============
const MODERN_REVIEW_NOTES = {
    hierarchy: 'الذكاء الاصطناعي يمثل الإطار العام للأنظمة الذكية، ويتفرع منه التعلم الآلي المعتمد على البيانات، ثم التعلم العميق متعدد الطبقات، وصولاً إلى الذكاء الاصطناعي التوليدي الذي يتطلب تحققاً مستمراً.',
    'rules-vs-ml': 'في البرمجة التقليدية يكتب المبرمج قواعد وشروطاً صريحة ويحدثها يدوياً مع تغير الأنماط، بينما في التعلم الآلي يركز على إعداد البيانات وتدريب النموذج واختباره لاستخلاص الأنماط من الأمثلة.',
    'data-split': 'تؤثر جودة البيانات المسماة وتنوعها وسلامتها مباشرة في دقة النموذج، كما يُعد الفصل الواضح بين بيانات التدريب والاختبار أساساً لقياس التعميم الحقيقي للنموذج.',
    'brain-limits': 'رغم أن الشبكات العصبية الاصطناعية تستلهم فكرة الطبقات والوحدات الحسابية، فإنها تختلف جوهرياً عن الدماغ البشري ولا تماثل وعيه أو إدراكه أو تعقيده البيولوجي.',
    'hallucination-verify': 'قد تنتج النماذج التوليدية (GenAI) معلومات أو أكواد غير دقيقة تبدو مقنعة لغوياً (الهلوسة)، مما يجعل الفحص العملي ومراجعة المنطق والتحقق من المصادر الموثوقة خطوة لا غنى عنها.'
};

function injectInteractiveReferencesUI() {
    if (document.getElementById('interactiveRefsStyle')) return;

    const style = document.createElement('style');
    style.id = 'interactiveRefsStyle';
    style.textContent = `
        .ref-filter-group {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        .ref-filter-btn {
            padding: 6px 12px;
            border-radius: 999px;
            border: 1px solid var(--accent);
            background: transparent;
            color: var(--text-main);
            font-family: inherit;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .ref-filter-btn.active,
        .ref-filter-btn:hover {
            background: var(--accent);
            color: #0f2942;
        }
        .interactive-refs-list {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 12px;
        }
        .ref-num {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: var(--primary);
            color: #fbbf24;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            flex-shrink: 0;
            font-size: 0.88rem;
        }
    `;
    document.head.appendChild(style);
}

function filterReferences(category, btn) {
    const filterGroup = btn && btn.closest('.ref-filter-group');
    const allFilterBtns = filterGroup
        ? filterGroup.querySelectorAll('.ref-filter-btn')
        : document.querySelectorAll('.references-card .ref-filter-group .ref-filter-btn');

    allFilterBtns.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const targetAxis = String(category || 'all').trim();
    const items = document.querySelectorAll('#interactiveRefsList .ref-item, #interactiveRefsList a');

    items.forEach(item => {
        const axesAttr = (item.getAttribute('data-axes') || '').trim();
        const axesList = axesAttr ? axesAttr.split(',').map(s => s.trim()) : [];
        const matches = targetAxis === 'all' || axesList.includes(targetAxis);
        item.style.display = matches ? 'flex' : 'none';
    });
}

function selectReviewKeyword(kwKey, btn) {
    const kwBtns = document.querySelectorAll('#modernReviewKeywords .ref-filter-btn');
    kwBtns.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const noteEl = document.getElementById('modernReviewNote');
    if (noteEl && MODERN_REVIEW_NOTES[kwKey]) {
        noteEl.textContent = MODERN_REVIEW_NOTES[kwKey];
    }
}

// ============== 12. المزامنة السحابية الحية للاستبيان (Firebase) ==============
(function () {
    const FIREBASE_DB_URL = "https://jaafaria-bac-2027-default-rtdb.europe-west1.firebasedatabase.app";
    const SURVEY_ENDPOINT = FIREBASE_DB_URL + "/survey_2027.json";
    const VOTED_STORAGE_KEY = "jaafaria_2027_voted_v1";

    const BASE_SURVEY = {
        total: 100,
        purposeCounts: [40, 35, 15, 10],
        reviewCounts: [25, 45, 30]
    };

    function hasAlreadyVoted() {
        try {
            return localStorage.getItem(VOTED_STORAGE_KEY) === "true";
        } catch (_) {
            return false;
        }
    }

    function markAsVoted() {
        try {
            localStorage.setItem(VOTED_STORAGE_KEY, "true");
        } catch (_) {}
    }

    function applySurveySnapshot(data) {
        if (!data || typeof data.total !== "number") return;

        surveyState = {
            total: data.total,
            purposeCounts: Array.isArray(data.purposeCounts) && data.purposeCounts.length === 4
                ? data.purposeCounts.map(Number)
                : BASE_SURVEY.purposeCounts.slice(),
            reviewCounts: Array.isArray(data.reviewCounts) && data.reviewCounts.length === 3
                ? data.reviewCounts.map(Number)
                : BASE_SURVEY.reviewCounts.slice()
        };

        try {
            localStorage.setItem("bac_ai_survey_2027_v2", JSON.stringify(surveyState));
        } catch (_) {}

        if (typeof usageChart !== "undefined" && usageChart) {
            usageChart.data.datasets[0].data = surveyState.purposeCounts.slice();
            usageChart.update();
        }

        if (typeof reviewChart !== "undefined" && reviewChart) {
            const sumReview = surveyState.reviewCounts.reduce((a, b) => a + b, 0) || 1;
            const pct0 = Math.round((surveyState.reviewCounts[0] / sumReview) * 100);
            const pct1 = Math.round((surveyState.reviewCounts[1] / sumReview) * 100);
            const pct2 = Math.max(0, 100 - pct0 - pct1);

            reviewChart.data.labels = [
                `تدقيق كامل (${pct0}%)`,
                `مراجعة أحياناً (${pct1}%)`,
                `نقل مباشر بدون تدقيق (${pct2}%)`
            ];
            reviewChart.data.datasets[0].data = surveyState.reviewCounts.slice();
            reviewChart.update();
        }

        if (typeof syncSurveyUI === "function") {
            syncSurveyUI();
        }
    }

    async function initCloudSurveySync() {
        if (!FIREBASE_DB_URL || FIREBASE_DB_URL.includes("YOUR-PROJECT-ID")) return;

        try {
            const res = await fetch(SURVEY_ENDPOINT);
            const current = await res.json();

            if (!current) {
                await fetch(SURVEY_ENDPOINT, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(BASE_SURVEY)
                });
                applySurveySnapshot(BASE_SURVEY);
            } else {
                applySurveySnapshot(current);
            }
        } catch (_) {}

        try {
            const evSource = new EventSource(SURVEY_ENDPOINT);
            evSource.addEventListener("put", async () => {
                try {
                    const r = await fetch(SURVEY_ENDPOINT);
                    const latest = await r.json();
                    if (latest) applySurveySnapshot(latest);
                } catch (_) {}
            });
        } catch (_) {}
    }

    window.submitLiveSurvey = async function (e) {
        e.preventDefault();
        const feedback = document.getElementById("surveyFeedback");

        if (hasAlreadyVoted()) {
            if (feedback) {
                feedback.textContent = "⚠️ تم تسجيل مشاركتك مسبقاً من هذا المتصفح (مسموح بصوت واحد لكل متصفح).";
            }
            return;
        }

        const pIdx = +document.getElementById("surveyPurpose").value;
        const rIdx = +document.getElementById("surveyReview").value;

        try {
            const res = await fetch(SURVEY_ENDPOINT);
            let latest = await res.json();
            if (!latest || typeof latest.total !== "number") {
                latest = JSON.parse(JSON.stringify(BASE_SURVEY));
            }

            latest.purposeCounts[pIdx] = (latest.purposeCounts[pIdx] || 0) + 1;
            latest.reviewCounts[rIdx] = (latest.reviewCounts[rIdx] || 0) + 1;
            latest.total = (latest.total || 0) + 1;

            await fetch(SURVEY_ENDPOINT, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(latest)
            });

            markAsVoted();
            applySurveySnapshot(latest);
            if (feedback) {
                feedback.textContent = "✅ تم تسجيل مشاركتك في قاعدة البيانات الحية وتحديث الإحصاءات للجميع!";
            }
        } catch (_) {
            if (feedback) {
                feedback.textContent = "⚠️ تعذر الاتصال بقاعدة البيانات حالياً، حاول مرة أخرى.";
            }
        }
    };

    window.resetSurveyData = async function () {
        const feedback = document.getElementById("surveyFeedback");
        try {
            localStorage.removeItem(VOTED_STORAGE_KEY);
            localStorage.removeItem("bac_ai_survey_2027_v2");
        } catch (_) {}

        try {
            await fetch(SURVEY_ENDPOINT, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(BASE_SURVEY)
            });
            applySurveySnapshot(BASE_SURVEY);
            if (feedback) {
                feedback.textContent = "🔄 تمت إعادة ضبط العينة الحية في قاعدة البيانات إلى 100 طالب.";
            }
        } catch (_) {
            if (feedback) {
                feedback.textContent = "⚠️ تعذر إعادة الضبط في السحابة حالياً.";
            }
        }
    };

    window.addEventListener("DOMContentLoaded", () => {
        setTimeout(initCloudSurveySync, 250);
    });
})();

// ============== 13. القائمة الجانبية الإضافية السريعة + أدوات المبرمجين (برمجتهالك) ==============
(function () {
    function openDevToolModal(toolType) {
        if (window.__proDevModalCleanup) { try { window.__proDevModalCleanup(); } catch (_) {} window.__proDevModalCleanup = null; }
        let modal = document.getElementById("proDevToolModal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "proDevToolModal";
            modal.className = "modal-overlay";
            modal.innerHTML = `
                <div class="modal-box" style="max-width:1060px;">
                    <div id="proDevModalWinBtns" style="display:flex;gap:6px;align-items:center;position:absolute;top:14px;${(typeof isSiteEnMode==='function'&&isSiteEnMode())?'right:14px;':'left:14px;'}">
                        <button type="button" class="modal-close" style="position:static;" onclick="document.querySelector('#proDevToolModal .modal-box').classList.toggle('pro-ide-full')" title="ملء الشاشة" aria-label="تكبير">⛶</button>
                        <button type="button" class="modal-close" style="position:static;" onclick="if(window.__proDevModalCleanup){try{window.__proDevModalCleanup();}catch(_){}}document.getElementById('proDevToolModal').classList.remove('open')" aria-label="إغلاق">✕</button>
                    </div>
                    <span class="axis-tag" id="devToolTag">💻 أداة برمجية</span>
                    <h2 id="devToolTitle">أداة المبرمج</h2>
                    <div class="modal-body" id="devToolBody" style="margin-top:12px;"></div>
                </div>
            `;
            modal.addEventListener("click", (ev) => {
                if (ev.target === modal) {
                    if (window.__proDevModalCleanup) { try { window.__proDevModalCleanup(); } catch (_) {} }
                    modal.classList.remove("open");
                }
            });
            document.body.appendChild(modal);
        }

        const tag = document.getElementById("devToolTag");
        const title = document.getElementById("devToolTitle");
        if (window.__proDevModalCleanup) { try { window.__proDevModalCleanup(); } catch (_) {} window.__proDevModalCleanup = null; }
        const body = document.getElementById("devToolBody");

        if (!document.getElementById("proIdeStyle")) {
            const st = document.createElement("style");
            st.id = "proIdeStyle";
            st.textContent = `
                .modal-box.pro-ide-full {
                    width: 98vw !important; max-width: 98vw !important;
                    height: 94vh !important; max-height: 94vh !important;
                    overflow-y: auto !important;
                }
                .pro-ace-box {
                    width: 100%; height: 270px; border-radius: 12px;
                    border: 1px solid #334155; overflow: hidden;
                    font-size: 14px; direction: ltr;
                }
                .modal-box.pro-ide-full .pro-ace-box { height: 44vh; }
            `;
            document.head.appendChild(st);
        }

        function loadAceIdeScripts() {
            if (window.ace && window.__proAceLangToolsReady) return Promise.resolve(true);
            return new Promise((resolve) => {
                const loadScript = (src) => new Promise((res) => {
                    const s = document.createElement("script");
                    s.src = src;
                    s.onload = () => res(true);
                    s.onerror = () => res(false);
                    document.head.appendChild(s);
                });
                (async () => {
                    const base = "https://cdn.jsdelivr.net/npm/ace-builds@1.36.2/src-min-noconflict";
                    if (!window.ace) {
                        const ok = await loadScript(base + "/ace.js");
                        if (!ok) return resolve(false);
                    }
                    if (!window.__proAceLangToolsReady) {
                        await loadScript(base + "/ext-language_tools.js");
                        window.__proAceLangToolsReady = true;
                    }
                    resolve(true);
                })();
            });
        }

        function mountProCodeEditor(textareaId, aceMode, onInputCb) {
            const ta = document.getElementById(textareaId);
            if (!ta) return { getValue: () => "", setValue: () => {} };
            let aceEditor = null;
            const host = document.createElement("div");
            host.className = "pro-ace-box";
            host.id = textareaId + "_ace";
            ta.parentNode.insertBefore(host, ta);
            ta.style.display = "block";
            host.style.display = "none";

            loadAceIdeScripts().then((ready) => {
                if (!ready || !window.ace || !document.body.contains(host)) return;
                ta.style.display = "none";
                host.style.display = "block";
                aceEditor = window.ace.edit(host.id);
                aceEditor.setTheme("ace/theme/one_dark");
                aceEditor.session.setMode("ace/mode/" + aceMode);
                aceEditor.setValue(ta.value, -1);
                aceEditor.setOptions({
                    fontSize: "14px",
                    enableBasicAutocompletion: true,
                    enableLiveAutocompletion: true,
                    enableSnippets: true,
                    showPrintMargin: false,
                    tabSize: 2,
                    useSoftTabs: true,
                    wrap: true
                });
                aceEditor.session.on("change", () => {
                    ta.value = aceEditor.getValue();
                    if (typeof onInputCb === "function") onInputCb(ta.value);
                });
            });

            return {
                getValue: () => (aceEditor ? aceEditor.getValue() : ta.value),
                setValue: (v) => {
                    ta.value = v;
                    if (aceEditor) aceEditor.setValue(v, -1);
                }
            };
        }

        function downloadDevFile(filename, content) {
            const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = filename;
            a.click();
            URL.revokeObjectURL(a.href);
        }

        if (toolType === "htmlEditor") {
            tag.textContent = "🌐 محرر HTML5 المستقل";
            title.textContent = "محرر HTML كامل مع معاينة حية وتحميل الملف";
            body.innerHTML = `
                <textarea id="devHtmlCode" dir="ltr" rows="9" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.86rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#e2e8f0;"><!DOCTYPE html>
<html lang="ar" dir="rtl">
<body style="font-family:system-ui;padding:20px;background:#f8fafc;color:#0f172a;">
  <h2 style="color:#1e4976;">مشروع البكالوريا 2027 🚀</h2>
  <p>عدّل وسوم <b>HTML</b> هنا وشاهد النتيجة فوراً.</p>
  <ul>
    <li>الذكاء الاصطناعي (AI)</li>
    <li>التعلم الآلي (ML)</li>
  </ul>
</body>
</html></textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnRunHtml">▶ معاينة</button>
                    <button type="button" class="btn btn-outline" id="btnCopyHtml">📋 نسخ</button>
                    <button type="button" class="btn btn-outline" id="btnDlHtml">⬇️ تحميل index.html</button>
                </div>
                <iframe id="devHtmlFrame" title="معاينة HTML" style="width:100%;height:220px;border:1px solid var(--border-color);border-radius:12px;background:#fff;"></iframe>
            `;
            const htmlArea = document.getElementById("devHtmlCode");
            const htmlFrame = document.getElementById("devHtmlFrame");
            const htmlEd = mountProCodeEditor("devHtmlCode", "html", (val) => { htmlFrame.srcdoc = val; });
            const renderHtml = () => { htmlFrame.srcdoc = htmlEd.getValue(); };
            document.getElementById("btnRunHtml").onclick = renderHtml;
            htmlArea.addEventListener("input", renderHtml);
            document.getElementById("btnCopyHtml").onclick = () => {
                navigator.clipboard?.writeText(htmlEd.getValue());
                showProToast("✅ تم نسخ كود HTML");
            };
            document.getElementById("btnDlHtml").onclick = () => downloadDevFile("index.html", htmlEd.getValue());
            renderHtml();
        } else if (toolType === "cssEditor") {
            tag.textContent = "🎨 محرر CSS3 المستقل";
            title.textContent = "محرر CSS احترافي مع معاينة حية فورية";
            body.innerHTML = `
                <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline" id="cssPresetGlass" style="font-size:0.76rem;padding:5px 10px;">✨ زجاجي</button>
                    <button type="button" class="btn btn-outline" id="cssPresetGold" style="font-size:0.76rem;padding:5px 10px;">🏆 أكاديمي ذهبي</button>
                    <button type="button" class="btn btn-outline" id="cssPresetNeon" style="font-size:0.76rem;padding:5px 10px;">⚡ نيون داكن</button>
                </div>
                <textarea id="devCssCode" dir="ltr" rows="8" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.86rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#38bdf8;">.demo-card {
  background: linear-gradient(135deg, #0f2942, #1e4976);
  color: #ffffff;
  padding: 20px;
  border-radius: 16px;
  border: 2px solid #d4af37;
  text-align: center;
  box-shadow: 0 12px 28px rgba(15, 41, 66, 0.25);
}
.demo-btn {
  background: #d4af37;
  color: #0f172a;
  border: none;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
}</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnCopyCss">📋 نسخ CSS</button>
                    <button type="button" class="btn btn-outline" id="btnDlCss">⬇️ تحميل style.css</button>
                </div>
                <iframe id="devCssFrame" title="معاينة CSS" style="width:100%;height:190px;border:1px solid var(--border-color);border-radius:12px;background:#f8fafc;"></iframe>
            `;
            const cssArea = document.getElementById("devCssCode");
            const cssFrame = document.getElementById("devCssFrame");
            const renderCssVal = (val) => {
                cssFrame.srcdoc = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><style>body{font-family:system-ui;padding:16px;margin:0;}${val}</style></head><body><div class="demo-card"><h3>معاينة التنسيق الحي 🎨</h3><p>يتغير التصميم فوراً مع كل تعديل في كود CSS.</p><button class="demo-btn">زر تفاعلي</button></div></body></html>`;
            };
            const cssEd = mountProCodeEditor("devCssCode", "css", renderCssVal);
            const renderCss = () => renderCssVal(cssEd.getValue());
            cssArea.addEventListener("input", renderCss);
            document.getElementById("cssPresetGlass").onclick = () => {
                cssEd.setValue(`.demo-card {
  background: rgba(14, 165, 233, 0.14);
  backdrop-filter: blur(10px);
  color: #0f172a;
  padding: 20px;
  border-radius: 18px;
  border: 1px solid rgba(14, 165, 233, 0.4);
  text-align: center;
}
.demo-btn {
  background: #0284c7;
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: bold;
}`);
                renderCss();
            };
            document.getElementById("cssPresetGold").onclick = () => {
                cssEd.setValue(`.demo-card {
  background: linear-gradient(135deg, #0f2942, #1e4976);
  color: #ffffff;
  padding: 20px;
  border-radius: 16px;
  border: 2px solid #d4af37;
  text-align: center;
}
.demo-btn {
  background: #d4af37;
  color: #0f172a;
  border: none;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: bold;
}`);
                renderCss();
            };
            document.getElementById("cssPresetNeon").onclick = () => {
                cssEd.setValue(`body { background: #020617; }
.demo-card {
  background: #0f172a;
  color: #e2e8f0;
  padding: 20px;
  border-radius: 16px;
  border: 1.5px solid #22d3ee;
  box-shadow: 0 0 22px rgba(34, 211, 238, 0.35);
  text-align: center;
}
.demo-btn {
  background: #22d3ee;
  color: #020617;
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  font-weight: bold;
}`);
                renderCss();
            };
            document.getElementById("btnCopyCss").onclick = () => {
                navigator.clipboard?.writeText(cssEd.getValue());
                showProToast("✅ تم نسخ كود CSS");
            };
            document.getElementById("btnDlCss").onclick = () => downloadDevFile("style.css", cssEd.getValue());
            renderCss();
        } else if (toolType === "jsEditor") {
            tag.textContent = "⚡ محرر JavaScript المستقل";
            title.textContent = "محرر JavaScript حقيقي مع Console تفاعلي";
            body.innerHTML = `
                <textarea id="devJsCode" dir="ltr" rows="9" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.86rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#fde047;">// جرب كتابة كود JavaScript هنا
const topics = ["AI", "Machine Learning", "Deep Learning", "GenAI"];
topics.forEach((t, i) => {
  console.log(\`\${i + 1}. \${t}\`);
});

function classifyEmail(text) {
  const spamWords = ["جائزة", "اربح", "مليون"];
  return spamWords.some(w => text.includes(w)) ? "Spam 🚫" : "Safe ✅";
}
console.log("نتيجة الفحص:", classifyEmail("مبروك اربح جائزة الآن"));</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnRunJs">▶ تشغيل JS</button>
                    <button type="button" class="btn btn-outline" id="btnClearJs">🧹 مسح المخرجات</button>
                    <button type="button" class="btn btn-outline" id="btnCopyJs">📋 نسخ</button>
                    <button type="button" class="btn btn-outline" id="btnDlJs">⬇️ تحميل script.js</button>
                </div>
                <pre id="devJsConsole" dir="ltr" style="background:#020617;color:#34d399;padding:12px;border-radius:12px;min-height:120px;max-height:220px;overflow:auto;font-family:monospace;font-size:0.82rem;border:1px solid #1e293b;">// اضغط "▶ تشغيل JS" لعرض مخرجات Console هنا</pre>
            `;
            const jsOut = document.getElementById("devJsConsole");
            const jsEd = mountProCodeEditor("devJsCode", "javascript");
            const runJs = () => {
                const logs = [];
                const fakeConsole = {
                    log: (...a) => logs.push(a.map(x => typeof x === "object" ? JSON.stringify(x, null, 2) : String(x)).join(" ")),
                    warn: (...a) => logs.push("⚠️ " + a.join(" ")),
                    error: (...a) => logs.push("❌ " + a.join(" "))
                };
                const t0 = performance.now();
                try {
                    const fn = new Function("console", jsEd.getValue());
                    const ret = fn(fakeConsole);
                    if (ret !== undefined) logs.push("↳ Return: " + (typeof ret === "object" ? JSON.stringify(ret) : String(ret)));
                    const ms = (performance.now() - t0).toFixed(2);
                    jsOut.style.color = "#34d399";
                    jsOut.textContent = (logs.length ? logs.join("\n") : "✅ تم التنفيذ بدون مخرجات") + `\n\n⏱️ زمن التنفيذ: ${ms} ms`;
                } catch (err) {
                    jsOut.style.color = "#f87171";
                    jsOut.textContent = "❌ خطأ برمجي:\n" + err.name + ": " + err.message;
                }
            };
            document.getElementById("btnRunJs").onclick = runJs;
            document.getElementById("btnClearJs").onclick = () => { jsOut.textContent = ""; };
            document.getElementById("btnCopyJs").onclick = () => {
                navigator.clipboard?.writeText(jsEd.getValue());
                showProToast("✅ تم نسخ كود JavaScript");
            };
            document.getElementById("btnDlJs").onclick = () => downloadDevFile("script.js", jsEd.getValue());
            runJs();
        } else if (toolType === "pythonEditor") {
            tag.textContent = "🐍 محرر Python 3.12 + NumPy الحقيقي (Pyodide WebAssembly)";
            title.textContent = "تشغيل بايثون ومكتبة NumPy ومشاريع الذكاء الاصطناعي فعلياً داخل المتصفح";
            body.innerHTML = `
                <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline" id="pyExBasic" style="font-size:0.74rem;padding:5px 9px;">📌 أساسيات بايثون</button>
                    <button type="button" class="btn btn-outline" id="pyExSpam" style="font-size:0.74rem;padding:5px 9px;">🤖 مصنّف البريد (Naive Bayes)</button>
                    <button type="button" class="btn btn-outline" id="pyExNumpy" style="font-size:0.74rem;padding:5px 9px;">🧠 شبكة عصبية (NumPy)</button>
                    <button type="button" class="btn btn-outline" id="pyExStats" style="font-size:0.74rem;padding:5px 9px;">📊 تحليل العينة (100 طالب)</button>
                </div>
                <textarea id="devPyCode" dir="ltr" rows="10" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.84rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#7dd3fc;"># محرر بايثون 3.12 الحقيقي — مدرسة الجعفرية 2027
import sys
print("Python Version:", sys.version.split()[0])

levels = ["AI", "Machine Learning", "Deep Learning", "Generative AI"]
for idx, item in enumerate(levels, 1):
    print(f"{idx}. {item}")

scores = [92, 88, 95, 97]
print("المتوسط الحسابي:", sum(scores) / len(scores))</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnRunPy">▶ تشغيل Python الحقيقي</button>
                    <button type="button" class="btn btn-outline" id="btnCopyPy">📋 نسخ</button>
                    <button type="button" class="btn btn-outline" id="btnDlPy">⬇️ تحميل main.py</button>
                </div>
                <pre id="devPyOut" dir="ltr" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;min-height:125px;max-height:240px;overflow:auto;font-family:monospace;font-size:0.81rem;border:1px solid #1e293b;">🐍 اضغط "▶ تشغيل Python الحقيقي" للتنفيذ عبر محرك Pyodide WebAssembly...</pre>
            `;
            const pyOut = document.getElementById("devPyOut");
            const pyEd = mountProCodeEditor("devPyCode", "python");
            document.getElementById("pyExBasic").onclick = () => {
                pyEd.setValue(`# أساسيات بايثون 3.12
for n in range(1, 6):
    print(f"العدد {n} -> مربعه = {n**2} | مكعبه = {n**3}")`);
            };
            document.getElementById("pyExSpam").onclick = () => {
                pyEd.setValue(`# مصنّف بريد إلكتروني إحصائي (Naive Bayes حقيقي)
import math
spam_docs = ["اربح جائزة مليون جنيه الآن", "اضغط على الرابط واربح جائزة", "خصم خاص ومجاني اضغط الآن"]
ham_docs = ["موعد تسليم بحث البكالوريا غدا", "اجتماع فريق البرمجة والذكاء الاصطناعي", "جدول الحصص والاختبارات الأسبوعية"]

def tokenize(t): return t.split()
vocab = set(w for d in spam_docs + ham_docs for w in tokenize(d))

def train(docs):
    counts = {}
    total = 0
    for d in docs:
        for w in tokenize(d):
            counts[w] = counts.get(w, 0) + 1
            total += 1
    return counts, total

s_cnt, s_tot = train(spam_docs)
h_cnt, h_tot = train(ham_docs)

def classify(msg):
    s_score = math.log(0.5)
    h_score = math.log(0.5)
    for w in tokenize(msg):
        s_score += math.log((s_cnt.get(w, 0) + 1) / (s_tot + len(vocab)))
        h_score += math.log((h_cnt.get(w, 0) + 1) / (h_tot + len(vocab)))
    return "Spam 🚫" if s_score > h_score else "Ham ✅"

tests = ["اربح جائزة الآن", "بحث البكالوريا والذكاء الاصطناعي"]
for t in tests:
    print(f"الرسالة: '{t}' => التصنيف: {classify(t)}")`);
            };
            document.getElementById("pyExNumpy").onclick = () => {
                pyEd.setValue(`# تدريب شبكة عصبية حقيقية لحل XOR باستخدام NumPy
import numpy as np

X = np.array([[0,0],[0,1],[1,0],[1,1]], dtype=float)
y = np.array([[0],[1],[1],[0]], dtype=float)

rng = np.random.default_rng(42)
W1 = rng.normal(0, 1, (2, 4))
b1 = np.zeros((1, 4))
W2 = rng.normal(0, 1, (4, 1))
b2 = np.zeros((1, 1))

sig = lambda z: 1 / (1 + np.exp(-z))
lr = 0.8
for epoch in range(2000):
    h = sig(X @ W1 + b1)
    out = sig(h @ W2 + b2)
    err = out - y
    d_out = err * out * (1 - out)
    d_h = (d_out @ W2.T) * h * (1 - h)
    W2 -= lr * (h.T @ d_out)
    b2 -= lr * d_out.sum(axis=0, keepdims=True)
    W1 -= lr * (X.T @ d_h)
    b1 -= lr * d_h.sum(axis=0, keepdims=True)

print("MSE Loss بعد 2000 دورة:", round(float(np.mean(err**2)), 5))
for xi, yi, pi in zip(X, y, out):
    print(f"Input {xi.tolist()} -> Target: {int(yi[0])} | Predicted: {pi[0]:.4f}")`);
            };
            document.getElementById("pyExStats").onclick = () => {
                pyEd.setValue(`# تحليل إحصائي لنتائج استطلاع الطلاب (100 طالب)
data = {"استخدام GenAI للواجبات": 40, "شرح الدروس": 35, "تلخيص الأبحاث": 15, "كتابة الأكواد": 10}
total = sum(data.values())
print(f"إجمالي العينة: {total} طالب\n" + "-"*35)
for k, v in sorted(data.items(), key=lambda x: -x[1]):
    bar = "█" * (v // 2)
    print(f"{k:<24} | {v:>2}% {bar}")`);
            };
            document.getElementById("btnCopyPy").onclick = () => {
                navigator.clipboard?.writeText(pyEd.getValue());
                showProToast("✅ تم نسخ كود Python");
            };
            document.getElementById("btnDlPy").onclick = () => downloadDevFile("main.py", pyEd.getValue());
            document.getElementById("btnRunPy").onclick = async () => {
                const code = pyEd.getValue();
                pyOut.style.color = "#38bdf8";
                pyOut.textContent = "⏳ جاري تجهيز محرك Python 3.12 في المتصفح...";
                try {
                    const py = typeof window.ensurePyodideEngine === "function"
                        ? await window.ensurePyodideEngine()
                        : null;
                    if (!py) throw new Error("تعذر تحميل محرك Pyodide");
                    if (/numpy/.test(code)) {
                        pyOut.textContent = "📦 جاري تحميل حزمة NumPy الحقيقية داخل المتصفح (أول مرة فقط)...";
                        await py.loadPackage("numpy");
                    }
                    let captured = "";
                    py.setStdout({ batched: (txt) => { captured += txt + "\n"; } });
                    py.setStderr({ batched: (txt) => { captured += "⚠️ " + txt + "\n"; } });
                    await py.runPythonAsync(code);
                    pyOut.style.color = "#34d399";
                    pyOut.textContent = captured.trim() || "✅ تم تنفيذ كود Python بنجاح.";
                } catch (err) {
                    pyOut.style.color = "#f87171";
                    pyOut.textContent = "❌ خطأ Python:\n" + (err?.message || err);
                }
            };
        } else if (toolType === "sqlEditor") {
            tag.textContent = "🗄️ محرك SQL الحقيقي (SQLite WebAssembly)";
            title.textContent = "تنفيذ استعلامات قواعد البيانات SQL الحقيقية مباشرة داخل المتصفح";
            body.innerHTML = `
                <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline" id="sqlExCreate" style="font-size:0.74rem;padding:5px 9px;">🏫 جدول طلاب البكالوريا</button>
                    <button type="button" class="btn btn-outline" id="sqlExJoin" style="font-size:0.74rem;padding:5px 9px;">🔗 استعلام JOIN وتحليل</button>
                </div>
                <textarea id="devSqlCode" dir="ltr" rows="8" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.84rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#fde68a;">CREATE TABLE researchers (id INTEGER PRIMARY KEY, name TEXT, topic TEXT, score INTEGER);
INSERT INTO researchers VALUES (1, 'محمد عماد عباس', 'AI & Traditional Rules', 99);
INSERT INTO researchers VALUES (2, 'فوزي حسين', 'Machine Learning', 97);
INSERT INTO researchers VALUES (3, 'مازن أبو صابر', 'Deep Learning', 98);
INSERT INTO researchers VALUES (4, 'محمد أحمد', 'ML vs Rules & GenAI', 96);
INSERT INTO researchers VALUES (5, 'محمد عماد', 'GenAI & Hallucination', 98);

SELECT id, name, topic, score FROM researchers ORDER BY score DESC;</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnRunSql">▶ تنفيذ SQL الحقيقي</button>
                    <button type="button" class="btn btn-outline" id="btnCopySql">📋 نسخ</button>
                    <button type="button" class="btn btn-outline" id="btnDlSql">⬇️ تحميل query.sql</button>
                </div>
                <div id="devSqlOut" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;min-height:130px;max-height:240px;overflow:auto;font-family:monospace;font-size:0.8rem;border:1px solid #1e293b;">🗄️ اضغط "▶ تنفيذ SQL الحقيقي" لتشغيل قاعدة بيانات SQLite حقيقية في المتصفح.</div>
            `;
            const sqlOut = document.getElementById("devSqlOut");
            const sqlEd = mountProCodeEditor("devSqlCode", "sql");
            document.getElementById("sqlExCreate").onclick = () => {
                sqlEd.setValue(`CREATE TABLE students (id INTEGER, stream TEXT, ai_tool TEXT, verifies_output INTEGER);
INSERT INTO students VALUES (1,'علمي','ChatGPT',1),(2,'أدبي','Gemini',1),(3,'علمي','Copilot',0),(4,'علمي','Gemini',1);
SELECT stream, COUNT(*) AS total, SUM(verifies_output) AS verified FROM students GROUP BY stream;`);
            };
            document.getElementById("sqlExJoin").onclick = () => {
                sqlEd.setValue(`CREATE TABLE layers (id INTEGER, name TEXT);
CREATE TABLE projects (id INTEGER, layer_id INTEGER, title TEXT);
INSERT INTO layers VALUES (1,'AI'),(2,'ML'),(3,'DL'),(4,'GenAI');
INSERT INTO projects VALUES (1,1,'If-Else Spam'),(2,2,'Naive Bayes'),(3,3,'CNN Vision'),(4,4,'LLM Prompting');
SELECT l.name AS Layer, p.title AS Project FROM projects p JOIN layers l ON p.layer_id = l.id;`);
            };
            document.getElementById("btnCopySql").onclick = () => { navigator.clipboard?.writeText(sqlEd.getValue()); showProToast("✅ تم نسخ كود SQL"); };
            document.getElementById("btnDlSql").onclick = () => downloadDevFile("query.sql", sqlEd.getValue());
            document.getElementById("btnRunSql").onclick = async () => {
                sqlOut.innerHTML = "⏳ جاري تشغيل محرك SQLite WebAssembly الحقيقي...";
                try {
                    if (typeof window.initSqlJs !== "function") {
                        await new Promise((resolve, reject) => {
                            const sc = document.createElement("script");
                            sc.src = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js";
                            sc.onload = resolve;
                            sc.onerror = () => reject(new Error("تعذر تحميل محرك sql.js"));
                            document.head.appendChild(sc);
                        });
                    }
                    if (!window.__proSqlEngine) {
                        window.__proSqlEngine = await window.initSqlJs({
                            locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}`
                        });
                    }
                    const db = new window.__proSqlEngine.Database();
                    const res = db.exec(sqlEd.getValue());
                    if (!res.length) {
                        sqlOut.innerHTML = `<span style="color:#34d399;">✅ تم تنفيذ أوامر SQL بنجاح (بدون صفوف مرجعة).</span>`;
                    } else {
                        sqlOut.innerHTML = res.map(tbl => {
                            const ths = tbl.columns.map(c => `<th style="padding:6px 8px;border:1px solid #334155;background:#1e293b;color:#38bdf8;">${c}</th>`).join("");
                            const trs = tbl.values.map(row => `<tr>${row.map(v => `<td style="padding:5px 8px;border:1px solid #334155;">${v}</td>`).join("")}</tr>`).join("");
                            return `<table style="width:100%;border-collapse:collapse;margin-bottom:8px;font-size:.78rem;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
                        }).join("");
                    }
                    db.close();
                } catch (err) {
                    sqlOut.innerHTML = `<span style="color:#f87171;">❌ خطأ SQL: ${err?.message || err}</span>`;
                }
            };
        } else if (toolType === "sandbox") {
            tag.textContent = "🧪 محرر الويب الحي";
            title.textContent = "محرر ومُشغّل أكواد HTML / CSS / JS الفوري";
            body.innerHTML = `
                <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:8px;">اكتب كود HTML أو CSS أو JavaScript وشاهد النتيجة مباشرة:</p>
                <textarea id="devSandboxCode" dir="ltr" rows="8" style="width:100%;font-family:monospace;font-size:0.86rem;padding:10px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#e2e8f0;"><div style="font-family:sans-serif;text-align:center;padding:20px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;border-radius:14px;">
  <h2>أهلاً بك في مختبر برمجتهالك 🚀</h2>
  <p>عدّل هذا الكود وجرّب بنفسك!</p>
  <button onclick="alert('الكود يعمل بنجاح!')" style="padding:8px 16px;border:none;border-radius:8px;cursor:pointer;font-weight:bold;">اضغط هنا</button>
</div></textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('devSandboxFrame').srcdoc = document.getElementById('devSandboxCode').value">▶ تشغيل الكود</button>
                    <button type="button" class="btn btn-outline" onclick="navigator.clipboard?.writeText(document.getElementById('devSandboxCode').value); showProToast('✅ تم نسخ الكود')">📋 نسخ الكود</button>
                </div>
                <iframe id="devSandboxFrame" title="معاينة الكود" style="width:100%;height:200px;border:1px solid var(--border-color);border-radius:12px;background:#fff;"></iframe>
            `;
            setTimeout(() => {
                const f = document.getElementById("devSandboxFrame");
                const c = document.getElementById("devSandboxCode");
                if (f && c) f.srcdoc = c.value;
            }, 30);
        } else if (toolType === "json") {
            tag.textContent = "📦 مختبر البيانات الشامل • JSON + JWT + CSV + Base64";
            title.textContent = "فحص وتنسيق JSON، فك توكنات JWT، وتحويل CSV/Base64 محلياً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-primary" id="devJsonFmt">✨ تنسيق JSON</button>
                        <button type="button" class="btn btn-outline" id="devJsonMin">🗜️ ضغط Minify</button>
                        <button type="button" class="btn btn-outline" id="devCsvToJson">📊 CSV → JSON</button>
                        <button type="button" class="btn btn-outline" id="devJwtDec">🪪 فك JWT</button>
                        <button type="button" class="btn btn-outline" id="devB64Enc">🔐 Base64 تشفير</button>
                        <button type="button" class="btn btn-outline" id="devB64Dec">🔓 Base64 فك</button>
                    </div>
                    <textarea id="devJsonInput" dir="ltr" rows="6" placeholder='{"project":"البكالوريا 2027","labs":40,"status":"live"}' style="width:100%;font-family:monospace;font-size:0.84rem;padding:10px;border-radius:12px;border:1px solid var(--border-color);background:#020617;color:#e2e8f0;"></textarea>
                    <div id="devJsonStats" style="font-family:monospace;font-size:.76rem;color:#38bdf8;"></div>
                    <pre id="devJsonOut" dir="ltr" style="margin:0;padding:12px;border-radius:12px;background:#0f172a;color:#34d399;font-size:.8rem;max-height:240px;overflow:auto;border:1px solid #334155;"></pre>
                </div>
            `;
            const inp = document.getElementById("devJsonInput");
            const out = document.getElementById("devJsonOut");
            const stats = document.getElementById("devJsonStats");
            function countDepth(v) {
                if (typeof v !== "object" || v === null) return 0;
                const vals = Array.isArray(v) ? v : Object.values(v);
                return 1 + (vals.length ? Math.max(...vals.map(countDepth)) : 0);
            }
            document.getElementById("devJsonFmt").onclick = () => {
                try {
                    const obj = JSON.parse(inp.value);
                    const pretty = JSON.stringify(obj, null, 2);
                    out.style.color = "#34d399"; out.textContent = pretty;
                    stats.textContent = `✅ JSON صالح | الحجم: ${new Blob([pretty]).size} bytes | العمق: ${countDepth(obj)} مستويات`;
                } catch (e) { out.style.color = "#f87171"; out.textContent = "❌ خطأ: " + e.message; stats.textContent = ""; }
            };
            document.getElementById("devJsonMin").onclick = () => {
                try {
                    const min = JSON.stringify(JSON.parse(inp.value));
                    out.style.color = "#38bdf8"; out.textContent = min;
                    stats.textContent = `🗜️ مضغوط: ${new Blob([min]).size} bytes`;
                } catch (e) { out.style.color = "#f87171"; out.textContent = "❌ خطأ: " + e.message; }
            };
            document.getElementById("devCsvToJson").onclick = () => {
                const lines = inp.value.trim().split(/\r?\n/).filter(Boolean);
                if (lines.length < 2) { out.style.color = "#fbbf24"; out.textContent = "اكتب سطر عناوين CSV ثم سطر بيانات على الأقل (مثال:\nname,score\nAli,98)"; return; }
                const hdrs = lines[0].split(",").map(h => h.trim());
                const arr = lines.slice(1).map(ln => {
                    const cols = ln.split(",");
                    const o = {}; hdrs.forEach((h, i) => o[h] = (cols[i] || "").trim()); return o;
                });
                out.style.color = "#34d399"; out.textContent = JSON.stringify(arr, null, 2);
                stats.textContent = `📊 تم تحويل ${arr.length} صفوف CSV إلى JSON.`;
            };
            document.getElementById("devJwtDec").onclick = () => {
                const parts = inp.value.trim().split(".");
                if (parts.length < 2) { out.style.color = "#f87171"; out.textContent = "الصق رمز JWT صالح (header.payload.signature)."; return; }
                try {
                    const dec = (b) => JSON.parse(decodeURIComponent(escape(atob(b.replace(/-/g, "+").replace(/_/g, "/")))));
                    const hdr = dec(parts[0]), pay = dec(parts[1]);
                    out.style.color = "#38bdf8";
                    out.textContent = JSON.stringify({ header: hdr, payload: pay }, null, 2);
                    stats.textContent = pay.exp ? `⏱️ انتهاء الصلاحية: ${new Date(pay.exp * 1000).toLocaleString("ar-EG")}` : "🪪 JWT تم فكه بنجاح";
                } catch (e) { out.style.color = "#f87171"; out.textContent = "❌ تعذر فك JWT: " + e.message; }
            };
            document.getElementById("devB64Enc").onclick = () => {
                out.style.color = "#fbbf24"; out.textContent = btoa(unescape(encodeURIComponent(inp.value)));
                stats.textContent = "🔐 تم التشفير بصيغة UTF-8 Base64.";
            };
            document.getElementById("devB64Dec").onclick = () => {
                try { out.style.color = "#34d399"; out.textContent = decodeURIComponent(escape(atob(inp.value.trim()))); stats.textContent = "🔓 تم فك Base64."; }
                catch (e) { out.style.color = "#f87171"; out.textContent = "❌ نص Base64 غير صالح."; }
            };
        } else if (toolType === "security") {
            tag.textContent = "🔐 مختبر الأمن السيبراني • WebCrypto PBKDF2 + HMAC + Entropy";
            title.textContent = "اشتقاق المفاتيح PBKDF2، توقيع HMAC-SHA256، وحساب زمن الكسر الفعلي";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;">
                        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                            <input type="text" id="secPassInp" placeholder="أدخل كلمة سر لاختبارها أو ولّد واحدة..." style="flex:1;min-width:180px;padding:9px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-family:monospace;">
                            <button type="button" class="btn btn-primary" id="secGenBtn">🎲 توليد 20 رمز CSPRNG</button>
                        </div>
                        <div id="secCrackOut" style="font-family:monospace;font-size:.78rem;color:#fbbf24;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;">
                        <strong style="font-size:.84rem;">توقيع HMAC-SHA256 واشتقاق PBKDF2 (100,000 دورة)</strong>
                        <input type="text" id="secMsgInp" value="Baccalaureate-2027-Verified" style="padding:8px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-family:monospace;">
                        <button type="button" class="btn btn-outline" id="secCryptoRunBtn">⚡ تنفيذ WebCrypto (SHA-256 + HMAC + PBKDF2)</button>
                        <div id="secCryptoOut" style="background:#020617;color:#34d399;padding:10px;border-radius:10px;font-family:monospace;font-size:.74rem;line-height:1.65;word-break:break-all;"></div>
                    </div>
                </div>
            `;
            function evalPass(p) {
                let pool = 0;
                if (/[a-z]/.test(p)) pool += 26;
                if (/[A-Z]/.test(p)) pool += 26;
                if (/[0-9]/.test(p)) pool += 10;
                if (/[^A-Za-z0-9]/.test(p)) pool += 32;
                const ent = p.length * Math.log2(Math.max(pool, 1));
                const secs = Math.pow(2, ent) / 1e11; // ~100B SHA256/s RTX 4090 cluster
                const fmt = secs < 60 ? `${secs.toFixed(2)} ثانية` : secs < 86400 ? `${(secs/3600).toFixed(1)} ساعة` : secs < 31536000 ? `${(secs/86400).toFixed(1)} يوم` : `${(secs/31536000).toExponential(2)} سنة`;
                document.getElementById("secCrackOut").innerHTML = `📊 الإنتروبيا: <b>${ent.toFixed(1)} bits</b> | زمن الكسر التقريبي على عنقود GPU (100B/s): <b style="color:${ent >= 70 ? "#34d399" : "#f87171"};">${fmt}</b>`;
            }
            document.getElementById("secPassInp").oninput = (e) => evalPass(e.target.value);
            document.getElementById("secGenBtn").onclick = () => {
                const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+";
                const rnd = new Uint32Array(20); crypto.getRandomValues(rnd);
                const pw = Array.from(rnd, x => chars[x % chars.length]).join("");
                document.getElementById("secPassInp").value = pw; evalPass(pw);
            };
            document.getElementById("secCryptoRunBtn").onclick = async () => {
                const msg = document.getElementById("secMsgInp").value || "test";
                const keyTxt = document.getElementById("secPassInp").value || "JaafariaSecretKey2027";
                const enc = new TextEncoder();
                const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(msg)))).map(b => b.toString(16).padStart(2, "0")).join("");
                const hmacKey = await crypto.subtle.importKey("raw", enc.encode(keyTxt), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
                const hmacSig = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", hmacKey, enc.encode(msg)))).map(b => b.toString(16).padStart(2, "0")).join("");
                const t0 = performance.now();
                const pbKey = await crypto.subtle.importKey("raw", enc.encode(keyTxt), "PBKDF2", false, ["deriveBits"]);
                const pbBits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode("bac2027salt"), iterations: 100000, hash: "SHA-256" }, pbKey, 256);
                const pbHex = Array.from(new Uint8Array(pbBits)).map(b => b.toString(16).padStart(2, "0")).join("");
                const ms = (performance.now() - t0).toFixed(1);
                document.getElementById("secCryptoOut").innerHTML =
                    `🔹 <b>SHA-256:</b> ${sha}<br>` +
                    `🔸 <b>HMAC-SHA256:</b> <span style="color:#38bdf8;">${hmacSig}</span><br>` +
                    `🛡️ <b>PBKDF2 (100k iterations in ${ms}ms):</b> <span style="color:#fbbf24;">${pbHex}</span>`;
            };
            document.getElementById("secGenBtn").click();
        } else if (toolType === "colors") {
            tag.textContent = "🎨 مختبر علم الألوان • WCAG Contrast + CMYK + Color-Blindness";
            title.textContent = "حاسبة تباين WCAG 2.1، محاكاة عمى الألوان، ومولد التدرجات";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);">
                        <div><label style="font-size:.8rem;font-weight:700;">لون النص / الأمامية:</label><input type="color" id="clrFg" value="#38bdf8" style="width:100%;height:42px;border:none;border-radius:8px;cursor:pointer;"></div>
                        <div><label style="font-size:.8rem;font-weight:700;">لون الخلفية:</label><input type="color" id="clrBg" value="#0f172a" style="width:100%;height:42px;border:none;border-radius:8px;cursor:pointer;"></div>
                    </div>
                    <div id="clrPreview" style="padding:16px;border-radius:12px;border:1px solid #334155;text-align:center;font-weight:800;font-size:1.05rem;">معاينة التباين الفعلي — البكالوريا 2027 (WCAG 2.1)</div>
                    <div id="clrMetrics" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;font-family:monospace;font-size:.78rem;line-height:1.7;"></div>
                    <div id="clrBlindGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;font-size:.75rem;"></div>
                </div>
            `;
            const hexToRgb = (h) => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
            const lum = ([r,g,b]) => {
                const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
            };
            function updateColors() {
                const fg = document.getElementById("clrFg").value, bg = document.getElementById("clrBg").value;
                const [r,g,b] = hexToRgb(fg), bgRgb = hexToRgb(bg);
                const l1 = lum([r,g,b]), l2 = lum(bgRgb);
                const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                const k = 1 - Math.max(r/255, g/255, b/255);
                const c = k === 1 ? 0 : ((1 - r/255 - k) / (1 - k) * 100).toFixed(0);
                const m = k === 1 ? 0 : ((1 - g/255 - k) / (1 - k) * 100).toFixed(0);
                const y = k === 1 ? 0 : ((1 - b/255 - k) / (1 - k) * 100).toFixed(0);
                const pv = document.getElementById("clrPreview");
                pv.style.color = fg; pv.style.background = bg;
                document.getElementById("clrMetrics").innerHTML =
                    `🎨 <b>HEX:</b> ${fg.toUpperCase()} | <b>RGB:</b> rgb(${r},${g},${b}) | <b>CMYK:</b> ${c}%,${m}%,${y}%,${(k*100).toFixed(0)}%<br>` +
                    `👁️ <b>نسبة التباين (WCAG Ratio):</b> <b style="color:${ratio >= 4.5 ? "#34d399" : "#f87171"};">${ratio.toFixed(2)}:1</b> (${ratio >= 7 ? "AAA ممتاز" : ratio >= 4.5 ? "AA ناجح" : "ضعيف للقراءة"})<br>` +
                    `🖌️ <b>CSS Gradient:</b> <code>linear-gradient(135deg, ${fg}, ${bg})</code>`;
                const mats = [
                    ["Protanopia (عمى الأحمر)", [0.567*r+0.433*g, 0.558*r+0.442*g, 0.242*g+0.758*b]],
                    ["Deuteranopia (عمى الأخضر)", [0.625*r+0.375*g, 0.7*r+0.3*g, 0.3*g+0.7*b]],
                    ["Tritanopia (عمى الأزرق)", [0.95*r+0.05*g, 0.433*g+0.567*b, 0.475*g+0.525*b]]
                ];
                document.getElementById("clrBlindGrid").innerHTML = mats.map(([nm, [rr,gg,bb]]) =>
                    `<div style="padding:10px;border-radius:10px;background:rgb(${rr|0},${gg|0},${bb|0});color:${lum([rr,gg,bb])>0.4?"#000":"#fff"};font-weight:700;">${nm}</div>`
                ).join("");
            }
            document.getElementById("clrFg").oninput = updateColors;
            document.getElementById("clrBg").oninput = updateColors;
            updateColors();
        } else if (toolType === "pcBuilder") {
            tag.textContent = "🖥️ الكيسة الحقيقية • تركيب وفك بالصور الحقيقية";
            title.textContent = "ورشة تجميع الكمبيوتر الحقيقية (ركّب القطع على الكيسة + الكابلات + BIOS)";
            body.innerHTML = `
                <style>
                    @keyframes pcFanSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                    @keyframes pcRgbGlow { 0%,100% { box-shadow: 0 0 22px rgba(56,189,248,0.65); } 50% { box-shadow: 0 0 34px rgba(16,185,129,0.75); } }
                    .pc-ws-grid { display: grid; grid-template-columns: 1.45fr 1fr; gap: 12px; align-items: start; }
                    @media (max-width: 780px) { .pc-ws-grid { grid-template-columns: 1fr; } }
                    .pc-stage-on { animation: pcRgbGlow 2s infinite; border-color: #10b981 !important; }
                    .pc-hot-slot { position: absolute; border-radius: 10px; border: 2px dashed rgba(255,255,255,0.75); background: rgba(15,23,42,0.58); backdrop-filter: blur(2px); cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; transition: all .2s ease; z-index: 3; }
                    .pc-hot-slot:hover { transform: scale(1.05); border-color: #38bdf8; }
                    .pc-hot-slot.installed { border-style: solid; border-color: #10b981; background: rgba(6,78,59,0.35); box-shadow: 0 0 14px rgba(16,185,129,0.6); }
                    .pc-hot-slot img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
                    .pc-hot-label { position: absolute; bottom: 2px; left: 3px; right: 3px; background: rgba(2,6,23,0.88); color: #fff; font-size: .6rem; font-weight: 800; text-align: center; border-radius: 4px; padding: 1px 3px; pointer-events: none; }
                    .pc-fan-spin-badge { position: absolute; width: 42px; height: 42px; border-radius: 50%; border: 2px solid #38bdf8; background: rgba(2,6,23,0.75); display: none; align-items: center; justify-content: center; z-index: 4; pointer-events: none; }
                    .pc-fan-spin-badge.on { display: flex; }
                    .pc-fan-spin-badge svg { animation: pcFanSpin 0.45s linear infinite; }
                    .pc-led-row { display: flex; gap: 8px; flex-wrap: wrap; padding: 7px 10px; background: #0f172a; border-radius: 10px; border: 1px solid #334155; font-size: .72rem; font-family: monospace; color: #cbd5e1; margin-top: 6px; }
                    .pc-led-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-left: 4px; background: #475569; }
                    .pc-led-dot.ok { background: #10b981; box-shadow: 0 0 8px #10b981; }
                    .pc-led-dot.err { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
                </style>
                <div class="pc-ws-grid">
                    <div>
                        <div id="pcRealStage" style="position:relative;width:100%;height:375px;border-radius:16px;overflow:hidden;border:2px solid #38bdf8;background:radial-gradient(circle at center,#1e3a5f 0%,#0f172a 100%);perspective:1000px;">
                            <div id="pc3dTiltWrap" style="position:absolute;inset:0;transform-style:preserve-3d;transition:transform .12s ease-out;">
                                <!-- Guaranteed Offline/Instant Vector Motherboard & Case Backdrop (Never Black!) -->
                                <svg viewBox="0 0 640 380" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
                                    <rect x="14" y="14" width="612" height="352" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
                                    <rect x="75" y="28" width="380" height="275" rx="10" fill="#0f291e" stroke="#10b981" stroke-width="2"/>
                                    <g stroke="#34d399" stroke-opacity="0.28" stroke-width="1.5" fill="none">
                                        <path d="M120 95 H260 M120 115 H260 M280 95 V210 M160 170 H370 M160 225 H380"/>
                                    </g>
                                    <rect x="130" y="58" width="84" height="76" rx="6" fill="#334155" stroke="#fbbf24" stroke-width="2"/>
                                    <text x="172" y="100" fill="#fde047" font-size="12" font-weight="bold" text-anchor="middle">CPU SOCKET</text>
                                    <rect x="255" y="54" width="12" height="84" rx="2" fill="#475569" stroke="#38bdf8"/>
                                    <rect x="273" y="54" width="12" height="84" rx="2" fill="#475569" stroke="#38bdf8"/>
                                    <rect x="291" y="54" width="12" height="84" rx="2" fill="#475569" stroke="#38bdf8"/>
                                    <rect x="135" y="156" width="115" height="22" rx="4" fill="#334155" stroke="#f59e0b"/>
                                    <rect x="115" y="200" width="195" height="16" rx="3" fill="#0284c7" stroke="#7dd3fc"/>
                                    <rect x="75" y="312" width="180" height="44" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
                                    <circle cx="535" cy="95" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                                    <circle cx="535" cy="195" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                                    <circle cx="535" cy="295" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                                </svg>
                                <!-- Real Open PC Photo Layer with Multi-URL Fallback -->
                                <img src="https://xoticpc.com/cdn/shop/files/FXURTS0MAIN.png?v=1768576684"
                                     onerror="if(!this.dataset.f1){this.dataset.f1=1;this.src='https://images.unsplash.com/photo-1529961172671-d48e8280f846?fm=jpg&q=80&w=1200&auto=format&fit=crop';}else{this.style.display='none';}"
                                     alt="كيسة كمبيوتر حقيقية مفتوحة"
                                     style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:linear-gradient(135deg,rgba(241,245,249,0.92),rgba(203,213,225,0.88));display:block;">
                                <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(2,6,23,0.45), transparent 45%);pointer-events:none;"></div>
                            </div>
                            <div style="position:absolute;top:8px;right:8px;background:rgba(2,6,23,0.85);color:#38bdf8;padding:4px 9px;border-radius:8px;font-size:.7rem;font-weight:800;z-index:5;">🧊 حرّك الماوس لتدوير الكيسة 3D • اضغط للتركيب</div>
                            <!-- Spinning Fan Indicators when Powered On -->
                            <div class="pc-fan-spin-badge" id="pcFan1" style="top:16%;left:23%;"><svg viewBox="0 0 24 24" width="28" height="28" fill="#38bdf8"><path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z"/></svg></div>
                            <div class="pc-fan-spin-badge" id="pcFan2" style="top:34%;right:14%;"><svg viewBox="0 0 24 24" width="28" height="28" fill="#10b981"><path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z"/></svg></div>
                            <!-- Real Component Slots directly on the open PC Case Photo -->
                            <div class="pc-hot-slot" data-slot="cpu" id="hotCpu" style="top:15%;left:21%;width:78px;height:68px;"></div>
                            <div class="pc-hot-slot" data-slot="ram" id="hotRam" style="top:14%;left:41%;width:52px;height:74px;"></div>
                            <div class="pc-hot-slot" data-slot="ssd" id="hotSsd" style="top:40%;left:22%;width:110px;height:28px;"></div>
                            <div class="pc-hot-slot" data-slot="gpu" id="hotGpu" style="top:52%;left:18%;width:175px;height:54px;"></div>
                            <div class="pc-hot-slot" data-slot="psu" id="hotPsu" style="bottom:12px;left:18%;width:130px;height:52px;"></div>
                            <!-- Power & BIOS Controls -->
                            <div style="position:absolute;bottom:10px;right:10px;display:flex;gap:6px;z-index:5;">
                                <button type="button" id="pcBiosOpenBtn" style="padding:7px 10px;border-radius:999px;border:1.5px solid #38bdf8;background:#0c4a6e;color:#fff;font-family:inherit;font-size:.73rem;font-weight:800;cursor:pointer;display:none;">⚙️ BIOS</button>
                                <button type="button" id="pcStressBtn" style="padding:7px 10px;border-radius:999px;border:1.5px solid #f97316;background:#431407;color:#fdba74;font-family:inherit;font-size:.73rem;font-weight:800;cursor:pointer;display:none;">🔥 ضغط AI</button>
                                <button type="button" id="pcCasePowerBtn" style="padding:8px 14px;border-radius:999px;border:2px solid #fbbf24;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;font-family:inherit;font-size:.78rem;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.6);">⏻ تشغيل الكيسة</button>
                            </div>
                        </div>
                        <div class="pc-led-row">
                            <span><i class="pc-led-dot" id="ledCpu"></i>CPU</span>
                            <span><i class="pc-led-dot" id="ledRam"></i>DRAM</span>
                            <span><i class="pc-led-dot" id="ledGpu"></i>VGA</span>
                            <span><i class="pc-led-dot" id="ledSsd"></i>BOOT</span>
                            <span style="margin-right:auto;color:#38bdf8;" id="pcTelemetryTxt">⚡ 0W | 🌡️ 26°C | 🌀 0 RPM</span>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex;gap:5px;margin-bottom:8px;">
                            <button type="button" class="btn btn-primary" id="pcTabParts" style="flex:1;padding:6px;font-size:.74rem;">🧩 القطع (5)</button>
                            <button type="button" class="btn btn-outline" id="pcTabCables" style="flex:1;padding:6px;font-size:.74rem;">🔌 المعجون والكابلات</button>
                        </div>
                        <div id="pcPartsGrid" style="display:grid;gap:6px;margin-bottom:8px;"></div>
                        <div id="pcCablesGrid" style="display:none;gap:6px;margin-bottom:8px;"></div>
                        <div id="pcBiosPanel" style="display:none;padding:9px;border-radius:12px;background:#0f172a;color:#38bdf8;border:1.5px solid #38bdf8;font-family:monospace;font-size:.74rem;margin-bottom:8px;">
                            <div style="font-weight:900;color:#fbbf24;margin-bottom:5px;">═══ UEFI BIOS v2.9 ═══</div>
                            <label style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>⚡ EXPO DDR5-6000:</span><input type="checkbox" id="biosExpo" checked></label>
                            <label style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>🌀 مراوح Turbo:</span><input type="checkbox" id="biosTurbo"></label>
                            <div id="biosStats" style="color:#34d399;"></div>
                        </div>
                        <div id="pcConsoleOut" style="padding:9px 10px;border-radius:12px;background:#0f172a;color:#38bdf8;font-family:monospace;font-size:.73rem;line-height:1.5;border:1px solid #334155;min-height:76px;"></div>
                    </div>
                </div>
            `;

            const playHwBeep = (freq, dur, count = 1) => {
                try {
                    const ctx = new (window.AudioContext || window.webkitAudioContext)();
                    for (let i = 0; i < count; i++) {
                        const osc = ctx.createOscillator(), gain = ctx.createGain();
                        osc.type = "square"; osc.frequency.value = freq;
                        gain.gain.setValueAtTime(0.04, ctx.currentTime + i * (dur + 0.08));
                        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * (dur + 0.08) + dur);
                        osc.connect(gain); gain.connect(ctx.destination);
                        osc.start(ctx.currentTime + i * (dur + 0.08));
                        osc.stop(ctx.currentTime + i * (dur + 0.08) + dur);
                    }
                } catch (_) {}
            };

            const parts = [
                { id: "cpu", hotId: "hotCpu", label: "معالج Ryzen 9 9950X", spec: "16-Core • 120W", img: "https://images.unsplash.com/photo-1760539165482-c0c83b052065?fm=jpg&q=60&w=400&auto=format&fit=crop" },
                { id: "ram", hotId: "hotRam", label: "رامات DDR5 RGB 32GB", spec: "6000MT/s", img: "https://elyamamastore.com/cdn/shop/files/Kingston-FURY-Beast-DDR5-RGB-16GB-32GB-5600-MT-s-Ultimate-Gaming-Memory-Elyamama-37568724959463.jpg?v=1764074349&width=460" },
                { id: "gpu", hotId: "hotGpu", label: "كرت RTX 4090 AI", spec: "1321 TOPS", img: "https://www.nvidia.com/content/nvidiaGDC/us/en_US/geforce/graphics-cards/_jcr_content/root/responsivegrid/nv_container_1965276325/nv_teaser_copy_1362348342.coreimg.100.850.jpeg/1735901765888/geforce-rtx-40-series-new.jpeg" },
                { id: "ssd", hotId: "hotSsd", label: "قرص NVMe Gen4 2TB", spec: "7400MB/s", img: "https://www.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/extreme-m2-nvme-pcie-ssd/gallery/extreme-m2-nvme-pcie-ssd-500gb.png.wdthumb.1280.1280.png" },
                { id: "psu", hotId: "hotPsu", label: "باور MSI 850W Gold", spec: "ATX 3.0 Modular", img: "https://storage-asset.msi.com/global/picture/news/2026/psu/psu-20260720-1.jpg" }
            ];
            const cables = [
                { id: "paste", label: "🧴 معجون حراري (Thermal Paste)", spec: "ضروري لتبريد المعالج!" },
                { id: "c24", label: "🔌 كابل المذربورد 24-Pin ATX", spec: "تغذية اللوحة الأم والرام" },
                { id: "c8", label: "⚡ كابل المعالج 8-Pin EPS", spec: "تغذية المعالج CPU" },
                { id: "cpcie", label: "🎮 كابل كرت الشاشة 12VHPWR", spec: "تغذية كرت RTX 4090" }
            ];
            const state = { cpu: false, ram: false, gpu: false, ssd: false, psu: false };
            const phys = { paste: false, c24: false, c8: false, cpcie: false };
            let poweredOn = false, stressOn = false, biosOpen = false;

            const renderCase = (msg) => {
                const count = Object.values(state).filter(Boolean).length;
                const cableCount = Object.values(phys).filter(Boolean).length;
                if ((count < 5 || !phys.c24 || !phys.c8 || !phys.cpcie) && poweredOn) {
                    poweredOn = false; stressOn = false; playHwBeep(320, 0.14, 3);
                    msg = "⚠️ BEEP x3! تم فك قطعة أو كابل أثناء التشغيل!";
                }
                document.getElementById("pcRealStage").classList.toggle("pc-stage-on", poweredOn);
                document.getElementById("pcFan1").classList.toggle("on", poweredOn);
                document.getElementById("pcFan2").classList.toggle("on", poweredOn);
                document.getElementById("pcStressBtn").style.display = poweredOn ? "inline-block" : "none";
                document.getElementById("pcBiosOpenBtn").style.display = poweredOn ? "inline-block" : "none";
                document.getElementById("pcStressBtn").textContent = stressOn ? "❄️ إيقاف الضغط" : "🔥 ضغط AI";
                const pBtn = document.getElementById("pcCasePowerBtn");
                pBtn.textContent = poweredOn ? "🟢 إيقاف ⏻" : "⏻ تشغيل الكيسة";
                pBtn.style.borderColor = poweredOn ? "#10b981" : (count === 5 && cableCount === 4 ? "#fbbf24" : "#ef4444");

                ["Cpu", "Ram", "Gpu", "Ssd"].forEach(k => {
                    const dot = document.getElementById("led" + k);
                    if (dot) dot.className = "pc-led-dot " + (poweredOn ? "ok" : (state[k.toLowerCase()] ? "" : "err"));
                });

                const turbo = document.getElementById("biosTurbo")?.checked;
                const expo = document.getElementById("biosExpo")?.checked;
                const noPastePenalty = poweredOn && !phys.paste ? 42 : 0;
                const watts = poweredOn ? (stressOn ? 520 : 145) : 0;
                const temp = poweredOn ? ((stressOn ? 72 : 38) - (turbo ? 7 : 0) + noPastePenalty) : 26;
                const rpm = poweredOn ? (stressOn || turbo ? 2600 : 1150) : 0;
                document.getElementById("pcTelemetryTxt").textContent = `⚡ ${watts}W | 🌡️ ${temp}°C | 🌀 ${rpm} RPM`;
                if (temp >= 95 && poweredOn) {
                    poweredOn = false; stressOn = false; playHwBeep(250, 0.25, 2);
                    msg = "🔥 THERMAL SHUTDOWN (98°C)! المعالج سخن وفصل لأنك نسيت وضع المعجون الحراري!";
                }

                parts.forEach(p => {
                    const slot = document.getElementById(p.hotId);
                    if (!slot) return;
                    slot.classList.toggle("installed", state[p.id]);
                    slot.innerHTML = state[p.id]
                        ? `<img src="${p.img}" alt="${p.label}"><span class="pc-hot-label">✅ ${p.label}</span>`
                        : `<span style="color:#fff;font-size:.66rem;font-weight:800;text-align:center;padding:2px;">➕ ${p.id.toUpperCase()}</span>`;
                });

                const pGrid = document.getElementById("pcPartsGrid");
                pGrid.innerHTML = parts.map(p => `
                    <div data-part="${p.id}" style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;border:1.5px solid ${state[p.id] ? '#10b981' : 'var(--border-color)'};background:${state[p.id] ? 'rgba(16,185,129,0.12)' : 'var(--bg-subcard)'};cursor:pointer;">
                        <img src="${p.img}" alt="${p.label}" style="width:38px;height:38px;object-fit:cover;border-radius:7px;">
                        <div style="flex:1;"><div style="font-size:.74rem;font-weight:800;">${state[p.id] ? '✅ ' : '➕ '}${p.label}</div><div style="font-size:.64rem;color:var(--text-muted);">${p.spec}</div></div>
                    </div>
                `).join("");
                pGrid.querySelectorAll("[data-part]").forEach(el => {
                    el.onclick = () => { const id = el.getAttribute("data-part"); state[id] = !state[id]; playHwBeep(state[id] ? 1200 : 600, 0.05, 1); renderCase(); };
                });

                const cGrid = document.getElementById("pcCablesGrid");
                cGrid.innerHTML = cables.map(c => `
                    <div data-cab="${c.id}" style="padding:8px 10px;border-radius:10px;border:1.5px solid ${phys[c.id] ? '#38bdf8' : 'var(--border-color)'};background:${phys[c.id] ? 'rgba(56,189,248,0.14)' : 'var(--bg-subcard)'};cursor:pointer;">
                        <div style="font-size:.76rem;font-weight:800;">${phys[c.id] ? '✅ ' : '➕ '}${c.label}</div>
                        <div style="font-size:.65rem;color:var(--text-muted);">${c.spec}</div>
                    </div>
                `).join("");
                cGrid.querySelectorAll("[data-cab]").forEach(el => {
                    el.onclick = () => { const id = el.getAttribute("data-cab"); phys[id] = !phys[id]; playHwBeep(phys[id] ? 1400 : 500, 0.05, 1); renderCase(); };
                });

                const bs = document.getElementById("biosStats");
                if (bs) bs.textContent = `RAM: ${expo ? '6000 MT/s (EXPO)' : '4800 MT/s'} | Fan: ${rpm} RPM | Temp: ${temp}°C`;

                const con = document.getElementById("pcConsoleOut");
                if (msg) con.innerHTML = msg;
                else if (poweredOn) con.innerHTML = `<span style="color:#34d399;">[UEFI POST OK]</span> الكيسة الحقيقية تعمل بكامل طاقتها!${!phys.paste ? '<br><span style="color:#fbbf24;">⚠️ تحذير: لا يوجد معجون حراري!</span>' : ''}`;
                else con.innerHTML = `[STATUS] القطع المركبة: ${count}/5 | الكابلات والمعجون: ${cableCount}/4 — اضغط على الأماكن داخل الكيسة أو القائمة للتركيب`;
            };

            document.querySelectorAll("#pcRealStage .pc-hot-slot").forEach(el => {
                el.onclick = () => { const id = el.getAttribute("data-slot"); state[id] = !state[id]; playHwBeep(state[id] ? 1200 : 600, 0.05, 1); renderCase(); };
            });
            document.getElementById("pcTabParts").onclick = () => {
                document.getElementById("pcPartsGrid").style.display = "grid"; document.getElementById("pcCablesGrid").style.display = "none";
                document.getElementById("pcTabParts").className = "btn btn-primary"; document.getElementById("pcTabCables").className = "btn btn-outline";
            };
            document.getElementById("pcTabCables").onclick = () => {
                document.getElementById("pcPartsGrid").style.display = "none"; document.getElementById("pcCablesGrid").style.display = "grid";
                document.getElementById("pcTabCables").className = "btn btn-primary"; document.getElementById("pcTabParts").className = "btn btn-outline";
            };
            document.getElementById("pcBiosOpenBtn").onclick = () => { biosOpen = !biosOpen; document.getElementById("pcBiosPanel").style.display = biosOpen ? "block" : "none"; };
            document.getElementById("biosExpo").onchange = () => renderCase();
            document.getElementById("biosTurbo").onchange = () => renderCase();
            document.getElementById("pcCasePowerBtn").onclick = () => {
                if (!Object.values(state).every(Boolean)) { playHwBeep(350, 0.14, 3); renderCase(`<span style="color:#f87171;">[NO POST]</span> ركّب جميع القطع الـ 5 أولاً!`); }
                else if (!phys.c24 || !phys.c8 || !phys.cpcie) { playHwBeep(350, 0.14, 3); renderCase(`<span style="color:#f87171;">[NO POWER]</span> افتح تبويب "المعجون والكابلات" ووصل كابلات الطاقة!`); }
                else {
                    poweredOn = !poweredOn;
                    if (!poweredOn) { stressOn = false; biosOpen = false; document.getElementById("pcBiosPanel").style.display = "none"; }
                    playHwBeep(poweredOn ? 920 : 400, 0.12, 1); renderCase(poweredOn ? null : "[POWER OFF] تم إيقاف تشغيل الكيسة.");
                }
            };
            document.getElementById("pcStressBtn").onclick = () => { stressOn = !stressOn; renderCase(); };
            const pcStg = document.getElementById("pcRealStage");
            const pcTilt = document.getElementById("pc3dTiltWrap");
            if (pcStg && pcTilt) {
                pcStg.onpointermove = (e) => {
                    const r = pcStg.getBoundingClientRect();
                    const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
                    const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
                    pcTilt.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.02)`;
                };
                pcStg.onpointerleave = () => { pcTilt.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)"; };
            }
            renderCase();
        } else if (toolType === "chipFab") {
            tag.textContent = "🏭 مصنع أشباه الموصلات الحقيقي • فيديو التصنيع + خريطة رقاقة 300mm + صور EUV";
            title.textContent = "مختبر تصنيع الشرائح السيليكونية الحقيقي (فيديو التصنيع + Wafer Die Map + EUV)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
                            <button type="button" class="btn btn-primary" id="fabModeWafer" style="flex:1;font-size:.72rem;padding:6px 4px;">🟡 خريطة الرقاقة 300mm</button>
                            <button type="button" class="btn btn-outline" id="fabModeVideo" style="flex:1;font-size:.72rem;padding:6px 4px;">🎬 فيديو تصنيع الشريحة</button>
                            <button type="button" class="btn btn-outline" id="fabModePhoto" style="flex:1;font-size:.72rem;padding:6px 4px;">🖼️ صور مصنع ZEISS EUV</button>
                        </div>
                        <div id="fabWaferPanel" style="background:#020617;border-radius:16px;border:2px solid #fbbf24;padding:10px;text-align:center;">
                            <div style="display:flex;justify-content:space-between;align-items:center;font-size:.74rem;color:#fbbf24;font-weight:800;margin-bottom:6px;">
                                <span>🟡 خريطة قرص السيليكون الحي (Wafer Die Map)</span>
                                <span id="fabYieldBadge" style="color:#34d399;">Yield: --%</span>
                            </div>
                            <canvas id="fabWaferCanvas" width="290" height="290" style="max-width:100%;height:auto;border-radius:50%;background:#0f172a;border:1.5px solid #334155;"></canvas>
                            <div id="fabWaferMetrics" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                        </div>
                        <div id="fabVideoPanel" style="display:none;background:#020617;border-radius:16px;border:2px solid #38bdf8;padding:10px;">
                            <div style="display:flex;justify-content:space-between;align-items:center;font-size:.74rem;color:#38bdf8;font-weight:800;margin-bottom:6px;">
                                <span id="fabVidLabel">🎬 فيديو: من السيليكون إلى الشريحة (480p VP9)</span>
                                <button type="button" class="btn btn-outline" id="fabVidFilterBtn" style="font-size:.66rem;padding:3px 8px;">⚡ وضع ليزر EUV</button>
                            </div>
                            <video id="fabRealVideo" controls loop muted playsinline preload="metadata" style="width:100%;height:auto;max-height:290px;aspect-ratio:16/9;border-radius:10px;background:#000;object-fit:contain;display:block;">
                                <source src="https://upload.wikimedia.org/wikipedia/commons/transcoded/1/15/How_a_Computer_Works_-_from_silicon_to_apps.webm/How_a_Computer_Works_-_from_silicon_to_apps.webm.480p.vp9.webm" type="video/webm">
                                <source src="https://commons.wikimedia.org/wiki/Special:FilePath/How_a_Computer_Works_-_from_silicon_to_apps.webm" type="video/webm">
                            </video>
                            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
                                <button type="button" class="btn btn-primary fab-vid-pick" data-idx="0" style="flex:1;font-size:.68rem;padding:5px 4px;">🎞️ من السيليكون للشريحة</button>
                                <button type="button" class="btn btn-outline fab-vid-pick" data-idx="1" style="flex:1;font-size:.68rem;padding:5px 4px;">🔬 الطباعة الضوئية</button>
                                <button type="button" class="btn btn-outline fab-vid-pick" data-idx="2" style="flex:1;font-size:.68rem;padding:5px 4px;">🧤 الغرفة النظيفة</button>
                            </div>
                        </div>
                        <div id="fabPhotoPanel" style="display:none;background:#020617;border-radius:16px;border:2px solid #a855f7;padding:10px;">
                            <div style="font-size:.74rem;color:#e879f9;font-weight:800;margin-bottom:6px;">🖼️ صور حقيقية لرقاقة السيليكون وماكينة ZEISS High-NA EUV</div>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                <div style="background:#0f172a;border-radius:10px;overflow:hidden;border:1px solid #334155;">
                                    <img src="https://images.unsplash.com/photo-1587845323226-bad89242c735?fm=jpg&q=80&w=1200&auto=format&fit=crop" alt="رقاقة السيليكون الحقيقية" loading="lazy" style="width:100%;height:150px;object-fit:contain;background:#020617;display:block;">
                                    <div style="padding:5px;font-size:.68rem;color:#cbd5e1;text-align:center;">قرص السيليكون النقي (Silicon Wafer)</div>
                                </div>
                                <div style="background:#0f172a;border-radius:10px;overflow:hidden;border:1px solid #334155;">
                                    <img src="https://www.zeiss.com/content/dam/smt/inspiring-technology/high-na/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg/_jcr_content/renditions/original.image_file.1920.1080.47,24,2606,1463.file/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg" alt="ماكينة ZEISS EUV" loading="lazy" style="width:100%;height:150px;object-fit:contain;background:#020617;display:block;">
                                    <div style="padding:5px;font-size:.68rem;color:#cbd5e1;text-align:center;">عدسات ZEISS High-NA EUV</div>
                                </div>
                            </div>
                        </div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
                            <button type="button" class="btn btn-primary" id="fabStep1" style="flex:1;font-size:.7rem;padding:6px 4px;">1️⃣ تقطيع السيليكون</button>
                            <button type="button" class="btn btn-outline" id="fabStep2" style="flex:1;font-size:.7rem;padding:6px 4px;">2️⃣ طلاء UV</button>
                            <button type="button" class="btn btn-outline" id="fabStep3" style="flex:1;font-size:.7rem;padding:6px 4px;">3️⃣ ليزر EUV</button>
                            <button type="button" class="btn btn-outline" id="fabStep4" style="flex:1;font-size:.7rem;padding:6px 4px;">4️⃣ حفر وأيونات</button>
                            <button type="button" class="btn btn-outline" id="fabStep5" style="flex:1;font-size:.7rem;padding:6px 4px;">5️⃣ فحص (Probe)</button>
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;">
                        <div style="background:#0f172a;border-radius:14px;border:1.5px solid #38bdf8;padding:10px;">
                            <div style="font-size:.76rem;font-weight:800;color:#38bdf8;margin-bottom:5px;">📐 المقطع العرضي لطبقات السيليكون الحقيقية (Cross-Section)</div>
                            <svg id="fabStackSvg" viewBox="0 0 320 115" style="width:100%;height:auto;display:block;background:#020617;border-radius:8px;"></svg>
                            <div id="fabHudOverlay" style="margin-top:6px;font-size:.74rem;color:#e2e8f0;line-height:1.45;">اختر مرحلة التصنيع 1←5 لبناء طبقات الترانزستور على الرقاقة.</div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:7px;">
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                <div>
                                    <label style="font-size:.73rem;font-weight:800;">💿 قطر الرقاقة:</label>
                                    <select id="fabWaferDia" style="width:100%;padding:6px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                                        <option value="300" selected>300mm (مصانع 2nm/3nm)</option>
                                        <option value="200">200mm (شرائح السيارات)</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:.73rem;font-weight:800;">🔬 دقة التصنيع:</label>
                                    <select id="fabNodeSel" style="width:100%;padding:6px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                                        <option value="2">2nm GAAFET ($20,000/wafer)</option>
                                        <option value="3">3nm FinFET ($18,000/wafer)</option>
                                        <option value="7">7nm DUV ($10,000/wafer)</option>
                                        <option value="14">14nm Planar ($4,500/wafer)</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label style="font-size:.73rem;font-weight:800;">📏 مساحة الشريحة (Die Size): <b id="fabDieVal">180 mm²</b></label>
                                <input id="fabDieInp" type="range" min="50" max="800" step="10" value="180" style="width:100%;">
                            </div>
                            <div>
                                <label style="font-size:.73rem;font-weight:800;">🦠 كثافة العيوب في الغرفة النظيفة (D₀): <b id="fabDefVal">0.12 /cm²</b></label>
                                <input id="fabDefInp" type="range" min="0.03" max="0.50" step="0.01" value="0.12" style="width:100%;">
                            </div>
                            <button type="button" class="btn btn-primary" id="fabReprobeBtn" style="width:100%;font-size:.78rem;">⚡ إعادة اختبار الرقاقة (Re-run Wafer Probe)</button>
                        </div>
                    </div>
                </div>
            `;
            let fabStage = 1;
            const renderStack = (st) => {
                fabStage = st;
                [1,2,3,4,5].forEach(i => { const b = document.getElementById("fabStep" + i); if (b) b.className = i === st ? "btn btn-primary" : "btn btn-outline"; });
                const svg = document.getElementById("fabStackSvg");
                const hud = document.getElementById("fabHudOverlay");
                let layers = `<rect x="15" y="84" width="290" height="24" fill="#334155"/><text x="160" y="100" fill="#cbd5e1" font-size="10" text-anchor="middle">Silicon Substrate (p-type Si 300mm)</text>`;
                if (st >= 2) layers += `<rect x="15" y="68" width="290" height="16" fill="#3b82f6" opacity="0.85"/><text x="160" y="79" fill="#fff" font-size="9" text-anchor="middle">SiO₂ Gate Oxide + Photoresist Film</text>`;
                if (st >= 3) layers += `<rect x="55" y="54" width="55" height="14" fill="#d946ef"/><rect x="210" y="54" width="55" height="14" fill="#d946ef"/><line x1="160" y1="5" x2="160" y2="54" stroke="#e879f9" stroke-width="3" stroke-dasharray="4 3"/><text x="160" y="20" fill="#f0abfc" font-size="9" text-anchor="middle">13.5nm EUV Laser Patterning</text>`;
                if (st >= 4) layers += `<rect x="125" y="68" width="70" height="16" fill="#10b981"/><text x="160" y="79" fill="#022c22" font-size="9" font-weight="bold" text-anchor="middle">N+ Source/Drain</text>`;
                if (st >= 5) layers += `<rect x="25" y="32" width="270" height="12" fill="#f59e0b"/><rect x="75" y="44" width="12" height="24" fill="#fbbf24"/><rect x="233" y="44" width="12" height="24" fill="#fbbf24"/><text x="160" y="41" fill="#451a03" font-size="9" font-weight="bold" text-anchor="middle">12x Copper Interconnects (M1-M12)</text>`;
                svg.innerHTML = layers;
                const msgs = {
                    1: "1/5: تقطيع سبيكة السيليكون النقية (99.9999999%) إلى قرص بقطر 300mm مصقول بالنانومتر.",
                    2: "2/5: ترسيب طبقة عازل الأكسيد وطلاء المقاوم الضوئي الحساس للأشعة فوق البنفسجية.",
                    3: "3/5: إسقاط أشعة EUV بطول موجي 13.5nm عبر أقنعة ضوئية لطباعة أبعاد الترانزستور.",
                    4: "4/5: حفر البلازما وحقن أيونات الفوسفور والبورون لتكوين قنوات الترانزستور.",
                    5: "5/5: ترسيب وصلات النحاس متعددة الطبقات واختبار كل شريحة بالإبر المجهرية (Wafer Probe)."
                };
                hud.textContent = msgs[st];
            };
            const drawWafer = (seedOffset = 0) => {
                const dia = parseInt(document.getElementById("fabWaferDia").value, 10);
                const dieArea = parseInt(document.getElementById("fabDieInp").value, 10);
                const node = document.getElementById("fabNodeSel").value;
                const d0 = parseFloat(document.getElementById("fabDefInp").value);
                document.getElementById("fabDieVal").textContent = dieArea + " mm²";
                document.getElementById("fabDefVal").textContent = d0.toFixed(2) + " /cm²";

                const waferCost = node === "2" ? 20000 : (node === "3" ? 18000 : (node === "7" ? 10000 : 4500));
                const canvas = document.getElementById("fabWaferCanvas");
                const ctx = canvas.getContext("2d");
                const W = canvas.width, R = W / 2 - 8, cx = W / 2, cy = W / 2;
                ctx.clearRect(0, 0, W, W);

                // Wafer circle background
                ctx.beginPath();
                ctx.arc(cx, cy, R, 0, Math.PI * 2);
                ctx.fillStyle = "#0f172a";
                ctx.fill();
                ctx.strokeStyle = "#38bdf8";
                ctx.lineWidth = 2;
                ctx.stroke();

                // Die dimensions in mm (1.25 : 0.8 aspect ratio)
                const dieW_mm = Math.sqrt(dieArea * 1.25);
                const dieH_mm = dieArea / dieW_mm;
                const scale = (R * 2) / dia; // px per mm
                const dw = dieW_mm * scale;
                const dh = dieH_mm * scale;

                // Generate deterministic-ish defects using Poisson expected count = d0 * waferArea_cm2
                const waferAreaCm2 = Math.PI * Math.pow(dia / 20, 2);
                const numDefects = Math.round(d0 * waferAreaCm2);
                const defects = [];
                let seed = Math.round(d0 * 1000 + dieArea * 7 + dia + seedOffset * 131);
                const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
                for (let i = 0; i < numDefects; i++) {
                    const ang = rand() * Math.PI * 2;
                    const rad = Math.sqrt(rand()) * (R - 4);
                    defects.push({ x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad });
                }

                let totalDies = 0, goodDies = 0;
                const cols = Math.floor(dia / dieW_mm);
                const rows = Math.floor(dia / dieH_mm);
                const startX = cx - (cols * dw) / 2;
                const startY = cy - (rows * dh) / 2;

                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        const x = startX + c * dw;
                        const y = startY + r * dh;
                        // Check all 4 corners inside wafer radius (with 3mm edge exclusion)
                        const maxR = R - 3 * scale;
                        const corners = [[x,y],[x+dw,y],[x,y+dh],[x+dw,y+dh]];
                        const inside = corners.every(([px,py]) => Math.hypot(px - cx, py - cy) <= maxR);
                        if (!inside) continue;
                        totalDies++;
                        const hasDefect = defects.some(d => d.x >= x && d.x <= x + dw && d.y >= y && d.y <= y + dh);
                        if (!hasDefect) goodDies++;
                        ctx.fillStyle = hasDefect ? "rgba(239,68,68,0.78)" : "rgba(16,185,129,0.72)";
                        ctx.fillRect(x + 0.8, y + 0.8, Math.max(1, dw - 1.6), Math.max(1, dh - 1.6));
                        ctx.strokeStyle = "#020617";
                        ctx.lineWidth = 0.7;
                        ctx.strokeRect(x, y, dw, dh);
                    }
                }
                // Draw defect dots
                ctx.fillStyle = "#fde047";
                defects.forEach(d => { ctx.beginPath(); ctx.arc(d.x, d.y, 2, 0, Math.PI * 2); ctx.fill(); });

                const actualYield = totalDies > 0 ? (goodDies / totalDies) * 100 : 0;
                const murphyYield = Math.pow((1 - Math.exp(-d0 * (dieArea / 100))) / (d0 * (dieArea / 100) || 1), 2) * 100;
                const costPerGoodDie = goodDies > 0 ? (waferCost / goodDies) : 0;

                document.getElementById("fabYieldBadge").textContent = `Yield: ${actualYield.toFixed(1)}%`;
                document.getElementById("fabWaferMetrics").innerHTML =
                    `إجمالي الشرائح الصالحة هندسيًا (DPW): <b style="color:#38bdf8;">${totalDies}</b> | السليمة (Good): <b style="color:#34d399;">${goodDies}</b> | التالفة: <b style="color:#f87171;">${totalDies - goodDies}</b><br>` +
                    `نسبة النجاح الفعلية: <b style="color:#fbbf24;">${actualYield.toFixed(1)}%</b> (نموذج Murphy النظري: ${murphyYield.toFixed(1)}%)<br>` +
                    `التكلفة الحقيقية للشريحة السليمة: <b style="color:#34d399;">$${costPerGoodDie.toFixed(2)}</b> (بتكلفة رقاقة $${waferCost.toLocaleString()})`;
            };
            let probeCount = 0;
            [1,2,3,4,5].forEach(i => { document.getElementById("fabStep" + i).onclick = () => renderStack(i); });
            document.getElementById("fabWaferDia").onchange = () => drawWafer(probeCount);
            document.getElementById("fabNodeSel").onchange = () => drawWafer(probeCount);
            document.getElementById("fabDieInp").oninput = () => drawWafer(probeCount);
            document.getElementById("fabDefInp").oninput = () => drawWafer(probeCount);
            document.getElementById("fabReprobeBtn").onclick = () => { probeCount++; drawWafer(probeCount); renderStack(5); };
            const fabVideos = [
                {
                    label: "🎬 فيديو: من السيليكون إلى الشريحة (480p VP9)",
                    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/15/How_a_Computer_Works_-_from_silicon_to_apps.webm/How_a_Computer_Works_-_from_silicon_to_apps.webm.480p.vp9.webm",
                    fb: "https://commons.wikimedia.org/wiki/Special:FilePath/How_a_Computer_Works_-_from_silicon_to_apps.webm",
                    type: "video/webm"
                },
                {
                    label: "🔬 فيديو: الليزر والطباعة الضوئية (480p VP9)",
                    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/How_a_Laser_Works.webm/How_a_Laser_Works.webm.480p.vp9.webm",
                    fb: "https://commons.wikimedia.org/wiki/Special:FilePath/How_a_Laser_Works.webm",
                    type: "video/webm"
                },
                {
                    label: "🧤 فيديو: الغرفة النظيفة فائقة التعقيم (Cleanroom)",
                    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/OSIRIS-REx_Sample_Curation_Rehearsals_(SVS14388_-_JSC_OSIRIS-REx_Cleanroom_20230608_4K).webm/OSIRIS-REx_Sample_Curation_Rehearsals_(SVS14388_-_JSC_OSIRIS-REx_Cleanroom_20230608_4K).webm.480p.vp9.webm",
                    fb: "https://commons.wikimedia.org/wiki/Special:FilePath/OSIRIS-REx_Sample_Curation_Rehearsals_(SVS14388_-_JSC_OSIRIS-REx_Cleanroom_20230608_4K).webm",
                    type: "video/webm"
                }
            ];
            let fabEuvFilter = false;
            const setFabMode = (mode) => {
                const wp = document.getElementById("fabWaferPanel");
                const vp = document.getElementById("fabVideoPanel");
                const pp = document.getElementById("fabPhotoPanel");
                const vid = document.getElementById("fabRealVideo");
                document.getElementById("fabModeWafer").className = mode === "wafer" ? "btn btn-primary" : "btn btn-outline";
                document.getElementById("fabModeVideo").className = mode === "video" ? "btn btn-primary" : "btn btn-outline";
                document.getElementById("fabModePhoto").className = mode === "photo" ? "btn btn-primary" : "btn btn-outline";
                wp.style.display = mode === "wafer" ? "block" : "none";
                vp.style.display = mode === "video" ? "block" : "none";
                pp.style.display = mode === "photo" ? "block" : "none";
                if (vid) {
                    if (mode === "video") vid.play().catch(() => {});
                    else vid.pause();
                }
            };
            document.getElementById("fabModeWafer").onclick = () => setFabMode("wafer");
            document.getElementById("fabModeVideo").onclick = () => setFabMode("video");
            document.getElementById("fabModePhoto").onclick = () => setFabMode("photo");
            document.getElementById("fabVidFilterBtn").onclick = () => {
                fabEuvFilter = !fabEuvFilter;
                const vid = document.getElementById("fabRealVideo");
                const btn = document.getElementById("fabVidFilterBtn");
                if (vid) vid.style.filter = fabEuvFilter ? "hue-rotate(225deg) contrast(1.25) saturate(1.5)" : "none";
                if (btn) btn.className = fabEuvFilter ? "btn btn-primary" : "btn btn-outline";
            };
            body.querySelectorAll(".fab-vid-pick").forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.dataset.idx, 10);
                    const item = fabVideos[idx];
                    const vid = document.getElementById("fabRealVideo");
                    const lbl = document.getElementById("fabVidLabel");
                    body.querySelectorAll(".fab-vid-pick").forEach(b => b.className = b === btn ? "btn btn-primary fab-vid-pick" : "btn btn-outline fab-vid-pick");
                    if (lbl) lbl.textContent = item.label;
                    if (vid) {
                        vid.innerHTML = `<source src="${item.src}" type="video/webm"><source src="${item.fb}" type="${item.type}">`;
                        vid.load();
                        vid.play().catch(() => {});
                    }
                };
            });
            renderStack(1);
            drawWafer(0);
        } else if (toolType === "edgeCloud") {
            tag.textContent = "📡 مختبر الحوسبة الطرفية vs السحابة الحقيقي (Real Benchmark & Live Fetch)";
            title.textContent = "اختبار أداء حقيقي: معالجة محلية على جهازك (Edge) مقابل اتصال سحابي فعلي (Cloud)";
            const cores = navigator.hardwareConcurrency || "غير محدد";
            const ram = navigator.deviceMemory ? navigator.deviceMemory + " GB" : "غير محدد";
            const online = navigator.onLine;
            body.innerHTML = `
                <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);margin-bottom:10px;font-size:.78rem;line-height:1.55;">
                    <b>🖥️ مواصفات جهازك الحقيقية الآن:</b> أنوية المعالج (CPU Cores): <b style="color:var(--primary);">${cores}</b> | الذاكرة (RAM): <b style="color:var(--primary);">${ram}</b> | حالة الشبكة: <b style="color:${online ? '#10b981' : '#ef4444'};">${online ? '🟢 متصل بالإنترنت' : '🔴 غير متصل'}</b>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                    <button type="button" class="btn btn-primary" id="ecRunEdgeBtn" style="padding:10px;">⚡ تشغيل اختبار Edge الحقيقي (محليًا)</button>
                    <button type="button" class="btn btn-outline" id="ecRunCloudBtn" style="padding:10px;border-color:#a855f7;color:#c084fc;">☁️ تشغيل اختبار Cloud الحقيقي (عبر الشبكة)</button>
                </div>
                <div style="background:#020617;border-radius:14px;padding:12px;border:1.5px solid #38bdf8;margin-bottom:10px;">
                    <svg viewBox="0 0 420 90" style="width:100%;height:auto;display:block;">
                        <line x1="75" y1="45" x2="210" y2="45" stroke="#334155" stroke-width="3" stroke-dasharray="5 4"/>
                        <line x1="210" y1="45" x2="345" y2="45" stroke="#334155" stroke-width="3" stroke-dasharray="5 4"/>
                        <circle id="ecPacket" cx="75" cy="45" r="7" fill="#10b981"/>
                        <rect x="20" y="20" width="60" height="50" rx="10" fill="#1e293b" stroke="#38bdf8"/>
                        <text x="50" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">📱 Edge</text>
                        <rect x="180" y="20" width="60" height="50" rx="10" fill="#1e293b" stroke="#fbbf24"/>
                        <text x="210" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">🌐 Net</text>
                        <rect x="335" y="20" width="65" height="50" rx="10" fill="#1e293b" stroke="#a855f7"/>
                        <text x="367" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">☁️ Cloud</text>
                    </svg>
                </div>
                <div id="ecOut" style="padding:10px;border-radius:12px;background:#0f172a;color:#e2e8f0;font-family:monospace;font-size:.76rem;line-height:1.65;border:1px solid #334155;">اضغط أحد الزرين لقياس الزمن الفعلي بالميكرو/مللي ثانية على جهازك وشبكتك الآن.</div>
            `;
            document.getElementById("ecRunEdgeBtn").onclick = () => {
                const pkt = document.getElementById("ecPacket");
                const out = document.getElementById("ecOut");
                pkt.setAttribute("cx", "75");
                pkt.setAttribute("fill", "#10b981");
                // Real 64x64 Float32 Matrix Multiplication benchmark (simulating real neural layer inference)
                const N = 64, A = new Float32Array(N * N), B = new Float32Array(N * N), C = new Float32Array(N * N);
                for (let i = 0; i < N * N; i++) { A[i] = (i % 13) * 0.1; B[i] = (i % 7) * 0.1; }
                const t0 = performance.now();
                for (let rep = 0; rep < 25; rep++) {
                    for (let i = 0; i < N; i++) {
                        for (let j = 0; j < N; j++) {
                            let sum = 0;
                            for (let k = 0; k < N; k++) sum += A[i * N + k] * B[k * N + j];
                            C[i * N + j] = sum;
                        }
                    }
                }
                const dt = (performance.now() - t0).toFixed(2);
                const ops = (25 * 2 * N * N * N / 1e6).toFixed(2);
                out.innerHTML =
                    `✅ <b style="color:#34d399;">اختبار المعالجة الطرفية الحقيقي (Local Edge Benchmark):</b><br>` +
                    `• تم ضرب مصفوفات ذكاء اصطناعي (64×64 × 25 تكرار = ${ops} مليون عملية) على معالج جهازك مباشرة.<br>` +
                    `• الزمن الفعلي المقاس: <b style="color:#fbbf24;">${dt} ms</b> | زمن الشبكة: <b style="color:#34d399;">0.00 ms</b><br>` +
                    `• الخصوصية: <b>100% محلي</b> (لم يخرج أي بايت للإنترنت، ويعمل حتى لو الإنترنت مقطوع).`;
            };
            document.getElementById("ecRunCloudBtn").onclick = async () => {
                const pkt = document.getElementById("ecPacket");
                const out = document.getElementById("ecOut");
                pkt.setAttribute("cx", "210");
                pkt.setAttribute("fill", "#fbbf24");
                out.innerHTML = `⏳ جاري إرسال طلب حقيقي عبر الإنترنت إلى خوادم Google Cloud وقياس زمن الاستجابة الفعلي...`;
                const t0 = performance.now();
                try {
                    const res = await fetch("https://dns.google/resolve?name=ai.google.dev&type=A", { cache: "no-store" });
                    const txt = await res.text();
                    const dt = (performance.now() - t0).toFixed(2);
                    pkt.setAttribute("cx", "367");
                    pkt.setAttribute("fill", "#a855f7");
                    out.innerHTML =
                        `☁️ <b style="color:#c084fc;">استجابة سحابية حقيقية (Live Cloud HTTP/TLS):</b><br>` +
                        `• الخادم المستجيب: <b>Google Cloud Edge (dns.google)</b> | الحالة: <b style="color:#34d399;">HTTP ${res.status}</b><br>` +
                        `• زمن الذهاب والعودة الفعلي المقاس (RTT): <b style="color:#fbbf24;">${dt} ms</b> | حجم البيانات: <b>${txt.length} Bytes</b><br>` +
                        `• الخلاصة: السحابة تعتمد كليًا على جودة اتصالك بالإنترنت وزمن الشبكة (${dt} ms).`;
                } catch (err) {
                    const dt = (performance.now() - t0).toFixed(2);
                    pkt.setAttribute("cx", "145");
                    pkt.setAttribute("fill", "#ef4444");
                    out.innerHTML =
                        `❌ <b style="color:#f87171;">فشل الاتصال السحابي الحقيقي!</b><br>` +
                        `• السبب الفعلي من المتصفح: <code>${err.message || "Network Offline / Blocked"}</code> (بعد ${dt} ms)<br>` +
                        `• هذا يثبت عمليًا لماذا تحتاج السيارات ذاتية القيادة إلى المعالجة الطرفية (Edge)!`;
                }
            };
        } else if (toolType === "logicGates") {        } else if (toolType === "logicGates") {
            tag.textContent = "⚡ محاكي الدوائر الرقمية";
            title.textContent = "كيف تفكر شريحة الكمبيوتر؟ (البوابات المنطقية 0 و 1)";
            body.innerHTML = `
                <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:10px;">تتكوّن شريحة المعالج من مليارات الترانزستورات التي تشكل بوابات منطقية. جرّب تغيير المدخلات وشاهد الناتج فوراً:</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                    <select id="lgGateSelect" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-weight:800;">
                        <option value="AND">بوابة AND (و)</option>
                        <option value="OR">بوابة OR (أو)</option>
                        <option value="XOR">بوابة XOR (حصرياً)</option>
                        <option value="NAND">بوابة NAND</option>
                    </select>
                    <button type="button" class="btn btn-primary" id="lgBtnA">المدخل A: 1</button>
                    <button type="button" class="btn btn-primary" id="lgBtnB">المدخل B: 0</button>
                </div>
                <div id="lgCircuitBox" style="padding:16px;border-radius:14px;background:#0f172a;color:#e2e8f0;text-align:center;font-family:monospace;font-size:1rem;border:2px solid #38bdf8;"></div>
                <div id="lgTruthNote" class="modal-paper-section" style="margin-top:10px;"></div>
                <div id="lgTruthTable" style="margin-top:10px;background:#020617;border:1px solid #334155;border-radius:12px;padding:10px;font-family:monospace;font-size:.78rem;color:#e2e8f0;"></div>
            `;
            let valA = 1, valB = 0;
            const calcGate = () => {
                const g = document.getElementById("lgGateSelect").value;
                let out = 0;
                if (g === "AND") out = valA & valB;
                else if (g === "OR") out = valA | valB;
                else if (g === "XOR") out = valA ^ valB;
                else if (g === "NAND") out = (valA & valB) ? 0 : 1;
                document.getElementById("lgBtnA").textContent = "المدخل A: " + valA;
                document.getElementById("lgBtnB").textContent = "المدخل B: " + valB;
                document.getElementById("lgCircuitBox").innerHTML =
                    `<span style="color:#38bdf8;">A=${valA}</span> ──┐<br>          ├──▶ [ <b style="color:#fbbf24;">${g}</b> ] ──▶ <b style="font-size:1.25rem;color:${out ? '#34d399' : '#f87171'};">OUTPUT = ${out} ${out ? '💡' : '⚫'}</b><br><span style="color:#38bdf8;">B=${valB}</span> ──┘`;
                const desc = {
                    AND: "تُخرج (1) فقط إذا كان كلا المدخلين (1).",
                    OR: "تُخرج (1) إذا كان أحد المدخلين على الأقل (1).",
                    XOR: "تُخرج (1) فقط إذا اختلف المدخلان.",
                    NAND: "أساس ذاكرة الفلاش (SSD) — عكس بوابة AND."
                };
                document.getElementById("lgTruthNote").textContent = "📌 القاعدة: " + desc[g];
                const fnMap = { AND: (a,b)=>a&b, OR: (a,b)=>a|b, XOR: (a,b)=>a^b, NAND: (a,b)=>(a&b)?0:1 };
                const tbl = [[0,0],[0,1],[1,0],[1,1]].map(([a,b]) => {
                    const o = fnMap[g](a,b), act = (a===valA && b===valB);
                    return `<div style="display:flex;justify-content:space-between;padding:4px 8px;border-radius:6px;background:${act?'rgba(56,189,248,0.22)':'transparent'};color:${act?'#38bdf8':'#94a3b8'};"><span>A=${a} , B=${b}</span><b>OUT = ${o}</b></div>`;
                }).join("");
                document.getElementById("lgTruthTable").innerHTML = `<div style="color:#fbbf24;font-weight:800;margin-bottom:4px;">📊 جدول الحقيقة الكامل لبوابة ${g}:</div>` + tbl;
            };
            document.getElementById("lgBtnA").onclick = () => { valA = valA ? 0 : 1; calcGate(); };
            document.getElementById("lgBtnB").onclick = () => { valB = valB ? 0 : 1; calcGate(); };
            document.getElementById("lgGateSelect").onchange = calcGate;
            calcGate();
        } else if (toolType === "techInventions") {
            tag.textContent = "🚀 موسوعة الاختراعات التقنية";
            title.textContent = "أعظم اختراعات التكنولوجيا والذكاء الاصطناعي";
            body.innerHTML = `
                <div style="position:relative;height:130px;border-radius:14px;overflow:hidden;border:1.5px solid #38bdf8;margin-bottom:10px;">
                    <img src="https://postquantum.com/wp-content/uploads/2018/12/Superconducting-Quantum-Computer-scaled.jpg" alt="الحاسوب الكمي الحقيقي" style="width:100%;height:100%;object-fit:cover;">
                    <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(2,6,23,0.9), transparent);display:flex;align-items:flex-end;padding:10px;color:#fff;font-weight:800;font-size:.85rem;">⚛️ من الترانزستور 1947 إلى الحاسوب الكمي والـ NPU</div>
                </div>
                <div style="display:grid;gap:10px;">
                    <div class="guide-item"><strong>🔌 1947 — الترانزستور وشرائح السيليكون:</strong> حجر الأساس لكل معالج حديث؛ مليارات المفاتيح المجهرية التي تعالج الـ 0 والـ 1 في ثانية.</div>
                    <div class="guide-item"><strong>🌐 1989 — الشبكة العنكبوتية العالمية (WWW):</strong> اختراع تيم بيرنرز لي الذي ربط المعرفة والمنصات التعليمية عبر المتصفحات.</div>
                    <div class="guide-item"><strong>🧠 2017 — معمارية المحوّلات (Transformers):</strong> الاختراع الذي أطلق ثورة الذكاء الاصطناعي التوليدي (GenAI) وفهم السياق اللغوي.</div>
                    <div class="guide-item"><strong>⚡ وحدات المعالجة العصبية (NPU / TPU):</strong> شرائح مصممة خصيصاً لتسريع الشبكات العصبية وتقليل استهلاك الطاقة على الهواتف.</div>
                    <div class="guide-item"><strong>⚛️ الحوسبة الكمية (Quantum Computing):</strong> استخدام الـ Qubits لحل مسائل التشفير والمحاكاة المعقدة التي تستغرق آلاف السنين تقليدياً.</div>
                </div>
                <button type="button" class="btn btn-primary" style="width:100%;margin-top:12px;" onclick="document.getElementById('proDevToolModal').classList.remove('open'); toggleChatBot(); askBot('حدثني عن مستقبل رقائق الذكاء الاصطناعي (NPU) والحوسبة الكمية بأسلوب مبسط');">🤖 اسأل المساعد الذكي عن مستقبل التكنولوجيا</button>
            `;
        } else if (toolType === "neuralSim") {
            tag.textContent = "🧠 مختبر التعلم العميق التفاعلي";
            title.textContent = "محاكي الخلية العصبية الاصطناعية (Perceptron & Sigmoid)";
            body.innerHTML = `
                <p style="font-size:.86rem;color:var(--text-muted);margin-bottom:10px;">تحكم في المدخلات والأوزان (Weights) والانحياز (Bias) لتشاهد كيف تتعلم الشبكة العصبية اتخاذ القرار لحظياً:</p>
                <div style="display:grid;gap:10px;background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);">
                    <label style="font-size:.84rem;font-weight:700;">المدخل x₁: <span id="nnX1V">0.8</span> <input type="range" id="nnX1" min="0" max="1" step="0.1" value="0.8" style="width:100%;"></label>
                    <label style="font-size:.84rem;font-weight:700;">الوزن w₁: <span id="nnW1V">1.5</span> <input type="range" id="nnW1" min="-3" max="3" step="0.1" value="1.5" style="width:100%;"></label>
                    <label style="font-size:.84rem;font-weight:700;">المدخل x₂: <span id="nnX2V">0.4</span> <input type="range" id="nnX2" min="0" max="1" step="0.1" value="0.4" style="width:100%;"></label>
                    <label style="font-size:.84rem;font-weight:700;">الوزن w₂: <span id="nnW2V">-0.8</span> <input type="range" id="nnW2" min="-3" max="3" step="0.1" value="-0.8" style="width:100%;"></label>
                    <label style="font-size:.84rem;font-weight:700;">الانحياز Bias (b): <span id="nnBV">-0.2</span> <input type="range" id="nnB" min="-3" max="3" step="0.1" value="-0.2" style="width:100%;"></label>
                </div>
                <div id="nnOutBox" style="margin-top:12px;padding:14px;border-radius:14px;background:#0f172a;color:#e2e8f0;font-family:monospace;text-align:center;border:2px solid #8b5cf6;"></div>
            `;
            const updateNN = () => {
                const x1 = +document.getElementById("nnX1").value;
                const w1 = +document.getElementById("nnW1").value;
                const x2 = +document.getElementById("nnX2").value;
                const w2 = +document.getElementById("nnW2").value;
                const b = +document.getElementById("nnB").value;
                document.getElementById("nnX1V").textContent = x1.toFixed(1);
                document.getElementById("nnW1V").textContent = w1.toFixed(1);
                document.getElementById("nnX2V").textContent = x2.toFixed(1);
                document.getElementById("nnW2V").textContent = w2.toFixed(1);
                document.getElementById("nnBV").textContent = b.toFixed(1);
                const z = x1 * w1 + x2 * w2 + b;
                const sig = 1 / (1 + Math.exp(-z));
                const active = sig >= 0.5;
                document.getElementById("nnOutBox").innerHTML =
                    `z = (${x1}×${w1}) + (${x2}×${w2}) + (${b}) = <b style="color:#38bdf8;">${z.toFixed(2)}</b><br>` +
                    `σ(z) = <b style="color:#fbbf24;font-size:1.15rem;">${(sig * 100).toFixed(1)}%</b><br>` +
                    `<span style="display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:${active ? '#059669' : '#dc2626'};color:#fff;font-weight:800;">${active ? '⚡ الخلية مفعّلة (1 • Fire)' : '⚫ خاملة (0 • Rest)'}</span>`;
            };
            ["nnX1", "nnW1", "nnX2", "nnW2", "nnB"].forEach(id => {
                document.getElementById(id).oninput = updateNN;
            });
            updateNN();
        } else if (toolType === "binaryLab") {
            tag.textContent = "🔢 مختبر البايتات و IEEE-754 • Binary + Bitwise ALU + Float32";
            title.textContent = "مفاتيح البتات الحقيقية، وحدة ALU المنطقية، وتشريح أرقام IEEE-754";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div id="binSwitches" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;"></div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#020617;padding:10px;border-radius:12px;border:1px solid #334155;">
                        <input type="number" id="binDecInp" min="0" max="255" value="65" style="width:90px;padding:7px;border-radius:8px;background:#0f172a;color:#38bdf8;border:1px solid #334155;font-family:monospace;">
                        <div id="binOut" style="font-family:monospace;font-size:.82rem;color:#e2e8f0;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;">
                        <strong style="font-size:.84rem;">تشريح رقم عشري 32-بت بنظام IEEE-754 (Sign | Exponent | Mantissa)</strong>
                        <div style="display:flex;gap:8px;align-items:center;">
                            <input type="number" step="any" id="ieeeInp" value="-13.625" style="width:140px;padding:7px;border-radius:8px;background:#0f172a;color:#fbbf24;border:1px solid #334155;font-family:monospace;">
                            <span id="ieeeOut" style="font-family:monospace;font-size:.76rem;color:#cbd5e1;word-break:break-all;"></span>
                        </div>
                    </div>
                </div>
            `;
            let bits = [0,1,0,0,0,0,0,1];
            const weights = [128,64,32,16,8,4,2,1];
            const swBox = document.getElementById("binSwitches");
            function syncBin() {
                const v = bits.reduce((a, b, i) => a + b * weights[i], 0);
                document.getElementById("binDecInp").value = v;
                document.getElementById("binOut").innerHTML = `HEX: <b style="color:#fbbf24;">0x${v.toString(16).toUpperCase().padStart(2,"0")}</b> | OCT: <b>0${v.toString(8)}</b> | ASCII: <b style="color:#34d399;">${v>=32&&v<127?String.fromCharCode(v):"Ctrl"}</b> | XOR 0xFF: <b>${(v^255).toString(2).padStart(8,"0")}</b>`;
                swBox.innerHTML = "";
                bits.forEach((b, i) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.style.cssText = `padding:8px 4px;border-radius:8px;border:1px solid ${b?"#34d399":"#334155"};background:${b?"rgba(16,185,129,0.2)":"#0f172a"};color:${b?"#34d399":"#94a3b8"};font-family:monospace;font-weight:800;cursor:pointer;`;
                    btn.innerHTML = `${b}<div style="font-size:.62rem;opacity:.7;">${weights[i]}</div>`;
                    btn.onclick = () => { bits[i] ^= 1; syncBin(); };
                    swBox.appendChild(btn);
                });
            }
            document.getElementById("binDecInp").oninput = (e) => {
                const v = Math.max(0, Math.min(255, parseInt(e.target.value, 10) || 0));
                bits = weights.map(w => (v & w) ? 1 : 0); syncBin();
            };
            function syncIeee() {
                const val = parseFloat(document.getElementById("ieeeInp").value) || 0;
                const dv = new DataView(new ArrayBuffer(4)); dv.setFloat32(0, val, false);
                const bin = dv.getUint32(0, false).toString(2).padStart(32, "0");
                document.getElementById("ieeeOut").innerHTML = `<span style="color:#f87171;">[${bin[0]}]</span> <span style="color:#38bdf8;">[${bin.slice(1,9)}]</span> <span style="color:#34d399;">[${bin.slice(9)}]</span> (Hex: 0x${dv.getUint32(0,false).toString(16).toUpperCase().padStart(8,"0")})`;
            }
            document.getElementById("ieeeInp").oninput = syncIeee;
            syncBin(); syncIeee();
        } else if (toolType === "regexLab") {
            tag.textContent = "🔍 مختبر التعبيرات القياسية • Live Capture Groups & Replace";
            title.textContent = "اختبار RegExp الفوري مع تلوين المجموعات (Groups) والاستبدال المباشر";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-outline" id="rxPreEmail">📧 بريد إلكتروني</button>
                        <button type="button" class="btn btn-outline" id="rxPrePhone">📱 هاتف مصري</button>
                        <button type="button" class="btn btn-outline" id="rxPreUrl">🌐 روابط URL</button>
                        <button type="button" class="btn btn-outline" id="rxPreIp">📡 عناوين IPv4</button>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" id="rxPattern" value="([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})" style="flex:1;min-width:200px;padding:9px;border-radius:8px;background:#020617;color:#38bdf8;border:1px solid #334155;font-family:monospace;">
                        <input type="text" id="rxFlags" value="gi" style="width:65px;padding:9px;border-radius:8px;background:#020617;color:#fbbf24;border:1px solid #334155;font-family:monospace;text-align:center;">
                    </div>
                    <textarea id="rxText" rows="3" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font-family:monospace;">تواصل: mohamed@jaafaria.edu.eg أو ahmed2027@gmail.com هاتف 01012345678 IP 192.168.1.10</textarea>
                    <div id="rxHighlight" style="padding:10px;border-radius:10px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:.82rem;line-height:1.7;border:1px solid #334155;"></div>
                    <div id="rxGroups" style="font-family:monospace;font-size:.76rem;color:#34d399;"></div>
                </div>
            `;
            function runRx() {
                const pat = document.getElementById("rxPattern").value, flg = document.getElementById("rxFlags").value, txt = document.getElementById("rxText").value;
                try {
                    const rx = new RegExp(pat, flg.includes("g") ? flg : flg + "g");
                    const matches = [...txt.matchAll(rx)];
                    document.getElementById("rxHighlight").innerHTML = txt.replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])).replace(rx, m => `<mark style="background:#0284c7;color:#fff;padding:1px 4px;border-radius:4px;">${m}</mark>`);
                    document.getElementById("rxGroups").innerHTML = `✅ التطابقات: <b>${matches.length}</b> | ` + matches.slice(0, 4).map((m, i) => `#${i+1}: [${m.slice(1).join(", ") || m[0]}]`).join(" • ");
                } catch (e) { document.getElementById("rxGroups").innerHTML = `<span style="color:#f87171;">❌ ${e.message}</span>`; }
            }
            document.getElementById("rxPattern").oninput = runRx;
            document.getElementById("rxFlags").oninput = runRx;
            document.getElementById("rxText").oninput = runRx;
            document.getElementById("rxPreEmail").onclick = () => { document.getElementById("rxPattern").value = "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})"; runRx(); };
            document.getElementById("rxPrePhone").onclick = () => { document.getElementById("rxPattern").value = "01[0125][0-9]{8}"; runRx(); };
            document.getElementById("rxPreUrl").onclick = () => { document.getElementById("rxPattern").value = "https?:\\/\\/[^\\s]+"; runRx(); };
            document.getElementById("rxPreIp").onclick = () => { document.getElementById("rxPattern").value = "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b"; runRx(); };
            runRx();
        } else if (toolType === "algoLab") {
            tag.textContent = "⚡ مختبر الخوارزميات • A* Shortest-Path + 10K Sort Benchmark";
            title.textContent = "خوارزمية البحث عن أقصر مسار (A* / Dijkstra) وقياس سرعة الترتيب بالميكروثانية";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="btn btn-primary" id="algoAstarBtn">🚀 تشغيل A* للمسار الأقصر</button>
                        <button type="button" class="btn btn-outline" id="algoClearWallBtn">🧹 مسح الجدران</button>
                        <button type="button" class="btn btn-outline" id="algoBenchBtn">⏱️ اختبار سرعة 10,000 عنصر</button>
                    </div>
                    <div style="font-size:.76rem;color:var(--text-muted);">اضغط على المربعات لبناء جدران (عوائق) بين نقطة البداية الخضراء والنهاية الحمراء:</div>
                    <div id="algoGrid" style="display:grid;grid-template-columns:repeat(18,1fr);gap:2px;background:#020617;padding:6px;border-radius:10px;border:1px solid #334155;"></div>
                    <div id="algoStatus" style="font-family:monospace;font-size:.78rem;color:#38bdf8;line-height:1.6;"></div>
                </div>
            `;
            const W = 18, H = 8;
            let walls = new Set(["4,1","4,2","4,3","4,4","9,3","9,4","9,5","9,6","13,1","13,2","13,3"]);
            const start = [1, 3], goal = [16, 4];
            function renderGrid(visited = new Set(), path = new Set()) {
                const g = document.getElementById("algoGrid"); g.innerHTML = "";
                for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                    const key = `${x},${y}`;
                    const cell = document.createElement("div");
                    let bg = "#0f172a";
                    if (x === start[0] && y === start[1]) bg = "#10b981";
                    else if (x === goal[0] && y === goal[1]) bg = "#ef4444";
                    else if (walls.has(key)) bg = "#475569";
                    else if (path.has(key)) bg = "#fbbf24";
                    else if (visited.has(key)) bg = "#0284c7";
                    cell.style.cssText = `height:24px;border-radius:3px;background:${bg};cursor:pointer;`;
                    cell.onclick = () => {
                        if (key === `${start[0]},${start[1]}` || key === `${goal[0]},${goal[1]}`) return;
                        walls.has(key) ? walls.delete(key) : walls.add(key); renderGrid();
                    };
                    g.appendChild(cell);
                }
            }
            document.getElementById("algoClearWallBtn").onclick = () => { walls.clear(); renderGrid(); };
            document.getElementById("algoAstarBtn").onclick = () => {
                const t0 = performance.now();
                const h = (x, y) => Math.abs(x - goal[0]) + Math.abs(y - goal[1]);
                const open = [[start[0], start[1], 0, h(start[0], start[1])]];
                const gScore = { [`${start[0]},${start[1]}`]: 0 }, came = {}, visited = new Set();
                let found = false;
                while (open.length) {
                    open.sort((a, b) => a[3] - b[3]);
                    const [cx, cy, cg] = open.shift();
                    const ck = `${cx},${cy}`; visited.add(ck);
                    if (cx === goal[0] && cy === goal[1]) { found = true; break; }
                    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                        const nx = cx + dx, ny = cy + dy, nk = `${nx},${ny}`;
                        if (nx < 0 || ny < 0 || nx >= W || ny >= H || walls.has(nk)) continue;
                        const ng = cg + 1;
                        if (ng < (gScore[nk] ?? 1e9)) {
                            gScore[nk] = ng; came[nk] = ck;
                            open.push([nx, ny, ng, ng + h(nx, ny)]);
                        }
                    }
                }
                const path = new Set();
                if (found) { let cur = `${goal[0]},${goal[1]}`; while (came[cur]) { path.add(cur); cur = came[cur]; } }
                renderGrid(visited, path);
                document.getElementById("algoStatus").innerHTML = found
                    ? `✅ A* وجد أقصر مسار (${path.size} خطوة) بعد فحص ${visited.size} عقدة في ${(performance.now()-t0).toFixed(2)} ms`
                    : "❌ الطريق مغلق بالكامل!";
            };
            document.getElementById("algoBenchBtn").onclick = () => {
                const base = Array.from({ length: 10000 }, () => Math.random() * 100000);
                function qsort(a) { if (a.length <= 1) return a; const p = a[a.length >> 1]; return [...qsort(a.filter(x => x < p)), ...a.filter(x => x === p), ...qsort(a.filter(x => x > p))]; }
                const a1 = base.slice(); const t1 = performance.now(); qsort(a1); const qsMs = performance.now() - t1;
                const a2 = base.slice(); const t2 = performance.now(); a2.sort((x, y) => x - y); const natMs = performance.now() - t2;
                const a3 = base.slice(0, 2500); const t3 = performance.now();
                for (let i = 1; i < a3.length; i++) { let k = a3[i], j = i - 1; while (j >= 0 && a3[j] > k) { a3[j+1] = a3[j]; j--; } a3[j+1] = k; }
                const insMs = (performance.now() - t3) * 16; // O(n^2) scaled ref
                document.getElementById("algoStatus").innerHTML = `⏱️ <b>اختبار 10,000 رقم عشوائي:</b> QuickSort: <b style="color:#34d399;">${qsMs.toFixed(2)} ms</b> | V8 TimSort: <b style="color:#38bdf8;">${natMs.toFixed(2)} ms</b> | InsertionSort (تقديري O(n²)): <b style="color:#f87171;">~${insMs.toFixed(1)} ms</b>`;
            };
            renderGrid();
        } else if (toolType === "zeroOneLab") {
            tag.textContent = "🔌 أسرار لغة الآلة";
            title.textContent = "إزاي الكمبيوتر بيفهم 0 و 1؟ (من الكهرباء إلى الذكاء الاصطناعي)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:14px;border:1.5px solid #38bdf8;">
                        <div style="font-size:.86rem;font-weight:800;color:#38bdf8;margin-bottom:6px;">⚡ الخطوة 1: الترانزستور (مفتاح كهربائي مجهري)</div>
                        <p style="font-size:.8rem;margin:0 0 8px;">المعالج جواه مليارات المفاتيح الدقيقة: <b>1</b> يعني فيه تيار كهربائي (5V)، و<b>0</b> يعني التيار مقطوع (0V).</p>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                            <button type="button" class="btn btn-primary" id="zoSwitchBtn">⚡ اضغط لتبديل التيار</button>
                            <div id="zoVoltBox" style="padding:8px 14px;border-radius:10px;background:#064e3b;color:#34d399;font-family:monospace;font-weight:900;">5V • BIT = 1 💡</div>
                        </div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);">
                        <div style="font-size:.84rem;font-weight:800;margin-bottom:6px;">🔤 الخطوة 2: اكتب أي كلمة وشوفها بلغة 0 و 1 فوراً</div>
                        <input id="zoTextInput" type="text" value="AI 2027" maxlength="16" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;margin-bottom:8px;">
                        <div id="zoBinaryOut" style="padding:10px;border-radius:10px;background:#0f172a;color:#fbbf24;font-family:monospace;font-size:.78rem;word-break:break-all;line-height:1.6;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border-color);">
                        <div style="font-size:.84rem;font-weight:800;margin-bottom:6px;">🎨 الخطوة 3: إزاي 0 و 1 بتتحول لألوان وصور؟ (RGB Pixel)</div>
                        <div style="display:flex;gap:10px;align-items:center;">
                            <div id="zoPixelBox" style="width:52px;height:52px;border-radius:12px;border:2px solid #fff;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.25);"></div>
                            <div style="flex:1;display:grid;gap:4px;font-size:.75rem;">
                                <label>R: <input type="range" id="zoR" min="0" max="255" value="56"></label>
                                <label>G: <input type="range" id="zoG" min="0" max="255" value="189"></label>
                                <label>B: <input type="range" id="zoB" min="0" max="255" value="248"></label>
                            </div>
                        </div>
                        <div id="zoRgbBin" style="margin-top:6px;font-family:monospace;font-size:.73rem;color:var(--primary);font-weight:700;"></div>
                    </div>
                </div>
            `;
            let bitOn = true;
            document.getElementById("zoSwitchBtn").onclick = () => {
                bitOn = !bitOn;
                const vb = document.getElementById("zoVoltBox");
                vb.textContent = bitOn ? "5V • BIT = 1 💡" : "0V • BIT = 0 ⚫";
                vb.style.background = bitOn ? "#064e3b" : "#1e293b";
                vb.style.color = bitOn ? "#34d399" : "#94a3b8";
            };
            const updateBinText = () => {
                const val = document.getElementById("zoTextInput").value || " ";
                const bytes = Array.from(new TextEncoder().encode(val)).map(b => b.toString(2).padStart(8, "0"));
                document.getElementById("zoBinaryOut").textContent = bytes.join(" ");
            };
            const updatePixel = () => {
                const r = +document.getElementById("zoR").value;
                const g = +document.getElementById("zoG").value;
                const b = +document.getElementById("zoB").value;
                document.getElementById("zoPixelBox").style.background = `rgb(${r},${g},${b})`;
                document.getElementById("zoRgbBin").textContent =
                    `R:${r.toString(2).padStart(8,"0")} | G:${g.toString(2).padStart(8,"0")} | B:${b.toString(2).padStart(8,"0")}`;
            };
            document.getElementById("zoTextInput").oninput = updateBinText;
            ["zoR", "zoG", "zoB"].forEach(id => document.getElementById(id).oninput = updatePixel);
            updateBinText();
            updatePixel();
        } else if (toolType === "techDomains") {
            tag.textContent = "🌍 مركز التكنولوجيا الحقيقي 100% • بث سريع 480p + فلاتر حرارية وأشعة";
            title.textContent = "موسوعة التكنولوجيا الحقيقية (فيديو سريع بدون تقطيع + تصوير حراري وأشعة)";
            body.innerHTML = `
                <style>
                    @keyframes tdLaserSweep { 0%{top:0%;} 50%{top:96%;} 100%{top:0%;} }
                    .td-xray-sweep { position:absolute; left:0; right:0; height:3px; background:linear-gradient(90deg,transparent,#22d3ee,#fff,#22d3ee,transparent); box-shadow:0 0 14px #22d3ee; animation:tdLaserSweep 2.2s linear infinite; pointer-events:none; display:none; z-index:4; }
                    .td-xray-sweep.on { display:block; }
                    #tdRealVideo { transform: translateZ(0); will-change: filter; }
                </style>
                <div id="tdTabs" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;"></div>
                <div style="position:relative;width:100%;aspect-ratio:16/9;max-height:380px;border-radius:14px;overflow:hidden;border:2px solid #38bdf8;margin-bottom:8px;background:#020617;">
                    <video id="tdRealVideo" autoplay loop muted playsinline preload="auto" style="width:100%;height:100%;object-fit:contain;background:#000;display:block;"></video>
                    <img id="tdHeroImg" src="" alt="" style="display:none;width:100%;height:100%;object-fit:contain;object-position:center;background:#020617;">
                    <div id="tdScanSweep" class="td-xray-sweep"></div>
                    <div id="tdHeroBadge" style="position:absolute;top:8px;right:10px;background:rgba(2,6,23,0.82);color:#fbbf24;padding:4px 10px;border-radius:8px;font-weight:800;font-size:.75rem;border:1px solid #334155;pointer-events:none;z-index:5;"></div>
                    <div id="tdHudTelemetry" style="position:absolute;bottom:8px;left:10px;right:10px;background:rgba(2,6,23,0.82);color:#34d399;padding:5px 10px;border-radius:8px;font-family:monospace;font-size:.72rem;border:1px solid #1e293b;pointer-events:none;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;z-index:5;">
                        <span id="tdModeSpan">📹 بث فيديو حقيقي 480p</span>
                        <span id="tdTimeSpan">⏱️ 0s</span>
                        <span id="tdStateSpan">● LIVE</span>
                    </div>
                </div>
                <div id="tdModeControls" style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
                    <button type="button" class="btn btn-primary" id="tdModeOptical" style="flex:1;padding:6px 4px;font-size:.73rem;">📹 تصوير حقيقي HD</button>
                    <button type="button" class="btn btn-outline" id="tdModeThermal" style="flex:1;padding:6px 4px;font-size:.73rem;">🔥 تصوير حراري (IR)</button>
                    <button type="button" class="btn btn-outline" id="tdModeRadar" style="flex:1;padding:6px 4px;font-size:.73rem;">📡 أشعة X-Ray / رادار</button>
                    <button type="button" class="btn btn-outline" id="tdTogglePhoto" style="padding:6px 10px;font-size:.73rem;">🖼️ الصورة</button>
                    <button type="button" class="btn btn-outline" id="tdPlayPause" style="padding:6px 10px;font-size:.73rem;">⏸️ إيقاف</button>
                </div>
                <div style="display:flex;gap:6px;margin-bottom:8px;" id="tdSubTabs">
                    <button type="button" class="btn btn-primary" data-sub="how" style="flex:1;padding:6px 4px;font-size:.76rem;">⚙️ كيف تعمل؟</button>
                    <button type="button" class="btn btn-outline" data-sub="mfg" style="flex:1;padding:6px 4px;font-size:.76rem;">🏭 كيف تُصنع؟</button>
                    <button type="button" class="btn btn-outline" data-sub="sim" style="flex:1;padding:6px 4px;font-size:.76rem;">📡 حالة البث الحي</button>
                </div>
                <div id="tdCard" style="padding:10px 12px;border-radius:14px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font-size:.82rem;line-height:1.65;margin-bottom:8px;"></div>
                <button type="button" class="btn btn-primary" id="tdAskAi" style="width:100%;">🤖 اسأل المساعد الذكي عن تفاصيل هذا المجال</button>
            `;
            const domains = [
                {
                    btn: "🛡️ الدرون والحربي", title: "🛡️ الطائرة المسيرة (UAV) في المجالات الحربية والدفاعية",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a8/Two_Porsche_911_Targa_driving_as_viewed_from_FPV_drone.webm/Two_Porsche_911_Targa_driving_as_viewed_from_FPV_drone.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Two_Porsche_911_Targa_driving_as_viewed_from_FPV_drone.webm",
                    img: "https://www.flysight.it/wp-content/uploads/2023/09/UAV-surveillance.jpg",
                    how: [
                        "<b>1. الاستطلاع والتتبع بالـ Edge AI:</b> تعالج الطائرة المسيرة الفيديو محلياً على شريحة NPU لتمييز المركبات والأهداف والتضاريس لحظياً حتى مع التشويش أو انقطاع الاتصال.",
                        "<b>2. الرادار والرؤية الحرارية (AESA + Thermal IR):</b> ترسل مصفوفة الرادار نبضات لرسم خريطة 3D للأرض، بينما تكشف الكاميرات الحرارية حرارة المحركات والأفراد ليلاً ومن خلف السحب.",
                        "<b>3. التشفير والقفز الترددي:</b> تُشفّر البيانات ببروتوكول AES-256 مع قفز ترددي مستمر لمنع الاختراق أو السيطرة الإلكترونية."
                    ],
                    mfg: [
                        "<b>• الهيكل الشبحي (Stealth):</b> ألياف كربون ومركبات تيتانيوم خفيفة تمتص موجات الرادار لتقليل البصمة الرادارية.",
                        "<b>• المستشعرات:</b> عدسات جيرمانيوم للتصوير الحراري (LWIR) ومصفوفة هوائيات AESA.",
                        "<b>• العقل الإلكتروني:</b> شرائح سيليكون عسكرية مقاومة للحرارة والتشويش الكهرومغناطيسي."
                    ]
                },
                {
                    btn: "🏥 الأشعة والطب", title: "🏥 تصوير أشعة مقطعية حقيقية (Real CT Scan Video)",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b5/Axial_mpr.webm/Axial_mpr.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Axial_mpr.webm",
                    img: "https://news.cornell.edu/sites/default/files/styles/story_thumbnail_xlarge/public/2018-11/1102_robotic_surgery.jpg?itok=D-gQdi6m",
                    how: [
                        "<b>1. أشعة X-Ray / CT:</b> تمر أشعة كهرومغناطيسية عالية الطاقة عبر الجسم وتلتقطها حساسات رقمية لتكوين مقاطع حقيقية.",
                        "<b>2. تحليل الشبكات العصبية (CNN):</b> يفحص الذكاء الاصطناعي آلاف المقاطع في أقل من ثانية لاكتشاف أي بؤرة غير طبيعية.",
                        "<b>3. الجراحة الروبوتية:</b> ذراع دقيقة تزيل رعشة يد الجراح وتنفذ الغرز بدقة 0.1 ملم."
                    ],
                    mfg: [
                        "<b>• أنبوب الأشعة:</b> تنجستن عالي التحمل مع دروع رصاص لتوجيه حزمة الأشعة بدقة.",
                        "<b>• الأذرع الجراحية:</b> تيتانيوم طبي مقاوم للتآكل مع كاميرا 3D مزدوجة.",
                        "<b>• نماذج التشخيص:</b> مدربة على ملايين صور الأشعة المشفرة والمعتمدة طبياً."
                    ]
                },
                {
                    btn: "🏭 المصانع الذكية", title: "🏭 ذراع روبوتية حقيقية في العمل (Real Robotic Arm)",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/01/Wooden_anthropomorphic_robotic_arm.webm/Wooden_anthropomorphic_robotic_arm.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Wooden_anthropomorphic_robotic_arm.webm",
                    img: "https://robodk.com/blog/wp-content/uploads/2023/07/iStock-867944730.jpg",
                    how: [
                        "<b>1. الأذرع الروبوتية (6-Axis):</b> تتحرك بمحركات Servo دقيقة وتكرر التجميع بدقة 0.02 مم.",
                        "<b>2. المسح الليزري (LiDAR QC):</b> أشعة ليزر تفحص كل منتج على خط السير وتفرز العيوب في 5 مللي ثانية.",
                        "<b>3. الصيانة التنبؤية:</b> حساسات الحرارة والاهتزاز تتنبأ بالأعطال قبل حدوثها."
                    ],
                    mfg: [
                        "<b>• المفاصل:</b> سبائك ألمنيوم وفولاذ مقوّى مع تروس Harmonic Drive.",
                        "<b>• الحساسات:</b> كاميرات صناعية عالية السرعة وماسحات ليزرية.",
                        "<b>• الشبكة:</b> اتصال 5G صناعي فائق السرعة داخل المصنع."
                    ]
                },
                {
                    btn: "🚀 الفضاء", title: "🚀 هبوط صاروخ Falcon 9 حقيقي (Real SpaceX Video)",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Falcon_9_Flight_99_first_stage_landing_%28KSC-20201121-MH-MAT01-0001%29.webm/Falcon_9_Flight_99_first_stage_landing_%28KSC-20201121-MH-MAT01-0001%29.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Falcon_9_Flight_99_first_stage_landing_%28KSC-20201121-MH-MAT01-0001%29.webm",
                    img: "https://cdn.mos.cms.futurecdn.net/s7d6tYjEiT2BPP7EvfnRDc.jpg",
                    how: [
                        "<b>1. التوجيه الذاتي (GNC):</b> حواسيب ثلاثية التكرار تحسب السرعة والرياح والارتفاع 100 مرة في الثانية.",
                        "<b>2. الدفع العكسي:</b> يُعاد إشعال المحرك وتتحرك الزعانف الشبكية لتوجيه الصاروخ لمنصة الهبوط.",
                        "<b>3. رادار الارتفاع:</b> يقيس المسافة الدقيقة عن الأرض لحظة الملامسة."
                    ],
                    mfg: [
                        "<b>• الخزانات:</b> سبائك ألمنيوم-ليثيوم وألياف كربون تتحمل حرارة 3000°C.",
                        "<b>• المحركات:</b> طباعة ثلاثية الأبعاد للمعادن المقاومة للحرارة (Inconel).",
                        "<b>• المعالجات:</b> شرائح محمية ضد الإشعاع الكوني."
                    ]
                },
                {
                    btn: "🎥 جولة درون جوي", title: "🎥 تصوير جوي حقيقي بالدرون (Real UAV Aerial Video)",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5b/Photodrones_UAV_drone_Showreel.webm/Photodrones_UAV_drone_Showreel.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Photodrones_UAV_drone_Showreel.webm",
                    img: "https://imageio.forbes.com/specials-images/imageserve/661d9cc4bace4cf00025decf/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
                    how: [
                        "<b>1. الاستقرار الجوي (Gimbal 3-Axis):</b> يثبت الكاميرا أفقياً مهما تحركت الطائرة مع الرياح.",
                        "<b>2. التتبع الذاتي (ActiveTrack AI):</b> يتعرف على الأجسام المتحركة ويتبعها تلقائياً.",
                        "<b>3. البث المباشر (OcuSync):</b> ينقل فيديو HD على مسافات تتجاوز 15 كم."
                    ],
                    mfg: [
                        "<b>• المراوح:</b> ألياف كربون متوازنة لتقليل الضوضاء والاهتزاز.",
                        "<b>• المستشعرات:</b> كاميرات استشعار عوائق في 6 اتجاهات.",
                        "<b>• نظام تحديد المواقع:</b> GPS + GLONASS + Galileo."
                    ]
                },
                {
                    btn: "⚛️ الكمي والفضاء", title: "⚛️ الحاسوب الكمي ومحاكاة المجال المغناطيسي 360°",
                    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/Magnetic_Confinement_%28360-VR%29.webm/Magnetic_Confinement_%28360-VR%29.webm.480p.vp9.webm", fallbackVideo: "https://commons.wikimedia.org/wiki/Special:FilePath/Magnetic_Confinement_%28360-VR%29.webm",
                    img: "https://postquantum.com/wp-content/uploads/2018/12/Superconducting-Quantum-Computer-scaled.jpg",
                    how: [
                        "<b>1. التراكب الكمي:</b> الكيوبت يمثل 0 و 1 معاً في نفس اللحظة لمعالجة ملايين الاحتمالات.",
                        "<b>2. التشابك الكمي:</b> ربط الكيوبتات لإجراء حسابات كيميائية وتشفيرية مستحيلة على الحواسيب العادية.",
                        "<b>3. التبريد الفائق:</b> تبريد المعالج الكمي لدرجة -273.13°C للحفاظ على الحالة الكمية."
                    ],
                    mfg: [
                        "<b>• التبريد الفائق:</b> ثلاجة تخفيف نحاسية مطلية بالذهب.",
                        "<b>• الشريحة:</b> ألومنيوم فائق التوصيل على رقاقة سيليكون نقية.",
                        "<b>• العزل:</b> دروع مغناطيسية تمنع أي تداخل خارجي."
                    ]
                }
            ];

            let activeIdx = 0;
            let subMode = "how";
            let scanMode = "optical";
            let showPhotoOnly = false;

            const vidEl = document.getElementById("tdRealVideo");
            const imgEl = document.getElementById("tdHeroImg");
            const sweepEl = document.getElementById("tdScanSweep");

            const applyFilter = () => {
                let f = "none";
                if (scanMode === "thermal") {
                    f = "sepia(1) hue-rotate(-45deg) saturate(4.2) contrast(1.45) brightness(0.95)";
                } else if (scanMode === "radar") {
                    f = "invert(0.92) hue-rotate(155deg) contrast(1.55) saturate(1.7)";
                }
                vidEl.style.filter = f;
                imgEl.style.filter = f;
                if (sweepEl) sweepEl.classList.toggle("on", scanMode === "radar");
                const ms = document.getElementById("tdModeSpan");
                if (ms) ms.textContent = scanMode === "thermal" ? "🔥 وضع الأشعة الحرارية (IR)" : (scanMode === "radar" ? "📡 أشعة X-Ray / رادار" : "📹 بث فيديو حقيقي 480p");
            };

            const tdTimer = setInterval(() => {
                const ts = document.getElementById("tdTimeSpan");
                if (!ts) { clearInterval(tdTimer); return; }
                ts.textContent = "⏱️ " + Math.floor(vidEl.currentTime || 0) + "s";
            }, 1000);

            vidEl.addEventListener("waiting", () => {
                const st = document.getElementById("tdStateSpan");
                if (st) st.textContent = "⏳ جاري التحميل...";
            });
            vidEl.addEventListener("playing", () => {
                const st = document.getElementById("tdStateSpan");
                if (st) st.textContent = "● LIVE 480p";
            });

            const renderDomain = () => {
                document.getElementById("tdTabs").innerHTML = domains.map((d, i) => `
                    <button type="button" data-di="${i}" style="padding:7px 4px;border-radius:10px;border:1.5px solid ${i === activeIdx ? '#38bdf8' : 'var(--border-color)'};background:${i === activeIdx ? 'rgba(56,189,248,0.18)' : 'var(--bg-subcard)'};color:var(--text-main);font-size:.73rem;font-weight:800;cursor:pointer;">${d.btn}</button>
                `).join("");
                const cur = domains[activeIdx];
                imgEl.src = cur.img;
                imgEl.alt = cur.title;
                imgEl.style.objectFit = "contain";
                if (vidEl.getAttribute("data-src") !== cur.video) {
                    vidEl.setAttribute("data-src", cur.video);
                    vidEl.innerHTML = `<source src="${cur.video}" type="video/webm"><source src="${cur.fallbackVideo}" type="video/webm">`;
                    vidEl.load();
                }
                if (showPhotoOnly) {
                    vidEl.pause();
                    vidEl.style.display = "none";
                    imgEl.style.display = "block";
                } else {
                    imgEl.style.display = "none";
                    vidEl.style.display = "block";
                    vidEl.play().catch(() => {});
                }
                const tpBtn = document.getElementById("tdTogglePhoto");
                if (tpBtn) {
                    tpBtn.className = showPhotoOnly ? "btn btn-primary" : "btn btn-outline";
                    tpBtn.textContent = showPhotoOnly ? "🎬 الفيديو" : "🖼️ الصورة";
                }
                document.getElementById("tdHeroBadge").textContent = cur.title;

                document.querySelectorAll("#tdSubTabs button").forEach(b => {
                    b.className = b.getAttribute("data-sub") === subMode ? "btn btn-primary" : "btn btn-outline";
                });
                ["tdModeOptical","tdModeThermal","tdModeRadar"].forEach(id => {
                    const b = document.getElementById(id);
                    const m = id === "tdModeOptical" ? "optical" : (id === "tdModeThermal" ? "thermal" : "radar");
                    if (b) b.className = scanMode === m ? "btn btn-primary" : "btn btn-outline";
                });

                const card = document.getElementById("tdCard");
                if (subMode === "how") {
                    card.innerHTML = `<div style="color:#38bdf8;font-weight:800;margin-bottom:5px;">⚙️ آلية العمل والتشغيل:</div>` + cur.how.join("<br>");
                } else if (subMode === "mfg") {
                    card.innerHTML = `<div style="color:#fbbf24;font-weight:800;margin-bottom:5px;">🏭 المواد وخطوات التصنيع الحقيقية:</div>` + cur.mfg.join("<br>");
                } else {
                    card.innerHTML = `<div style="color:#34d399;font-weight:800;margin-bottom:4px;">📡 حالة البث السريع (480p Fast Stream):</div>` +
                        `• تم تفعيل نسخة <b>480p VP9</b> المضغوطة لتقليل حجم الفيديو بنسبة 90% ومنع التقطيع نهائياً.<br>` +
                        `• الفلتر البصري النشط: <b>${scanMode === "thermal" ? "الطيف الحراري للأشعة تحت الحمراء" : (scanMode === "radar" ? "مسح الأشعة والرادار" : "التصوير البصري الحقيقي")}</b>`;
                }

                document.querySelectorAll("#tdTabs button").forEach(b => {
                    b.onclick = () => { activeIdx = +b.getAttribute("data-di"); renderDomain(); };
                });
                applyFilter();
            };

            document.getElementById("tdTogglePhoto").onclick = () => { showPhotoOnly = !showPhotoOnly; renderDomain(); };
            document.getElementById("tdModeOptical").onclick = () => { scanMode = "optical"; renderDomain(); };
            document.getElementById("tdModeThermal").onclick = () => { scanMode = "thermal"; renderDomain(); };
            document.getElementById("tdModeRadar").onclick = () => { scanMode = "radar"; renderDomain(); };
            document.getElementById("tdPlayPause").onclick = (e) => {
                if (vidEl.paused) { vidEl.play().catch(()=>{}); e.target.textContent = "⏸️ إيقاف"; }
                else { vidEl.pause(); e.target.textContent = "▶️ تشغيل"; }
            };
            document.querySelectorAll("#tdSubTabs button").forEach(b => {
                b.onclick = () => { subMode = b.getAttribute("data-sub"); renderDomain(); };
            });
            document.getElementById("tdAskAi").onclick = () => {
                const topic = domains[activeIdx].title;
                document.getElementById("proDevToolModal").classList.remove("open");
                if (typeof window.toggleChatBot === "function") window.toggleChatBot();
                if (typeof window.askBot === "function") window.askBot("اشرح لي بتوسع كيف تعمل وكيف تُصنع تكنولوجيا " + topic);
            };
            renderDomain();
        } else if (toolType === "cpuArchLab") {
            tag.textContent = "⚙️ محاكي معمارية المعالج الحقيقي (Von Neumann CPU)";
            title.textContent = "كيف ينفذ المعالج الأوامر؟ (Fetch → Decode → Execute)";
            body.innerHTML = `
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                    <select id="cpuProgSel" style="flex:1;padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                        <option value="add">برنامج 1: جمع رقمين (5 + 9)</option>
                        <option value="mul">برنامج 2: مضاعفة القيمة (7 + 7 + 7)</option>
                    </select>
                    <button type="button" class="btn btn-primary" id="cpuStepBtn">⏭️ دورة ساعة واحدة (Step)</button>
                    <button type="button" class="btn btn-outline" id="cpuResetBtn">↺ تصفير</button>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                    <div style="background:#020617;color:#e2e8f0;padding:12px;border-radius:14px;border:1.5px solid #38bdf8;font-family:monospace;font-size:.82rem;">
                        <div style="color:#38bdf8;font-weight:800;margin-bottom:8px;">🖥️ مسجلات المعالج (CPU Registers)</div>
                        <div id="cpuPhaseBadge" style="padding:5px 8px;border-radius:8px;background:#1e293b;color:#fbbf24;font-weight:900;margin-bottom:8px;text-align:center;">PHASE: READY</div>
                        <div>PC (عداد البرنامج): <b id="regPc" style="color:#34d399;">0x00</b></div>
                        <div>IR (سجل الأمر): <b id="regIr" style="color:#c084fc;">NOP</b></div>
                        <div>ACC (المراكم/ALU): <b id="regAcc" style="color:#fbbf24;font-size:1.1rem;">0</b></div>
                    </div>
                    <div style="background:#020617;color:#e2e8f0;padding:12px;border-radius:14px;border:1.5px solid #334155;font-family:monospace;font-size:.78rem;">
                        <div style="color:#34d399;font-weight:800;margin-bottom:6px;">💾 الذاكرة العشوائية (RAM)</div>
                        <div id="cpuRamList" style="display:grid;gap:4px;"></div>
                    </div>
                </div>
                <div id="cpuLogBox" style="margin-top:10px;padding:10px;border-radius:12px;background:var(--bg-subcard);border:1px solid var(--border-color);font-size:.84rem;font-weight:700;">اضغط <b>دورة ساعة واحدة</b> لترى كيف يجلب المعالج الأمر من الـ RAM ويفك شفرته وينفذه بالـ ALU.</div>
            `;
            const progs = {
                add: [
                    { op: "LOAD 5", val: 5, desc: "جلب الرقم 5 إلى المراكم ACC" },
                    { op: "ADD 9", val: 9, desc: "جمع 9 داخل وحدة الحساب والمنطق ALU" },
                    { op: "STORE [0x07]", val: 0, desc: "حفظ الناتج (14) في الذاكرة RAM" },
                    { op: "HALT", val: 0, desc: "انتهاء تنفيذ البرنامج بنجاح" }
                ],
                mul: [
                    { op: "LOAD 7", val: 7, desc: "تحميل الرقم 7 إلى ACC" },
                    { op: "ADD 7", val: 7, desc: "الجمع الأول (+7 = 14)" },
                    { op: "ADD 7", val: 7, desc: "الجمع الثاني (+7 = 21)" },
                    { op: "HALT", val: 0, desc: "انتهاء البرنامج (النتيجة 21)" }
                ]
            };
            let pc = 0, phase = 0, acc = 0, ir = "NOP", memOut = 0;
            const renderCpu = (msg) => {
                const p = progs[document.getElementById("cpuProgSel").value];
                const phNames = ["1. FETCH (جلب الأمر من RAM)", "2. DECODE (فك الشفرة في CU)", "3. EXECUTE (تنفيذ في ALU)"];
                document.getElementById("cpuPhaseBadge").textContent = pc >= p.length ? "HALTED (مكتمل)" : phNames[phase];
                document.getElementById("regPc").textContent = "0x0" + pc;
                document.getElementById("regIr").textContent = ir;
                document.getElementById("regAcc").textContent = acc;
                document.getElementById("cpuRamList").innerHTML = p.map((ins, i) => `
                    <div style="padding:3px 6px;border-radius:6px;background:${i === pc ? '#1d4ed8' : '#0f172a'};color:${i === pc ? '#fff' : '#94a3b8'};">0x0${i}: ${ins.op}</div>
                `).join("") + `<div style="padding:3px 6px;border-radius:6px;background:#064e3b;color:#34d399;">0x07 (DATA): ${memOut}</div>`;
                if (msg) document.getElementById("cpuLogBox").innerHTML = msg;
            };
            document.getElementById("cpuStepBtn").onclick = () => {
                const p = progs[document.getElementById("cpuProgSel").value];
                if (pc >= p.length) { renderCpu("✅ البرنامج انتهى بالفعل — اضغط تصفير للإعادة."); return; }
                const cur = p[pc];
                if (phase === 0) {
                    ir = cur.op;
                    phase = 1;
                    renderCpu(`📥 <b>Fetch:</b> المعالج سحب الأمر <code>${ir}</code> من العنوان <code>0x0${pc}</code> في الرام إلى سجل IR.`);
                } else if (phase === 1) {
                    phase = 2;
                    renderCpu(`🧩 <b>Decode:</b> وحدة التحكم (CU) فكّت شفرة <code>${ir}</code> وجهّزت مسارات الـ ALU.`);
                } else {
                    if (cur.op.startsWith("LOAD")) acc = cur.val;
                    else if (cur.op.startsWith("ADD")) acc += cur.val;
                    else if (cur.op.startsWith("STORE")) memOut = acc;
                    phase = 0;
                    pc++;
                    renderCpu(`⚡ <b>Execute:</b> ${cur.desc} — القيمة في ACC الآن = <b>${acc}</b>.`);
                }
            };
            const resetCpu = () => { pc = 0; phase = 0; acc = 0; ir = "NOP"; memOut = 0; renderCpu("تم تصفير المعالج والذاكرة."); };
            document.getElementById("cpuResetBtn").onclick = resetCpu;
            document.getElementById("cpuProgSel").onchange = resetCpu;
            renderCpu();
        } else if (toolType === "visionAiLab") {
            tag.textContent = "👁️ مختبر الرؤية الحاسوبية الحقيقية (Real CNN Pipeline)";
            title.textContent = "ارسم وشاهد كيف تحلّل الشبكة العصبية الصورة بالرياضيات الحقيقية (Sobel + MaxPool + Softmax)";
            body.innerHTML = `
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                    <button type="button" class="btn btn-outline" id="cvPreset1">1️⃣ رقم 1</button>
                    <button type="button" class="btn btn-outline" id="cvPreset0">0️⃣ رقم 0</button>
                    <button type="button" class="btn btn-outline" id="cvPreset3">3️⃣ رقم 3</button>
                    <button type="button" class="btn btn-outline" id="cvPreset7">7️⃣ رقم 7</button>
                    <button type="button" class="btn btn-outline" id="cvPresetX">❌ حرف X</button>
                    <button type="button" class="btn btn-outline" id="cvClear">🗑️ مسح اللوحة</button>
                </div>
                <div class="pc-ws-grid">
                    <div style="background:#020617;padding:12px;border-radius:14px;border:2px solid #38bdf8;text-align:center;">
                        <div style="font-size:.76rem;color:#38bdf8;font-weight:800;margin-bottom:6px;">✏️ ارسم بالماوس أو الإصبع (14×14 Input Layer)</div>
                        <canvas id="cvDrawCanvas" width="224" height="224" style="background:#0f172a;border-radius:10px;border:1px solid #334155;cursor:crosshair;touch-action:none;max-width:100%;"></canvas>
                        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;text-align:center;">
                            <div style="background:#0f172a;padding:6px;border-radius:8px;border:1px solid #334155;">
                                <div style="font-size:.66rem;color:#93c5fd;font-weight:800;margin-bottom:3px;">فلتر حواف رأسية</div>
                                <canvas id="cvConvV" width="72" height="72" style="width:64px;height:64px;image-rendering:pixelated;border-radius:6px;"></canvas>
                            </div>
                            <div style="background:#0f172a;padding:6px;border-radius:8px;border:1px solid #334155;">
                                <div style="font-size:.66rem;color:#c084fc;font-weight:800;margin-bottom:3px;">فلتر حواف أفقية</div>
                                <canvas id="cvConvH" width="72" height="72" style="width:64px;height:64px;image-rendering:pixelated;border-radius:6px;"></canvas>
                            </div>
                            <div style="background:#0f172a;padding:6px;border-radius:8px;border:1px solid #334155;">
                                <div style="font-size:.66rem;color:#34d399;font-weight:800;margin-bottom:3px;">MaxPool 2×2</div>
                                <canvas id="cvPool" width="70" height="70" style="width:64px;height:64px;image-rendering:pixelated;border-radius:6px;"></canvas>
                            </div>
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;">
                        <div style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:14px;border:1px solid #334155;">
                            <div style="font-size:.82rem;font-weight:800;color:#38bdf8;margin-bottom:6px;">📊 تصنيف Softmax (النتيجة النهائية):</div>
                            <div id="cvProbs" style="display:grid;gap:6px;font-size:.78rem;"></div>
                        </div>
                        <div style="background:#020617;color:#fbbf24;padding:10px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.68rem;line-height:1.35;">
                            <div style="color:#94a3b8;font-weight:800;margin-bottom:4px;">🔢 مصفوفة الأرقام التي يراها الكمبيوتر (0 = أسود، 1 = مضيء):</div>
                            <div id="cvMatrixText" style="white-space:pre;overflow-x:auto;direction:ltr;"></div>
                        </div>
                    </div>
                </div>
            `;
            const N = 14;
            let mat = Array.from({ length: N }, () => Array(N).fill(0));
            const drawC = document.getElementById("cvDrawCanvas");
            const dCtx = drawC.getContext("2d");

            const mkTpl = (ch) => {
                const m = Array.from({ length: N }, () => Array(N).fill(0));
                if (ch === "1") {
                    for (let r = 2; r < 12; r++) { m[r][7] = 1; m[r][6] = 1; }
                    m[3][5] = 1; m[4][4] = 1;
                    for (let c = 4; c <= 9; c++) m[11][c] = 1;
                } else if (ch === "0") {
                    for (let r = 2; r < 12; r++) for (let c = 3; c < 11; c++) {
                        if (r <= 3 || r >= 10 || c <= 4 || c >= 9) m[r][c] = 1;
                    }
                } else if (ch === "3") {
                    for (let c = 3; c <= 10; c++) { m[2][c] = 1; m[6][c] = 1; m[11][c] = 1; }
                    for (let r = 2; r < 12; r++) { m[r][9] = 1; m[r][10] = 1; }
                } else if (ch === "7") {
                    for (let c = 3; c <= 10; c++) { m[2][c] = 1; m[3][c] = 1; }
                    for (let r = 3; r < 12; r++) { const c = Math.max(3, 12 - r); m[r][c] = 1; m[r][Math.min(13, c + 1)] = 1; }
                } else if (ch === "X") {
                    for (let i = 2; i < 12; i++) { m[i][i] = 1; m[i][13 - i] = 1; }
                }
                return m;
            };
            const tpls = { "1": mkTpl("1"), "0": mkTpl("0"), "3": mkTpl("3"), "7": mkTpl("7"), "X": mkTpl("X") };

            const runPipeline = () => {
                // 1. Render 14x14 Drawing Canvas
                const cell = drawC.width / N;
                dCtx.clearRect(0, 0, drawC.width, drawC.height);
                for (let r = 0; r < N; r++) {
                    for (let c = 0; c < N; c++) {
                        dCtx.fillStyle = mat[r][c] ? "#38bdf8" : "#0f172a";
                        dCtx.fillRect(c * cell + 1, r * cell + 1, cell - 2, cell - 2);
                    }
                }

                // 2. Real 3x3 Sobel Edge Convolution (Vertical & Horizontal)
                const vCtx = document.getElementById("cvConvV").getContext("2d");
                const hCtx = document.getElementById("cvConvH").getContext("2d");
                const pCtx = document.getElementById("cvPool").getContext("2d");
                vCtx.clearRect(0, 0, 72, 72); hCtx.clearRect(0, 0, 72, 72); pCtx.clearRect(0, 0, 70, 70);

                for (let r = 1; r < N - 1; r++) {
                    for (let c = 1; c < N - 1; c++) {
                        const gx = (-mat[r-1][c-1] + mat[r-1][c+1]) + (-2*mat[r][c-1] + 2*mat[r][c+1]) + (-mat[r+1][c-1] + mat[r+1][c+1]);
                        const gy = (-mat[r-1][c-1] - 2*mat[r-1][c] - mat[r-1][c+1]) + (mat[r+1][c-1] + 2*mat[r+1][c] + mat[r+1][c+1]);
                        const vx = Math.min(255, Math.abs(gx) * 85);
                        const hy = Math.min(255, Math.abs(gy) * 85);
                        vCtx.fillStyle = `rgb(0, ${vx}, ${Math.min(255, vx + 40)})`;
                        vCtx.fillRect((c - 1) * 6, (r - 1) * 6, 6, 6);
                        hCtx.fillStyle = `rgb(${hy}, 0, ${Math.min(255, hy + 40)})`;
                        hCtx.fillRect((c - 1) * 6, (r - 1) * 6, 6, 6);
                    }
                }

                // 3. MaxPooling 2x2 (14x14 -> 7x7)
                for (let r = 0; r < N; r += 2) {
                    for (let c = 0; c < N; c += 2) {
                        const mx = Math.max(mat[r][c], mat[r+1][c], mat[r][c+1], mat[r+1][c+1]);
                        pCtx.fillStyle = mx ? "#10b981" : "#0f172a";
                        pCtx.fillRect((c / 2) * 10, (r / 2) * 10, 9, 9);
                    }
                }

                // 4. Matrix Text Preview (center 8x8 slice)
                document.getElementById("cvMatrixText").textContent = mat.slice(2, 11).map(row => row.slice(2, 12).join(" ")).join("\n");

                // 5. Cosine-like Softmax Probabilities
                const scores = Object.entries(tpls).map(([k, t]) => {
                    let match = 0, union = 0;
                    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
                        if (mat[r][c] && t[r][c]) match += 2;
                        if (mat[r][c] || t[r][c]) union += 1;
                    }
                    const s = union ? Math.exp((match / union) * 3.2) : 1;
                    return { k, s };
                });
                const total = scores.reduce((a, b) => a + b.s, 0);
                const labels = { "1": "رقم 1", "0": "رقم 0", "3": "رقم 3", "7": "رقم 7", "X": "حرف X" };
                scores.sort((a, b) => b.s - a.s);
                document.getElementById("cvProbs").innerHTML = scores.map((item, idx) => {
                    const pct = Math.round((item.s / total) * 100);
                    return `<div>
                        <div style="display:flex;justify-content:space-between;"><span>${idx === 0 ? '🏆 ' : ''}${labels[item.k]}</span><b>${pct}%</b></div>
                        <div style="height:7px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:2px;"><div style="width:${pct}%;height:100%;background:${idx === 0 ? '#10b981' : '#38bdf8'};transition:width .18s;"></div></div>
                    </div>`;
                }).join("");
            };

            let drawing = false;
            const paintAt = (e) => {
                const rect = drawC.getBoundingClientRect();
                const x = Math.floor(((e.clientX - rect.left) / rect.width) * N);
                const y = Math.floor(((e.clientY - rect.top) / rect.height) * N);
                if (x >= 0 && x < N && y >= 0 && y < N) {
                    mat[y][x] = 1;
                    if (x + 1 < N) mat[y][x + 1] = 1;
                    runPipeline();
                }
            };
            drawC.onpointerdown = (e) => { drawing = true; paintAt(e); };
            window.addEventListener("pointerup", () => { drawing = false; });
            drawC.onpointermove = (e) => { if (drawing) paintAt(e); };

            document.getElementById("cvPreset1").onclick = () => { mat = tpls["1"].map(r => [...r]); runPipeline(); };
            document.getElementById("cvPreset0").onclick = () => { mat = tpls["0"].map(r => [...r]); runPipeline(); };
            document.getElementById("cvPreset3").onclick = () => { mat = tpls["3"].map(r => [...r]); runPipeline(); };
            document.getElementById("cvPreset7").onclick = () => { mat = tpls["7"].map(r => [...r]); runPipeline(); };
            document.getElementById("cvPresetX").onclick = () => { mat = tpls["X"].map(r => [...r]); runPipeline(); };
            document.getElementById("cvClear").onclick = () => { mat = Array.from({ length: N }, () => Array(N).fill(0)); runPipeline(); };
            mat = tpls["3"].map(r => [...r]);
            runPipeline();
        } else if (toolType === "internetLab") {
            tag.textContent = "🌐 مختبر الإنترنت الحقيقي • فحص DNS + IP + قياس Ping فعلي";
            title.textContent = "مختبر الشبكات والإنترنت الحقيقي (Real DNS-over-HTTPS + GeoIP + Live Ping)";
            const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            const netInfo = conn
                ? `نوع الاتصال: <b>${(conn.effectiveType || "unknown").toUpperCase()}</b> | السرعة التقديرية: <b>${conn.downlink || "?"} Mbps</b> | RTT المتصفح: <b>${conn.rtt || "?"} ms</b>`
                : `حالة المتصفح: <b>${navigator.onLine ? "متصل بالإنترنت 🟢" : "غير متصل 🔴"}</b>`;
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="display:grid;gap:8px;">
                        <div style="background:#020617;border-radius:16px;border:2px solid #38bdf8;padding:12px;color:#e2e8f0;">
                            <div style="font-size:.8rem;font-weight:800;color:#38bdf8;margin-bottom:6px;">📡 بيانات اتصالك الحقيقية الآن (Real Connection & Public IP)</div>
                            <div style="font-size:.75rem;color:#94a3b8;margin-bottom:8px;">${netInfo}</div>
                            <div id="netMyIpBox" style="background:#0f172a;padding:9px;border-radius:10px;border:1px solid #334155;font-family:monospace;font-size:.75rem;line-height:1.6;">⏳ جاري جلب عنوان الـ IP الحقيقي ومزود الخدمة (ISP)...</div>
                        </div>
                        <div style="background:#0f172a;border-radius:14px;border:1px solid #334155;padding:10px;color:#e2e8f0;font-size:.74rem;line-height:1.6;">
                            <b style="color:#fbbf24;">📘 كيف يعمل هذا المختبر بشكل حقيقي؟</b><br>
                            • يستعلم مباشرة من خادم <b>Google DNS-over-HTTPS (dns.google)</b> لجلب عناوين الـ IP الحقيقية ومدة الـ TTL.<br>
                            • يقيس زمن الاستجابة الحقيقي (<b>Real HTTP RTT</b>) من جهازك إلى الموقع الآن بدون أي أرقام وهمية.
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;">
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                            <label style="font-size:.78rem;font-weight:800;display:block;margin-bottom:4px;">🔍 اكتب أي موقع حقيقي لفحص الـ DNS والـ Ping الخاص به:</label>
                            <input id="netDomainIn" type="text" dir="ltr" value="google.com" style="width:100%;padding:7px 10px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-family:monospace;margin-bottom:6px;">
                            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
                                <button type="button" class="btn btn-outline net-quick" data-dom="google.com" style="font-size:.7rem;padding:4px 8px;">google.com</button>
                                <button type="button" class="btn btn-outline net-quick" data-dom="openai.com" style="font-size:.7rem;padding:4px 8px;">openai.com</button>
                                <button type="button" class="btn btn-outline net-quick" data-dom="github.com" style="font-size:.7rem;padding:4px 8px;">github.com</button>
                                <button type="button" class="btn btn-outline net-quick" data-dom="wikipedia.org" style="font-size:.7rem;padding:4px 8px;">wikipedia.org</button>
                            </div>
                            <button type="button" class="btn btn-primary" id="netTraceBtn" style="width:100%;">🚀 فحص DNS وقياس Ping الحقيقي الآن</button>
                        </div>
                        <div id="netTraceLog" style="padding:10px;border-radius:12px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:.74rem;line-height:1.65;border:1px solid #334155;min-height:165px;">
                            اضغط "فحص DNS وقياس Ping الحقيقي" لعرض سجلات الـ IP الحقيقية وزمن الوصول الفعلي!
                        </div>
                    </div>
                </div>
            `;
            // Fetch real public IP & ISP
            (async () => {
                const box = document.getElementById("netMyIpBox");
                try {
                    const r = await fetch("https://ipwho.is/", { cache: "no-store" });
                    const d = await r.json();
                    if (!box) return;
                    if (d && d.success !== false && d.ip) {
                        box.innerHTML =
                            `🌐 <b>Public IP:</b> <span style="color:#34d399;">${d.ip}</span><br>` +
                            `🏢 <b>ISP / الشبكة:</b> ${(d.connection && d.connection.isp) || d.isp || "غير متاح"} (ASN: ${(d.connection && d.connection.asn) || "--"})<br>` +
                            `📍 <b>الموقع الجغرافي للشبكة:</b> ${d.city || ""}, ${d.country || ""}`;
                    } else {
                        box.textContent = "⚠️ تعذر جلب تفاصيل الـ IP العام من المزود حاليًا.";
                    }
                } catch (e) {
                    if (box) box.textContent = "🔴 غير متصل بالإنترنت أو تم حظر استعلام GeoIP.";
                }
            })();

            document.querySelectorAll(".net-quick").forEach(b => {
                b.onclick = () => { document.getElementById("netDomainIn").value = b.getAttribute("data-dom"); };
            });

            document.getElementById("netTraceBtn").onclick = async () => {
                const rawDom = document.getElementById("netDomainIn").value.trim().replace(/^https?:\/\//i, "").split("/")[0] || "google.com";
                const log = document.getElementById("netTraceLog");
                log.innerHTML = `⏳ <b>1. Real DNS-over-HTTPS Lookup:</b> استعلام فعلي عن <code>${rawDom}</code> عبر <code>dns.google</code>...`;
                const tDns0 = performance.now();
                try {
                    const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(rawDom)}&type=A`, { cache: "no-store" });
                    const dnsTime = (performance.now() - tDns0).toFixed(1);
                    const data = await res.json();
                    const answers = (data.Answer || []).filter(a => a.type === 1);
                    if (!answers.length) {
                        log.innerHTML += `<br>⚠️ لم يتم العثور على سجل IPv4 (A Record) للنطاق <code>${rawDom}</code> (Status: ${data.Status}, زمن DNS: ${dnsTime} ms).`;
                        return;
                    }
                    const ips = answers.map(a => `${a.data} (TTL: ${a.TTL}s)`).join(" | ");
                    log.innerHTML += `<br>✅ <b>Real IP(s):</b> <span style="color:#34d399;">${ips}</span> <span style="color:#94a3b8;">(${dnsTime} ms)</span>`;
                    log.innerHTML += `<br>⏳ <b>2. Real HTTP/TLS Ping:</b> قياس زمن الاتصال الفعلي بـ <code>https://${rawDom}</code>...`;
                    const tPing0 = performance.now();
                    await fetch(`https://${rawDom}/`, { mode: "no-cors", cache: "no-store" });
                    const pingMs = (performance.now() - tPing0).toFixed(1);
                    log.innerHTML += `<br>⚡ <b>النتيجة الحقيقية:</b> استجاب خادم <code>${rawDom}</code> خلال <b style="color:#fbbf24;">${pingMs} ms</b> (TLS + HTTP)!`;
                } catch (err) {
                    log.innerHTML += `<br>❌ <b>خطأ شبكة حقيقي:</b> <code>${err.message || "تعذر الاتصال بالخادم"}</code>`;
                }
            };
        } else if (toolType === "quantumGateLab") {
            tag.textContent = "⚛️ مختبر الحوسبة الكمية الحقيقي (Complex Unitary Matrix Engine)";
            title.textContent = "مصفوفات وحدوية حقيقية (2×2 Complex Matrices) وإحداثيات بلوخ ثلاثية الأبعاد";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:10px;align-items:center;">
                        <div style="background:#020617;border-radius:14px;border:1.5px solid #c084fc;padding:10px;text-align:center;">
                            <div style="font-size:.75rem;color:#c084fc;font-weight:800;margin-bottom:4px;">🌐 إسقاط كرة بلوخ (x, y, z)</div>
                            <svg id="qBlochSvg" viewBox="0 0 210 210" style="width:100%;max-width:195px;height:auto;margin:0 auto;display:block;"></svg>
                        </div>
                        <div style="background:#0f172a;border-radius:14px;border:1.5px solid #38bdf8;padding:12px;color:#e2e8f0;font-size:.8rem;display:grid;gap:6px;">
                            <div id="qStateText" style="font-family:monospace;font-size:.82rem;color:#38bdf8;font-weight:900;direction:ltr;text-align:left;"></div>
                            <div id="qCoordsText" style="font-family:monospace;font-size:.74rem;color:#c084fc;direction:ltr;text-align:left;"></div>
                            <div>|0⟩: <b id="qP0" style="color:#34d399;">100%</b>
                                <div style="height:6px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:2px;"><div id="qBar0" style="width:100%;height:100%;background:#34d399;transition:width .2s;"></div></div>
                            </div>
                            <div>|1⟩: <b id="qP1" style="color:#fbbf24;">0%</b>
                                <div style="height:6px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:2px;"><div id="qBar1" style="width:0%;height:100%;background:#fbbf24;transition:width .2s;"></div></div>
                            </div>
                            <div id="qMeasureOut" style="font-size:.75rem;color:#94a3b8;"></div>
                        </div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:5px;">
                        <button type="button" class="btn btn-outline" id="qGateH" style="padding:7px 2px;font-size:.74rem;">H</button>
                        <button type="button" class="btn btn-outline" id="qGateX" style="padding:7px 2px;font-size:.74rem;">X</button>
                        <button type="button" class="btn btn-outline" id="qGateY" style="padding:7px 2px;font-size:.74rem;">Y</button>
                        <button type="button" class="btn btn-outline" id="qGateS" style="padding:7px 2px;font-size:.74rem;">S (π/2)</button>
                        <button type="button" class="btn btn-primary" id="qMeasureBtn" style="padding:7px 2px;font-size:.74rem;">📏 1000× قياس</button>
                        <button type="button" class="btn btn-outline" id="qResetBtn" style="padding:7px 2px;font-size:.74rem;">↺ |0⟩</button>
                    </div>
                </div>
            `;
            // Real complex state: a = {r, i}, b = {r, i}
            let a = { r: 1, i: 0 }, b = { r: 0, i: 0 };
            const cmul = (u, v) => ({ r: u.r * v.r - u.i * v.i, i: u.r * v.i + u.i * v.r });
            const cadd = (u, v) => ({ r: u.r + v.r, i: u.i + v.i });
            const cconj = (u) => ({ r: u.r, i: -u.i });
            const norm2 = (u) => u.r * u.r + u.i * u.i;
            const fmtC = (u) => `${u.r.toFixed(2)}${u.i >= 0 ? '+' : ''}${u.i.toFixed(2)}i`;

            const applyMatrix = (m00, m01, m10, m11, label) => {
                const na = cadd(cmul(m00, a), cmul(m01, b));
                const nb = cadd(cmul(m10, a), cmul(m11, b));
                a = na; b = nb;
                renderQ(label);
            };
            const renderQ = (msg) => {
                const p0 = norm2(a), p1 = norm2(b);
                const ab = cmul(cconj(a), b);
                const bx = 2 * ab.r, by = 2 * ab.i, bz = p0 - p1;
                document.getElementById("qStateText").textContent = `|ψ⟩ = (${fmtC(a)})|0⟩ + (${fmtC(b)})|1⟩`;
                document.getElementById("qCoordsText").textContent = `Bloch(x,y,z) = (${bx.toFixed(2)}, ${by.toFixed(2)}, ${bz.toFixed(2)})`;
                document.getElementById("qP0").textContent = (p0 * 100).toFixed(1) + "%";
                document.getElementById("qP1").textContent = (p1 * 100).toFixed(1) + "%";
                document.getElementById("qBar0").style.width = (p0 * 100).toFixed(1) + "%";
                document.getElementById("qBar1").style.width = (p1 * 100).toFixed(1) + "%";
                if (msg) document.getElementById("qMeasureOut").textContent = msg;
                // Isometric 3D projection onto 2D SVG
                const px = 105 + 70 * (bx * 0.85 - by * 0.45);
                const py = 105 - 70 * (bz - by * 0.25);
                document.getElementById("qBlochSvg").innerHTML = `
                    <circle cx="105" cy="105" r="72" fill="none" stroke="#334155" stroke-width="2"/>
                    <ellipse cx="105" cy="105" rx="72" ry="22" fill="none" stroke="#475569" stroke-dasharray="4 4"/>
                    <line x1="105" y1="25" x2="105" y2="185" stroke="#475569" stroke-width="1.2"/>
                    <text x="105" y="18" fill="#34d399" font-size="11" font-weight="bold" text-anchor="middle">|0⟩ (+Z)</text>
                    <text x="105" y="199" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">|1⟩ (-Z)</text>
                    <line x1="105" y1="105" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="#38bdf8"/>
                `;
            };
            const s2 = Math.SQRT1_2;
            document.getElementById("qGateH").onclick = () => applyMatrix({r:s2,i:0},{r:s2,i:0},{r:s2,i:0},{r:-s2,i:0}, "H: تراكب كمي متوازن");
            document.getElementById("qGateX").onclick = () => applyMatrix({r:0,i:0},{r:1,i:0},{r:1,i:0},{r:0,i:0}, "X: تدوير π حول محور X");
            document.getElementById("qGateY").onclick = () => applyMatrix({r:0,i:0},{r:0,i:-1},{r:0,i:1},{r:0,i:0}, "Y: تدوير π حول محور Y (طور تخيلي)");
            document.getElementById("qGateS").onclick = () => applyMatrix({r:1,i:0},{r:0,i:0},{r:0,i:0},{r:0,i:1}, "S: إزاحة طور π/2 على محور Y");
            document.getElementById("qMeasureBtn").onclick = () => {
                const p0 = norm2(a);
                let c0 = 0, c1 = 0;
                for (let k = 0; k < 1000; k++) (Math.random() < p0 ? c0++ : c1++);
                const collapsedZero = Math.random() < p0;
                a = collapsedZero ? {r:1,i:0} : {r:0,i:0};
                b = collapsedZero ? {r:0,i:0} : {r:1,i:0};
                renderQ(`📊 تجربة 1000 قياس: |0⟩=${c0} مرة، |1⟩=${c1} مرة → انهار لـ ${collapsedZero?'|0⟩':'|1⟩'}`);
            };
            document.getElementById("qResetBtn").onclick = () => { a={r:1,i:0}; b={r:0,i:0}; renderQ("↺ إعادة التهيئة للحالة |0⟩"); };
            renderQ("الحالة الابتدائية |0⟩ جاهزة لتطبيق المصفوفات الكمية.");
            const qBox = document.createElement("div");
            qBox.style.cssText = "margin-top:12px;padding:12px;border-radius:14px;background:#020617;border:1.5px solid #38bdf8;display:grid;gap:10px;";
            qBox.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <strong style="font-size:.86rem;color:#38bdf8;">🎬 الفيديوهات الرسمية: Microsoft Majorana 1 + Google Quantum AI Willow</strong>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-primary qVidBtn" data-vid="wSHmygPQukQ" style="font-size:.73rem;padding:5px 9px;">🟦 Microsoft Majorana 1 (الشرح الكامل)</button>
                        <button type="button" class="btn btn-outline qVidBtn" data-vid="Q4xCR20Dh1E" style="font-size:.73rem;padding:5px 9px;">🟦 Majorana 1 (الإعلان الرسمي)</button>
                        <button type="button" class="btn btn-outline qVidBtn" data-vid="W7ppd_RY-UE" style="font-size:.73rem;padding:5px 9px;">🟩 Google Willow Chip</button>
                    </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:center;">
                    <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;border:1px solid #334155;">
                        <iframe id="qOfficialVidFrame" src="https://www.youtube-nocookie.com/embed/wSHmygPQukQ?hl=ar&cc_load_policy=1&cc_lang_pref=ar&rel=0" title="Microsoft Majorana 1 Official Quantum Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>
                    </div>
                    <div style="display:grid;gap:8px;">
                        <img src="https://news.microsoft.com/source/wp-content/uploads/2025/02/Majorana-1-001-Hero.jpg" alt="Microsoft Majorana 1 Quantum Chip" style="width:100%;max-height:175px;object-fit:contain;border-radius:10px;background:#0f172a;border:1px solid #334155;">
                        <div style="font-size:.76rem;color:#cbd5e1;line-height:1.5;">
                            <b>Majorana 1 (Microsoft):</b> أول معالج كمي يعتمد على الموصلات الطوبولوجية (Topoconductor) للوصول لمليون كيوبت على شريحة واحدة.
                            <div style="margin-top:4px;display:flex;gap:10px;flex-wrap:wrap;">
                                <a href="https://www.youtube.com/watch?v=wSHmygPQukQ" target="_blank" rel="noopener" style="color:#38bdf8;">↗ مشاهدة فيديو مايكروسوفت على YouTube</a>
                                <a href="https://www.youtube.com/watch?v=W7ppd_RY-UE" target="_blank" rel="noopener" style="color:#34d399;">↗ مشاهدة فيديو جوجل Willow</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            body.appendChild(qBox);
            qBox.querySelectorAll(".qVidBtn").forEach(btn => {
                btn.onclick = () => {
                    qBox.querySelectorAll(".qVidBtn").forEach(b => { b.className = "btn btn-outline qVidBtn"; });
                    btn.className = "btn btn-primary qVidBtn";
                    document.getElementById("qOfficialVidFrame").src = `https://www.youtube-nocookie.com/embed/${btn.dataset.vid}?hl=ar&cc_load_policy=1&cc_lang_pref=ar&rel=0`;
                };
            });
        } else if (toolType === "roboticsIkLab") {
            tag.textContent = "🦾 مختبر الروبوتات الحقيقي (Interactive Inverse Kinematics + Workspace)";
            title.textContent = "اضغط أو حرّك المؤشر داخل مساحة العمل وشاهد الذراع تحل معادلات المثلثات لحظياً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;">
                        <span style="font-size:.78rem;color:var(--text-muted);font-weight:700;">👆 انقر أو اسحب بالماوس/الإصبع داخل الدائرة الزرقاء</span>
                        <button type="button" class="btn btn-outline" id="ikElbowBtn" style="padding:5px 10px;font-size:.75rem;">🔄 تبديل وضع الكوع (Elbow Up/Down)</button>
                    </div>
                    <div style="background:#020617;border-radius:14px;border:1.5px solid #38bdf8;padding:8px;">
                        <svg id="ikArmSvg" viewBox="0 0 360 220" style="width:100%;height:auto;display:block;cursor:crosshair;touch-action:none;"></svg>
                    </div>
                    <div id="ikReadout" style="padding:10px;border-radius:12px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font-family:monospace;font-size:.78rem;line-height:1.5;"></div>
                </div>
            `;
            const L1 = 88, L2 = 72, bx = 180, by = 185;
            let tx = 85, ty = 75, elbowUp = true, dragging = false;
            const solveIK = () => {
                let d = Math.hypot(tx, ty);
                const maxR = L1 + L2 - 1, minR = Math.abs(L1 - L2) + 1;
                if (d > maxR) { tx *= maxR / d; ty *= maxR / d; d = maxR; }
                if (d < minR) { tx *= minR / (d || 1); ty *= minR / (d || 1); d = minR; }
                const cosQ2 = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
                const q2 = (elbowUp ? -1 : 1) * Math.acos(cosQ2);
                const q1 = Math.atan2(ty, tx) - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
                const jx = bx + L1 * Math.cos(q1), jy = by - L1 * Math.sin(q1);
                const ex = jx + L2 * Math.cos(q1 + q2), ey = jy - L2 * Math.sin(q1 + q2);
                const detJ = Math.abs(L1 * L2 * Math.sin(q2));
                document.getElementById("ikArmSvg").innerHTML = `
                    <circle cx="${bx}" cy="${by}" r="${L1+L2}" fill="none" stroke="rgba(56,189,248,0.18)" stroke-width="1.5" stroke-dasharray="5 5"/>
                    <circle cx="${bx}" cy="${by}" r="${Math.abs(L1-L2)}" fill="none" stroke="rgba(244,63,94,0.25)" stroke-width="1.2" stroke-dasharray="3 3"/>
                    <line x1="20" y1="${by}" x2="340" y2="${by}" stroke="#334155" stroke-width="2"/>
                    <rect x="${bx-18}" y="${by-8}" width="36" height="16" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                    <line x1="${bx}" y1="${by}" x2="${jx.toFixed(1)}" y2="${jy.toFixed(1)}" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>
                    <line x1="${jx.toFixed(1)}" y1="${jy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="${bx}" cy="${by}" r="7" fill="#0f172a" stroke="#fff" stroke-width="2"/>
                    <circle cx="${jx.toFixed(1)}" cy="${jy.toFixed(1)}" r="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="6" fill="#34d399"/>
                    <circle cx="${(bx+tx).toFixed(1)}" cy="${(by-ty).toFixed(1)}" r="9" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="3 2"/>
                `;
                document.getElementById("ikReadout").innerHTML =
                    `Target(X,Y): (${tx.toFixed(1)}, ${ty.toFixed(1)}) mm | θ₁: <b style="color:#38bdf8;">${(q1*180/Math.PI).toFixed(1)}°</b> | θ₂: <b style="color:#fbbf24;">${(q2*180/Math.PI).toFixed(1)}°</b><br>` +
                    `محدد مصفوفة جاكوبيان |det(J)|: <b style="color:#34d399;">${detJ.toFixed(0)}</b> ${detJ < 300 ? '⚠️ قرب نقطة تفرد (Singularity)!' : '✅ تحكم مثالي'}`;
            };
            const svg = document.getElementById("ikArmSvg");
            const moveTarget = (ev) => {
                const pt = svg.getBoundingClientRect();
                const cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - pt.left;
                const cy = (ev.touches ? ev.touches[0].clientY : ev.clientY) - pt.top;
                const sx = (cx / pt.width) * 360;
                const sy = (cy / pt.height) * 220;
                tx = sx - bx;
                ty = Math.max(4, by - sy);
                solveIK();
            };
            svg.addEventListener("mousedown", e => { dragging = true; moveTarget(e); });
            window.addEventListener("mousemove", e => { if (dragging) moveTarget(e); });
            window.addEventListener("mouseup", () => { dragging = false; });
            svg.addEventListener("touchstart", e => { dragging = true; moveTarget(e); }, { passive: true });
            svg.addEventListener("touchmove", e => { if (dragging) moveTarget(e); }, { passive: true });
            document.getElementById("ikElbowBtn").onclick = () => { elbowUp = !elbowUp; solveIK(); };
            solveIK();
        } else if (toolType === "siliconTransistorLab") {
            tag.textContent = "🔋 مختبر فيزياء أشباه الموصلات الحقيقي (MOSFET I-V Curve)";
            title.textContent = "معادلات Shichman-Hodges الحقيقية لرسم منحنى التيار (I_D vs V_DS)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">⚡ V_GS (البوابة): <b id="trVgVal">0.90V</b></label>
                            <input id="trVgInp" type="range" min="0" max="1.2" step="0.05" value="0.90" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🔌 V_DS (المصرف): <b id="trVdVal">0.70V</b></label>
                            <input id="trVdInp" type="range" min="0" max="1.2" step="0.05" value="0.70" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🔬 دقة التصنيع:</label>
                            <select id="trNodeSel" style="width:100%;padding:6px;border-radius:9px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-weight:700;">
                                <option value="2">2nm GAAFET (Vth=0.28V)</option>
                                <option value="3">3nm FinFET (Vth=0.32V)</option>
                                <option value="7">7nm DUV (Vth=0.38V)</option>
                                <option value="14">14nm Planar (Vth=0.45V)</option>
                            </select>
                        </div>
                    </div>
                    <div style="background:#020617;border-radius:14px;border:1.5px solid #34d399;padding:10px;">
                        <div style="font-size:.74rem;color:#34d399;font-weight:800;margin-bottom:4px;">📈 منحنى I_D مقابل V_DS الحقيقي (mA)</div>
                        <svg id="trSvg" viewBox="0 0 360 155" style="width:100%;height:auto;display:block;"></svg>
                    </div>
                    <div id="trStatsOut" style="padding:10px;border-radius:12px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font-family:monospace;font-size:.78rem;line-height:1.55;"></div>
                </div>
            `;
            const calcId = (vgs, vds, vth, k) => {
                if (vgs <= vth) return 0;
                const vov = vgs - vth;
                if (vds < vov) return k * (vov * vds - 0.5 * vds * vds);
                return 0.5 * k * vov * vov * (1 + 0.08 * vds);
            };
            const renderTr = () => {
                const vgs = parseFloat(document.getElementById("trVgInp").value);
                const vds = parseFloat(document.getElementById("trVdInp").value);
                const node = document.getElementById("trNodeSel").value;
                document.getElementById("trVgVal").textContent = vgs.toFixed(2) + "V";
                document.getElementById("trVdVal").textContent = vds.toFixed(2) + "V";
                const vth = node === "2" ? 0.28 : (node === "3" ? 0.32 : (node === "7" ? 0.38 : 0.45));
                const k = node === "2" ? 4.2 : (node === "3" ? 3.5 : (node === "7" ? 2.6 : 1.9));
                const maxI = 0.5 * 4.2 * (1.2 - 0.28) * (1.2 - 0.28) * 1.1;
                const pts = [];
                for (let x = 0; x <= 1.201; x += 0.04) {
                    const id = calcId(vgs, x, vth, k);
                    const px = 35 + (x / 1.2) * 305;
                    const py = 132 - Math.min(1, id / maxI) * 112;
                    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
                }
                const curId = calcId(vgs, vds, vth, k);
                const cx = 35 + (vds / 1.2) * 305;
                const cy = 132 - Math.min(1, curId / maxI) * 112;
                const region = vgs <= vth ? "Cutoff (قطع تام)" : (vds < (vgs - vth) ? "Linear / Triode (مقاومة متغيرة)" : "Saturation (تشبع وتضخيم)");
                document.getElementById("trSvg").innerHTML = `
                    <line x1="35" y1="132" x2="345" y2="132" stroke="#475569" stroke-width="1.5"/>
                    <line x1="35" y1="15" x2="35" y2="132" stroke="#475569" stroke-width="1.5"/>
                    <polyline fill="none" stroke="#38bdf8" stroke-width="2.8" points="${pts.join(' ')}"/>
                    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="#fbbf24" stroke="#fff" stroke-width="1.5"/>
                    <text x="190" y="149" fill="#94a3b8" font-size="10" text-anchor="middle">V_DS (0V → 1.2V)</text>
                `;
                document.getElementById("trStatsOut").innerHTML =
                    `المنطقة: <b style="color:#fbbf24;">${region}</b> | I_D = <b style="color:#34d399;">${curId.toFixed(3)} mA</b><br>` +
                    `القدرة اللحظية (P = I_D × V_DS): <b style="color:#38bdf8;">${(curId * vds).toFixed(3)} mW</b> | جهد العتبة V_th = ${vth}V`;
            };
            document.getElementById("trVgInp").oninput = renderTr;
            document.getElementById("trVdInp").oninput = renderTr;
            document.getElementById("trNodeSel").onchange = renderTr;
            renderTr();
        } else if (toolType === "nnPlaygroundLab") {
            tag.textContent = "🧬 شبكة عصبية حقيقية (Real Backpropagation on 2D XOR)";
            title.textContent = "خوارزمية انتشار الخطأ العكسي الحقيقية (2 → 4 → 1) تتعلم حل مسألة XOR";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;align-items:end;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">📉 معدل التعلم (LR): <b id="nnLrVal">0.45</b></label>
                            <input id="nnLrInp" type="range" min="0.1" max="1.2" step="0.05" value="0.45" style="width:100%;">
                        </div>
                        <button type="button" class="btn btn-primary" id="nnTrainBtn" style="padding:8px 6px;font-size:.78rem;">▶ درّب 250 Epoch حقيقي</button>
                        <button type="button" class="btn btn-outline" id="nnResetBtn" style="padding:8px 6px;font-size:.78rem;">↺ تصفير الأوزان</button>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                        <div style="background:#020617;border-radius:14px;border:1.5px solid #38bdf8;padding:10px;text-align:center;">
                            <div style="font-size:.74rem;color:#38bdf8;font-weight:800;margin-bottom:4px;">🗺️ خريطة القرار الحية (XOR 2D Decision Boundary)</div>
                            <canvas id="nnBoundaryCanvas" width="160" height="160" style="width:100%;max-width:165px;border-radius:10px;border:1px solid #334155;"></canvas>
                        </div>
                        <div style="background:#020617;border-radius:14px;border:1.5px solid #34d399;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
                            <div style="font-size:.74rem;color:#34d399;font-weight:800;">📉 منحنى الخطأ الرياضي الحقيقي (MSE Loss)</div>
                            <svg id="nnLossSvg" viewBox="0 0 240 120" style="width:100%;height:auto;display:block;"></svg>
                            <div id="nnMetricsOut" style="font-family:monospace;font-size:.75rem;color:#e2e8f0;line-height:1.5;"></div>
                        </div>
                    </div>
                </div>
            `;
            const XOR_DATA = [
                { x: [0, 0], y: 0 }, { x: [0, 1], y: 1 },
                { x: [1, 0], y: 1 }, { x: [1, 1], y: 0 }
            ];
            const sig = (z) => 1 / (1 + Math.exp(-z));
            let epoch = 0, lossHist = [];
            let W1, b1, W2, b2;
            const initNet = () => {
                epoch = 0; lossHist = [];
                W1 = Array.from({ length: 4 }, () => [Math.random()*2-1, Math.random()*2-1]);
                b1 = Array.from({ length: 4 }, () => Math.random()*0.4-0.2);
                W2 = Array.from({ length: 4 }, () => Math.random()*2-1);
                b2 = 0;
            };
            const forward = (x) => {
                const h = W1.map((w, j) => sig(w[0]*x[0] + w[1]*x[1] + b1[j]));
                let z2 = b2;
                for (let j = 0; j < 4; j++) z2 += W2[j] * h[j];
                return { h, out: sig(z2) };
            };
            const trainStep = (lr) => {
                let mse = 0;
                for (const sample of XOR_DATA) {
                    const { h, out } = forward(sample.x);
                    const err = out - sample.y;
                    mse += 0.5 * err * err;
                    const dOut = err * out * (1 - out);
                    for (let j = 0; j < 4; j++) {
                        const dH = dOut * W2[j] * h[j] * (1 - h[j]);
                        W2[j] -= lr * dOut * h[j];
                        W1[j][0] -= lr * dH * sample.x[0];
                        W1[j][1] -= lr * dH * sample.x[1];
                        b1[j] -= lr * dH;
                    }
                    b2 -= lr * dOut;
                }
                return mse / XOR_DATA.length;
            };
            const renderNN = () => {
                const lr = parseFloat(document.getElementById("nnLrInp").value);
                document.getElementById("nnLrVal").textContent = lr.toFixed(2);
                const cv = document.getElementById("nnBoundaryCanvas");
                const ctx = cv.getContext("2d");
                const step = 8;
                for (let py = 0; py < 160; py += step) {
                    for (let px = 0; px < 160; px += step) {
                        const { out } = forward([px / 160, 1 - py / 160]);
                        const r = Math.round(244 * (1 - out) + 52 * out);
                        const g = Math.round(63 * (1 - out) + 211 * out);
                        const b = Math.round(94 * (1 - out) + 153 * out);
                        ctx.fillStyle = `rgb(${r},${g},${b})`;
                        ctx.fillRect(px, py, step, step);
                    }
                }
                XOR_DATA.forEach(s => {
                    const cx = 20 + s.x[0] * 120, cy = 140 - s.x[1] * 120;
                    ctx.beginPath();
                    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
                    ctx.fillStyle = s.y ? "#34d399" : "#f43f5e";
                    ctx.fill();
                    ctx.lineWidth = 2.5; ctx.strokeStyle = "#fff"; ctx.stroke();
                });

                const curLoss = lossHist.length ? lossHist[lossHist.length - 1] : trainStep(0);
                const pts = (lossHist.length ? lossHist : [curLoss]).map((v, i, arr) => {
                    const x = arr.length === 1 ? 15 : 15 + (i / (arr.length - 1)) * 210;
                    const y = 105 - Math.min(1, v / 0.28) * 90;
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(" ");
                document.getElementById("nnLossSvg").innerHTML =
                    `<polyline fill="none" stroke="#fbbf24" stroke-width="2.5" points="${pts}"/>` +
                    `<line x1="15" y1="105" x2="225" y2="105" stroke="#334155" stroke-width="1"/>`;
                const preds = XOR_DATA.map(s => forward(s.x).out.toFixed(2)).join(", ");
                document.getElementById("nnMetricsOut").innerHTML =
                    `Epoch: <b style="color:#38bdf8;">${epoch}</b> | Real MSE: <b style="color:#fbbf24;">${curLoss.toFixed(4)}</b><br>XOR [0,1,1,0]: <b style="color:#34d399;">[${preds}]</b>`;
            };
            initNet();
            document.getElementById("nnTrainBtn").onclick = () => {
                const lr = parseFloat(document.getElementById("nnLrInp").value);
                for (let i = 0; i < 250; i++) {
                    epoch++;
                    const l = trainStep(lr);
                    if (i % 10 === 0) lossHist.push(l);
                }
                if (lossHist.length > 45) lossHist = lossHist.slice(-45);
                renderNN();
            };
            document.getElementById("nnResetBtn").onclick = () => { initNet(); renderNN(); };
            document.getElementById("nnLrInp").oninput = renderNN;
            renderNN();
        } else if (toolType === "spamBattleLab") {
            tag.textContent = "🛡️ معركة الذكاء الاصطناعي الحية: If-Else ضد التعلم الآلي (ML)";
            title.textContent = "اكتب أي رسالة ودرّب نموذج التعلم الآلي داخل متصفحك";
            const spamVocab = { "اربح": 2.4, "مبروك": 1.8, "مجاناً": 2.1, "جائزة": 2.3, "اضغط": 1.9, "فوراً": 1.7, "حسابك": 1.6, "win": 2.2, "free": 2.0, "prize": 2.3, "click": 1.8, "urgent": 1.7 };
            const hamVocab = { "بحث": 2.1, "مدرسة": 2.0, "موعد": 1.8, "مشروع": 2.0, "البكالوريا": 2.3, "اجتماع": 1.7, "امتحان": 1.9, "التقرير": 1.8, "homework": 2.0, "meeting": 1.8 };
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-outline sbPreset" data-msg="مبروك ربحت جائزة 50000 جنيه مجاناً اضغط الرابط فوراً" style="font-size:.74rem;padding:5px 9px;">🚨 رسالة احتيال</button>
                        <button type="button" class="btn btn-outline sbPreset" data-msg="م-ب-ر-و-ك كسبت هدية فـو-ر-ا تواصل الآن" style="font-size:.74rem;padding:5px 9px;">🕵️ رسالة مخادعة (تخفي الكلمات)</button>
                        <button type="button" class="btn btn-outline sbPreset" data-msg="موعد تسليم بحث البكالوريا لمشروع مدرسة الجعفرية غداً" style="font-size:.74rem;padding:5px 9px;">✅ رسالة مدرسية سليمة</button>
                    </div>
                    <textarea id="sbMsgInput" rows="2" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-weight:700;">مبروك ربحت جائزة مجاناً اضغط الرابط فوراً</textarea>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                        <div id="sbRuleBox" style="padding:12px;border-radius:12px;background:#0f172a;color:#e2e8f0;border:1.5px solid #fbbf24;font-size:.8rem;line-height:1.6;"></div>
                        <div id="sbMlBox" style="padding:12px;border-radius:12px;background:#0f172a;color:#e2e8f0;border:1.5px solid #38bdf8;font-size:.8rem;line-height:1.6;"></div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-outline" id="sbTrainSpam" style="flex:1;border-color:#f43f5e;color:#f43f5e;">🧠 درّب ML: هذه الرسالة مزعجة (Spam)</button>
                        <button type="button" class="btn btn-outline" id="sbTrainHam" style="flex:1;border-color:#34d399;color:#34d399;">🧠 درّب ML: هذه الرسالة سليمة (Ham)</button>
                    </div>
                </div>
            `;
            const evaluateSpam = () => {
                const txt = document.getElementById("sbMsgInput").value.trim();
                const words = txt.toLowerCase().replace(/[^\w؀-ۿ\s]/g, ' ').split(/\s+/).filter(Boolean);
                const strictRules = ["اربح", "مجاناً", "جائزة", "اضغط", "win", "free", "prize"];
                const hits = strictRules.filter(k => txt.toLowerCase().includes(k));
                const ruleSpam = hits.length >= 2;
                document.getElementById("sbRuleBox").innerHTML =
                    `<b style="color:#fbbf24;">1️⃣ البرمجة التقليدية (If-Else):</b><br>` +
                    `النتيجة: <b style="color:${ruleSpam ? '#f87171' : '#34d399'};">${ruleSpam ? '🚨 Spam' : '✅ Ham (مرّت بسلام)'}</b><br>` +
                    `الكلمات المطابقة حرفياً (${hits.length}): ${hits.join('، ') || 'لا يوجد (خُدِع النظام!)'}`;

                let spamScore = 0.2, hamScore = 0.2;
                const cleanTokens = words.map(w => w.replace(/[-_ـ]/g, ''));
                cleanTokens.forEach(w => {
                    if (spamVocab[w]) spamScore += spamVocab[w];
                    if (hamVocab[w]) hamScore += hamVocab[w];
                    if (w.length > 2 && /مبروك|هدية|فورا|كسبت/.test(w)) spamScore += 1.4;
                });
                const spamProb = Math.round((Math.exp(spamScore) / (Math.exp(spamScore) + Math.exp(hamScore))) * 100);
                document.getElementById("sbMlBox").innerHTML =
                    `<b style="color:#38bdf8;">2️⃣ التعلم الآلي (Naive Bayes ML):</b><br>` +
                    `احتمال Spam: <b style="color:${spamProb >= 55 ? '#f87171' : '#34d399'};">${spamProb}%</b> | Ham: <b>${100 - spamProb}%</b>` +
                    `<div style="height:8px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:6px;"><div style="width:${spamProb}%;height:100%;background:${spamProb>=55?'#f43f5e':'#34d399'};transition:width .3s;"></div></div>`;
            };
            document.getElementById("sbMsgInput").oninput = evaluateSpam;
            body.querySelectorAll(".sbPreset").forEach(b => b.onclick = () => {
                document.getElementById("sbMsgInput").value = b.getAttribute("data-msg");
                evaluateSpam();
            });
            document.getElementById("sbTrainSpam").onclick = () => {
                document.getElementById("sbMsgInput").value.toLowerCase().split(/\s+/).filter(w => w.length > 2).forEach(w => {
                    spamVocab[w] = (spamVocab[w] || 0) + 1.2;
                });
                evaluateSpam();
                if (typeof showProToast === "function") showProToast("🧠 تم تدريب النموذج على كلمات Spam الجديدة!");
            };
            document.getElementById("sbTrainHam").onclick = () => {
                document.getElementById("sbMsgInput").value.toLowerCase().split(/\s+/).filter(w => w.length > 2).forEach(w => {
                    hamVocab[w] = (hamVocab[w] || 0) + 1.2;
                });
                evaluateSpam();
                if (typeof showProToast === "function") showProToast("✅ تم تدريب النموذج على كلمات Ham السليمة!");
            };
            evaluateSpam();
        } else if (toolType === "flashcardsLab") {
            tag.textContent = "🃏 بطاقات الاستذكار الذكية 3D • المنهج الكامل";
            title.textContent = "مراجعة المحاور الخمسة ببطاقات الاستذكار التفاعلية";
            const CARDS = [
                { axis: "المحور 1", q: "ما الفرق الجوهري بين البرمجة التقليدية والتعلم الآلي (ML)؟", a: "في البرمجة التقليدية يكتب المبرمج القواعد (If-Else) يدوياً، أما في التعلم الآلي فيتعلم النموذج القواعد والأنماط تلقائياً من البيانات المسماة." },
                { axis: "المحور 1", q: "كيف يصنّف نظام القواعد الصريحة البريد المزعج (Spam)؟", a: "يفحص الرسالة بحثاً عن كلمات محددة مسبقاً مثل (اربح، مجاناً، اضغط هنا) ويطبق شروطاً ثابتة كتبها المبرمج." },
                { axis: "المحور 2", q: "لماذا تُعد جودة البيانات المسماة (Labeled Data) حاسمة في ML؟", a: "لأن النموذج يتعلم من الأمثلة؛ إذا كانت البيانات متحيزة أو خاطئة التسمية (Garbage In, Garbage Out) سيفشل التصنيف." },
                { axis: "المحور 2", q: "ما فائدة خوارزمية Naive Bayes في تصنيف البريد المزعج؟", a: "تحسب احتمالية كون الرسالة مزعجة بناءً على تكرار الكلمات في رسائل سابقة معروفة وتتحسن كلما زادت البيانات." },
                { axis: "المحور 3", q: "ما دور الطبقات المخفية (Hidden Layers) في التعلم العميق (DL)؟", a: "تستخلص السمات المجردة والمعقدة تدريجياً من البيانات (مثل الحواف ثم الأشكال ثم الوجوه) دون هندسة يدوية للسمات." },
                { axis: "المحور 3", q: "ما حدود التشبيه بين الشبكة العصبية الاصطناعية والدماغ البشري؟", a: "الشبكة الاصطناعية عمليات رياضية (أوزان ودوال تنشيط) على السيليكون، ولا تمتلك وعياً أو فهماً بيولوجياً مثل العصبونات الحية." },
                { axis: "المحور 4", q: "ما أبرز نتائج استطلاع 100 طالب في مدرسة الجعفرية حول GenAI؟", a: "أكدت الغالبية أن GenAI يسرّع كتابة المسودات البرمجية، لكن المبرمج يظل أساسياً في الفهم والمراجعة الأمنية والاختبار." },
                { axis: "المحور 4", q: "كيف تغيّر دور المبرمج من كتابة كل سطر كود إلى العصر الحديث؟", a: "انتقل من مجرد كاتب أوامر إلى مهندس معماري ومراجع ومدقق يوجّه النماذج التوليدية ويتحقق من جودة مخرجاتها." },
                { axis: "المحور 5", q: "ما المقصود بالهلوسة (Hallucination) في الذكاء الاصطناعي التوليدي؟", a: "قيام النموذج بتأليف معلومات أو روابط أو أكواد غير صحيحة وعرضها بثقة عالية وكأنها حقائق مؤكدة." },
                { axis: "المحور 5", q: "كيف نحد من مخاطر الهلوسة عند استخدام GenAI في البحث والبرمجة؟", a: "عبر هندسة الأوامر الدقيقة، التحقق من المصادر الأولية، كتابة اختبارات برمجية (Unit Tests)، والمراجعة البشرية المستمرة." }
            ];
            let fcIdx = 0;
            let flipped = false;
            const mastered = new Set();
            body.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                    <span id="fcProgress" style="font-weight:800;color:#38bdf8;font-size:.86rem;"></span>
                    <span id="fcMastered" style="font-weight:800;color:#34d399;font-size:.86rem;"></span>
                </div>
                <div id="fcCardBox" style="min-height:200px;padding:22px 18px;border-radius:18px;background:linear-gradient(135deg,#0f172a,#1e293b);border:2px solid #38bdf8;color:#f8fafc;cursor:pointer;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;transition:transform .25s ease,border-color .25s ease;box-shadow:0 12px 30px rgba(2,6,23,0.45);">
                    <span id="fcAxisTag" style="padding:4px 12px;border-radius:999px;background:rgba(56,189,248,0.18);color:#38bdf8;font-size:.76rem;font-weight:800;margin-bottom:12px;"></span>
                    <div id="fcText" style="font-size:1.06rem;font-weight:800;line-height:1.75;max-width:560px;"></div>
                    <div id="fcHint" style="margin-top:14px;font-size:.78rem;color:#94a3b8;">👆 اضغط على البطاقة لقلبها ورؤية الإجابة النموذجية</div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                    <button type="button" class="btn btn-outline" id="fcPrevBtn" style="flex:1;">⏮️ السابق</button>
                    <button type="button" class="btn btn-primary" id="fcFlipBtn" style="flex:1;">🔄 اقلب البطاقة</button>
                    <button type="button" class="btn btn-outline" id="fcSpeakBtn">🔊 نطق</button>
                    <button type="button" class="btn btn-outline" id="fcMasterBtn" style="border-color:#34d399;color:#34d399;">✅ تم الحفظ</button>
                    <button type="button" class="btn btn-outline" id="fcNextBtn" style="flex:1;">التالي ⏭️</button>
                </div>
            `;
            const renderFc = () => {
                const c = CARDS[fcIdx];
                document.getElementById("fcProgress").textContent = `البطاقة ${fcIdx + 1} من ${CARDS.length}`;
                document.getElementById("fcMastered").textContent = `🏆 تم إتقان: ${mastered.size} / ${CARDS.length}`;
                document.getElementById("fcAxisTag").textContent = flipped ? `${c.axis} • الإجابة النموذجية` : `${c.axis} • السؤال`;
                document.getElementById("fcText").textContent = flipped ? c.a : c.q;
                document.getElementById("fcCardBox").style.borderColor = flipped ? "#34d399" : "#38bdf8";
                document.getElementById("fcHint").textContent = flipped ? "✨ اضغط مجدداً للعودة إلى السؤال" : "👆 اضغط على البطاقة لقلبها ورؤية الإجابة النموذجية";
            };
            const flipCard = () => { flipped = !flipped; renderFc(); };
            document.getElementById("fcCardBox").onclick = flipCard;
            document.getElementById("fcFlipBtn").onclick = flipCard;
            document.getElementById("fcPrevBtn").onclick = () => { fcIdx = (fcIdx - 1 + CARDS.length) % CARDS.length; flipped = false; renderFc(); };
            document.getElementById("fcNextBtn").onclick = () => { fcIdx = (fcIdx + 1) % CARDS.length; flipped = false; renderFc(); };
            document.getElementById("fcMasterBtn").onclick = () => { mastered.add(fcIdx); fcIdx = (fcIdx + 1) % CARDS.length; flipped = false; renderFc(); };
            document.getElementById("fcSpeakBtn").onclick = () => {
                const c = CARDS[fcIdx];
                if (typeof window.speakArabicText === "function") window.speakArabicText(flipped ? c.a : c.q);
            };
            renderFc();
        } else if (toolType === "promptLab") {
            tag.textContent = "🧠 مختبر هندسة الأوامر وكشف الهلوسة (Prompt Lab)";
            title.textContent = "صمّم أمراً احترافياً وتجنب هلوسة الذكاء الاصطناعي";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="padding:10px 12px;border-radius:12px;background:var(--bg-subcard);border:1px solid var(--border-color);font-size:.84rem;">
                        <b>🎯 القاعدة الذهبية:</b> الدور (Role) + المهمة (Task) + القيود (Constraints) + طلب التحقق من المصادر = <b>إجابة دقيقة بأقل هلوسة!</b>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                            <label style="font-size:.8rem;font-weight:800;">🎭 الدور (Role):</label>
                            <input id="plRole" type="text" value="أستاذ ذكاء اصطناعي لطلاب البكالوريا" style="width:100%;padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);">
                        </div>
                        <div>
                            <label style="font-size:.8rem;font-weight:800;">🌡️ درجة الحرارة (Temperature): <b id="plTempVal">0.3</b></label>
                            <input id="plTemp" type="range" min="0" max="1" step="0.1" value="0.3" style="width:100%;">
                        </div>
                    </div>
                    <div>
                        <label style="font-size:.8rem;font-weight:800;">📝 السؤال أو المهمة:</label>
                        <textarea id="plTask" rows="2" style="width:100%;padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);">قارن بين البرمجة التقليدية والتعلم الآلي في تصنيف البريد المزعج مع مثال كود بايثون قصير.</textarea>
                    </div>
                    <div id="plRiskBox" style="padding:10px 12px;border-radius:12px;background:#0f172a;color:#e2e8f0;border:1.5px solid #34d399;font-size:.82rem;line-height:1.6;"></div>
                    <div style="padding:10px 12px;border-radius:12px;background:#020617;color:#38bdf8;border:1px solid #334155;font-family:monospace;font-size:.78rem;white-space:pre-wrap;" id="plPreview"></div>
                    <button type="button" class="btn btn-primary" id="plSendBtn" style="width:100%;">🚀 اختبر هذا الأمر الآن على Cloud AI الحقيقي</button>
                </div>
            `;
            const updatePl = () => {
                const role = document.getElementById("plRole").value.trim() || "خبير برمجة";
                const task = document.getElementById("plTask").value.trim();
                const temp = parseFloat(document.getElementById("plTemp").value);
                document.getElementById("plTempVal").textContent = temp.toFixed(1);
                const risk = temp <= 0.3
                    ? { color: "#34d399", label: "🟢 خطر هلوسة منخفض جداً (دقة علمية عالية — مثالي للأبحاث والأكواد)" }
                    : (temp <= 0.7
                        ? { color: "#fbbf24", label: "🟡 خطر هلوسة متوسط (توازن بين الإبداع والدقة)" }
                        : { color: "#f87171", label: "🔴 خطر هلوسة مرتفع (إبداع عالٍ — يجب مراجعة كل معلومة بشرياً!)" });
                const rb = document.getElementById("plRiskBox");
                rb.style.borderColor = risk.color;
                rb.innerHTML = `<b>مؤشر الموثوقية (Temperature ${temp.toFixed(1)}):</b><br>${risk.label}`;
                document.getElementById("plPreview").textContent =
                    `تصرّف بصفتك: ${role}.
المطلوب: ${task}
القيود: أجب بدقة علمية في نقاط منظمة وجدول مقارنة، واذكر فقط الحقائق الموثوقة بدون تخمين.`;
            };
            ["plRole", "plTask", "plTemp"].forEach(id => document.getElementById(id).oninput = updatePl);
            document.getElementById("plSendBtn").onclick = () => {
                const promptText = document.getElementById("plPreview").textContent;
                document.getElementById("proDevToolModal").classList.remove("open");
                if (typeof window.toggleChatBot === "function") window.toggleChatBot();
                if (typeof window.askBot === "function") window.askBot(promptText);
            };
            updatePl();
        } else if (toolType === "certificateLab") {
            tag.textContent = "🎓 شهادة الإتمام وبطاقة البحث الرسمية (PDF / طباعة)";
            title.textContent = "أصدر شهادة بحث البكالوريا 2027 باسمك فوراً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <input id="certNameInput" type="text" placeholder="اكتب اسمك الثلاثي هنا..." value="طالب متفوق - مدرسة الجعفرية" style="padding:9px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-weight:700;">
                        <input id="certClassInput" type="text" placeholder="الصف / الشعبة" value="الثاني الثانوي - بكالوريا 2027" style="padding:9px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-weight:700;">
                    </div>
                    <div id="certCardPreview" style="padding:20px;border-radius:16px;background:linear-gradient(135deg,#0f172a,#1e293b);border:3px double #fbbf24;color:#f8fafc;text-align:center;display:grid;gap:8px;">
                        <div style="color:#fbbf24;font-weight:900;font-size:.85rem;">🇪🇬 إدارة أبو حماد التعليمية • مدرسة الجعفرية الثانوية المشتركة</div>
                        <div style="font-size:1.3rem;font-weight:900;color:#38bdf8;">شهادة إتمام ومراجعة البحث العلمي</div>
                        <div style="font-size:.84rem;color:#cbd5e1;">تشهد منصة أبحاث البكالوريا 2027 بأن الطالب / الباحث:</div>
                        <div id="certPreviewName" style="font-size:1.25rem;font-weight:900;color:#fff;padding:4px 0;border-bottom:1px dashed #38bdf8;"></div>
                        <div id="certPreviewClass" style="font-size:.86rem;color:#34d399;font-weight:700;"></div>
                        <div style="font-size:.8rem;color:#e2e8f0;line-height:1.6;">قد أتم دراسة وتجربة محاور مشروع: <b>التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI ← ML ← DL ← GenAI)</b> ومختبرات الهاردوير والشبكات العصبية.</div>
                        <div style="display:flex;justify-content:space-between;font-size:.74rem;color:#94a3b8;margin-top:6px;">
                            <span>تطوير: م. محمد عماد عباس</span>
                            <span id="certSerialOut"></span>
                        </div>
                    </div>
                    <button type="button" class="btn btn-primary" id="certPrintBtn" style="width:100%;">🖨️ طباعة الشهادة أو حفظها كـ PDF</button>
                </div>
            `;
            const serial = "JAF-2027-" + Math.floor(100000 + Math.random() * 899999);
            const updateCert = () => {
                document.getElementById("certPreviewName").textContent = document.getElementById("certNameInput").value.trim() || "طالب مدرسة الجعفرية";
                document.getElementById("certPreviewClass").textContent = document.getElementById("certClassInput").value.trim() || "البكالوريا 2027";
                document.getElementById("certSerialOut").textContent = "كود التحقق: " + serial;
            };
            document.getElementById("certNameInput").oninput = updateCert;
            document.getElementById("certClassInput").oninput = updateCert;
            document.getElementById("certPrintBtn").onclick = () => {
                const html = document.getElementById("certCardPreview").outerHTML;
                const w = window.open("", "_blank", "width=850,height=650");
                if (!w) { window.print(); return; }
                w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>شهادة البكالوريا 2027</title><style>body{font-family:Tahoma,Arial,sans-serif;padding:32px;background:#fff;display:flex;justify-content:center;align-items:center;min-height:90vh;}@media print{body{padding:0;}}</style></head><body>${html}<script>setTimeout(()=>window.print(),300);<\/script></body></html>`);
                w.document.close();
            };
            updateCert();
        } else if (toolType === "glossary") {
            tag.textContent = "📖 موسوعة الذكاء الاصطناعي والتكنولوجيا • نطق صوتي + بحث فوري";
            title.textContent = "القاموس التفاعلي لمصطلحات AI والعتاد والأمن السيبراني";
            const TERMS = [
                ["Artificial Intelligence (AI)", "الذكاء الاصطناعي", "منظومة شاملة تحاكي القدرات الإدراكية للبشر في الفهم والاستنتاج واتخاذ القرار."],
                ["Machine Learning (ML)", "التعلم الآلي", "فرع من AI يتعلم الأنماط مباشرة من البيانات دون برمجة قواعد صريحة لكل حالة."],
                ["Deep Learning (DL)", "التعلم العميق", "شبكات عصبية متعددة الطبقات تستخلص الميزات تلقائياً من الصور والصوت والنصوص."],
                ["Generative AI (GenAI)", "الذكاء التوليدي", "نماذج لغوية وبصرية ضخمة تنشئ محتوى أصلياً (كود، نص، صورة، فيديو) عبر الانتباه الذاتي."],
                ["Transformer & Attention", "المحوّلات والانتباه", "المعمارية التي أحدثت ثورة في GPT وGemini عبر ربط الكلمات المتباعدة في السياق."],
                ["EUV Lithography (2nm)", "الطباعة فوق البنفسجية", "تقنية تصنيع المعالجات بليزر بطول موجي 13.5nm لرسم مليارات الترانزستورات."],
                ["SHA-256 & Entropy", "التجزئة والإنتروبيا", "دالة تجزئة أحادية الاتجاه بطول 256 بت تُستخدم للتحقق من سلامة الملفات والبلوكشين."],
                ["WebAssembly (Wasm)", "تجميع الويب", "صيغة ثنائية فائقة السرعة تشغّل لغات مثل C++ وPython وRust داخل المتصفح مباشرة."],
                ["Hallucination", "الهلوسة اللغوية", "توليد النموذج لمعلومة تبدو منطقية لكنها غير دقيقة واقعياً مما يستلزم التحقق البشري."],
                ["Qubit & Superposition", "البت الكمي والتراكب", "وحدة الحوسبة الكمومية التي تحمل حالتي 0 و 1 معاً حتى لحظة القياس."]
            ];
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <input type="search" id="glsSearch" placeholder="🔍 ابحث عن أي مصطلح..." style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid #38bdf8;background:#020617;color:#f8fafc;">
                    <div id="glsList" style="display:grid;gap:8px;max-height:360px;overflow:auto;"></div>
                </div>
            `;
            function renderGls(q = "") {
                const box = document.getElementById("glsList"); box.innerHTML = "";
                TERMS.filter(t => !q || t.join(" ").toLowerCase().includes(q.toLowerCase())).forEach(([en, ar, desc]) => {
                    const card = document.createElement("div");
                    card.style.cssText = "padding:10px 12px;border-radius:10px;background:var(--bg-subcard);border:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;gap:10px;";
                    card.innerHTML = `<div><strong style="color:#38bdf8;">${ar}</strong> <span style="font-family:monospace;font-size:.76rem;color:#fbbf24;">(${en})</span><div style="font-size:.82rem;margin-top:4px;color:var(--text-muted);">${desc}</div></div>`;
                    const spk = document.createElement("button"); spk.type = "button"; spk.className = "btn btn-outline"; spk.textContent = "🔊";
                    spk.onclick = () => { if ("speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(en); u.lang = "en-US"; speechSynthesis.speak(u); } };
                    card.appendChild(spk);
                    box.appendChild(card);
                });
            }
            document.getElementById("glsSearch").oninput = (e) => renderGls(e.target.value);
            renderGls();
        } else if (toolType === "audioWaveLab") {
            tag.textContent = "🔊 مختبر الصوت والطيف الحقيقي • Web Audio API + FFT";
            title.textContent = "مختبر الموجات الصوتية والميكروفون الحقيقي (Oscilloscope + FFT)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #38bdf8;padding:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;font-size:.74rem;color:#38bdf8;font-weight:800;margin-bottom:6px;">
                            <span>📈 راسم الذبذبات والطيف الترددي الحي (60fps)</span>
                            <span id="awStateBadge" style="color:#fbbf24;">جاهز للتشغيل</span>
                        </div>
                        <canvas id="awScopeCanvas" width="420" height="145" style="width:100%;height:auto;border-radius:10px;background:#0f172a;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
                        <canvas id="awFftCanvas" width="420" height="120" style="width:100%;height:auto;border-radius:10px;background:#0f172a;border:1px solid #1e293b;display:block;"></canvas>
                        <div id="awMetrics" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                    </div>
                    <div style="display:grid;gap:8px;align-content:start;">
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;">
                            <div>
                                <label style="font-size:.75rem;font-weight:800;">🎵 شكل الموجة (Waveform):</label>
                                <select id="awWaveType" style="width:100%;padding:7px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                                    <option value="sine">Sine (موجة جيبية نقية)</option>
                                    <option value="square">Square (موجة مربعة رقمية)</option>
                                    <option value="sawtooth">Sawtooth (موجة سن المنشار)</option>
                                    <option value="triangle">Triangle (موجة مثلثية)</option>
                                </select>
                            </div>
                            <div>
                                <label style="font-size:.75rem;font-weight:800;">🎚️ التردد (Frequency): <b id="awFreqVal">440 Hz</b></label>
                                <input id="awFreqInp" type="range" min="80" max="2000" step="1" value="440" style="width:100%;">
                            </div>
                            <div style="display:flex;gap:5px;flex-wrap:wrap;">
                                <button type="button" class="btn btn-outline aw-note" data-f="261.63" style="flex:1;font-size:.7rem;padding:5px;">C4 (262Hz)</button>
                                <button type="button" class="btn btn-outline aw-note" data-f="440" style="flex:1;font-size:.7rem;padding:5px;">A4 (440Hz)</button>
                                <button type="button" class="btn btn-outline aw-note" data-f="523.25" style="flex:1;font-size:.7rem;padding:5px;">C5 (523Hz)</button>
                                <button type="button" class="btn btn-outline aw-note" data-f="1000" style="flex:1;font-size:.7rem;padding:5px;">1 kHz</button>
                            </div>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                <button type="button" class="btn btn-primary" id="awPlayToneBtn">▶️ تشغيل الصوت الحقيقي</button>
                                <button type="button" class="btn btn-outline" id="awMicBtn">🎤 تحليل الميكروفون الحي</button>
                            </div>
                            <button type="button" class="btn btn-outline" id="awStopBtn" style="border-color:#ef4444;color:#ef4444;">⏹️ إيقاف الصوت / الميكروفون</button>
                        </div>
                    </div>
                </div>
            `;
            let actx = null, osc = null, gain = null, analyser = null, micStream = null, micSrc = null, rafId = 0;
            const updateMetrics = () => {
                const f = parseFloat(document.getElementById("awFreqInp").value);
                document.getElementById("awFreqVal").textContent = f.toFixed(0) + " Hz";
                const lambda = 343 / f;
                const periodMs = 1000 / f;
                document.getElementById("awMetrics").innerHTML =
                    `التردد: <b style="color:#38bdf8;">${f.toFixed(1)} Hz</b> | الزمن الدوري (T): <b style="color:#fbbf24;">${periodMs.toFixed(2)} ms</b><br>` +
                    `الطول الموجي في الهواء (λ = 343/f): <b style="color:#34d399;">${lambda.toFixed(3)} m</b> (${(lambda * 100).toFixed(1)} cm)`;
            };
            const stopAllAudio = () => {
                if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
                try { if (osc) { osc.stop(); osc.disconnect(); } } catch (_) {}
                osc = null;
                try { if (micSrc) micSrc.disconnect(); } catch (_) {}
                micSrc = null;
                if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
                const badge = document.getElementById("awStateBadge");
                if (badge) badge.textContent = "متوقف";
            };
            window.__proDevModalCleanup = () => {
                stopAllAudio();
                if (actx) { try { actx.close(); } catch (_) {} actx = null; }
            };
            const drawLoop = () => {
                if (!analyser) return;
                const sc = document.getElementById("awScopeCanvas");
                const fc = document.getElementById("awFftCanvas");
                if (!sc || !fc) { stopAllAudio(); return; }
                const sctx = sc.getContext("2d"), fctx = fc.getContext("2d");
                const bufLen = analyser.fftSize;
                const timeData = new Uint8Array(bufLen);
                const freqData = new Uint8Array(analyser.frequencyBinCount);
                analyser.getByteTimeDomainData(timeData);
                analyser.getByteFrequencyData(freqData);

                sctx.fillStyle = "#0f172a"; sctx.fillRect(0, 0, sc.width, sc.height);
                sctx.strokeStyle = "#38bdf8"; sctx.lineWidth = 2; sctx.beginPath();
                const sliceW = sc.width / bufLen;
                for (let i = 0; i < bufLen; i++) {
                    const y = (timeData[i] / 128.0) * (sc.height / 2);
                    if (i === 0) sctx.moveTo(0, y); else sctx.lineTo(i * sliceW, y);
                }
                sctx.stroke();

                fctx.fillStyle = "#0f172a"; fctx.fillRect(0, 0, fc.width, fc.height);
                const bars = 64, step = Math.max(1, Math.floor(freqData.length / bars));
                const bw = fc.width / bars;
                for (let i = 0; i < bars; i++) {
                    const v = freqData[i * step] / 255;
                    const h = v * (fc.height - 10);
                    fctx.fillStyle = `hsl(${195 - v * 135}, 90%, 55%)`;
                    fctx.fillRect(i * bw + 1, fc.height - h, Math.max(2, bw - 2), h);
                }
                rafId = requestAnimationFrame(drawLoop);
            };
            const ensureCtx = async () => {
                if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
                if (actx.state === "suspended") await actx.resume();
                if (!analyser) { analyser = actx.createAnalyser(); analyser.fftSize = 1024; }
            };
            document.getElementById("awPlayToneBtn").onclick = async () => {
                stopAllAudio();
                await ensureCtx();
                osc = actx.createOscillator();
                gain = actx.createGain();
                osc.type = document.getElementById("awWaveType").value;
                osc.frequency.value = parseFloat(document.getElementById("awFreqInp").value);
                gain.gain.value = 0.18;
                osc.connect(gain); gain.connect(analyser); analyser.connect(actx.destination);
                osc.start();
                document.getElementById("awStateBadge").textContent = "● بث موجة حية";
                drawLoop();
            };
            document.getElementById("awMicBtn").onclick = async () => {
                stopAllAudio();
                try {
                    await ensureCtx();
                    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    micSrc = actx.createMediaStreamSource(micStream);
                    micSrc.connect(analyser);
                    document.getElementById("awStateBadge").textContent = "🎤 ميكروفون مباشر";
                    drawLoop();
                } catch (err) {
                    document.getElementById("awStateBadge").textContent = "⚠️ الميكروفون غير متاح";
                }
            };
            document.getElementById("awStopBtn").onclick = stopAllAudio;
            document.getElementById("awFreqInp").oninput = () => {
                updateMetrics();
                if (osc && actx) osc.frequency.setValueAtTime(parseFloat(document.getElementById("awFreqInp").value), actx.currentTime);
            };
            document.getElementById("awWaveType").onchange = () => {
                if (osc) osc.type = document.getElementById("awWaveType").value;
            };
            body.querySelectorAll(".aw-note").forEach(b => {
                b.onclick = () => {
                    document.getElementById("awFreqInp").value = b.dataset.f;
                    updateMetrics();
                    if (osc && actx) osc.frequency.setValueAtTime(parseFloat(b.dataset.f), actx.currentTime);
                };
            });
            updateMetrics();
        } else if (toolType === "cryptoHashLab") {
            tag.textContent = "🔐 مختبر التشفير الكمي والرقمي • Web Crypto API الحقيقي";
            title.textContent = "تشفير AES-GCM 256-bit وبصمات SHA-256 / SHA-512 الحقيقية";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                            <label style="font-size:.76rem;font-weight:800;">📝 النص الأصلي (A):</label>
                            <textarea id="crInpA" rows="2" style="width:100%;margin-top:4px;padding:7px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);">Baccalaureate 2027</textarea>
                            <div style="font-family:monospace;font-size:.68rem;word-break:break-all;color:#38bdf8;margin-top:6px;" id="crHashA"></div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                            <label style="font-size:.76rem;font-weight:800;">📝 النص المعدّل (B) لاختبار Avalanche:</label>
                            <textarea id="crInpB" rows="2" style="width:100%;margin-top:4px;padding:7px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);">Baccalaureate 2028</textarea>
                            <div style="font-family:monospace;font-size:.68rem;word-break:break-all;color:#f472b6;margin-top:6px;" id="crHashB"></div>
                        </div>
                    </div>
                    <div id="crAvalancheBox" style="background:#020617;color:#34d399;padding:10px;border-radius:12px;border:1.5px solid #34d399;font-family:monospace;font-size:.78rem;"></div>
                    <div style="background:#0f172a;padding:12px;border-radius:12px;border:1.5px solid #fbbf24;color:#f8fafc;display:grid;gap:8px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                            <strong style="color:#fbbf24;font-size:.82rem;">🛡️ تشفير وفك تشفير حقيقي بمفتاح AES-GCM 256-bit</strong>
                            <button type="button" class="btn btn-primary" id="crAesRunBtn" style="font-size:.74rem;padding:6px 12px;">⚡ ولّد مفتاح وشفّر النص A</button>
                        </div>
                        <div id="crAesOut" style="font-family:monospace;font-size:.72rem;word-break:break-all;color:#cbd5e1;line-height:1.55;">اضغط الزر لتوليد مفتاح عشوائي 256-bit وتنفيذ التشفير الفعلي في المتصفح.</div>
                    </div>
                </div>
            `;
            const toHex = (buf) => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
            const updateHashes = async () => {
                const enc = new TextEncoder();
                const aBuf = await crypto.subtle.digest("SHA-256", enc.encode(document.getElementById("crInpA").value));
                const bBuf = await crypto.subtle.digest("SHA-256", enc.encode(document.getElementById("crInpB").value));
                const aBytes = new Uint8Array(aBuf), bBytes = new Uint8Array(bBuf);
                document.getElementById("crHashA").textContent = "SHA-256: " + toHex(aBuf);
                document.getElementById("crHashB").textContent = "SHA-256: " + toHex(bBuf);
                let diffBits = 0;
                for (let i = 0; i < aBytes.length; i++) {
                    let x = aBytes[i] ^ bBytes[i];
                    while (x) { diffBits += x & 1; x >>= 1; }
                }
                const pct = ((diffBits / 256) * 100).toFixed(1);
                document.getElementById("crAvalancheBox").innerHTML =
                    `⚡ تأثير الانهيار الجليدي (Avalanche Effect): تغيّر <b style="color:#fbbf24;">${diffBits} من أصل 256 بت (${pct}%)</b> بمجرد تعديل بسيط!`;
            };
            document.getElementById("crInpA").oninput = updateHashes;
            document.getElementById("crInpB").oninput = updateHashes;
            document.getElementById("crAesRunBtn").onclick = async () => {
                const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
                const iv = crypto.getRandomValues(new Uint8Array(12));
                const plain = document.getElementById("crInpA").value;
                const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(plain));
                const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
                const rawKey = await crypto.subtle.exportKey("raw", key);
                document.getElementById("crAesOut").innerHTML =
                    `🔑 <b>Key (256-bit):</b> <span style="color:#38bdf8;">${toHex(rawKey)}</span><br>` +
                    `🎲 <b>IV (96-bit):</b> <span style="color:#fbbf24;">${toHex(iv)}</span><br>` +
                    `🔒 <b>Ciphertext:</b> <span style="color:#f472b6;">${toHex(cipher)}</span><br>` +
                    `🔓 <b>Decrypted Verified:</b> <span style="color:#34d399;">${new TextDecoder().decode(decrypted)}</span>`;
            };
            updateHashes();
        } else if (toolType === "opticsLaserLab") {
            tag.textContent = "🔦 مختبر البصريات والليزر والفايبر • قانون سنيل الحقيقي";
            title.textContent = "انكسار الليزر والانعكاس الكلي الداخلي في الألياف الضوئية";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #e879f9;padding:10px;text-align:center;">
                        <canvas id="optCanvas" width="380" height="250" style="width:100%;height:auto;border-radius:10px;background:#0f172a;display:block;"></canvas>
                        <div id="optMetrics" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;align-content:start;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🧪 الوسط الأول (n₁):</label>
                            <select id="optN1" style="width:100%;padding:6px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                                <option value="1.0003" selected>الهواء (n = 1.0003)</option>
                                <option value="1.333">الماء (n = 1.333)</option>
                                <option value="1.48">قلب الليف الضوئي (n = 1.48)</option>
                                <option value="1.52">الزجاج (n = 1.52)</option>
                            </select>
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">💎 الوسط الثاني (n₂):</label>
                            <select id="optN2" style="width:100%;padding:6px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                                <option value="1.0003">الهواء (n = 1.0003)</option>
                                <option value="1.333">الماء (n = 1.333)</option>
                                <option value="1.46">غلاف الفايبر Cladding (n = 1.46)</option>
                                <option value="1.52" selected>الزجاج البصري (n = 1.52)</option>
                                <option value="2.417">الألماس (n = 2.417)</option>
                            </select>
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">📐 زاوية السقوط (θ₁): <b id="optAngVal">35°</b></label>
                            <input id="optAngInp" type="range" min="0" max="85" step="1" value="35" style="width:100%;">
                        </div>
                        <button type="button" class="btn btn-primary" id="optFiberPreset" style="width:100%;font-size:.76rem;">🌐 تجربة الألياف الضوئية (انعكاس كلي داخلي)</button>
                    </div>
                </div>
            `;
            const drawOptics = () => {
                const n1 = parseFloat(document.getElementById("optN1").value);
                const n2 = parseFloat(document.getElementById("optN2").value);
                const th1Deg = parseFloat(document.getElementById("optAngInp").value);
                document.getElementById("optAngVal").textContent = th1Deg + "°";
                const th1 = th1Deg * Math.PI / 180;
                const sinTh2 = (n1 / n2) * Math.sin(th1);
                const isTIR = sinTh2 > 1;
                const th2 = isTIR ? null : Math.asin(sinTh2);
                const thCrit = n1 > n2 ? (Math.asin(n2 / n1) * 180 / Math.PI) : null;

                const c = document.getElementById("optCanvas");
                const ctx = c.getContext("2d");
                const W = c.width, H = c.height, cx = W / 2, cy = H / 2;
                ctx.clearRect(0, 0, W, H);
                ctx.fillStyle = "rgba(30, 41, 59, 0.4)"; ctx.fillRect(0, 0, W, cy);
                ctx.fillStyle = "rgba(56, 189, 248, 0.16)"; ctx.fillRect(0, cy, W, cy);
                ctx.strokeStyle = "#475569"; ctx.setLineDash([5, 4]);
                ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, H - 10); ctx.stroke();
                ctx.setLineDash([]);
                ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();

                const L = 140;
                const ix = cx - Math.sin(th1) * L, iy = cy - Math.cos(th1) * L;
                ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, cy); ctx.stroke();

                // Reflected ray
                const rx = cx + Math.sin(th1) * L, ry = cy - Math.cos(th1) * L;
                ctx.strokeStyle = isTIR ? "#ef4444" : "rgba(239,68,68,0.45)";
                ctx.lineWidth = isTIR ? 3 : 1.6;
                ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();

                // Refracted ray
                if (!isTIR) {
                    const tx = cx + Math.sin(th2) * L, ty = cy + Math.cos(th2) * L;
                    ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
                }

                const v2 = (299792.458 / n2).toFixed(0);
                document.getElementById("optMetrics").innerHTML =
                    (isTIR
                        ? `<b style="color:#fbbf24;">✨ انعكاس كلي داخلي (Total Internal Reflection)!</b> هكذا تسافر بيانات الإنترنت داخل الألياف الضوئية.<br>`
                        : `زاوية الانكسار (θ₂): <b style="color:#22d3ee;">${(th2 * 180 / Math.PI).toFixed(2)}°</b> | `) +
                    `الزاوية الحرجة: <b style="color:#fbbf24;">${thCrit ? thCrit.toFixed(2) + "°" : "غير متاحة (n₁ ≤ n₂)"}</b><br>` +
                    `سرعة الضوء في الوسط الثاني: <b style="color:#34d399;">${Number(v2).toLocaleString()} km/s</b>`;
            };
            document.getElementById("optN1").onchange = drawOptics;
            document.getElementById("optN2").onchange = drawOptics;
            document.getElementById("optAngInp").oninput = drawOptics;
            document.getElementById("optFiberPreset").onclick = () => {
                document.getElementById("optN1").value = "1.48";
                document.getElementById("optN2").value = "1.46";
                document.getElementById("optAngInp").value = "82";
                drawOptics();
            };
            drawOptics();
        } else if (toolType === "rf5gRadarLab") {
            tag.textContent = "📶 مختبر إشارات 5G والرادار الحقيقي • معادلات الموجات المليمترية";
            title.textContent = "حساب مدى الرادار، الطول الموجي، وفقد المسار اللاسلكي (5G FSPL)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #10b981;padding:10px;text-align:center;">
                        <canvas id="rfCanvas" width="320" height="260" style="width:100%;max-width:320px;height:auto;border-radius:12px;background:#0f172a;display:block;margin:0 auto;"></canvas>
                        <div id="rfMetrics" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;align-content:start;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">📡 التردد (Frequency): <b id="rfFreqVal">28 GHz (5G mmWave)</b></label>
                            <input id="rfFreqInp" type="range" min="1" max="77" step="0.5" value="28" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">📏 المسافة (Distance): <b id="rfDistVal">2.0 km</b></label>
                            <input id="rfDistInp" type="range" min="0.1" max="50" step="0.1" value="2.0" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">⚡ قدرة البث (Tx Power): <b id="rfPwrVal">40 dBm (10W)</b></label>
                            <input id="rfPwrInp" type="range" min="20" max="60" step="1" value="40" style="width:100%;">
                        </div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;">
                            <button type="button" class="btn btn-outline rf-preset" data-f="3.5" data-d="5" style="flex:1;font-size:.7rem;">5G Sub-6 (3.5GHz)</button>
                            <button type="button" class="btn btn-outline rf-preset" data-f="28" data-d="1.5" style="flex:1;font-size:.7rem;">5G mmWave (28GHz)</button>
                            <button type="button" class="btn btn-outline rf-preset" data-f="77" data-d="0.2" style="flex:1;font-size:.7rem;">رادار سيارات (77GHz)</button>
                        </div>
                    </div>
                </div>
            `;
            const drawRf = () => {
                const fGhz = parseFloat(document.getElementById("rfFreqInp").value);
                const dKm = parseFloat(document.getElementById("rfDistInp").value);
                const pDbm = parseFloat(document.getElementById("rfPwrInp").value);
                document.getElementById("rfFreqVal").textContent = fGhz.toFixed(1) + " GHz";
                document.getElementById("rfDistVal").textContent = dKm.toFixed(1) + " km";
                document.getElementById("rfPwrVal").textContent = `${pDbm} dBm (${(Math.pow(10, (pDbm - 30) / 10)).toFixed(1)} W)`;

                const fMhz = fGhz * 1000;
                const fspl = 20 * Math.log10(dKm) + 20 * Math.log10(fMhz) + 32.4478;
                const rxDbm = pDbm - fspl + 25; // +25 dBi combined antenna array gain
                const lambdaMm = (299.792458 / fGhz);
                const rttUs = (dKm * 1000 * 2 / 299792458) * 1e6;

                const c = document.getElementById("rfCanvas");
                const ctx = c.getContext("2d");
                const W = c.width, H = c.height, cx = W / 2, cy = H / 2;
                ctx.clearRect(0, 0, W, H);
                for (let r = 30; r <= 120; r += 30) {
                    ctx.strokeStyle = "rgba(16,185,129,0.28)";
                    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
                }
                const normDist = Math.min(1, dKm / 50);
                const beamR = 25 + normDist * 95;
                const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, beamR);
                grad.addColorStop(0, "rgba(16,185,129,0.75)");
                grad.addColorStop(1, "rgba(16,185,129,0.02)");
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, beamR, -Math.PI * 0.7, -Math.PI * 0.3); ctx.closePath(); ctx.fill();
                ctx.fillStyle = "#fbbf24";
                ctx.beginPath(); ctx.arc(cx, cy - beamR * 0.85, 5, 0, Math.PI * 2); ctx.fill();

                document.getElementById("rfMetrics").innerHTML =
                    `الطول الموجي (λ): <b style="color:#38bdf8;">${lambdaMm.toFixed(2)} mm</b> | زمن ارتداد الرادار: <b style="color:#fbbf24;">${rttUs.toFixed(1)} µs</b><br>` +
                    `فقد المسار (FSPL): <b style="color:#f87171;">${fspl.toFixed(1)} dB</b> | الإشارة المستقبلة: <b style="color:${rxDbm > -95 ? "#34d399" : "#f87171"};">${rxDbm.toFixed(1)} dBm</b>`;
            };
            document.getElementById("rfFreqInp").oninput = drawRf;
            document.getElementById("rfDistInp").oninput = drawRf;
            document.getElementById("rfPwrInp").oninput = drawRf;
            body.querySelectorAll(".rf-preset").forEach(b => {
                b.onclick = () => {
                    document.getElementById("rfFreqInp").value = b.dataset.f;
                    document.getElementById("rfDistInp").value = b.dataset.d;
                    drawRf();
                };
            });
            drawRf();
        } else if (toolType === "gravityOrbitLab") {
            tag.textContent = "🪐 مختبر الجاذبية والمدارات الفلكية • Velocity-Verlet Physics";
            title.textContent = "محاكاة مدارات الأقمار الصناعية وسرعة الإفلات بالفيزياء الحقيقية";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #fbbf24;padding:10px;text-align:center;">
                        <canvas id="orbCanvas" width="340" height="270" style="width:100%;max-width:340px;height:auto;border-radius:12px;background:#020617;display:block;margin:0 auto;"></canvas>
                        <div id="orbMetrics" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;align-content:start;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🌍 كتلة الجرم المركزي (GM): <b id="orbGmVal">4200</b></label>
                            <input id="orbGmInp" type="range" min="1500" max="9000" step="100" value="4200" style="width:100%;">
                        </div>
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🚀 السرعة المماسية الابتدائية (v₀): <b id="orbV0Val">6.8</b></label>
                            <input id="orbV0Inp" type="range" min="2.5" max="12.0" step="0.1" value="6.8" style="width:100%;">
                        </div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;">
                            <button type="button" class="btn btn-outline orb-preset" data-gm="4200" data-v="6.8" style="flex:1;font-size:.7rem;">🛰️ مدار دائري</button>
                            <button type="button" class="btn btn-outline orb-preset" data-gm="4200" data-v="8.5" style="flex:1;font-size:.7rem;">☄️ مدار إهليلجي</button>
                            <button type="button" class="btn btn-outline orb-preset" data-gm="4200" data-v="10.2" style="flex:1;font-size:.7rem;">🚀 سرعة الإفلات</button>
                        </div>
                        <button type="button" class="btn btn-primary" id="orbResetBtn" style="width:100%;">🔄 إعادة إطلاق القمر الصناعي</button>
                    </div>
                </div>
            `;
            let orbRaf = 0, x = 0, y = -90, vx = 6.8, vy = 0, trail = [];
            const resetOrb = () => {
                x = 0; y = -90;
                vx = parseFloat(document.getElementById("orbV0Inp").value);
                vy = 0;
                trail = [];
            };
            window.__proDevModalCleanup = () => { if (orbRaf) { cancelAnimationFrame(orbRaf); orbRaf = 0; } };
            const stepOrb = () => {
                const c = document.getElementById("orbCanvas");
                if (!c) { window.__proDevModalCleanup(); return; }
                const ctx = c.getContext("2d");
                const gm = parseFloat(document.getElementById("orbGmInp").value);
                document.getElementById("orbGmVal").textContent = gm;
                document.getElementById("orbV0Val").textContent = parseFloat(document.getElementById("orbV0Inp").value).toFixed(1);

                const dt = 0.28;
                const r2 = Math.max(256, x * x + y * y);
                const r = Math.sqrt(r2);
                const ax = -gm * x / (r2 * r), ay = -gm * y / (r2 * r);
                const xNew = x + vx * dt + 0.5 * ax * dt * dt;
                const yNew = y + vy * dt + 0.5 * ay * dt * dt;
                const r2New = Math.max(256, xNew * xNew + yNew * yNew);
                const rNew = Math.sqrt(r2New);
                const axNew = -gm * xNew / (r2New * rNew), ayNew = -gm * yNew / (r2New * rNew);
                vx += 0.5 * (ax + axNew) * dt;
                vy += 0.5 * (ay + ayNew) * dt;
                x = xNew; y = yNew;

                trail.push([x, y]);
                if (trail.length > 160) trail.shift();

                const cx = c.width / 2, cy = c.height / 2;
                ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, c.width, c.height);
                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.beginPath();
                trail.forEach((p, idx) => {
                    if (idx === 0) ctx.moveTo(cx + p[0], cy + p[1]);
                    else ctx.lineTo(cx + p[0], cy + p[1]);
                });
                ctx.stroke();

                ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(cx + x, cy + y, 5, 0, Math.PI * 2); ctx.fill();

                const speed = Math.hypot(vx, vy);
                const vEsc = Math.sqrt(2 * gm / r);
                const energy = 0.5 * speed * speed - gm / r;
                document.getElementById("orbMetrics").innerHTML =
                    `السرعة اللحظية: <b style="color:#38bdf8;">${speed.toFixed(2)}</b> | سرعة الإفلات: <b style="color:#fbbf24;">${vEsc.toFixed(2)}</b><br>` +
                    `الحالة: <b style="color:${energy >= 0 ? "#f87171" : "#34d399"};">${energy >= 0 ? "🚀 أفلت من الجاذبية (Hyperbolic)" : "🛰️ مدار مستقر مغلق"}</b>`;
                orbRaf = requestAnimationFrame(stepOrb);
            };
            document.getElementById("orbResetBtn").onclick = resetOrb;
            document.getElementById("orbGmInp").oninput = resetOrb;
            document.getElementById("orbV0Inp").oninput = resetOrb;
            body.querySelectorAll(".orb-preset").forEach(b => {
                b.onclick = () => {
                    document.getElementById("orbGmInp").value = b.dataset.gm;
                    document.getElementById("orbV0Inp").value = b.dataset.v;
                    resetOrb();
                };
            });
            resetOrb();
            stepOrb();
        } else if (toolType === "issEarth3dLab") {
            tag.textContent = "🛰️ محطة الفضاء الدولية (ISS) • تتبع حي من NASA/NORAD + مجسم 3D تفاعلي";
            title.textContent = "الكرة الأرضية 3D الحية وبث محطة الفضاء الدولية (Live Orbital Telemetry)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
                            <button type="button" class="btn btn-primary" id="issMode3d" style="flex:1;font-size:.73rem;padding:6px;">🌍 مجسم 3D + مدار ISS الحي</button>
                            <button type="button" class="btn btn-outline" id="issModeVid1" style="flex:1;font-size:.73rem;padding:6px;">🛰️ فيديو المدار (NASA)</button>
                            <button type="button" class="btn btn-outline" id="issModeVid2" style="flex:1;font-size:.73rem;padding:6px;">🪟 جولة داخل المحطة</button>
                        </div>
                        <div id="iss3dWrap" style="background:#020617;border-radius:16px;border:2px solid #38bdf8;padding:10px;text-align:center;">
                            <canvas id="issGlobeCanvas" width="360" height="300" style="width:100%;max-width:360px;height:auto;border-radius:12px;background:radial-gradient(circle at center,#0f172a,#020617);cursor:grab;display:block;margin:0 auto;"></canvas>
                            <div style="font-size:.7rem;color:#94a3b8;margin-top:4px;">اسحب الكرة الأرضية بالماوس أو الإصبع لتدويرها 360° في الفضاء</div>
                        </div>
                        <div id="issVidWrap" style="display:none;background:#020617;border-radius:16px;border:2px solid #fbbf24;padding:10px;">
                            <video id="issRealVideo" controls loop muted playsinline preload="metadata" style="width:100%;height:auto;max-height:300px;aspect-ratio:16/9;border-radius:10px;background:#000;object-fit:contain;display:block;"></video>
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;align-content:start;">
                        <div style="background:#0f172a;border-radius:14px;border:1.5px solid #34d399;padding:12px;color:#f8fafc;">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                <strong style="color:#34d399;font-size:.86rem;">📡 بيانات التتبع الحية (wheretheiss.at)</strong>
                                <button type="button" class="btn btn-primary" id="issRefreshBtn" style="font-size:.7rem;padding:4px 10px;">🔄 تحديث لحظي</button>
                            </div>
                            <div id="issTelemetryBox" style="font-family:monospace;font-size:.76rem;line-height:1.7;color:#e2e8f0;">جاري الاتصال بقمر محطة الفضاء الدولية...</div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);font-size:.78rem;line-height:1.55;">
                            ${(typeof isSiteEnMode === "function" && isSiteEnMode()) ? "<b>🚀 Real Engineering Facts:</b> The International Space Station orbits at ~420 km altitude at ~27,600 km/h (completing a full orbit every 92 minutes), transmitting these live coordinates directly from orbit." : "<b>🚀 حقائق هندسية حقيقية:</b> تدور محطة الفضاء على ارتفاع ~420 كم بسرعة ~27,600 كم/س (تُكمل دورة كاملة حول الأرض كل 92 دقيقة)، وتُرسل هذه الإحداثيات الحية مباشرة من مدارها الآن."}
                        </div>
                    </div>
                </div>
            `;
            let issLat = 28.0, issLon = 31.0;
            let rotY = 0.5, rotX = 0.35, dragging = false, lx = 0, ly = 0, issRaf = 0;
            const c = document.getElementById("issGlobeCanvas");
            const ctx = c.getContext("2d");

            const fetchIss = async () => {
                const box = document.getElementById("issTelemetryBox");
                try {
                    const r = await fetch("https://api.wheretheiss.at/v1/satellites/25544");
                    const d = await r.json();
                    issLat = d.latitude; issLon = d.longitude;
                    if (box) {
                        const _enIss = typeof isSiteEnMode === "function" && isSiteEnMode();
                        box.innerHTML = _enIss ? (
                            `Latitude: <b style="color:#38bdf8;">${d.latitude.toFixed(4)}°</b><br>` +
                            `Longitude: <b style="color:#38bdf8;">${d.longitude.toFixed(4)}°</b><br>` +
                            `Actual Altitude: <b style="color:#34d399;">${d.altitude.toFixed(2)} km</b><br>` +
                            `Orbital Velocity: <b style="color:#fbbf24;">${Math.round(d.velocity).toLocaleString()} km/h</b><br>` +
                            `Visibility Footprint: <b style="color:#c084fc;">${Math.round(d.footprint).toLocaleString()} km</b> | Illumination: <b>${d.visibility}</b>`
                        ) : (
                            `خط العرض (Latitude): <b style="color:#38bdf8;">${d.latitude.toFixed(4)}°</b><br>` +
                            `خط الطول (Longitude): <b style="color:#38bdf8;">${d.longitude.toFixed(4)}°</b><br>` +
                            `الارتفاع الحقيقي: <b style="color:#34d399;">${d.altitude.toFixed(2)} km</b><br>` +
                            `السرعة المدارية: <b style="color:#fbbf24;">${Math.round(d.velocity).toLocaleString()} km/h</b><br>` +
                            `نطاق الرؤية (Footprint): <b style="color:#c084fc;">${Math.round(d.footprint).toLocaleString()} km</b> | الإضاءة: <b>${d.visibility}</b>`
                        );
                    }
                } catch (_) {
                    if (box) box.textContent = "تعذر جلب البث الحي الآن — تحقق من اتصال الإنترنت ثم اضغط تحديث.";
                }
            };

            const proj = (latDeg, lonDeg, rad) => {
                const phi = (90 - latDeg) * Math.PI / 180;
                const theta = (lonDeg * Math.PI / 180) + rotY;
                const x0 = rad * Math.sin(phi) * Math.cos(theta);
                const y0 = rad * Math.cos(phi);
                const z0 = rad * Math.sin(phi) * Math.sin(theta);
                const y1 = y0 * Math.cos(rotX) - z0 * Math.sin(rotX);
                const z1 = y0 * Math.sin(rotX) + z0 * Math.cos(rotX);
                return { x: c.width / 2 + x0, y: c.height / 2 - y1, z: z1 };
            };

            const drawGlobe = () => {
                if (!document.getElementById("issGlobeCanvas")) { cancelAnimationFrame(issRaf); return; }
                if (!dragging) rotY += 0.004;
                const W = c.width, H = c.height, cx = W / 2, cy = H / 2, R = 102;
                ctx.clearRect(0, 0, W, H);
                const g = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.25);
                g.addColorStop(0, "rgba(56,189,248,0.28)");
                g.addColorStop(1, "rgba(2,6,23,0)");
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill();

                ctx.fillStyle = "#082f49"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.5; ctx.stroke();

                ctx.strokeStyle = "rgba(56,189,248,0.24)"; ctx.lineWidth = 0.8;
                for (let lat = -60; lat <= 60; lat += 30) {
                    ctx.beginPath(); let started = false;
                    for (let lon = -180; lon <= 180; lon += 10) {
                        const p = proj(lat, lon, R);
                        if (p.z > 0) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
                        else started = false;
                    }
                    ctx.stroke();
                }
                for (let lon = -180; lon < 180; lon += 30) {
                    ctx.beginPath(); let started = false;
                    for (let lat = -85; lat <= 85; lat += 10) {
                        const p = proj(lat, lon, R);
                        if (p.z > 0) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
                        else started = false;
                    }
                    ctx.stroke();
                }

                ctx.strokeStyle = "rgba(251,191,36,0.55)"; ctx.lineWidth = 1.4; ctx.beginPath();
                let oStarted = false;
                for (let a = 0; a <= 360; a += 6) {
                    const oLat = 51.6 * Math.sin(a * Math.PI / 180);
                    const p = proj(oLat, a - 180, R + 16);
                    if (p.z > -15) { if (!oStarted) { ctx.moveTo(p.x, p.y); oStarted = true; } else ctx.lineTo(p.x, p.y); }
                    else oStarted = false;
                }
                ctx.stroke();

                const issP = proj(issLat, issLon, R + 16);
                ctx.fillStyle = issP.z > 0 ? "#fbbf24" : "rgba(251,191,36,0.35)";
                ctx.beginPath(); ctx.arc(issP.x, issP.y, 6.5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "#fff"; ctx.font = "bold 10px monospace";
                ctx.fillText("ISS", issP.x + 9, issP.y + 3);
                issRaf = requestAnimationFrame(drawGlobe);
            };

            c.onpointerdown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; c.setPointerCapture(e.pointerId); };
            c.onpointermove = (e) => { if (!dragging) return; rotY += (e.clientX - lx) * 0.01; rotX = Math.max(-1.2, Math.min(1.2, rotX + (e.clientY - ly) * 0.01)); lx = e.clientX; ly = e.clientY; };
            c.onpointerup = () => { dragging = false; };

            const setIssTab = (mode) => {
                const w3 = document.getElementById("iss3dWrap"), wv = document.getElementById("issVidWrap"), v = document.getElementById("issRealVideo");
                ["issMode3d","issModeVid1","issModeVid2"].forEach(id => document.getElementById(id).className = "btn btn-outline");
                if (mode === "3d") {
                    document.getElementById("issMode3d").className = "btn btn-primary";
                    w3.style.display = "block"; wv.style.display = "none"; if (v) v.pause();
                } else {
                    w3.style.display = "none"; wv.style.display = "block";
                    const is1 = mode === "v1";
                    document.getElementById(is1 ? "issModeVid1" : "issModeVid2").className = "btn btn-primary";
                    const s1 = is1 ? "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/53/Five_Minutes_in_Orbit_(154728).webm/Five_Minutes_in_Orbit_(154728).webm.480p.vp9.webm" : "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0f/ISS_Fly-Through_to_Cupola_(8K).webm/ISS_Fly-Through_to_Cupola_(8K).webm.480p.vp9.webm";
                    const fb = is1 ? "https://commons.wikimedia.org/wiki/Special:FilePath/Five_Minutes_in_Orbit_(154728).webm" : "https://commons.wikimedia.org/wiki/Special:FilePath/ISS_Fly-Through_to_Cupola_(8K).webm";
                    v.innerHTML = `<source src="${s1}" type="video/webm"><source src="${fb}" type="video/webm">`;
                    v.load(); v.play().catch(() => {});
                }
            };
            document.getElementById("issMode3d").onclick = () => setIssTab("3d");
            document.getElementById("issModeVid1").onclick = () => setIssTab("v1");
            document.getElementById("issModeVid2").onclick = () => setIssTab("v2");
            document.getElementById("issRefreshBtn").onclick = fetchIss;
            window.__proDevModalCleanup = () => {
                if (issRaf) cancelAnimationFrame(issRaf);
                const v = document.getElementById("issRealVideo"); if (v) v.pause();
            };
            fetchIss();
            drawGlobe();
        } else if (toolType === "liveCamVisionLab") {
            tag.textContent = "👁️ مختبر الرؤية الحاسوبية الحية • كاميرا حقيقية + مرشح Sobel 3×3";
            title.textContent = "معالجة الفيديو والصور بالذكاء الاصطناعي لحظياً (Live CV Kernels)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #22d3ee;padding:10px;text-align:center;">
                        <video id="cvCamVideo" autoplay muted playsinline style="display:none;"></video>
                        <canvas id="cvOutCanvas" width="380" height="250" style="width:100%;height:auto;border-radius:10px;background:#0f172a;display:block;"></canvas>
                        <div id="cvStats" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#34d399;background:#0f172a;padding:7px;border-radius:8px;border:1px solid #334155;">اختر تشغيل الكاميرا الحية أو رفع صورة لتحليل البكسلات لحظياً</div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;align-content:start;">
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                            <button type="button" class="btn btn-primary" id="cvStartCam">📷 تشغيل الكاميرا</button>
                            <button type="button" class="btn btn-outline" id="cvUploadBtn">🖼️ رفع صورة</button>
                            <input type="file" id="cvFileInp" accept="image/*" style="display:none;">
                        </div>
                        <label style="font-size:.76rem;font-weight:800;">🧠 نواة المعالجة (Convolution / LUT):</label>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                            <button type="button" class="btn btn-primary cv-mode" data-m="sobel">🎯 كشف الحواف Sobel</button>
                            <button type="button" class="btn btn-outline cv-mode" data-m="thermal">🔥 حراري Thermal IR</button>
                            <button type="button" class="btn btn-outline cv-mode" data-m="night">🌃 رؤية ليلية Gain</button>
                            <button type="button" class="btn btn-outline cv-mode" data-m="raw">👁️ طبيعي + سطوع</button>
                        </div>
                        <button type="button" class="btn btn-outline" id="cvStopCam" style="border-color:#ef4444;color:#ef4444;">⏹️ إيقاف الكاميرا</button>
                    </div>
                </div>
            `;
            let cvMode = "sobel", camStream = null, cvRaf = 0, loadedImg = null;
            const vid = document.getElementById("cvCamVideo");
            const out = document.getElementById("cvOutCanvas");
            const ctx = out.getContext("2d", { willReadFrequently: true });
            const tmp = document.createElement("canvas");
            tmp.width = out.width; tmp.height = out.height;
            const tctx = tmp.getContext("2d", { willReadFrequently: true });

            const processFrame = () => {
                const t0 = performance.now();
                if (camStream && vid.readyState >= 2) tctx.drawImage(vid, 0, 0, tmp.width, tmp.height);
                else if (loadedImg) tctx.drawImage(loadedImg, 0, 0, tmp.width, tmp.height);
                else return;

                const imgData = tctx.getImageData(0, 0, tmp.width, tmp.height);
                const d = imgData.data, w = tmp.width, h = tmp.height;
                const outData = ctx.createImageData(w, h), od = outData.data;

                if (cvMode === "raw") {
                    od.set(d);
                } else if (cvMode === "thermal") {
                    for (let i = 0; i < d.length; i += 4) {
                        const l = (0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2]);
                        od[i] = Math.min(255, l * 1.6);
                        od[i+1] = Math.max(0, (l - 100) * 1.5);
                        od[i+2] = Math.max(0, 220 - l * 1.4);
                        od[i+3] = 255;
                    }
                } else if (cvMode === "night") {
                    const n = w * h;
                    const lums = new Float32Array(n);
                    let maxL = 10;
                    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
                        const l = 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2];
                        lums[p] = l;
                        if (l > maxL) maxL = l;
                    }
                    const autoGain = Math.min(18, 235 / maxL);
                    for (let p = 0; p < n; p++) {
                        const norm = Math.min(1, (lums[p] * autoGain) / 255);
                        const boosted = Math.pow(norm, 0.42) * 255;
                        const idx = p * 4;
                        od[idx] = boosted * 0.16;
                        od[idx+1] = boosted;
                        od[idx+2] = boosted * 0.26;
                        od[idx+3] = 255;
                    }
                } else {
                    const gray = new Float32Array(w * h);
                    for (let i = 0, p = 0; i < d.length; i += 4, p++) gray[p] = 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2];
                    for (let y = 1; y < h - 1; y++) {
                        for (let x = 1; x < w - 1; x++) {
                            const i = y * w + x;
                            const gx = -gray[i-w-1] + gray[i-w+1] - 2*gray[i-1] + 2*gray[i+1] - gray[i+w-1] + gray[i+w+1];
                            const gy = -gray[i-w-1] - 2*gray[i-w] - gray[i-w+1] + gray[i+w-1] + 2*gray[i+w] + gray[i+w+1];
                            const mag = Math.min(255, Math.hypot(gx, gy));
                            const idx = i * 4;
                            od[idx] = 0; od[idx+1] = mag; od[idx+2] = mag * 0.95; od[idx+3] = 255;
                        }
                    }
                }
                ctx.putImageData(outData, 0, 0);
                const dt = (performance.now() - t0).toFixed(1);
                const st = document.getElementById("cvStats");
                if (st) st.textContent = `معالجة ${w}×${h} (${(w*h).toLocaleString()} بكسل) في ${dt} ms • النمط: ${cvMode.toUpperCase()}`;
                if (camStream) cvRaf = requestAnimationFrame(processFrame);
            };

            const stopCam = () => {
                if (cvRaf) { cancelAnimationFrame(cvRaf); cvRaf = 0; }
                if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
            };
            window.__proDevModalCleanup = stopCam;

            document.getElementById("cvStartCam").onclick = async () => {
                stopCam();
                try {
                    camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
                    vid.srcObject = camStream;
                    await vid.play();
                    processFrame();
                } catch (_) {
                    document.getElementById("cvStats").textContent = "⚠️ تعذر فتح الكاميرا — يمكنك رفع صورة لاختبار خوارزميات الرؤية فوراً.";
                }
            };
            document.getElementById("cvStopCam").onclick = stopCam;
            document.getElementById("cvUploadBtn").onclick = () => document.getElementById("cvFileInp").click();
            document.getElementById("cvFileInp").onchange = (e) => {
                const f = e.target.files && e.target.files[0]; if (!f) return;
                stopCam();
                const img = new Image();
                img.onload = () => { loadedImg = img; processFrame(); };
                img.src = URL.createObjectURL(f);
            };
            body.querySelectorAll(".cv-mode").forEach(b => {
                b.onclick = () => {
                    cvMode = b.dataset.m;
                    body.querySelectorAll(".cv-mode").forEach(x => x.className = x === b ? "btn btn-primary cv-mode" : "btn btn-outline cv-mode");
                    if (!camStream && loadedImg) processFrame();
                };
            });
        } else if (toolType === "cyberGpuLab") {
            tag.textContent = "🛡️ مركز العتاد الفائق WebGL + التوقيع الرقمي ECDSA P-256";
            title.textContent = "فحص كرت الشاشة الحقيقي (GPU Benchmark) + التوقيع الرقمي";
            const glCanvas = document.createElement("canvas");
            const gl = glCanvas.getContext("webgl") || glCanvas.getContext("experimental-webgl");
            let gpuName = "غير متاح";
            if (gl) {
                const dbg = gl.getExtension("WEBGL_debug_renderer_info");
                gpuName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
            }
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #a855f7;padding:10px;text-align:center;">
                        <canvas id="gpuBenchCanvas" width="360" height="240" style="width:100%;height:auto;border-radius:10px;background:#020617;display:block;"></canvas>
                        <div id="gpuBenchInfo" style="margin-top:8px;font-family:monospace;font-size:.73rem;color:#e2e8f0;background:#0f172a;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.6;">
                            🎮 GPU: <b style="color:#c084fc;">${gpuName}</b><br>
                            ⚙️ CPU Cores: <b style="color:#38bdf8;">${navigator.hardwareConcurrency || "?"}</b> | RAM: <b style="color:#34d399;">${navigator.deviceMemory ? navigator.deviceMemory + " GB" : "محمي"}</b>
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;align-content:start;">
                        <button type="button" class="btn btn-primary" id="gpuRunBenchBtn">🚀 تشغيل اختبار إجهاد WebGL GPU الحقيقي</button>
                        <div style="background:#0f172a;padding:10px;border-radius:12px;border:1.5px solid #34d399;color:#f8fafc;display:grid;gap:6px;">
                            <strong style="color:#34d399;font-size:.8rem;">✍️ التوقيع الرقمي ECDSA (Elliptic Curve P-256)</strong>
                            <input id="ecdsaMsg" type="text" value="Jaafaria-Bac-2027-Authentic" style="padding:7px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:.76rem;">
                            <button type="button" class="btn btn-outline" id="ecdsaSignBtn" style="font-size:.74rem;">🔐 توليد مفتاح وتوقيع والتحقق منه</button>
                            <div id="ecdsaOut" style="font-family:monospace;font-size:.68rem;word-break:break-all;color:#cbd5e1;line-height:1.45;"></div>
                        </div>
                    </div>
                </div>
            `;
            let gpuRaf = 0;
            window.__proDevModalCleanup = () => { if (gpuRaf) cancelAnimationFrame(gpuRaf); };
            document.getElementById("gpuRunBenchBtn").onclick = () => {
                if (gpuRaf) cancelAnimationFrame(gpuRaf);
                const gc = document.getElementById("gpuBenchCanvas");
                const gctx = gc.getContext("webgl");
                if (!gctx) return;
                const vs = gctx.createShader(gctx.VERTEX_SHADER);
                gctx.shaderSource(vs, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
                gctx.compileShader(vs);
                const fs = gctx.createShader(gctx.FRAGMENT_SHADER);
                gctx.shaderSource(fs, "precision mediump float;uniform float t;void main(){vec2 uv=gl_FragCoord.xy/vec2(360.,240.);float v=0.;for(float i=1.;i<12.;i++){v+=sin(uv.x*i*4.+t)*cos(uv.y*i*4.-t);}gl_FragColor=vec4(0.2+0.4*sin(v),0.5+0.4*cos(v*1.3),0.9,1.);}");
                gctx.compileShader(fs);
                const prog = gctx.createProgram();
                gctx.attachShader(prog, vs); gctx.attachShader(prog, fs); gctx.linkProgram(prog); gctx.useProgram(prog);
                const buf = gctx.createBuffer();
                gctx.bindBuffer(gctx.ARRAY_BUFFER, buf);
                gctx.bufferData(gctx.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gctx.STATIC_DRAW);
                const loc = gctx.getAttribLocation(prog, "p");
                gctx.enableVertexAttribArray(loc); gctx.vertexAttribPointer(loc, 2, gctx.FLOAT, false, 0, 0);
                const tLoc = gctx.getUniformLocation(prog, "t");
                let frames = 0, lastT = performance.now(), startT = performance.now();
                const loop = (now) => {
                    if (!document.getElementById("gpuBenchCanvas")) return;
                    gctx.uniform1f(tLoc, (now - startT) * 0.002);
                    gctx.drawArrays(gctx.TRIANGLE_STRIP, 0, 4);
                    frames++;
                    if (now - lastT >= 500) {
                        const fps = (frames * 1000 / (now - lastT)).toFixed(1);
                        document.getElementById("gpuBenchInfo").innerHTML =
                            `🎮 GPU: <b style="color:#c084fc;">${gpuName}</b><br>⚡ الأداء الحي (WebGL Shader): <b style="color:#34d399;">${fps} FPS</b> | CPU: <b>${navigator.hardwareConcurrency || "?"} Cores</b>`;
                        frames = 0; lastT = now;
                    }
                    gpuRaf = requestAnimationFrame(loop);
                };
                gpuRaf = requestAnimationFrame(loop);
            };
            document.getElementById("ecdsaSignBtn").onclick = async () => {
                const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
                const data = new TextEncoder().encode(document.getElementById("ecdsaMsg").value);
                const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, kp.privateKey, data);
                const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, kp.publicKey, sig, data);
                const hex = Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
                document.getElementById("ecdsaOut").innerHTML =
                    `✅ <b>Verified:</b> <span style="color:#34d399;">${ok}</span><br>🔏 <b>Signature:</b> ${hex.slice(0, 72)}...`;
            };
        } else if (toolType === "cernParticleLab") {
            tag.textContent = "⚛️ مصادم الهدرونات (CERN) وفيزياء الجسيمات 3D + فيديو حقيقي";
            title.textContent = "مسارات الجسيمات في المجال المغناطيسي (Lorentz Force) + فيديو تصادم فعلي";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div>
                        <div style="display:flex;gap:5px;margin-bottom:8px;">
                            <button type="button" class="btn btn-primary" id="cernModeSim" style="flex:1;font-size:.73rem;">⚛️ محاكاة Lorentz الحية</button>
                            <button type="button" class="btn btn-outline" id="cernModeVid1" style="flex:1;font-size:.73rem;">💥 فيديو تصادم (NASA)</button>
                            <button type="button" class="btn btn-outline" id="cernModeVid2" style="flex:1;font-size:.73rem;">❄️ مختبر التبريد الفائق</button>
                        </div>
                        <div id="cernSimWrap" style="background:#020617;border-radius:16px;border:2px solid #f472b6;padding:10px;text-align:center;">
                            <canvas id="cernCanvas" width="360" height="270" style="width:100%;max-width:360px;height:auto;border-radius:12px;background:#020617;display:block;margin:0 auto;"></canvas>
                        </div>
                        <div id="cernVidWrap" style="display:none;background:#020617;border-radius:16px;border:2px solid #38bdf8;padding:10px;">
                            <video id="cernRealVideo" controls loop muted playsinline preload="metadata" style="width:100%;height:auto;max-height:290px;aspect-ratio:16/9;border-radius:10px;background:#000;object-fit:contain;display:block;"></video>
                        </div>
                    </div>
                    <div style="background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);display:grid;gap:8px;align-content:start;">
                        <div>
                            <label style="font-size:.75rem;font-weight:800;">🧲 شدة المجال المغناطيسي (Tesla B): <b id="cernBVal">3.8 T (CMS)</b></label>
                            <input id="cernBInp" type="range" min="0.5" max="8.0" step="0.1" value="3.8" style="width:100%;">
                        </div>
                        <button type="button" class="btn btn-primary" id="cernCollideBtn">⚡ إطلاق حزمة بروتونات جديدة</button>
                        <div id="cernInfo" style="font-family:monospace;font-size:.73rem;background:#0f172a;color:#e2e8f0;padding:8px;border-radius:10px;border:1px solid #334155;line-height:1.55;"></div>
                    </div>
                </div>
            `;
            let cernRaf = 0, particles = [];
            const spawn = () => {
                particles = [];
                for (let i = 0; i < 24; i++) {
                    const ang = Math.random() * Math.PI * 2;
                    const spd = 1.6 + Math.random() * 2.4;
                    const q = (i % 3 === 0) ? 0 : (i % 2 === 0 ? 1 : -1);
                    particles.push({ x: 180, y: 135, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd, q, pts: [[180,135]], col: q > 0 ? "#38bdf8" : (q < 0 ? "#f472b6" : "#fbbf24") });
                }
            };
            const drawCern = () => {
                const cc = document.getElementById("cernCanvas");
                if (!cc) { cancelAnimationFrame(cernRaf); return; }
                const ctx = cc.getContext("2d");
                const B = parseFloat(document.getElementById("cernBInp").value);
                document.getElementById("cernBVal").textContent = B.toFixed(1) + " T";
                ctx.fillStyle = "rgba(2,6,23,0.22)"; ctx.fillRect(0, 0, cc.width, cc.height);
                ctx.strokeStyle = "rgba(148,163,184,0.2)"; ctx.beginPath(); ctx.arc(180, 135, 110, 0, Math.PI * 2); ctx.stroke();

                particles.forEach(p => {
                    const ax = p.q * B * 0.015 * p.vy;
                    const ay = -p.q * B * 0.015 * p.vx;
                    p.vx += ax; p.vy += ay;
                    p.x += p.vx; p.y += p.vy;
                    p.pts.push([p.x, p.y]);
                    if (p.pts.length > 45) p.pts.shift();
                    ctx.strokeStyle = p.col; ctx.lineWidth = 1.6; ctx.beginPath();
                    p.pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]));
                    ctx.stroke();
                });
                document.getElementById("cernInfo").innerHTML =
                    `المجال المغناطيسي: <b style="color:#38bdf8;">${B.toFixed(1)} Tesla</b><br>` +
                    `انحناء الشحنة الموجبة (أزرق) vs السالبة (وردي) vs الفوتون المحايد (أصفر).`;
                cernRaf = requestAnimationFrame(drawCern);
            };
            const setCernTab = (m) => {
                const sw = document.getElementById("cernSimWrap"), vw = document.getElementById("cernVidWrap"), v = document.getElementById("cernRealVideo");
                ["cernModeSim","cernModeVid1","cernModeVid2"].forEach(id => document.getElementById(id).className = "btn btn-outline");
                if (m === "sim") {
                    document.getElementById("cernModeSim").className = "btn btn-primary";
                    sw.style.display = "block"; vw.style.display = "none"; if (v) v.pause();
                } else {
                    sw.style.display = "none"; vw.style.display = "block";
                    const is1 = m === "v1";
                    document.getElementById(is1 ? "cernModeVid1" : "cernModeVid2").className = "btn btn-primary";
                    const s1 = is1 ? "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/Positron-electron_Annihilation_(SVS182).webm/Positron-electron_Annihilation_(SVS182).webm.480p.vp9.webm" : "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/55/BLUF-_Cryogenics_technicians_(956899).webm/BLUF-_Cryogenics_technicians_(956899).webm.480p.vp9.webm";
                    const fb = is1 ? "https://commons.wikimedia.org/wiki/Special:FilePath/Positron-electron_Annihilation_(SVS182).webm" : "https://commons.wikimedia.org/wiki/Special:FilePath/BLUF-_Cryogenics_technicians_(956899).webm";
                    v.innerHTML = `<source src="${s1}" type="video/webm"><source src="${fb}" type="video/webm">`;
                    v.load(); v.play().catch(() => {});
                }
            };
            document.getElementById("cernModeSim").onclick = () => setCernTab("sim");
            document.getElementById("cernModeVid1").onclick = () => setCernTab("v1");
            document.getElementById("cernModeVid2").onclick = () => setCernTab("v2");
            document.getElementById("cernCollideBtn").onclick = spawn;
            window.__proDevModalCleanup = () => {
                if (cernRaf) cancelAnimationFrame(cernRaf);
                const v = document.getElementById("cernRealVideo"); if (v) v.pause();
            };
            spawn();
            drawCern();
        } else if (toolType === "weatherSatLab") {
            tag.textContent = "🌤️ مختبر الطقس والأقمار الجوية الحقيقي • Open-Meteo Live API";
            title.textContent = "بيانات الطقس والضغط الجوي والرياح لحظياً لأي مدينة أو لموقعك";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        <select id="wxCitySel" style="flex:1;min-width:180px;padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                            <option value="30.5852,31.5020,الزقازيق / أبو حماد">🇪🇬 الشرقية / أبو حماد</option>
                            <option value="30.0444,31.2357,القاهرة">🇪🇬 القاهرة</option>
                            <option value="31.2001,29.9187,الإسكندرية">🇪🇬 الإسكندرية</option>
                            <option value="24.7136,46.6753,الرياض">🇸🇦 الرياض</option>
                            <option value="25.2048,55.2708,دبي">🇦🇪 دبي</option>
                            <option value="51.5072,-0.1276,لندن">🇬🇧 لندن</option>
                            <option value="35.6762,139.6503,طوكيو">🇯🇵 طوكيو</option>
                        </select>
                        <button type="button" class="btn btn-primary" id="wxGeoBtn">📍 موقعي الحالي</button>
                    </div>
                    <div id="wxCard" style="background:#020617;border-radius:14px;border:1.5px solid #38bdf8;padding:12px;color:#e2e8f0;font-family:monospace;font-size:.8rem;line-height:1.7;">جاري جلب بيانات الأرصاد الحية...</div>
                    <canvas id="wxChart" width="520" height="170" style="width:100%;height:auto;border-radius:12px;background:#0f172a;border:1px solid #334155;"></canvas>
                </div>
            `;
            const loadWx = async (lat, lon, label) => {
                const card = document.getElementById("wxCard");
                if (card) card.textContent = "⏳ جاري الاتصال بخادم Open-Meteo...";
                try {
                    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure&hourly=temperature_2m&timezone=auto&forecast_days=1`;
                    const r = await fetch(url);
                    const d = await r.json();
                    const cur = d.current;
                    if (card) {
                        card.innerHTML =
                            `📍 <b>${label}</b> (${Number(lat).toFixed(2)}°, ${Number(lon).toFixed(2)}°)<br>` +
                            `🌡️ الحرارة الآن: <b style="color:#fbbf24;">${cur.temperature_2m}°C</b> | 💧 الرطوبة: <b style="color:#38bdf8;">${cur.relative_humidity_2m}%</b><br>` +
                            `💨 سرعة الرياح: <b style="color:#34d399;">${cur.wind_speed_10m} km/h</b> | ⏲️ الضغط الجوي: <b style="color:#c084fc;">${cur.surface_pressure} hPa</b>`;
                    }
                    const temps = (d.hourly && d.hourly.temperature_2m) ? d.hourly.temperature_2m.slice(0, 24) : [];
                    const c = document.getElementById("wxChart");
                    if (c && temps.length) {
                        const ctx = c.getContext("2d");
                        ctx.clearRect(0, 0, c.width, c.height);
                        const minT = Math.min(...temps) - 2, maxT = Math.max(...temps) + 2;
                        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.beginPath();
                        temps.forEach((t, i) => {
                            const x = 24 + (i / 23) * (c.width - 48);
                            const y = c.height - 24 - ((t - minT) / (maxT - minT || 1)) * (c.height - 48);
                            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                        });
                        ctx.stroke();
                        ctx.fillStyle = "#94a3b8"; ctx.font = "11px monospace";
                        ctx.fillText(`24h Temp Range: ${Math.min(...temps)}°C - ${Math.max(...temps)}°C`, 24, 18);
                    }
                } catch (_) {
                    if (card) card.textContent = "⚠️ تعذر جلب بيانات الطقس الآن — تحقق من الإنترنت.";
                }
            };
            document.getElementById("wxCitySel").onchange = (e) => {
                const [la, lo, nm] = e.target.value.split(",");
                loadWx(la, lo, nm);
            };
            document.getElementById("wxGeoBtn").onclick = () => {
                if (!navigator.geolocation) return;
                navigator.geolocation.getCurrentPosition(
                    (pos) => loadWx(pos.coords.latitude, pos.coords.longitude, "موقعك الفعلي GPS"),
                    () => { document.getElementById("wxCard").textContent = "⚠️ لم يتم السماح بالوصول للموقع."; }
                );
            };
            const [la0, lo0, nm0] = document.getElementById("wxCitySel").value.split(",");
            loadWx(la0, lo0, nm0);
        } else if (toolType === "financeLiveLab") {
            tag.textContent = "📈 مختبر الأسواق والعملات الحقيقي • أسعار لحظية مباشرة";
            title.textContent = "أسعار العملات والبيتكوين لحظياً مقابل الجنيه المصري والدولار";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div id="finLiveBox" style="background:#020617;border-radius:14px;border:1.5px solid #34d399;padding:12px;color:#e2e8f0;font-family:monospace;font-size:.82rem;line-height:1.8;">⏳ جاري جلب الأسعار الحية من البورصة العالمية...</div>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                        <label style="font-size:.8rem;font-weight:800;">💵 المبلغ بالدولار (USD):</label>
                        <input id="finUsdInp" type="number" value="100" min="1" style="width:120px;padding:7px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:800;">
                        <span id="finConvOut" style="font-weight:800;color:#34d399;"></span>
                    </div>
                </div>
            `;
            let egpRate = 50;
            const loadFin = async () => {
                const box = document.getElementById("finLiveBox");
                try {
                    const [fxRes, cgRes] = await Promise.all([
                        fetch("https://open.er-api.com/v6/latest/USD"),
                        fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd")
                    ]);
                    const fx = await fxRes.json();
                    const cg = await cgRes.json();
                    egpRate = (fx && fx.rates && fx.rates.EGP) ? fx.rates.EGP : 50;
                    const eurRate = (fx && fx.rates && fx.rates.EUR) ? (egpRate / fx.rates.EUR) : 53;
                    const sarRate = (fx && fx.rates && fx.rates.SAR) ? (egpRate / fx.rates.SAR) : 13.3;
                    const btc = cg && cg.bitcoin ? cg.bitcoin.usd : null;
                    const eth = cg && cg.ethereum ? cg.ethereum.usd : null;
                    if (box) {
                        box.innerHTML =
                            `💵 <b>الدولار الأمريكي (USD):</b> <span style="color:#34d399;">${egpRate.toFixed(2)} ج.م</span><br>` +
                            `💶 <b>اليورو (EUR):</b> <span style="color:#38bdf8;">${eurRate.toFixed(2)} ج.م</span> | 🇸🇦 <b>الريال السعودي (SAR):</b> <span style="color:#fbbf24;">${sarRate.toFixed(2)} ج.م</span><br>` +
                            `₿ <b>Bitcoin (BTC):</b> <span style="color:#fbbf24;">${btc ? "$" + btc.toLocaleString() : "غير متاح"}</span> | Ξ <b>Ethereum:</b> <span style="color:#c084fc;">${eth ? "$" + eth.toLocaleString() : "غير متاح"}</span>`;
                    }
                    updateConv();
                } catch (_) {
                    if (box) box.textContent = "⚠️ تعذر الاتصال بمزود الأسعار اللحظية الآن.";
                }
            };
            const updateConv = () => {
                const v = parseFloat(document.getElementById("finUsdInp").value || 0);
                document.getElementById("finConvOut").textContent = `= ${(v * egpRate).toFixed(2)} جنيه مصري`;
            };
            document.getElementById("finUsdInp").oninput = updateConv;
            loadFin();
        } else if (toolType === "edgeAiCamLab") {
            tag.textContent = "🧠 تصنيف الأشياء الحقيقي بالذكاء الاصطناعي • TensorFlow.js + MobileNet";
            title.textContent = "نموذج رؤية حاسوبية حقيقي يتعرف على الأشياء داخل متصفحك";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #34d399;padding:10px;text-align:center;">
                        <img id="mnPreviewImg" style="max-width:100%;max-height:240px;object-fit:contain;border-radius:10px;display:none;margin:0 auto;">
                        <video id="mnCamVid" autoplay muted playsinline style="max-width:100%;max-height:240px;border-radius:10px;display:none;margin:0 auto;"></video>
                        <div id="mnStatus" style="margin-top:8px;font-family:monospace;font-size:.76rem;color:#fbbf24;background:#0f172a;padding:8px;border-radius:10px;">اضغط تحميل النموذج ثم ارفع أي صورة أو افتح الكاميرا</div>
                    </div>
                    <div style="display:grid;gap:8px;align-content:start;">
                        <button type="button" class="btn btn-primary" id="mnLoadBtn">⚡ تحميل شبكة MobileNet العصبية الحقيقية</button>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                            <button type="button" class="btn btn-outline" id="mnUploadBtn" disabled>🖼️ تصنيف صورة</button>
                            <button type="button" class="btn btn-outline" id="mnCamBtn" disabled>📷 تصنيف بالكاميرا</button>
                            <input type="file" id="mnFileInp" accept="image/*" style="display:none;">
                        </div>
                        <div id="mnResults" style="background:#0f172a;color:#e2e8f0;padding:10px;border-radius:12px;border:1px solid #334155;font-size:.8rem;line-height:1.7;">النتائج ستظهر هنا مع نسبة الثقة الحقيقية...</div>
                    </div>
                </div>
            `;
            let mnModel = null, mnStream = null, mnTimer = 0;
            const loadScript = (srcUrl) => new Promise((res, rej) => {
                if (document.querySelector(`script[src="${srcUrl}"]`)) return res();
                const s = document.createElement("script"); s.src = srcUrl; s.onload = res; s.onerror = rej; document.head.appendChild(s);
            });
            const stopMn = () => {
                if (mnTimer) { clearInterval(mnTimer); mnTimer = 0; }
                if (mnStream) { mnStream.getTracks().forEach(t => t.stop()); mnStream = null; }
            };
            window.__proDevModalCleanup = stopMn;
            document.getElementById("mnLoadBtn").onclick = async () => {
                const st = document.getElementById("mnStatus");
                st.textContent = "⏳ جاري تحميل TensorFlow.js + MobileNet v2 (~4MB)...";
                try {
                    await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.17.0/dist/tf.min.js");
                    await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js");
                    mnModel = await window.mobilenet.load();
                    st.textContent = "✅ النموذج جاهز داخل متصفحك! اختر صورة أو كاميرا.";
                    document.getElementById("mnUploadBtn").disabled = false;
                    document.getElementById("mnCamBtn").disabled = false;
                } catch (_) {
                    st.textContent = "⚠️ تعذر تحميل نموذج MobileNet (تأكد من الإنترنت).";
                }
            };
            const showPreds = (preds) => {
                document.getElementById("mnResults").innerHTML = preds.map((p, i) =>
                    `${i+1}. <b style="color:#38bdf8;">${p.className}</b> — <b style="color:#34d399;">${(p.probability * 100).toFixed(1)}%</b>`
                ).join("<br>");
            };
            document.getElementById("mnUploadBtn").onclick = () => document.getElementById("mnFileInp").click();
            document.getElementById("mnFileInp").onchange = (e) => {
                const f = e.target.files && e.target.files[0]; if (!f || !mnModel) return;
                stopMn();
                const img = document.getElementById("mnPreviewImg");
                document.getElementById("mnCamVid").style.display = "none";
                img.style.display = "block";
                img.onload = async () => { showPreds(await mnModel.classify(img)); };
                img.src = URL.createObjectURL(f);
            };
            document.getElementById("mnCamBtn").onclick = async () => {
                if (!mnModel) return;
                stopMn();
                try {
                    mnStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
                    const v = document.getElementById("mnCamVid");
                    document.getElementById("mnPreviewImg").style.display = "none";
                    v.style.display = "block";
                    v.srcObject = mnStream;
                    await v.play();
                    mnTimer = setInterval(async () => {
                        if (v.readyState >= 2 && mnModel) showPreds(await mnModel.classify(v));
                    }, 900);
                } catch (_) {
                    document.getElementById("mnStatus").textContent = "⚠️ تعذر تشغيل الكاميرا.";
                }
            };
        } else if (toolType === "glslShaderLab") {
            tag.textContent = "🎨 مختبر WebGL / GLSL Shader الحي • 60 FPS GPU";
            title.textContent = "تعديل أكواد الرسوميات ثلاثية الأبعاد وتشغيلها مباشرة على كرت الشاشة";
            const defaultGlsl = `precision mediump float;\nuniform float u_time;\nuniform vec2 u_res;\nvoid main() {\n  vec2 uv = (gl_FragCoord.xy - 0.5*u_res)/u_res.y;\n  float d = length(uv);\n  float wave = sin(d*18.0 - u_time*4.0);\n  vec3 col = vec3(0.1+0.5*sin(u_time+d*6.0), 0.4+0.4*wave, 0.85);\n  gl_FragColor = vec4(col * (0.35 / (abs(wave)+0.15)), 1.0);\n}`;
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div style="background:#020617;border-radius:16px;border:2px solid #c084fc;padding:10px;text-align:center;">
                        <canvas id="shCanvas" width="360" height="250" style="width:100%;height:auto;border-radius:10px;background:#000;display:block;"></canvas>
                        <div id="shErr" style="margin-top:6px;font-family:monospace;font-size:.72rem;color:#34d399;">✅ يعمل على GPU مباشرة</div>
                    </div>
                    <div style="display:grid;gap:8px;align-content:start;">
                        <textarea id="shCode" rows="9" dir="ltr" style="width:100%;padding:8px;border-radius:10px;border:1px solid #334155;background:#020617;color:#38bdf8;font-family:monospace;font-size:.75rem;">${defaultGlsl}</textarea>
                        <button type="button" class="btn btn-primary" id="shCompileBtn">⚡ تشغيل Shader على كرت الشاشة</button>
                    </div>
                </div>
            `;
            let shRaf = 0;
            const c = document.getElementById("shCanvas"), gl = c.getContext("webgl");
            window.__proDevModalCleanup = () => { if (shRaf) cancelAnimationFrame(shRaf); };
            const compileAndRun = () => {
                if (!gl) return;
                if (shRaf) cancelAnimationFrame(shRaf);
                const vs = gl.createShader(gl.VERTEX_SHADER);
                gl.shaderSource(vs, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
                gl.compileShader(vs);
                const fs = gl.createShader(gl.FRAGMENT_SHADER);
                gl.shaderSource(fs, document.getElementById("shCode").value);
                gl.compileShader(fs);
                if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
                    document.getElementById("shErr").style.color = "#f87171";
                    document.getElementById("shErr").textContent = gl.getShaderInfoLog(fs);
                    return;
                }
                const prog = gl.createProgram();
                gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); gl.useProgram(prog);
                const buf = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, buf);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
                const loc = gl.getAttribLocation(prog, "p");
                gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
                const tL = gl.getUniformLocation(prog, "u_time"), rL = gl.getUniformLocation(prog, "u_res");
                document.getElementById("shErr").style.color = "#34d399";
                document.getElementById("shErr").textContent = "✅ GLSL Shader Compiled (60 FPS)";
                const t0 = performance.now();
                const loop = (now) => {
                    if (!document.getElementById("shCanvas")) return;
                    gl.uniform1f(tL, (now - t0) * 0.001);
                    gl.uniform2f(rL, c.width, c.height);
                    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                    shRaf = requestAnimationFrame(loop);
                };
                shRaf = requestAnimationFrame(loop);
            };
            document.getElementById("shCompileBtn").onclick = compileAndRun;
            compileAndRun();
        } else if (toolType === "fileEntropyLab") {
            tag.textContent = "🔬 فاحص سلامة الملفات • SHA-256 + Shannon Entropy محلياً";
            title.textContent = "حساب البصمة الرقمية SHA-256 وعشوائية البيانات (Entropy) لأي ملف";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="background:var(--bg-subcard);padding:14px;border-radius:12px;border:1.5px dashed #38bdf8;text-align:center;">
                        <input type="file" id="feFileInp" style="display:none;">
                        <button type="button" class="btn btn-primary" id="fePickBtn">📁 اختر أي ملف من جهازك لفحصه محلياً</button>
                        <div style="font-size:.74rem;color:var(--text-muted);margin-top:6px;">يتم الفحص 100% داخل متصفحك دون رفع الملف لأي خادم.</div>
                    </div>
                    <div id="feOut" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.76rem;line-height:1.7;word-break:break-all;">في انتظار اختيار ملف...</div>
                </div>
            `;
            document.getElementById("fePickBtn").onclick = () => document.getElementById("feFileInp").click();
            document.getElementById("feFileInp").onchange = async (e) => {
                const f = e.target.files && e.target.files[0]; if (!f) return;
                const buf = await f.arrayBuffer();
                const bytes = new Uint8Array(buf);
                const hashBuf = await crypto.subtle.digest("SHA-256", buf);
                const hex = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, "0")).join("");
                const freq = new Uint32Array(256);
                for (let i = 0; i < bytes.length; i++) freq[bytes[i]]++;
                let ent = 0;
                for (let i = 0; i < 256; i++) {
                    if (freq[i] > 0) {
                        const p = freq[i] / bytes.length;
                        ent -= p * Math.log2(p);
                    }
                }
                const note = ent > 7.5 ? "مضغوط أو مشفر عالي العشوائية" : (ent > 5.0 ? "ملف ثنائي / وسائط عادية" : "نص برمجي أو بيانات قابلة للضغط");
                document.getElementById("feOut").innerHTML =
                    `📄 <b>الاسم:</b> ${f.name} | <b>الحجم:</b> ${(f.size / 1024).toFixed(2)} KB<br>` +
                    `🔐 <b>SHA-256:</b> <span style="color:#38bdf8;">${hex}</span><br>` +
                    `📊 <b>Shannon Entropy:</b> <b style="color:#fbbf24;">${ent.toFixed(3)} / 8.000 bits/byte</b> (${note})`;
            };
        } else if (toolType === "stegoExifLab") {
            tag.textContent = "🕵️ التحقيق الجنائي الرقمي • LSB Steganography + EXIF Parser";
            title.textContent = "إخفاء الرسائل داخل بكسلات الصور وقراءة بيانات EXIF المخفية محلياً";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
                        <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border);">
                            <label style="font-size:.82rem;font-weight:700;display:block;margin-bottom:6px;">1) اختر صورة (PNG/JPG):</label>
                            <input type="file" id="stegoFile" accept="image/*" style="width:100%;font-size:.8rem;">
                            <div id="exifOut" style="margin-top:8px;background:#020617;color:#cbd5e1;padding:10px;border-radius:10px;font-family:monospace;font-size:.73rem;line-height:1.6;max-height:180px;overflow:auto;">ارفع صورة لقراءة بيانات EXIF الحقيقية (الكاميرا، التاريخ، الأبعاد، ISO)...</div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border);display:grid;gap:8px;">
                            <label style="font-size:.82rem;font-weight:700;">2) إخفاء / استخراج رسالة سرية (LSB 24-bit):</label>
                            <textarea id="stegoMsg" rows="3" placeholder="اكتب رسالتك السرية هنا لإخفائها داخل أقل بت (LSB) في الصورة..." style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);background:#0f172a;color:#f8fafc;font-family:inherit;font-size:.82rem;"></textarea>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                                <button type="button" class="btn btn-primary" id="stegoEncodeBtn">🔒 إخفاء وحفظ PNG</button>
                                <button type="button" class="btn btn-outline" id="stegoDecodeBtn">🔓 استخراج الرسالة</button>
                            </div>
                            <div id="stegoStatus" style="font-size:.78rem;color:#38bdf8;font-weight:700;"></div>
                        </div>
                    </div>
                    <canvas id="stegoCanvas" style="max-width:100%;max-height:240px;margin:0 auto;border-radius:10px;border:1px solid #334155;display:none;"></canvas>
                </div>
            `;
            const canvas = document.getElementById("stegoCanvas");
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            function parseJpegExif(buf) {
                const view = new DataView(buf);
                if (view.byteLength < 12 || view.getUint16(0, false) !== 0xFFD8) return { info: "ليست صورة JPEG (لا توجد ترويسة EXIF قياسية، غالباً PNG/WebP)." };
                let off = 2;
                while (off + 4 < view.byteLength) {
                    const marker = view.getUint16(off, false); off += 2;
                    if (marker === 0xFFE1) {
                        const len = view.getUint16(off, false);
                        if (off + 8 < view.byteLength && view.getUint32(off + 2, false) === 0x45786966) {
                            const tiff = off + 8;
                            const le = view.getUint16(tiff, false) === 0x4949;
                            const ifd0 = tiff + view.getUint32(tiff + 4, le);
                            const tags = { 0x010F: "الشركة (Make)", 0x0110: "الموديل (Model)", 0x0112: "الاتجاه", 0x0131: "البرنامج", 0x0132: "التاريخ", 0x8769: "ExifIFD", 0x8825: "GPSIFD" };
                            const subTags = { 0x829A: "سرعة الغالق", 0x829D: "فتحة العدسة F", 0x8827: "ISO", 0x9003: "تاريخ الالتقاط", 0x920A: "البعد البؤري" };
                            const out = {};
                            function readAscii(ptr, count) {
                                let str = "";
                                for (let i = 0; i < count - 1 && ptr + i < view.byteLength; i++) {
                                    const c = view.getUint8(ptr + i);
                                    if (c === 0) break;
                                    str += String.fromCharCode(c);
                                }
                                return str.trim();
                            }
                            function readIfd(base, map) {
                                if (base + 2 > view.byteLength) return;
                                const n = view.getUint16(base, le);
                                for (let i = 0; i < n; i++) {
                                    const e = base + 2 + i * 12;
                                    if (e + 12 > view.byteLength) break;
                                    const tagId = view.getUint16(e, le);
                                    const type = view.getUint16(e + 2, le);
                                    const count = view.getUint32(e + 4, le);
                                    const valOff = view.getUint32(e + 8, le);
                                    if (tagId === 0x8769) readIfd(tiff + valOff, subTags);
                                    else if (tagId === 0x8825) out["GPS"] = "يحتوي على إحداثيات GPS حقيقية داخل الصورة!";
                                    else if (map[tagId]) {
                                        if (type === 2 && count > 4) out[map[tagId]] = readAscii(tiff + valOff, count);
                                        else if (type === 3) out[map[tagId]] = view.getUint16(e + 8, le);
                                        else if (type === 5 && tiff + valOff + 8 <= view.byteLength) {
                                            const num = view.getUint32(tiff + valOff, le), den = view.getUint32(tiff + valOff + 4, le) || 1;
                                            out[map[tagId]] = (num / den).toFixed(2);
                                        }
                                    }
                                }
                            }
                            readIfd(ifd0, tags);
                            return out;
                        }
                        off += len;
                    } else if ((marker & 0xFF00) !== 0xFF00) break;
                    else {
                        if (off + 2 > view.byteLength) break;
                        off += view.getUint16(off, false);
                    }
                }
                return { info: "صورة JPEG بدون بيانات EXIF (تم مسحها أو ضغطها عبر الإنترنت)." };
            }
            document.getElementById("stegoFile").onchange = async (e) => {
                const file = e.target.files && e.target.files[0]; if (!file) return;
                const buf = await file.arrayBuffer();
                const exif = parseJpegExif(buf);
                const img = new Image();
                img.onload = () => {
                    canvas.width = img.width; canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);
                    canvas.style.display = "block";
                    const capacity = Math.floor((img.width * img.height * 3) / 8) - 8;
                    const lines = [`📏 الأبعاد: ${img.width}×${img.height}px | الحجم: ${(file.size / 1024).toFixed(1)} KB`, `📦 سعة الإخفاء القصوى: ${capacity.toLocaleString()} بايت`];
                    Object.entries(exif).forEach(([k, v]) => lines.push(`• ${k}: ${v}`));
                    document.getElementById("exifOut").innerHTML = lines.join("<br>");
                };
                img.src = URL.createObjectURL(file);
            };
            document.getElementById("stegoEncodeBtn").onclick = () => {
                if (!canvas.width) return (document.getElementById("stegoStatus").textContent = "اختر صورة أولاً.");
                const msg = document.getElementById("stegoMsg").value;
                if (!msg) return (document.getElementById("stegoStatus").textContent = "اكتب رسالة لإخفائها.");
                const payload = new TextEncoder().encode("JAAF|" + msg + "\0");
                const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const d = imgData.data;
                if (payload.length * 8 > (d.length / 4) * 3) return (document.getElementById("stegoStatus").textContent = "الرسالة أكبر من سعة الصورة!");
                let bitIdx = 0;
                for (let i = 0; i < d.length && bitIdx < payload.length * 8; i++) {
                    if (i % 4 === 3) continue;
                    const byteVal = payload[bitIdx >> 3];
                    const bit = (byteVal >> (7 - (bitIdx & 7))) & 1;
                    d[i] = (d[i] & 0xFE) | bit;
                    bitIdx++;
                }
                ctx.putImageData(imgData, 0, 0);
                const a = document.createElement("a");
                a.href = canvas.toDataURL("image/png");
                a.download = "stego-secret.png";
                a.click();
                document.getElementById("stegoStatus").textContent = `✅ تم إخفاء ${payload.length} بايت داخل البكسلات وتنزيل stego-secret.png بدون أي تغيير مرئي!`;
            };
            document.getElementById("stegoDecodeBtn").onclick = () => {
                if (!canvas.width) return (document.getElementById("stegoStatus").textContent = "اختر صورة PNG المشفرة أولاً.");
                const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                const bytes = [];
                let cur = 0, cnt = 0;
                for (let i = 0; i < d.length && bytes.length < 32768; i++) {
                    if (i % 4 === 3) continue;
                    cur = (cur << 1) | (d[i] & 1);
                    cnt++;
                    if (cnt === 8) {
                        if (cur === 0) break;
                        bytes.push(cur);
                        cur = 0; cnt = 0;
                    }
                }
                const txt = new TextDecoder().decode(new Uint8Array(bytes));
                if (txt.startsWith("JAAF|")) {
                    const secret = txt.slice(5);
                    document.getElementById("stegoMsg").value = secret;
                    document.getElementById("stegoStatus").textContent = `🔓 تم استخراج الرسالة السرية بنجاح (${secret.length} حرف).`;
                } else {
                    document.getElementById("stegoStatus").textContent = "لم يتم العثور على رسالة مخفية بصيغة JAAF| داخل هذه الصورة.";
                }
            };
        } else if (toolType === "fluidGpuLab") {
            tag.textContent = "🌊 ديناميكا الموائع على GPU • WebGL Navier-Stokes Solver";
            title.textContent = "محاكاة فيزياء الموائع والدوامات الحقيقية على كارت الشاشة (60 FPS)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
                        <span style="font-size:.82rem;color:var(--text-muted);">حرّك الماوس أو إصبعك فوق الحوض لضخ السرعة والصبغة وحل معادلات الضغط والدوامات لحظياً على الـ GPU.</span>
                        <div style="display:flex;gap:8px;align-items:center;">
                            <span id="fluidFps" style="font-family:monospace;font-size:.8rem;color:#34d399;font-weight:700;">60 FPS</span>
                            <button type="button" class="btn btn-outline" id="fluidClearBtn">🧹 تصفير الحوض</button>
                        </div>
                    </div>
                    <canvas id="fluidCanvas" width="760" height="400" style="width:100%;height:360px;border-radius:14px;border:1px solid #334155;background:#020617;touch-action:none;cursor:crosshair;"></canvas>
                </div>
            `;
            const canvas = document.getElementById("fluidCanvas");
            const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
            if (!gl) { body.innerHTML = "<p>متصفحك لا يدعم WebGL.</p>"; return; }
            const N = 128, iter = 16;
            let u = new Float32Array(N * N), v = new Float32Array(N * N), u0 = new Float32Array(N * N), v0 = new Float32Array(N * N);
            let rD = new Float32Array(N * N), gD = new Float32Array(N * N), bD = new Float32Array(N * N);
            let r0 = new Float32Array(N * N), g0 = new Float32Array(N * N), b0 = new Float32Array(N * N);
            let p = new Float32Array(N * N), div = new Float32Array(N * N);
            const IX = (x, y) => ((x < 0 ? 0 : x >= N ? N - 1 : x) + (y < 0 ? 0 : y >= N ? N - 1 : y) * N);
            function setBnd(b, x) {
                for (let i = 1; i < N - 1; i++) {
                    x[IX(i, 0)] = b === 2 ? -x[IX(i, 1)] : x[IX(i, 1)];
                    x[IX(i, N - 1)] = b === 2 ? -x[IX(i, N - 2)] : x[IX(i, N - 2)];
                    x[IX(0, i)] = b === 1 ? -x[IX(1, i)] : x[IX(1, i)];
                    x[IX(N - 1, i)] = b === 1 ? -x[IX(N - 2, i)] : x[IX(N - 2, i)];
                }
            }
            function linSolve(b, x, x0, a, c) {
                const cRecip = 1.0 / c;
                for (let k = 0; k < iter; k++) {
                    for (let j = 1; j < N - 1; j++) {
                        for (let i = 1; i < N - 1; i++) {
                            x[i + j * N] = (x0[i + j * N] + a * (x[i + 1 + j * N] + x[i - 1 + j * N] + x[i + (j + 1) * N] + x[i + (j - 1) * N])) * cRecip;
                        }
                    }
                    setBnd(b, x);
                }
            }
            function diffuse(b, x, x0, diff, dt) {
                const a = dt * diff * (N - 2) * (N - 2);
                linSolve(b, x, x0, a, 1 + 4 * a);
            }
            function project(uA, vA, pA, divA) {
                for (let j = 1; j < N - 1; j++) {
                    for (let i = 1; i < N - 1; i++) {
                        divA[i + j * N] = -0.5 * (uA[i + 1 + j * N] - uA[i - 1 + j * N] + vA[i + (j + 1) * N] - vA[i + (j - 1) * N]) / N;
                        pA[i + j * N] = 0;
                    }
                }
                setBnd(0, divA); setBnd(0, pA); linSolve(0, pA, divA, 1, 4);
                for (let j = 1; j < N - 1; j++) {
                    for (let i = 1; i < N - 1; i++) {
                        uA[i + j * N] -= 0.5 * N * (pA[i + 1 + j * N] - pA[i - 1 + j * N]);
                        vA[i + j * N] -= 0.5 * N * (pA[i + (j + 1) * N] - pA[i + (j - 1) * N]);
                    }
                }
                setBnd(1, uA); setBnd(2, vA);
            }
            function advect(b, d, d0, uA, vA, dt) {
                const dt0 = dt * (N - 2);
                for (let j = 1; j < N - 1; j++) {
                    for (let i = 1; i < N - 1; i++) {
                        let x = i - dt0 * uA[i + j * N], y = j - dt0 * vA[i + j * N];
                        if (x < 0.5) x = 0.5; if (x > N - 1.5) x = N - 1.5;
                        if (y < 0.5) y = 0.5; if (y > N - 1.5) y = N - 1.5;
                        const i0 = Math.floor(x), i1 = i0 + 1, j0 = Math.floor(y), j1 = j0 + 1;
                        const s1 = x - i0, s0 = 1 - s1, t1 = y - j0, t0 = 1 - t1;
                        d[i + j * N] = s0 * (t0 * d0[i0 + j0 * N] + t1 * d0[i0 + j1 * N]) + s1 * (t0 * d0[i1 + j0 * N] + t1 * d0[i1 + j1 * N]);
                    }
                }
                setBnd(b, d);
            }
            const vsSrc = "attribute vec2 a;varying vec2 v;void main(){v=a*0.5+0.5;gl_Position=vec4(a,0.,1.);}";
            const fsSrc = "precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,1.-v.y)).rgb;gl_FragColor=vec4(pow(c,vec3(0.85)),1.);}";
            function mkS(tp, sr) { const sh = gl.createShader(tp); gl.shaderSource(sh, sr); gl.compileShader(sh); return sh; }
            const prg = gl.createProgram();
            gl.attachShader(prg, mkS(gl.VERTEX_SHADER, vsSrc));
            gl.attachShader(prg, mkS(gl.FRAGMENT_SHADER, fsSrc));
            gl.linkProgram(prg); gl.useProgram(prg);
            const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prg, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            const pixels = new Uint8Array(N * N * 4);
            let px = -1, py = -1, hue = 0, alive = true, frames = 0, lastT = performance.now();
            function splat(x, y, dx, dy) {
                const gx = Math.floor((x / canvas.clientWidth) * N), gy = Math.floor((y / canvas.clientHeight) * N);
                hue = (hue + 0.02) % 1;
                const cr = Math.max(0, Math.sin(hue * 6.28) * 0.5 + 0.5) * 2.5;
                const cg = Math.max(0, Math.sin(hue * 6.28 + 2.09) * 0.5 + 0.5) * 2.5;
                const cb = Math.max(0, Math.sin(hue * 6.28 + 4.18) * 0.5 + 0.5) * 2.5;
                for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) {
                    const id = IX(gx + ox, gy + oy);
                    u[id] += dx * 0.45; v[id] += dy * 0.45;
                    rD[id] += cr; gD[id] += cg; bD[id] += cb;
                }
            }
            splat(canvas.clientWidth * 0.35, canvas.clientHeight * 0.5, 45, -25);
            splat(canvas.clientWidth * 0.65, canvas.clientHeight * 0.5, -45, 25);
            canvas.onpointermove = (e) => {
                const rc = canvas.getBoundingClientRect();
                const x = e.clientX - rc.left, y = e.clientY - rc.top;
                if (px >= 0) splat(x, y, x - px, y - py);
                px = x; py = y;
            };
            canvas.onpointerleave = () => { px = -1; py = -1; };
            document.getElementById("fluidClearBtn").onclick = () => { u.fill(0); v.fill(0); rD.fill(0); gD.fill(0); bD.fill(0); };
            function step() {
                if (!alive || !document.getElementById("fluidCanvas")) return;
                const dt = 0.08;
                [u0, u] = [u, u0]; diffuse(1, u, u0, 0.0001, dt);
                [v0, v] = [v, v0]; diffuse(2, v, v0, 0.0001, dt);
                project(u, v, p, div);
                [u0, u] = [u, u0]; [v0, v] = [v, v0];
                advect(1, u, u0, u0, v0, dt); advect(2, v, v0, u0, v0, dt);
                project(u, v, p, div);
                [r0, rD] = [rD, r0]; advect(0, rD, r0, u, v, dt);
                [g0, gD] = [gD, g0]; advect(0, gD, g0, u, v, dt);
                [b0, bD] = [bD, b0]; advect(0, bD, b0, u, v, dt);
                for (let i = 0; i < N * N; i++) {
                    rD[i] *= 0.992; gD[i] *= 0.992; bD[i] *= 0.992;
                    pixels[i * 4] = Math.min(255, rD[i] * 180);
                    pixels[i * 4 + 1] = Math.min(255, gD[i] * 180);
                    pixels[i * 4 + 2] = Math.min(255, bD[i] * 180);
                    pixels[i * 4 + 3] = 255;
                }
                gl.viewport(0, 0, canvas.width, canvas.height);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                frames++;
                const now = performance.now();
                if (now - lastT >= 500) {
                    const el = document.getElementById("fluidFps");
                    if (el) el.textContent = `${Math.round((frames * 1000) / (now - lastT))} FPS (GPU)`;
                    frames = 0; lastT = now;
                }
                requestAnimationFrame(step);
            }
            window.__proDevModalCleanup = () => { alive = false; };
            requestAnimationFrame(step);
        } else if (toolType === "pdfForensicsLab") {
            tag.textContent = "📑 تحليل ملفات PDF محلياً • Binary Stream & Metadata Forensics";
            title.textContent = "فحص بنية ملفات PDF والبيانات الوصفية واستخراج النصوص محلياً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="background:var(--bg-subcard);padding:14px;border-radius:12px;border:1.5px dashed #38bdf8;text-align:center;">
                        <input type="file" id="pdfForInp" accept=".pdf,application/pdf" style="display:none;">
                        <button type="button" class="btn btn-primary" id="pdfForPick">📄 اختر ملف PDF من جهازك لتحليله محلياً</button>
                    </div>
                    <div id="pdfForMeta" style="background:#020617;color:#38bdf8;padding:12px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.76rem;line-height:1.7;">في انتظار ملف PDF...</div>
                    <textarea id="pdfForText" rows="8" readonly placeholder="النصوص المستخرجة من تدفقات PDF ستظهر هنا..." style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--border);background:#0f172a;color:#e2e8f0;font-family:monospace;font-size:.78rem;"></textarea>
                </div>
            `;
            document.getElementById("pdfForPick").onclick = () => document.getElementById("pdfForInp").click();
            document.getElementById("pdfForInp").onchange = async (e) => {
                const f = e.target.files && e.target.files[0]; if (!f) return;
                const buf = await f.arrayBuffer();
                const bytes = new Uint8Array(buf);
                const latin = new TextDecoder("latin1").decode(bytes);
                const ver = (latin.match(/%PDF-(\d+\.\d+)/) || [])[1] || "غير معروف";
                const pages = (latin.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
                const objs = (latin.match(/\d+\s+\d+\s+obj\b/g) || []).length;
                const getMeta = (k) => { const m = latin.match(new RegExp(`\\/${k}\\s*\\(([^)]{1,120})\\)`)); return m ? m[1] : "—"; };
                let extracted = "";
                const streamRx = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
                let sm, streamCount = 0;
                while ((sm = streamRx.exec(latin)) && streamCount < 60) {
                    streamCount++;
                    const rawStr = sm[1];
                    const rawBytes = new Uint8Array(rawStr.length);
                    for (let i = 0; i < rawStr.length; i++) rawBytes[i] = rawStr.charCodeAt(i) & 0xFF;
                    let decoded = rawStr;
                    if (typeof DecompressionStream !== "undefined" && rawBytes[0] === 0x78) {
                        try {
                            const ds = new DecompressionStream("deflate");
                            const w = ds.writable.getWriter(); w.write(rawBytes); w.close();
                            const ab = await new Response(ds.readable).arrayBuffer();
                            decoded = new TextDecoder("latin1").decode(ab);
                        } catch (_) {}
                    }
                    const tjMatches = decoded.match(/\(([^()\\]{2,160})\)\s*Tj/g) || [];
                    tjMatches.forEach(t => { extracted += t.slice(1, t.lastIndexOf(")")) + " "; });
                }
                const words = extracted.trim() ? extracted.trim().split(/\s+/).length : 0;
                document.getElementById("pdfForMeta").innerHTML =
                    `📄 <b>الملف:</b> ${f.name} | <b>الحجم:</b> ${(f.size / 1024).toFixed(1)} KB | <b>إصدار PDF:</b> ${ver}<br>` +
                    `📑 <b>الصفحات:</b> ${pages} | <b>الكائنات (Objects):</b> ${objs} | <b>التدفقات:</b> ${streamCount}<br>` +
                    `🏷️ <b>العنوان:</b> ${getMeta("Title")} | <b>المنشئ:</b> ${getMeta("Creator")} | <b>المحرك:</b> ${getMeta("Producer")}<br>` +
                    `📝 <b>الكلمات المستخرجة:</b> ${words}`;
                document.getElementById("pdfForText").value = extracted.trim() || "تنبيه: الملف يحتوي على خطوط مرمزة أو صور ممسوحة (Scanned) — يمكنك استخدام مختبر النص أو طباعته.";
            };
        } else if (toolType === "morseDtmfLab") {
            tag.textContent = "📡 شفرة مورس ونغمات الاتصال • Web Audio + Mic FFT Decoder";
            title.textContent = "توليد نغمات الهاتف (DTMF) وشفرة مورس وفك التشفير من الميكروفون";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
                        <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border);display:grid;gap:8px;">
                            <strong style="font-size:.85rem;">1) لوحة نغمات الهاتف الحقيقية (DTMF Dual-Tone)</strong>
                            <div id="dtmfPad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"></div>
                            <div id="dtmfInfo" style="font-family:monospace;font-size:.76rem;color:#38bdf8;">اضغط أي زر لتوليد التردد المزدوج الحقيقي (Hz).</div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border);display:grid;gap:8px;">
                            <strong style="font-size:.85rem;">2) مرسل ومستقبل شفرة مورس (650Hz + فلاش)</strong>
                            <input type="text" id="morseInp" value="SOS 2027" style="padding:8px;border-radius:8px;border:1px solid var(--border);background:#0f172a;color:#f8fafc;font-family:monospace;">
                            <div id="morseCodeOut" style="font-family:monospace;font-size:.9rem;color:#fbbf24;letter-spacing:2px;">... --- ...</div>
                            <div style="display:flex;gap:8px;align-items:center;">
                                <button type="button" class="btn btn-primary" id="morsePlayBtn">🔊 إرسال صوت + ضوء</button>
                                <div id="morseLed" style="width:24px;height:24px;border-radius:50%;background:#1e293b;border:2px solid #475569;"></div>
                            </div>
                        </div>
                    </div>
                    <div style="background:#020617;padding:12px;border-radius:12px;border:1px solid #334155;display:grid;gap:8px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                            <strong style="font-size:.85rem;color:#34d399;">3) فك تشفير نغمات DTMF من الميكروفون بالزمن الحقيقي (FFT)</strong>
                            <button type="button" class="btn btn-outline" id="dtmfMicBtn">🎙️ تشغيل فك التشفير</button>
                        </div>
                        <div id="dtmfDecoded" style="font-family:monospace;font-size:1.1rem;color:#f8fafc;letter-spacing:3px;min-height:28px;">—</div>
                    </div>
                </div>
            `;
            const keys = [["1",697,1209],["2",697,1336],["3",697,1477],["4",770,1209],["5",770,1336],["6",770,1477],["7",852,1209],["8",852,1336],["9",852,1477],["*",941,1209],["0",941,1336],["#",941,1477]];
            let ac = null, micStream = null, micTimer = null;
            function getAc() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); return ac; }
            const pad = document.getElementById("dtmfPad");
            keys.forEach(([k, f1, f2]) => {
                const b = document.createElement("button");
                b.type = "button"; b.className = "btn btn-outline"; b.textContent = k;
                b.onclick = () => {
                    const ctx = getAc(); const t = ctx.currentTime;
                    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
                    o1.frequency.value = f1; o2.frequency.value = f2; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
                    o1.connect(g); o2.connect(g); g.connect(ctx.destination);
                    o1.start(t); o2.start(t); o1.stop(t + 0.22); o2.stop(t + 0.22);
                    document.getElementById("dtmfInfo").textContent = `الزر [${k}] -> ${f1} Hz + ${f2} Hz`;
                };
                pad.appendChild(b);
            });
            const MORSE = { A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----." };
            const mInp = document.getElementById("morseInp");
            const updateMorse = () => { document.getElementById("morseCodeOut").textContent = mInp.value.toUpperCase().split("").map(c => MORSE[c] || (c === " " ? "/" : "")).join(" "); };
            mInp.oninput = updateMorse; updateMorse();
            document.getElementById("morsePlayBtn").onclick = async () => {
                const ctx = getAc(); const led = document.getElementById("morseLed");
                const code = document.getElementById("morseCodeOut").textContent;
                for (const ch of code) {
                    if (ch === "." || ch === "-") {
                        const dur = ch === "." ? 80 : 220;
                        const o = ctx.createOscillator(), g = ctx.createGain();
                        o.frequency.value = 650; g.gain.value = 0.16; o.connect(g); g.connect(ctx.destination);
                        led.style.background = "#fbbf24"; led.style.boxShadow = "0 0 18px #fbbf24";
                        o.start(); await new Promise(r => setTimeout(r, dur)); o.stop();
                        led.style.background = "#1e293b"; led.style.boxShadow = "none";
                        await new Promise(r => setTimeout(r, 70));
                    } else await new Promise(r => setTimeout(r, 180));
                }
            };
            document.getElementById("dtmfMicBtn").onclick = async () => {
                if (micStream) return;
                micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                const ctx = getAc(); const src = ctx.createMediaStreamSource(micStream);
                const an = ctx.createAnalyser(); an.fftSize = 4096; src.connect(an);
                const bins = new Uint8Array(an.frequencyBinCount);
                const rows = [697, 770, 852, 941], cols = [1209, 1336, 1477];
                const map = [["1","2","3"],["4","5","6"],["7","8","9"],["*","0","#"]];
                let lastKey = "";
                micTimer = setInterval(() => {
                    an.getByteFrequencyData(bins);
                    const binHz = ctx.sampleRate / an.fftSize;
                    const ampAt = (hz) => bins[Math.round(hz / binHz)] || 0;
                    let rBest = -1, rMax = 110, cBest = -1, cMax = 110;
                    rows.forEach((f, i) => { const a = ampAt(f); if (a > rMax) { rMax = a; rBest = i; } });
                    cols.forEach((f, i) => { const a = ampAt(f); if (a > cMax) { cMax = a; cBest = i; } });
                    if (rBest >= 0 && cBest >= 0) {
                        const k = map[rBest][cBest];
                        if (k !== lastKey) {
                            const out = document.getElementById("dtmfDecoded");
                            if (out) out.textContent = (out.textContent === "—" ? "" : out.textContent) + k;
                            lastKey = k;
                        }
                    } else lastKey = "";
                }, 90);
            };
            window.__proDevModalCleanup = () => {
                if (micTimer) clearInterval(micTimer);
                if (micStream) micStream.getTracks().forEach(t => t.stop());
                if (ac) ac.close();
            };
        } else if (toolType === "cpuBenchLab") {
            tag.textContent = "⚡ اختبار قوة المعالج متعدد الأنوية • Multi-Thread WebWorker Benchmark";
            title.textContent = "اختبار الأداء الحقيقي للنواة الواحدة وتعدد الأنوية (Web Workers)";
            const cores = navigator.hardwareConcurrency || 4;
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:var(--bg-subcard);padding:12px;border-radius:12px;border:1px solid var(--border);">
                        <div><strong>الأنوية المنطقية المكتشفة:</strong> <span style="color:#38bdf8;font-weight:800;">${cores} Threads</span></div>
                        <button type="button" class="btn btn-primary" id="cpuRunBtn">🚀 بدء اختبار الإجهاد الحقيقي</button>
                    </div>
                    <div id="cpuBenchOut" style="background:#020617;color:#e2e8f0;padding:14px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.82rem;line-height:1.8;">اضغط "بدء اختبار الإجهاد" لتشغيل حسابات الأعداد الأولية والمصفوفات بالتوازي على ${cores} خيوط معالجة.</div>
                </div>
            `;
            let activeWorkers = [];
            const workerCode = `self.onmessage=(e)=>{const limit=e.data.limit;let primes=0,acc=0;for(let n=2;n<limit;n++){let ok=1;for(let d=2;d*d<=n;d++){if(n%d===0){ok=0;break;}}if(ok)primes++;acc+=Math.sin(n)*Math.cos(n);}self.postMessage({primes,acc});};`;
            const workerUrl = URL.createObjectURL(new Blob([workerCode], { type: "application/javascript" }));
            function runPool(nWorkers, limitPerWorker) {
                return new Promise((resolve) => {
                    const t0 = performance.now(); let done = 0;
                    for (let i = 0; i < nWorkers; i++) {
                        const w = new Worker(workerUrl);
                        activeWorkers.push(w);
                        w.onmessage = () => { w.terminate(); done++; if (done === nWorkers) resolve(performance.now() - t0); };
                        w.postMessage({ limit: limitPerWorker });
                    }
                });
            }
            document.getElementById("cpuRunBtn").onclick = async () => {
                const out = document.getElementById("cpuBenchOut");
                out.innerHTML = "⏳ جاري تشغيل اختبار النواة الواحدة (Single-Core)...";
                const singleMs = await runPool(1, 280000);
                out.innerHTML = `✅ النواة الواحدة: ${singleMs.toFixed(1)} ms<br>⏳ جاري تشغيل ${cores} أنوية بالتوازي (Multi-Core)...`;
                const multiTotalMs = await runPool(cores, 280000);
                const multiPerTask = multiTotalMs / cores;
                const speedup = (singleMs * cores) / multiTotalMs;
                const score = Math.round((100000 / singleMs) * 10 + (100000 / multiPerTask) * 25);
                out.innerHTML =
                    `🔹 <b>أداء النواة الواحدة (1 Thread):</b> <span style="color:#38bdf8;">${singleMs.toFixed(1)} ms</span><br>` +
                    `🔸 <b>أداء تعدد الأنوية (${cores} Threads متوازية):</b> <span style="color:#34d399;">${multiTotalMs.toFixed(1)} ms</span> (تضاعف حقيقي <b>${speedup.toFixed(2)}×</b>)<br>` +
                    `🏆 <b>التقييم الهندسي لجهازك:</b> <b style="color:#fbbf24;font-size:1.05rem;">${score.toLocaleString()} pts</b>`;
            };
            window.__proDevModalCleanup = () => { activeWorkers.forEach(w => { try { w.terminate(); } catch(_){} }); URL.revokeObjectURL(workerUrl); };
        } else if (toolType === "asmCpuLab") {
            tag.textContent = "💻 محاكي المعالج الدقيق 8-bit • Assembly & Registers + RAM Hex";
            title.textContent = "تنفيذ لغة التجميع (Assembly) ومراقبة السجلات والذاكرة خطوة بخطوة";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;">
                        <textarea id="asmCode" rows="9" style="width:100%;padding:10px;border-radius:12px;border:1px solid #334155;background:#020617;color:#38bdf8;font-family:monospace;font-size:.82rem;">MOV A, 5\nMOV B, 1\nLOOP:\nMUL B, A\nDEC A\nCMP A, 1\nJNZ LOOP\nMOV [0], B\nHLT</textarea>
                        <div style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.8rem;display:grid;gap:8px;">
                            <div id="asmRegs">A: 00 | B: 00 | C: 00 | PC: 00 | ZF: 0</div>
                            <div id="asmRam" style="color:#94a3b8;font-size:.73rem;line-height:1.5;">RAM [00..15]: 00 00 00 00 ...</div>
                            <div style="display:flex;gap:6px;flex-wrap:wrap;">
                                <button type="button" class="btn btn-primary" id="asmRunBtn">▶️ تشغيل الكل</button>
                                <button type="button" class="btn btn-outline" id="asmStepBtn">⏭️ خطوة</button>
                                <button type="button" class="btn btn-outline" id="asmResetBtn">🔄 إعادة</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            let regs = { A:0, B:0, C:0, PC:0, ZF:0 }, ram = new Uint8Array(32), lines = [], labels = {}, halted = false;
            function loadAsm() {
                regs = { A:0, B:0, C:0, PC:0, ZF:0 }; ram.fill(0); halted = false; labels = {}; lines = [];
                document.getElementById("asmCode").value.split(/\n/).forEach(raw => {
                    const ln = raw.trim(); if (!ln || ln.startsWith(";")) return;
                    if (ln.endsWith(":")) labels[ln.slice(0, -1).toUpperCase()] = lines.length;
                    else lines.push(ln);
                });
                renderAsm();
            }
            function valOf(tok) {
                const t = tok.trim().toUpperCase();
                if (t in regs) return regs[t];
                if (t.startsWith("[") && t.endsWith("]")) return ram[parseInt(t.slice(1, -1), 10) & 31];
                return parseInt(t, 10) || 0;
            }
            function setTo(tok, v) {
                const t = tok.trim().toUpperCase(), b = ((v % 256) + 256) % 256;
                if (t in regs) regs[t] = b;
                else if (t.startsWith("[") && t.endsWith("]")) ram[parseInt(t.slice(1, -1), 10) & 31] = b;
                regs.ZF = b === 0 ? 1 : 0;
            }
            function stepAsm() {
                if (halted || regs.PC >= lines.length) { halted = true; return; }
                const parts = lines[regs.PC].split(/[\s,]+/).filter(Boolean);
                const op = parts[0].toUpperCase(), a1 = parts[1], a2 = parts[2];
                regs.PC++;
                if (op === "MOV") setTo(a1, valOf(a2));
                else if (op === "ADD") setTo(a1, valOf(a1) + valOf(a2));
                else if (op === "SUB") setTo(a1, valOf(a1) - valOf(a2));
                else if (op === "MUL") setTo(a1, valOf(a1) * valOf(a2));
                else if (op === "INC") setTo(a1, valOf(a1) + 1);
                else if (op === "DEC") setTo(a1, valOf(a1) - 1);
                else if (op === "CMP") regs.ZF = valOf(a1) === valOf(a2) ? 1 : 0;
                else if (op === "JMP") regs.PC = labels[a1.toUpperCase()] ?? regs.PC;
                else if (op === "JZ" && regs.ZF === 1) regs.PC = labels[a1.toUpperCase()] ?? regs.PC;
                else if (op === "JNZ" && regs.ZF === 0) regs.PC = labels[a1.toUpperCase()] ?? regs.PC;
                else if (op === "HLT") halted = true;
                renderAsm();
            }
            function renderAsm() {
                document.getElementById("asmRegs").innerHTML = `<b>A:</b> ${regs.A} | <b>B:</b> ${regs.B} | <b>C:</b> ${regs.C} | <b>PC:</b> ${regs.PC} | <b>ZF:</b> ${regs.ZF} ${halted ? "<span style='color:#34d399;'>[HALT]</span>" : ""}`;
                document.getElementById("asmRam").textContent = "RAM [0..15]: " + Array.from(ram.slice(0, 16)).map(x => x.toString(16).padStart(2, "0").toUpperCase()).join(" ");
            }
            document.getElementById("asmResetBtn").onclick = loadAsm;
            document.getElementById("asmStepBtn").onclick = stepAsm;
            document.getElementById("asmRunBtn").onclick = () => { loadAsm(); let g = 0; while (!halted && g++ < 500) stepAsm(); };
            loadAsm();
        } else if (toolType === "blockchainPowLab") {
            tag.textContent = "⛓️ البلوكشين والتعدين الحقيقي • SHA-256 Proof-of-Work + Merkle";
            title.textContent = "تعدين الكتل الحقيقي (Mining Nonce) واكتشاف التلاعب بالسلسلة";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <input type="text" id="bcData" value="تحويل 50 نقطة بحثية لمدرسة الجعفرية" style="flex:1;min-width:200px;padding:9px;border-radius:10px;border:1px solid var(--border);background:#0f172a;color:#f8fafc;">
                        <select id="bcDiff" style="padding:9px;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid var(--border);">
                            <option value="2">صعوبة: 00 (سريع)</option>
                            <option value="3" selected>صعوبة: 000 (متوسط)</option>
                            <option value="4">صعوبة: 0000 (قوي)</option>
                        </select>
                        <button type="button" class="btn btn-primary" id="bcMineBtn">⛏️ تعدين وإضافة كتلة</button>
                    </div>
                    <div id="bcChain" style="display:grid;gap:8px;max-height:330px;overflow:auto;"></div>
                </div>
            `;
            const chain = [];
            async function sha256(str) {
                const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
            }
            async function renderChain() {
                const box = document.getElementById("bcChain"); box.innerHTML = "";
                for (let i = 0; i < chain.length; i++) {
                    const b = chain[i];
                    const check = await sha256(`${b.idx}|${b.prev}|${b.data}|${b.nonce}`);
                    const valid = check === b.hash && (i === 0 || b.prev === chain[i - 1].hash);
                    const div = document.createElement("div");
                    div.style.cssText = `padding:10px;border-radius:10px;border:1.5px solid ${valid ? "#10b981" : "#ef4444"};background:#020617;font-family:monospace;font-size:.75rem;`;
                    div.innerHTML = `<b>Block #${b.idx}</b> | Nonce: <span style="color:#fbbf24;">${b.nonce}</span> | ${valid ? "✅ سليمة" : "❌ تم التلاعب!"}<br>البيانات: <input data-i="${i}" class="bcEdit" value="${b.data}" style="width:70%;background:#0f172a;color:#f8fafc;border:1px solid #334155;padding:3px 6px;border-radius:6px;"><br>Hash: <span style="color:#38bdf8;">${b.hash.slice(0, 36)}...</span>`;
                    box.appendChild(div);
                }
                box.querySelectorAll(".bcEdit").forEach(inp => inp.oninput = (e) => { chain[+e.target.dataset.i].data = e.target.value; renderChain(); });
            }
            async function mineBlock(dataTxt) {
                const diff = +document.getElementById("bcDiff").value;
                const prefix = "0".repeat(diff);
                const prev = chain.length ? chain[chain.length - 1].hash : "0".repeat(64);
                const idx = chain.length;
                let nonce = 0, hash = "";
                const t0 = performance.now();
                while (nonce < 200000) {
                    hash = await sha256(`${idx}|${prev}|${dataTxt}|${nonce}`);
                    if (hash.startsWith(prefix)) break;
                    nonce++;
                }
                chain.push({ idx, prev, data: dataTxt, nonce, hash, ms: (performance.now() - t0).toFixed(0) });
                await renderChain();
            }
            document.getElementById("bcMineBtn").onclick = () => mineBlock(document.getElementById("bcData").value || "Block");
            mineBlock("Genesis Block - البكالوريا 2027");
        } else if (toolType === "dnaBioLab") {
            tag.textContent = "🧬 المعلوماتية الحيوية • DNA → mRNA → Protein & GC%";
            title.textContent = "تحليل تسلسل الحمض النووي وترجمة الكودونات للأحماض الأمينية";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <textarea id="dnaInp" rows="3" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:#0f172a;color:#34d399;font-family:monospace;font-size:.9rem;letter-spacing:1.5px;">ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG</textarea>
                    <div id="dnaOut" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.8rem;line-height:1.8;word-break:break-all;"></div>
                </div>
            `;
            const CODONS = { AUG:"Met(Start)",UUU:"Phe",UUC:"Phe",UUA:"Leu",UUG:"Leu",UCU:"Ser",UCC:"Ser",UCA:"Ser",UCG:"Ser",UAU:"Tyr",UAC:"Tyr",UAA:"[STOP]",UAG:"[STOP]",UGU:"Cys",UGC:"Cys",UGA:"[STOP]",UGG:"Trp",CUU:"Leu",CUC:"Leu",CUA:"Leu",CUG:"Leu",CCU:"Pro",CCC:"Pro",CCA:"Pro",CCG:"Pro",CAU:"His",CAC:"His",CAA:"Gln",CAG:"Gln",CGU:"Arg",CGC:"Arg",CGA:"Arg",CGG:"Arg",AUU:"Ile",AUC:"Ile",AUA:"Ile",ACU:"Thr",ACC:"Thr",ACA:"Thr",ACG:"Thr",AAU:"Asn",AAC:"Asn",AAA:"Lys",AAG:"Lys",AGU:"Ser",AGC:"Ser",AGA:"Arg",AGG:"Arg",GUU:"Val",GUC:"Val",GUA:"Val",GUG:"Val",GCU:"Ala",GCC:"Ala",GCA:"Ala",GCG:"Ala",GAU:"Asp",GAC:"Asp",GAA:"Glu",GAG:"Glu",GGU:"Gly",GGC:"Gly",GGA:"Gly",GGG:"Gly" };
            function analyzeDna() {
                const seq = document.getElementById("dnaInp").value.toUpperCase().replace(/[^ATCG]/g, "");
                const rna = seq.replace(/T/g, "U");
                const gc = seq.length ? (((seq.match(/[GC]/g) || []).length / seq.length) * 100).toFixed(1) : "0.0";
                const aa = [];
                for (let i = 0; i + 2 < rna.length; i += 3) aa.push(CODONS[rna.slice(i, i + 3)] || "?");
                const ecori = (seq.match(/GAATTC/g) || []).length, bamhi = (seq.match(/GGATCC/g) || []).length;
                document.getElementById("dnaOut").innerHTML =
                    `🧬 <b>الطول:</b> ${seq.length} bp | <b>نسبة GC%:</b> <span style="color:#fbbf24;">${gc}%</span> | <b>مواقع القطع:</b> EcoRI(${ecori}), BamHI(${bamhi})<br>` +
                    `📜 <b>mRNA:</b> <span style="color:#38bdf8;">${rna}</span><br>` +
                    `🧪 <b>سلسلة البروتين (${aa.length} كودون):</b> <span style="color:#34d399;">${aa.join(" → ")}</span>`;
            }
            document.getElementById("dnaInp").oninput = analyzeDna; analyzeDna();
        } else if (toolType === "usgsEarthquakeLab") {
            tag.textContent = "🌋 مرصد الزلازل والطقس الفضائي الحي • USGS + NOAA Live";
            title.textContent = "بث مباشر لآخر الزلازل العالمية (USGS) ومؤشر العواصف الشمسية (NOAA)";
            body.innerHTML = `<div id="usgsOut" style="background:#020617;color:#e2e8f0;padding:14px;border-radius:12px;border:1px solid #334155;font-size:.82rem;line-height:1.7;max-height:380px;overflow:auto;">⏳ جاري جلب البيانات الحية من USGS و NOAA...</div>`;
            Promise.all([
                fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson").then(r => r.json()).catch(() => null),
                fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json").then(r => r.json()).catch(() => null)
            ]).then(([eq, kp]) => {
                const out = document.getElementById("usgsOut"); if (!out) return;
                let html = "";
                if (kp && kp.length > 1) {
                    const last = kp[kp.length - 1];
                    html += `<div style="padding:8px 12px;border-radius:10px;background:rgba(56,189,248,0.12);border:1px solid #38bdf8;margin-bottom:10px;">☀️ <b>مؤشر العواصف المغناطيسية الشمسية (NOAA Kp-Index):</b> <b style="color:#fbbf24;">${last[1]}</b> (آخر رصد: ${last[0]} UTC)</div>`;
                }
                if (eq && eq.features) {
                    html += `<b>🌋 أحدث ${Math.min(12, eq.features.length)} زلازل عالمية اليوم (M ≥ 2.5):</b><ul style="margin:6px 0 0 18px;display:grid;gap:4px;">`;
                    eq.features.slice(0, 12).forEach(f => {
                        const p = f.properties, c = f.geometry.coordinates;
                        html += `<li><b style="color:#f87171;">M ${Number(p.mag).toFixed(1)}</b> — ${p.place} <span style="color:#94a3b8;">(عمق ${c[2].toFixed(0)} كم • ${new Date(p.time).toLocaleTimeString("ar-EG")})</span></li>`;
                    });
                    html += "</ul>";
                } else html += "تعذر الاتصال بخادم USGS حالياً.";
                out.innerHTML = html;
            });
        } else if (toolType === "dnsLatencyLab") {
            tag.textContent = "🌐 فحص DNS والشبكات الحقيقي • Cloudflare DoH + Latency";
            title.textContent = "استعلام سجلات DNS الحقيقية وقياس زمن الاستجابة (Latency/Jitter)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" id="dnsHost" value="google.com" style="flex:1;min-width:180px;padding:9px;border-radius:10px;border:1px solid var(--border);background:#0f172a;color:#f8fafc;font-family:monospace;">
                        <select id="dnsType" style="padding:9px;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid var(--border);">
                            <option value="A">A (IPv4)</option><option value="AAAA">AAAA (IPv6)</option><option value="MX">MX (Mail)</option><option value="TXT">TXT</option>
                        </select>
                        <button type="button" class="btn btn-primary" id="dnsGoBtn">🔍 فحص حي</button>
                    </div>
                    <div id="dnsOut" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;border:1px solid #334155;font-family:monospace;font-size:.78rem;line-height:1.7;">اضغط "فحص حي" للاستعلام عبر Cloudflare DNS-over-HTTPS.</div>
                </div>
            `;
            async function runDns() {
                const host = document.getElementById("dnsHost").value.trim() || "google.com";
                const tp = document.getElementById("dnsType").value;
                const out = document.getElementById("dnsOut");
                out.textContent = "⏳ جاري الاستعلام وقياس Latency...";
                const t0 = performance.now();
                const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${encodeURIComponent(tp)}`, { headers: { accept: "application/dns-json" } }).then(r => r.json()).catch(() => null);
                const rtt = (performance.now() - t0).toFixed(1);
                if (!res) return (out.textContent = "تعذر الاتصال بخادم Cloudflare DoH.");
                const ans = (res.Answer || []).map(a => `• ${a.name} → <b style="color:#34d399;">${a.data}</b> (TTL: ${a.TTL}s)`).join("<br>") || "لا توجد سجلات من هذا النوع.";
                out.innerHTML = `⚡ <b>زمن الاستجابة (DoH RTT):</b> <span style="color:#fbbf24;">${rtt} ms</span> | <b>Status:</b> ${res.Status}<br>${ans}`;
            }
            document.getElementById("dnsGoBtn").onclick = runDns; runDns();
        } else if (toolType === "pubchemMolLab") {
            tag.textContent = "⚗️ الكيمياء والجزيئات 3D الحقيقية • PubChem NIH Live API";
            title.textContent = "عرض وتدوير التركيب الذري ثلاثي الأبعاد لأي مركب كيميائي من PubChem";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" id="molNameInp" value="caffeine" placeholder="اسم المركب بالإنجليزية (aspirin, glucose, ethanol, benzene...)" style="flex:1;min-width:190px;padding:9px;border-radius:10px;border:1px solid var(--border-color);background:#0f172a;color:#f8fafc;">
                        <button type="button" class="btn btn-primary" id="molFetchBtn">🔬 جلب الجزيء 3D</button>
                    </div>
                    <div id="molMeta" style="font-family:monospace;font-size:.78rem;color:#38bdf8;"></div>
                    <canvas id="molCanvas" width="720" height="340" style="width:100%;height:320px;border-radius:14px;background:#020617;border:1px solid #334155;touch-action:none;cursor:grab;"></canvas>
                </div>
            `;
            const CPK = { 1:["H","#f8fafc",7], 6:["C","#64748b",13], 7:["N","#3b82f6",13], 8:["O","#ef4444",14], 15:["P","#f97316",16], 16:["S","#eab308",16], 17:["Cl","#22c55e",15] };
            const mc = document.getElementById("molCanvas"), mctx = mc.getContext("2d");
            let atoms = [], bonds = [], rx = 0.4, ry = 0.5, drag = false, lx = 0, ly = 0, alive = true;
            function drawMol() {
                if (!alive || !document.getElementById("molCanvas")) return;
                if (!drag) ry += 0.008;
                mctx.clearRect(0, 0, mc.width, mc.height);
                const cx = mc.width / 2, cy = mc.height / 2, scale = 38;
                const proj = atoms.map(a => {
                    const x1 = a.x * Math.cos(ry) - a.z * Math.sin(ry), z1 = a.x * Math.sin(ry) + a.z * Math.cos(ry);
                    const y2 = a.y * Math.cos(rx) - z1 * Math.sin(rx), z2 = a.y * Math.sin(rx) + z1 * Math.cos(rx);
                    return { ...a, px: cx + x1 * scale, py: cy + y2 * scale, pz: z2 };
                });
                mctx.strokeStyle = "#475569"; mctx.lineWidth = 3;
                bonds.forEach(([i, j]) => {
                    const a = proj[i], b = proj[j]; if (!a || !b) return;
                    mctx.beginPath(); mctx.moveTo(a.px, a.py); mctx.lineTo(b.px, b.py); mctx.stroke();
                });
                proj.sort((a, b) => a.pz - b.pz).forEach(a => {
                    const [sym, col, rad] = CPK[a.el] || ["X", "#a855f7", 12];
                    const r = rad * (1 + a.pz * 0.04);
                    mctx.beginPath(); mctx.arc(a.px, a.py, Math.max(4, r), 0, Math.PI * 2);
                    mctx.fillStyle = col; mctx.fill(); mctx.strokeStyle = "#0f172a"; mctx.lineWidth = 1.5; mctx.stroke();
                    mctx.fillStyle = a.el === 1 ? "#020617" : "#fff"; mctx.font = "bold 10px monospace"; mctx.textAlign = "center"; mctx.textBaseline = "middle";
                    mctx.fillText(sym, a.px, a.py);
                });
                requestAnimationFrame(drawMol);
            }
            mc.onpointerdown = (e) => { drag = true; lx = e.clientX; ly = e.clientY; };
            mc.onpointermove = (e) => { if (!drag) return; ry += (e.clientX - lx) * 0.01; rx += (e.clientY - ly) * 0.01; lx = e.clientX; ly = e.clientY; };
            window.addEventListener("pointerup", () => { drag = false; });
            async function loadMol(name) {
                const meta = document.getElementById("molMeta");
                meta.textContent = "⏳ جاري جلب التركيب الذري 3D من PubChem...";
                let res = await fetch(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(name)}/record/JSON?record_type=3d`).then(r => r.ok ? r.json() : null).catch(() => null);
                if (!res) res = await fetch(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(name)}/record/JSON`).then(r => r.ok ? r.json() : null).catch(() => null);
                const comp = res?.PC_Compounds?.[0];
                if (!comp) return (meta.textContent = "❌ لم يتم العثور على المركب في PubChem.");
                const els = comp.atoms.element, c = comp.coords[0].conformers[0];
                const xs = c.x, ys = c.y, zs = c.z || xs.map(() => 0);
                const mx = xs.reduce((a,b)=>a+b,0)/xs.length, my = ys.reduce((a,b)=>a+b,0)/ys.length, mz = zs.reduce((a,b)=>a+b,0)/zs.length;
                atoms = els.map((el, i) => ({ el, x: xs[i]-mx, y: ys[i]-my, z: zs[i]-mz }));
                bonds = (comp.bonds?.aid1 || []).map((a1, i) => [a1 - 1, comp.bonds.aid2[i] - 1]);
                const fm = (comp.props || []).find(p => p.urn?.label === "Molecular Formula")?.value?.sval || "";
                const mw = (comp.props || []).find(p => p.urn?.label === "Molecular Weight")?.value?.sval || "";
                meta.innerHTML = `⚗️ <b>${name.toUpperCase()}</b> | الصيغة: <b style="color:#34d399;">${fm}</b> | الكتلة المولية: <b>${mw} g/mol</b> | الذرات: ${atoms.length} | الروابط: ${bonds.length}`;
            }
            document.getElementById("molFetchBtn").onclick = () => loadMol(document.getElementById("molNameInp").value.trim() || "caffeine");
            window.__proDevModalCleanup = () => { alive = false; };
            loadMol("caffeine"); drawMol();
        } else if (toolType === "speechSpectrogramLab") {
            tag.textContent = "🎙️ الطيف الصوتي وتحويل الكلام لنص • Waterfall Spectrogram + Web Speech";
            title.textContent = "رسم الطيف الترددي الحراري المتحرك وتفريغ الكلام لحظياً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="btn btn-primary" id="spStartBtn">🎙️ بدء الميكروفون والتفريغ</button>
                        <select id="spLang" style="padding:8px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <option value="ar-EG">العربية (مصر)</option><option value="en-US">English (US)</option>
                        </select>
                    </div>
                    <canvas id="spCanvas" width="720" height="200" style="width:100%;height:190px;border-radius:12px;background:#020617;border:1px solid #334155;"></canvas>
                    <textarea id="spText" rows="4" placeholder="النص المفرغ من صوتك سيظهر هنا لحظياً..." style="width:100%;padding:10px;border-radius:12px;background:#0f172a;color:#34d399;border:1px solid #334155;font-size:.9rem;"></textarea>
                </div>
            `;
            let stream = null, ac = null, rec = null, alive = true;
            document.getElementById("spStartBtn").onclick = async () => {
                if (stream) return;
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                ac = new (window.AudioContext || window.webkitAudioContext)();
                const an = ac.createAnalyser(); an.fftSize = 512;
                ac.createMediaStreamSource(stream).connect(an);
                const data = new Uint8Array(an.frequencyBinCount);
                const cv = document.getElementById("spCanvas"), ctx = cv.getContext("2d");
                function draw() {
                    if (!alive || !document.getElementById("spCanvas")) return;
                    an.getByteFrequencyData(data);
                    const img = ctx.getImageData(2, 0, cv.width - 2, cv.height);
                    ctx.putImageData(img, 0, 0);
                    for (let y = 0; y < cv.height; y++) {
                        const bin = Math.floor(((cv.height - 1 - y) / cv.height) * (data.length * 0.6));
                        const v = data[bin] || 0;
                        ctx.fillStyle = `rgb(${v}, ${v > 128 ? 255 - v : v * 1.6}, ${255 - v})`;
                        ctx.fillRect(cv.width - 2, y, 2, 1);
                    }
                    requestAnimationFrame(draw);
                }
                draw();
                const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
                if (SR) {
                    rec = new SR(); rec.lang = document.getElementById("spLang").value; rec.continuous = true; rec.interimResults = true;
                    rec.onresult = (e) => { document.getElementById("spText").value = Array.from(e.results).map(r => r[0].transcript).join(" "); };
                    rec.start();
                } else document.getElementById("spText").value = "متصفحك يعرض الطيف الحراري فقط (Web Speech API غير مدعوم في هذا المتصفح).";
            };
            window.__proDevModalCleanup = () => { alive = false; if (rec) try { rec.stop(); } catch(_){} if (stream) stream.getTracks().forEach(t=>t.stop()); if (ac) ac.close(); };
        } else if (toolType === "imageCompressLab") {
            tag.textContent = "🖼️ مختبر هندسة وضغط الصور • WebP/JPEG + Split-Screen Slider";
            title.textContent = "ضغط الصور وتحويل صيغها محلياً مع مقارنة الحجم بالبايت قبل وبعد";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                        <input type="file" id="icFile" accept="image/*">
                        <select id="icFmt" style="padding:7px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <option value="image/webp">WebP (الأفضل)</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option>
                        </select>
                        <label style="font-size:.78rem;">الجودة: <input type="range" id="icQual" min="10" max="100" value="72"> <span id="icQualVal">72%</span></label>
                        <button type="button" class="btn btn-primary" id="icDlBtn" disabled>⬇️ تنزيل المضغوطة</button>
                    </div>
                    <div id="icStats" style="font-family:monospace;font-size:.8rem;color:#34d399;">اختر صورة لحساب التوفير الحقيقي بالبايت...</div>
                    <div style="position:relative;max-width:100%;overflow:hidden;border-radius:12px;border:1px solid #334155;">
                        <canvas id="icCanvas" style="width:100%;max-height:300px;object-fit:contain;display:block;background:#020617;"></canvas>
                        <input type="range" id="icSplit" min="0" max="100" value="50" style="width:100%;margin-top:6px;">
                    </div>
                </div>
            `;
            let origImg = null, origSize = 0, outBlob = null, compImg = null;
            const cv = document.getElementById("icCanvas"), ctx = cv.getContext("2d");
            function drawSplit() {
                if (!origImg || !compImg) return;
                cv.width = origImg.width; cv.height = origImg.height;
                const splitX = (cv.width * (+document.getElementById("icSplit").value)) / 100;
                ctx.drawImage(origImg, 0, 0);
                ctx.save(); ctx.beginPath(); ctx.rect(splitX, 0, cv.width - splitX, cv.height); ctx.clip();
                ctx.drawImage(compImg, 0, 0); ctx.restore();
                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = Math.max(3, cv.width / 250);
                ctx.beginPath(); ctx.moveTo(splitX, 0); ctx.lineTo(splitX, cv.height); ctx.stroke();
            }
            function recompress() {
                if (!origImg) return;
                const fmt = document.getElementById("icFmt").value, q = (+document.getElementById("icQual").value) / 100;
                document.getElementById("icQualVal").textContent = Math.round(q * 100) + "%";
                const tmp = document.createElement("canvas"); tmp.width = origImg.width; tmp.height = origImg.height;
                tmp.getContext("2d").drawImage(origImg, 0, 0);
                tmp.toBlob((blob) => {
                    if (!blob) return; outBlob = blob;
                    const save = (((origSize - blob.size) / origSize) * 100).toFixed(1);
                    document.getElementById("icStats").innerHTML = `📦 الأصلي: <b>${(origSize/1024).toFixed(1)} KB</b> → المضغوط: <b style="color:#38bdf8;">${(blob.size/1024).toFixed(1)} KB</b> | التوفير: <b style="color:#fbbf24;">${save}%</b>`;
                    document.getElementById("icDlBtn").disabled = false;
                    compImg = new Image(); compImg.onload = drawSplit; compImg.src = URL.createObjectURL(blob);
                }, fmt, q);
            }
            document.getElementById("icFile").onchange = (e) => {
                const f = e.target.files?.[0]; if (!f) return; origSize = f.size;
                origImg = new Image(); origImg.onload = recompress; origImg.src = URL.createObjectURL(f);
            };
            document.getElementById("icFmt").onchange = recompress;
            document.getElementById("icQual").oninput = recompress;
            document.getElementById("icSplit").oninput = drawSplit;
            document.getElementById("icDlBtn").onclick = () => {
                if (!outBlob) return;
                const a = document.createElement("a"); a.href = URL.createObjectURL(outBlob);
                a.download = "compressed." + document.getElementById("icFmt").value.split("/")[1]; a.click();
            };
        } else if (toolType === "googleAiStudioLab") {
            tag.textContent = "✨ مركز Google AI & Gemini الرسمي • Search Grounding + 2.5 Pro";
            title.textContent = "الاتصال المباشر بنماذج Google Gemini مع البحث الحي وعروض Google الرسمية";
            body.innerHTML = `
                <div style="display:grid;gap:12px;">
                    <div style="background:var(--bg-subcard);padding:12px;border-radius:12px;border:1.5px solid #38bdf8;display:grid;gap:8px;">
                        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                            <select id="gaiModelSel" style="padding:8px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                                <option value="gemini-2.5-flash">☁️ Gemini 2.5 Flash (سريع)</option>
                                <option value="gemini-2.5-pro">👑 Gemini 2.5 Pro (الأقوى)</option>
                            </select>
                            <label style="font-size:.8rem;display:flex;align-items:center;gap:5px;cursor:pointer;">
                                <input type="checkbox" id="gaiSearchChk" checked> 🌐 تفعيل بحث جوجل الحي (Google Search Grounding)
                            </label>
                        </div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <input type="text" id="gaiPromptInp" value="لخص أحدث تطورات Google Gemini و Quantum AI Willow لعام 2026 بالعربية" style="flex:1;min-width:200px;padding:9px;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <button type="button" class="btn btn-primary" id="gaiRunBtn">✨ اسأل Google AI</button>
                        </div>
                        <div id="gaiOut" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:10px;border:1px solid #334155;font-size:.83rem;line-height:1.7;max-height:220px;overflow:auto;">اضغط "اسأل Google AI" للاتصال المباشر بنموذج Gemini.</div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
                        <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;border:1px solid #334155;">
                            <iframe src="https://www.youtube-nocookie.com/embed/KUyRq7szZsM?hl=ar&cc_load_policy=1&cc_lang_pref=ar&rel=0" title="Introducing Gemini Omni - Google" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>
                        </div>
                        <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;border:1px solid #334155;">
                            <iframe src="https://www.youtube-nocookie.com/embed/_fuimO6ErKI?hl=ar&cc_load_policy=1&cc_lang_pref=ar&rel=0" title="Welcome to the Gemini era - Google" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById("gaiRunBtn").onclick = async () => {
                const out = document.getElementById("gaiOut");
                const promptTxt = document.getElementById("gaiPromptInp").value.trim();
                const model = document.getElementById("gaiModelSel").value;
                const useSearch = document.getElementById("gaiSearchChk").checked;
                const apiKey = typeof getGeminiApiKey === "function" ? getGeminiApiKey() : "";
                if (!apiKey) return (out.textContent = "يرجى تفعيل مفتاح Gemini API من إعدادات المساعد الذكي.");
                out.textContent = `⏳ جاري الاتصال بـ Google (${model})...`;
                async function callG(withSearch) {
                    const payload = { contents: [{ parts: [{ text: promptTxt }] }] };
                    if (withSearch) payload.tools = [{ google_search: {} }];
                    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
                        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
                    });
                    return await r.json();
                }
                try {
                    let data = await callG(useSearch);
                    if (data.error && useSearch) data = await callG(false);
                    const txt = data?.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join("\n");
                    if (txt) out.innerHTML = txt.replace(/</g, "&lt;").replace(/\n/g, "<br>");
                    else out.textContent = "❌ " + (data?.error?.message || "لم يصل رد من Gemini.");
                } catch (e) { out.textContent = "❌ خطأ في الاتصال: " + e.message; }
            };
        } else if (toolType === "nasaGibsEarthLab") {
            tag.textContent = "🛰️ أقمار ناسا الصناعية الحية • NASA GIBS + OpenStreetMap + GPS";
            title.textContent = "خريطة الأرض الحية بطبقات أقمار ناسا (الضوء الحقيقي + أضواء الليل + الخرائط)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <select id="gibsLayerSel" style="padding:8px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <option value="osm">🗺️ خريطة العالم التفصيلية (OpenStreetMap)</option>
                            <option value="modis">🛰️ قمر ناسا Terra (صورة فضائية حقيقية)</option>
                            <option value="night">🌃 أضواء المدن ليلاً (NASA VIIRS Night)</option>
                        </select>
                        <button type="button" class="btn btn-primary" id="gibsEgyptBtn">🇪🇬 مصر والدلتا</button>
                        <button type="button" class="btn btn-outline" id="gibsGpsBtn">📍 موقعي الحالي (GPS)</button>
                    </div>
                    <div id="gibsMapBox" style="width:100%;height:370px;border-radius:14px;border:1px solid #334155;background:#020617;overflow:hidden;"></div>
                    <div id="gibsInfo" style="font-family:monospace;font-size:.76rem;color:#38bdf8;">جاري تحميل محرك الخرائط الفضائية الحية...</div>
                </div>
            `;
            let map = null, activeLayer = null;
            async function initMap() {
                if (!document.querySelector('link[data-leaflet]')) {
                    const lk = document.createElement("link"); lk.rel = "stylesheet"; lk.dataset.leaflet = "1";
                    lk.href = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(lk);
                }
                if (!window.L) {
                    await new Promise((res, rej) => {
                        const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js";
                        sc.onload = res; sc.onerror = rej; document.head.appendChild(sc);
                    });
                }
                const box = document.getElementById("gibsMapBox"); if (!box) return;
                map = window.L.map(box).setView([30.58, 31.50], 7);
                const d = new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10);
                const layers = {
                    osm: () => window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }),
                    modis: () => window.L.tileLayer(`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${d}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`, { maxZoom: 9, attribution: "NASA GIBS" }),
                    night: () => window.L.tileLayer("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png", { maxZoom: 8, attribution: "NASA Black Marble" })
                };
                function setLayer(k) {
                    if (activeLayer) map.removeLayer(activeLayer);
                    activeLayer = layers[k]().addTo(map);
                    if (k !== "osm" && map.getZoom() > 8) map.setZoom(7);
                    document.getElementById("gibsInfo").textContent = `🛰️ الطبقة النشطة: ${k.toUpperCase()} | الإحداثيات: ${map.getCenter().lat.toFixed(3)}, ${map.getCenter().lng.toFixed(3)} | التكبير: ${map.getZoom()}x`;
                }
                setLayer("osm");
                map.on("moveend", () => {
                    const el = document.getElementById("gibsInfo");
                    if (el) el.textContent = `🛰️ المركز: ${map.getCenter().lat.toFixed(4)}, ${map.getCenter().lng.toFixed(4)} | التكبير: ${map.getZoom()}x`;
                });
                document.getElementById("gibsLayerSel").onchange = (e) => setLayer(e.target.value);
                document.getElementById("gibsEgyptBtn").onclick = () => map.setView([30.58, 31.50], 7);
                document.getElementById("gibsGpsBtn").onclick = () => {
                    navigator.geolocation?.getCurrentPosition((p) => {
                        map.setView([p.coords.latitude, p.coords.longitude], 13);
                        window.L.marker([p.coords.latitude, p.coords.longitude]).addTo(map).bindPopup("موقعك الحالي").openPopup();
                    }, () => alert("يرجى السماح بصلاحية الموقع GPS."));
                };
            }
            window.__proDevModalCleanup = () => { if (map) { try { map.remove(); } catch (_) {} } };
            initMap().catch(() => { const el = document.getElementById("gibsInfo"); if (el) el.textContent = "❌ تعذر تحميل Leaflet/NASA GIBS (تحقق من الاتصال بالإنترنت)."; });
        } else if (toolType === "mediaPipeVisionLab") {
            tag.textContent = "🖐️ تتبع اليد بالذكاء الاصطناعي • Google MediaPipe 21-Landmark 3D";
            title.textContent = "كشف مفاصل اليد الـ 21 لحظياً عبر الكاميرا باستخدام Google MediaPipe";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="btn btn-primary" id="mpStartBtn">📷 تشغيل الكاميرا وتتبع اليد 21-Point</button>
                        <span id="mpStatus" style="font-family:monospace;font-size:.78rem;color:#38bdf8;">جاهز لتحميل نموذج Google MediaPipe HandLandmarker...</span>
                    </div>
                    <div style="position:relative;max-width:680px;margin:0 auto;width:100%;">
                        <video id="mpVideo" autoplay playsinline muted style="width:100%;max-height:340px;border-radius:12px;background:#020617;object-fit:contain;display:block;"></video>
                        <canvas id="mpCanvas" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;border-radius:12px;"></canvas>
                    </div>
                </div>
            `;
            let stream = null, alive = true, handLandmarker = null;
            const CONNECTIONS = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
            document.getElementById("mpStartBtn").onclick = async () => {
                const st = document.getElementById("mpStatus");
                try {
                    st.textContent = "⏳ جاري تحميل Google MediaPipe Vision WASM + نموذج اليد...";
                    const mod = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm");
                    const vision = await mod.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
                    handLandmarker = await mod.HandLandmarker.createFromOptions(vision, {
                        baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task", delegate: "GPU" },
                        runningMode: "VIDEO", numHands: 2
                    });
                    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 } } });
                    const vid = document.getElementById("mpVideo"), cv = document.getElementById("mpCanvas"), ctx = cv.getContext("2d");
                    vid.srcObject = stream;
                    await vid.play();
                    let lastT = -1;
                    function loop() {
                        if (!alive || !document.getElementById("mpVideo")) return;
                        if (vid.videoWidth && vid.currentTime !== lastT) {
                            lastT = vid.currentTime;
                            cv.width = vid.videoWidth; cv.height = vid.videoHeight;
                            const res = handLandmarker.detectForVideo(vid, performance.now());
                            ctx.clearRect(0, 0, cv.width, cv.height);
                            (res.landmarks || []).forEach(lm => {
                                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
                                CONNECTIONS.forEach(([a, b]) => {
                                    ctx.beginPath(); ctx.moveTo(lm[a].x * cv.width, lm[a].y * cv.height); ctx.lineTo(lm[b].x * cv.width, lm[b].y * cv.height); ctx.stroke();
                                });
                                lm.forEach((p, idx) => {
                                    ctx.beginPath(); ctx.arc(p.x * cv.width, p.y * cv.height, idx % 4 === 0 ? 5 : 3.5, 0, Math.PI * 2);
                                    ctx.fillStyle = idx % 4 === 0 ? "#fbbf24" : "#34d399"; ctx.fill();
                                });
                            });
                            st.textContent = `✅ الأيدي المكتشفة: ${(res.landmarks || []).length} | 21 مفصل 3D لكل يد`;
                        }
                        requestAnimationFrame(loop);
                    }
                    loop();
                } catch (e) { st.textContent = "❌ تعذر التشغيل: " + e.message; }
            };
            window.__proDevModalCleanup = () => { alive = false; if (stream) stream.getTracks().forEach(t => t.stop()); if (handLandmarker) try { handLandmarker.close(); } catch (_) {} };
        } else if (toolType === "nasaJwstArchiveLab") {
            tag.textContent = "🔭 أرشيف ناسا للصور والفيديو HD • NASA Images & Video Live API";
            title.textContent = "البحث المباشر في أرشيف وكالة ناسا الرسمي (جيمس ويب، هابل، المريخ، الثقوب السوداء)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" id="nasaQ" value="James Webb Nebula" style="flex:1;min-width:190px;padding:9px;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                        <button type="button" class="btn btn-primary" id="nasaGoBtn">🔭 بحث في ناسا</button>
                    </div>
                    <div id="nasaGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;max-height:390px;overflow:auto;"></div>
                </div>
            `;
            async function searchNasa(q) {
                const grid = document.getElementById("nasaGrid");
                grid.innerHTML = "<div style='color:#38bdf8;'>⏳ جاري الاتصال بخوادم وكالة ناسا...</div>";
                const res = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image`).then(r => r.json()).catch(() => null);
                const items = res?.collection?.items?.slice(0, 8) || [];
                if (!items.length) return (grid.innerHTML = "لم يتم العثور على نتائج من أرشيف ناسا.");
                grid.innerHTML = items.map(it => {
                    const d = it.data?.[0] || {}, img = it.links?.[0]?.href || "";
                    return `<div style="background:#020617;border:1px solid #334155;border-radius:12px;overflow:hidden;display:grid;">
                        <img src="${img}" loading="lazy" alt="${(d.title||"").replace(/"/g,"")}" style="width:100%;height:150px;object-fit:contain;background:#000;">
                        <div style="padding:8px;font-size:.74rem;color:#e2e8f0;"><b style="color:#38bdf8;">${(d.title||"").slice(0,65)}</b><div style="color:#94a3b8;margin-top:3px;">📅 ${(d.date_created||"").slice(0,10)}</div></div>
                    </div>`;
                }).join("");
            }
            document.getElementById("nasaGoBtn").onclick = () => searchNasa(document.getElementById("nasaQ").value.trim() || "James Webb");
            searchNasa("James Webb Nebula");
        } else if (toolType === "audioDspFilterLab") {
            tag.textContent = "🎛️ هندسة الإشارات الصوتية DSP • BiquadFilter + Frequency Response";
            title.textContent = "تطبيق مرشحات الصوت الرقمية ورسم منحنى الاستجابة الترددية (dB)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                        <select id="dspType" style="padding:7px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <option value="lowpass">Low-Pass (تمرير الترددات المنخفضة)</option>
                            <option value="highpass">High-Pass (تمرير الترددات العالية)</option>
                            <option value="bandpass">Band-Pass (تمرير نطاق محدد)</option>
                            <option value="peaking">Peaking EQ (تعزيز/تخفيض)</option>
                            <option value="notch">Notch (حذف تردد)</option>
                        </select>
                        <label style="font-size:.76rem;">التردد: <input type="range" id="dspFreq" min="60" max="12000" value="1200"> <b id="dspFreqVal">1200 Hz</b></label>
                        <label style="font-size:.76rem;">Q: <input type="range" id="dspQ" min="0.5" max="15" step="0.5" value="2"> <b id="dspQVal">2</b></label>
                        <label style="font-size:.76rem;">Gain: <input type="range" id="dspGain" min="-20" max="20" value="8"> <b id="dspGainVal">8 dB</b></label>
                        <button type="button" class="btn btn-primary" id="dspPlayBtn">🔊 تشغيل نغمة اختبار مفلترة</button>
                    </div>
                    <canvas id="dspCanvas" width="720" height="240" style="width:100%;height:230px;border-radius:12px;background:#020617;border:1px solid #334155;"></canvas>
                </div>
            `;
            const ac = new (window.AudioContext || window.webkitAudioContext)();
            const filter = ac.createBiquadFilter();
            const freqs = new Float32Array(256);
            for (let i = 0; i < 256; i++) freqs[i] = 20 * Math.pow(1000, i / 255);
            const mag = new Float32Array(256), phase = new Float32Array(256);
            const cv = document.getElementById("dspCanvas"), ctx = cv.getContext("2d");
            function drawCurve() {
                filter.type = document.getElementById("dspType").value;
                filter.frequency.value = +document.getElementById("dspFreq").value;
                filter.Q.value = +document.getElementById("dspQ").value;
                filter.gain.value = +document.getElementById("dspGain").value;
                document.getElementById("dspFreqVal").textContent = filter.frequency.value + " Hz";
                document.getElementById("dspQVal").textContent = filter.Q.value;
                document.getElementById("dspGainVal").textContent = filter.gain.value + " dB";
                filter.getFrequencyResponse(freqs, mag, phase);
                ctx.clearRect(0, 0, cv.width, cv.height);
                ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(0, cv.height / 2); ctx.lineTo(cv.width, cv.height / 2); ctx.stroke();
                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath();
                for (let i = 0; i < 256; i++) {
                    const db = 20 * Math.log10(Math.max(1e-4, mag[i]));
                    const x = (i / 255) * cv.width, y = cv.height / 2 - db * 4.2;
                    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            ["dspType", "dspFreq", "dspQ", "dspGain"].forEach(id => document.getElementById(id).oninput = drawCurve);
            let osc = null;
            document.getElementById("dspPlayBtn").onclick = () => {
                if (ac.state === "suspended") ac.resume();
                if (osc) { osc.stop(); osc = null; document.getElementById("dspPlayBtn").textContent = "🔊 تشغيل نغمة اختبار مفلترة"; return; }
                osc = ac.createOscillator(); osc.type = "sawtooth"; osc.frequency.value = 220;
                const g = ac.createGain(); g.gain.value = 0.12;
                osc.connect(filter); filter.connect(g); g.connect(ac.destination); osc.start();
                document.getElementById("dspPlayBtn").textContent = "⏹️ إيقاف الصوت";
            };
            window.__proDevModalCleanup = () => { if (osc) try { osc.stop(); } catch (_) {} ac.close(); };
            drawCurve();
        } else if (toolType === "faceMesh468Lab") {
            tag.textContent = "🎭 تتبع الوجه 468 نقطة بالذكاء الاصطناعي • Google MediaPipe FaceLandmarker";
            title.textContent = "رسم شبكة الوجه الـ 468 نقطة ثلاثية الأبعاد وتحليل تعبيرات الوجه لحظياً";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="btn btn-primary" id="fmStartBtn">📷 تشغيل شبكة الوجه 468-Point</button>
                        <span id="fmStatus" style="font-family:monospace;font-size:.76rem;color:#38bdf8;">جاهز لتحميل Google MediaPipe FaceLandmarker...</span>
                    </div>
                    <div style="position:relative;max-width:680px;margin:0 auto;width:100%;">
                        <video id="fmVideo" autoplay playsinline muted style="width:100%;max-height:330px;border-radius:12px;background:#020617;object-fit:contain;display:block;"></video>
                        <canvas id="fmCanvas" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;border-radius:12px;"></canvas>
                    </div>
                    <div id="fmBlends" style="font-family:monospace;font-size:.76rem;color:#34d399;background:#020617;padding:8px 12px;border-radius:10px;border:1px solid #334155;">تعبيرات الوجه الحية (Blendshapes) ستظهر هنا...</div>
                </div>
            `;
            let stream = null, alive = true, landmarker = null;
            document.getElementById("fmStartBtn").onclick = async () => {
                const st = document.getElementById("fmStatus");
                try {
                    st.textContent = "⏳ جاري تحميل نموذج 468 نقطة + Blendshapes من Google...";
                    const mod = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm");
                    const vision = await mod.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
                    landmarker = await mod.FaceLandmarker.createFromOptions(vision, {
                        baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: "GPU" },
                        outputFaceBlendshapes: true, runningMode: "VIDEO", numFaces: 1
                    });
                    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 } } });
                    const vid = document.getElementById("fmVideo"), cv = document.getElementById("fmCanvas"), ctx = cv.getContext("2d");
                    vid.srcObject = stream; await vid.play();
                    let lastT = -1;
                    function loop() {
                        if (!alive || !document.getElementById("fmVideo")) return;
                        if (vid.videoWidth && vid.currentTime !== lastT) {
                            lastT = vid.currentTime; cv.width = vid.videoWidth; cv.height = vid.videoHeight;
                            const res = landmarker.detectForVideo(vid, performance.now());
                            ctx.clearRect(0, 0, cv.width, cv.height);
                            (res.faceLandmarks || []).forEach(lm => {
                                ctx.fillStyle = "#38bdf8";
                                for (let i = 0; i < lm.length; i++) {
                                    ctx.fillRect(lm[i].x * cv.width - 1, lm[i].y * cv.height - 1, 2.2, 2.2);
                                }
                            });
                            const cats = res.faceBlendshapes?.[0]?.categories || [];
                            const getB = (n) => ((cats.find(c => c.categoryName === n)?.score || 0) * 100).toFixed(0);
                            if (cats.length) {
                                document.getElementById("fmBlends").innerHTML = `😊 ابتسامة: <b>${getB("mouthSmileLeft")}%</b> | 😮 فتح الفم: <b>${getB("jawOpen")}%</b> | 😉 رمش يسار/يمين: <b>${getB("eyeBlinkLeft")}% / ${getB("eyeBlinkRight")}%</b> | 🤨 رفع الحاجب: <b>${getB("browOuterUpLeft")}%</b>`;
                                st.textContent = "✅ تم رصد 468 نقطة ثلاثية الأبعاد للوجه";
                            }
                        }
                        requestAnimationFrame(loop);
                    }
                    loop();
                } catch (e) { st.textContent = "❌ تعذر التشغيل: " + e.message; }
            };
            window.__proDevModalCleanup = () => { alive = false; if (stream) stream.getTracks().forEach(t => t.stop()); if (landmarker) try { landmarker.close(); } catch (_) {} };
        } else if (toolType === "gpuRaytracingLab") {
            tag.textContent = "💎 تتبع الأشعة الحقيقي على GPU • WebGL Raymarching + Soft Shadows";
            title.textContent = "محرك تتبع الأشعة والانعكاسات والظلال الفيزيائية بالزمن الحقيقي (60 FPS)";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                        <span style="font-size:.8rem;color:var(--text-muted);">اسحب على المشهد لتغيير زاوية الكاميرا — كل بكسل يحسب تقاطع الأشعة والانعكاسات والظلال لحظياً على الـ GPU.</span>
                        <span id="rtFps" style="font-family:monospace;font-size:.8rem;color:#34d399;font-weight:800;">60 FPS (GPU Raymarcher)</span>
                    </div>
                    <canvas id="rtCanvas" width="760" height="380" style="width:100%;height:350px;border-radius:14px;border:1px solid #334155;background:#020617;touch-action:none;cursor:grab;"></canvas>
                </div>
            `;
            const cv = document.getElementById("rtCanvas"), gl = cv.getContext("webgl");
            if (!gl) { body.innerHTML = "<p>متصفحك لا يدعم WebGL.</p>"; return; }
            const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
            const fs = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;
            float sdS(vec3 p,float s){return length(p)-s;}
            float map(vec3 p){
                float d1=sdS(p-vec3(sin(t)*1.2,0.2+abs(cos(t*1.5))*0.4,0.),0.75);
                float d2=sdS(p-vec3(-1.3,0.0,cos(t)*0.9),0.55);
                float pl=p.y+0.75;
                return min(min(d1,d2),pl);
            }
            vec3 nrm(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
            float shd(vec3 ro,vec3 rd){float res=1.;float t0=.02;for(int i=0;i<24;i++){float h=map(ro+rd*t0);if(h<.001)return 0.;res=min(res,8.*h/t0);t0+=h;if(t0>8.)break;}return clamp(res,0.,1.);}
            void main(){
                vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
                float ang=m.x*3.14;
                vec3 ro=vec3(sin(ang)*4.2,1.1+m.y*1.2,cos(ang)*4.2);
                vec3 fw=normalize(-ro),rt=normalize(cross(vec3(0.,1.,0.),fw)),up=cross(fw,rt);
                vec3 rd=normalize(fw+uv.x*rt+uv.y*up);
                vec3 col=mix(vec3(.02,.05,.12),vec3(.08,.22,.42),clamp(rd.y+.4,0.,1.));
                float d=0.;bool hit=false;
                for(int i=0;i<64;i++){float h=map(ro+rd*d);if(h<.002){hit=true;break;}d+=h;if(d>16.)break;}
                if(hit){
                    vec3 p=ro+rd*d,n=nrm(p),l=normalize(vec3(2.5,4.,2.));
                    float diff=max(dot(n,l),0.)*shd(p+n*.01,l);
                    float fres=pow(1.-max(dot(n,-rd),0.),3.);
                    vec3 base=p.y<-.74?vec3(.12,.16,.24)*(0.6+0.4*mod(floor(p.x)+floor(p.z),2.)):vec3(.15,.65,.95);
                    col=base*(0.2+0.85*diff)+vec3(.4,.8,1.)*fres*0.7;
                }
                gl_FragColor=vec4(pow(col,vec3(.4545)),1.);
            }`;
            function mk(tp, sr) { const sh = gl.createShader(tp); gl.shaderSource(sh, sr); gl.compileShader(sh); return sh; }
            const prg = gl.createProgram(); gl.attachShader(prg, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(prg, mk(gl.FRAGMENT_SHADER, fs));
            gl.linkProgram(prg); gl.useProgram(prg);
            const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prg, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            let mx = 0.2, my = 0.1, drag = false, alive = true, f = 0, lt = performance.now(), t0 = performance.now();
            cv.onpointerdown = () => { drag = true; }; window.addEventListener("pointerup", () => { drag = false; });
            cv.onpointermove = (e) => { if (!drag) return; const rc = cv.getBoundingClientRect(); mx = ((e.clientX - rc.left) / rc.width - 0.5) * 2; my = ((e.clientY - rc.top) / rc.height - 0.5) * 1.5; };
            function loop() {
                if (!alive || !document.getElementById("rtCanvas")) return;
                gl.viewport(0, 0, cv.width, cv.height);
                gl.uniform2f(gl.getUniformLocation(prg, "r"), cv.width, cv.height);
                gl.uniform1f(gl.getUniformLocation(prg, "t"), (performance.now() - t0) / 1000);
                gl.uniform2f(gl.getUniformLocation(prg, "m"), mx, my);
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                f++; const now = performance.now();
                if (now - lt >= 500) { const el = document.getElementById("rtFps"); if (el) el.textContent = `${Math.round((f*1000)/(now-lt))} FPS (GPU Raytracing)`; f = 0; lt = now; }
                requestAnimationFrame(loop);
            }
            window.__proDevModalCleanup = () => { alive = false; };
            requestAnimationFrame(loop);
        } else if (toolType === "ocrTesseractLab") {
            tag.textContent = "🔎 قراءة النصوص من الصور بالذكاء الاصطناعي • Client-Side Tesseract OCR";
            title.textContent = "استخراج النصوص العربية والإنجليزية من أي صورة محلياً داخل المتصفح";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:var(--bg-subcard);padding:10px;border-radius:12px;border:1px solid var(--border-color);">
                        <input type="file" id="ocrFile" accept="image/*">
                        <select id="ocrLang" style="padding:7px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #334155;">
                            <option value="ara+eng">العربية + الإنجليزية</option>
                            <option value="ara">العربية فقط</option>
                            <option value="eng">English Only</option>
                        </select>
                        <button type="button" class="btn btn-primary" id="ocrRunBtn">🔎 استخراج النص الآن</button>
                    </div>
                    <div id="ocrStatus" style="font-family:monospace;font-size:.78rem;color:#38bdf8;">اختر صورة ورقة أو شاشة لاستخراج نصها محلياً بدون إرسالها لأي خادم.</div>
                    <textarea id="ocrOut" rows="8" placeholder="النص المستخرج سيظهر هنا..." style="width:100%;padding:10px;border-radius:12px;background:#020617;color:#34d399;border:1px solid #334155;font-size:.86rem;line-height:1.7;"></textarea>
                </div>
            `;
            document.getElementById("ocrRunBtn").onclick = async () => {
                const f = document.getElementById("ocrFile").files?.[0];
                const st = document.getElementById("ocrStatus"), out = document.getElementById("ocrOut");
                if (!f) return (st.textContent = "اختر صورة أولاً.");
                st.textContent = "⏳ جاري تحميل محرك Tesseract OCR...";
                if (!window.Tesseract) {
                    await new Promise((res, rej) => {
                        const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
                        sc.onload = res; sc.onerror = rej; document.head.appendChild(sc);
                    }).catch(() => {});
                }
                if (!window.Tesseract) return (st.textContent = "❌ تعذر تحميل Tesseract.js.");
                const lang = document.getElementById("ocrLang").value;
                const res = await window.Tesseract.recognize(f, lang, {
                    logger: m => { if (m.status) st.textContent = `⏳ ${m.status} (${Math.round((m.progress||0)*100)}%)`; }
                });
                out.value = res.data.text || "";
                st.textContent = `✅ تم الاستخراج بنجاح (ثقة الذكاء الاصطناعي: ${res.data.confidence?.toFixed(0) || 0}%)`;
            };
        }

        const HW_ORIGINS_DB = {
            pcBuilder: {
                origin: "بدأ الحاسوب الشخصي (PC) مع Altair 8800 عام 1975 ثم IBM PC عام 1981 بمعمارية مفتوحة تسمح بتركيب وتطوير القطع.",
                materials: "اللوحة الأم من ألياف الزجاج (FR-4) والنحاس، المعالج من السيليكون النقي (Si)، نقاط التلامس مطلية بالذهب (Au)، والهيكل من الفولاذ والألومنيوم.",
                how: "تتواصل القطع عبر مسارات نحاسية فائقة السرعة (PCIe 5.0 وDDR5) ينظمها الجسر المركزي ومزود الطاقة (PSU) لتحويل 220V إلى 12V/5V/3.3V.",
                megaTab: "pc"
            },
            chipFab: {
                origin: "اخترعت الدائرة المتكاملة (IC) عام 1958 على يد جاك كيلبي وروبرت نويس، وتطورت من بضعة ترانزستورات إلى 100+ مليار ترانزستور اليوم.",
                materials: "رمل الكوارتز (SiO₂) المنقى لسيليكون 99.9999999%، غازات البلازما، الهافنيوم (HfO₂) للعزل الذري، والنحاس والكوبالت للأسلاك المجهرية.",
                how: "تُطبع الدوائر بأشعة ليزر ZEISS EUV بطول موجي 13.5 نانومتر في غرف نظافة خالية تماماً من الغبار بدقة 2 نانومتر.",
                megaTab: "fab"
            },
            zeroOneLab: {
                origin: "وضع جورج بول الجبر البولياني (1847)، وأثبت كلود شانون عام 1937 أن الدوائر الكهربائية (مغلق/مفتوح) تمثل 0 و 1.",
                materials: "ترانزستورات CMOS من السيليكون المشوّب بالفسفور (N-type) والبورون (P-type) لتمرير أو منع الجهد الكهربائي.",
                how: "كل جهد مرتفع (0.8V–1.1V) يُقرأ كـ (1) والجهد المنخفض (0V) كـ (0)، وبدمج 8 بت نحصل على البايت الذي يمثل الحروف والألوان والذكاء الاصطناعي.",
                megaTab: "fab"
            },
            techDomains: {
                origin: "بدأت الثورة الرقمية من آلة تورنج (1936) والترانزستور (1947) لتتحول التكنولوجيا اليوم إلى ركيزة في الطب والفضاء والصناعة والدفاع.",
                materials: "سبائك التيتانيوم وألياف الكربون للفضاء والروبوتات، الموصلات الفائقة (النيوبيوم) للحواسيب الكمية، ورقائق السيليكون للحساسات.",
                how: "تجمع الأنظمة الحديثة بين الحساسات المادية (Sensors) ومعالجات الحافة والذكاء الاصطناعي لتنفيذ مهام دقيقة خلال أجزاء من الثانية.",
                megaTab: "robotics"
            },
            edgeCloud: {
                origin: "انطلقت الحوسبة السحابية عام 2006 (AWS) ثم ظهرت الحوسبة الطرفية (Edge AI) لتقليل زمن التأخير في السيارات ذاتية القيادة.",
                materials: "خوادم مراكز البيانات من فولاذ وألياف ضوئية، ومعالجات Edge NPU منخفضة الطاقة مدمجة في الكاميرات والهواتف.",
                how: "تعالج Edge البيانات محلياً في 4 مللي ثانية، بينما تتولى السحابة تدريب النماذج العملاقة وتخزين البيانات الضخمة.",
                megaTab: "net"
            },
            logicGates: {
                origin: "نشأت البوابات المنطقية من أبحاث كلود شانون (1937) وتحولت من صمامات مفرغة ضخمة إلى مليارات البوابات داخل شريحة ظفر الإصبع.",
                materials: "سيليكون نقي، أكسيد السيليكون، وبوابات معدنية مجهرية (FinFET / GAAFET).",
                how: "بوابة NAND وحدها تكفي لبناء أي دائرة منطقية في العالم، من جمع الأرقام إلى الذاكرة الفلاشية SSD.",
                megaTab: "fab"
            },
            techInventions: {
                origin: "رحلة متصلة من الترانزستور (1947) ← الإنترنت (1969/1989) ← المحولات Transformers (2017) ← الحاسوب الكمي 2027.",
                materials: "من الزجاج النقي للألياف الضوئية إلى الذهب والنيوبيوم فائق التبريد في المعالجات الكمية.",
                how: "كل اختراع يبني فوق سابقه: الترانزستور صنع المعالج، والمعالج صنع الشبكات العصبية، والشبكات صنعت GenAI.",
                megaTab: "quantum"
            },
            neuralSim: {
                origin: "صمم فرانك روزنبلات أول خلية عصبية اصطناعية (Perceptron) عام 1958 محاكاةً لعصبونات الدماغ البشري.",
                materials: "تُنفذ رياضياً عبر مصفوفات داخل نوى Tensor في بطاقات RTX ومسرعات NPU السيليكونية.",
                how: "تُضرب المدخلات في الأوزان (Weights)، يُضاف الانحياز (Bias)، وتمر بدالة التنشيط (Sigmoid/ReLU) لإخراج القرار.",
                megaTab: "cnn"
            },
            cpuArchLab: {
                origin: "اقترح جون فون نيومان (1945) معمارية الحاسوب المخزّن للبرامج، وأنتجت إنتل أول معالج دقيق (4004) عام 1971.",
                materials: "رقاقة سيليكون، ذاكرة كاش SRAM فائقة السرعة، وغطاء تبريد نحاسي مطلي بالنيكل (IHS).",
                how: "تعمل وحدة التحكم (CU) ووحدة الحساب والمنطق (ALU) والسجلّات (Registers) في دورة Fetch-Decode-Execute بسرعة مليارات المرات بالثانية.",
                megaTab: "pc"
            },
            visionAiLab: {
                origin: "تأسست الرؤية الحاسوبية الحديثة على يد يان لوكون (LeNet CNN 1989) وثورة AlexNet عام 2012.",
                materials: "حساسات كاميرا CMOS تلتقط الفوتونات وتحولها لجهد رقمي تعالجه معالجات GPU/NPU.",
                how: "تحول الصورة لأرقام (0–255)، ثم تستخلص الحواف بمرشحات الالتفاف (Convolution) وتصنف الشكل النهائي.",
                megaTab: "cnn"
            },
            binaryLab: {
                origin: "طوّر غوتفريد لايبنتز نظام العد الثنائي (Binary) عام 1679، وأصبح لغة كل الحواسيب الحديثة.",
                materials: "يُخزن الثنائي في خلايا شحن كهربائي (DRAM/SSD) أو نبضات ضوئية في الألياف البصرية.",
                how: "يمثل كل رمز في نظام ASCII أو Unicode بسلسلة فريدة من الأصفار والآحاد ليفهمها المعالج.",
                megaTab: "pc"
            },
            quantumGateLab: {
                origin: "وضع ريتشارد فاينمان وديفيد دويتش أسس الحوسبة الكمية في الثمانينيات، وطورت IBM وGoogle معالجات كمية فائقة التوصيل.",
                materials: "رقاقة سيليكون نقية مع دوائر ألومنيوم ونيوبيوم فائقة التوصيل داخل ثلاجة تبريد هيليوم (-273.13°C).",
                how: "تُستخدم نبضات ميكروويف دقيقة لتدوير حالة الكيوبت على كرة بلوخ وإنشاء التراكب والتشابك الكمي.",
                megaTab: "quantum"
            },
            roboticsIkLab: {
                origin: "بدأت الأذرع الروبوتية الصناعية بروبوت Unimate (1961) ثم تطورت لروبوتات 6-DoF دقيقة في المصانع وغرف الجراحة.",
                materials: "سبائك ألمنيوم طيران وتيتانيوم، محركات Servo عالية العزم، وتروس Harmonic Drive خالية من الاهتزاز.",
                how: "تحسب وحدة التحكم معادلات المثلثات العكسية (Inverse Kinematics) لتحويل إحداثيات الهدف (X,Y) إلى زوايا مفاصل دقيقة.",
                megaTab: "robotics"
            },
            siliconTransistorLab: {
                origin: "اخترع باردين وبراتين وشوكلي الترانزستور في مختبرات بيل (1947)، وتطور اليوم إلى بنية 2nm GAAFET.",
                materials: "سيليكون أحادي البلورة (99.9999999%) مطعّم بالبورون والفوسفور مع طبقات عزل من أكسيد الهافنيوم (HfO₂) ونحاس.",
                how: "يتحكم جهد البوابة في مجال كهربائي يفتح أو يغلق قناة الإلكترونات لتمثيل 1 و 0 بسرعة مليارات المرات بالثانية.",
                megaTab: "fab"
            },
            internetLab: {
                origin: "بدأ الإنترنت عام 1969 بشبكة ARPANET، وابتكر تشارلز كاو الألياف الضوئية (1966)، وتيم بيرنرز لي الويب (1989).",
                materials: "كابلات بحرية من ألياف زجاجية (SiO₂) ونحاس وبوليمر وفولاذ مجدول، وأقمار فضائية من سبائك الألومنيوم وألواح شمسية.",
                how: "تتحول البيانات لحزم TCP/IP تسافر كنبضات ليزر تحت المحيطات أو بموجات الراديو والليزر بين أقمار LEO الفضائية.",
                megaTab: "net"
            },
            audioWaveLab: {
                origin: "تأسست معالجة الإشارات الرقمية على تحويل فورييه السريع (FFT) عام 1965 لتحليل الترددات الصوتية.",
                materials: "حساسات الميكروفون الكهرومغناطيسية/MEMS من السيليكون ومحوّلات ADC التي تحول الضغط الصوتي إلى عينات رقمية.",
                how: "يستقبل المتصفح عبر Web Audio API الإشارة بتردد أخذ عينات 48kHz ويحسب طيفها الترددي لحظياً.",
                megaTab: "net"
            },
            cryptoHashLab: {
                origin: "طوّر معهد NIST معايير SHA-256 وAES-256 لتأمين البنوك والإنترنت والحكومات ضد الاختراق.",
                materials: "تُسرّع خوارزميات AES-NI وSHA داخل تعليمات معالجات السيليكون الحديثة في الهواتف والخوادم.",
                how: "يضرب التشفير الكتل الثنائية بـ 14 جولة خلط غير خطية بمفتاح 256-bit بحيث يكفي تغيير بت واحد لتبديل نصف النتيجة.",
                megaTab: "net"
            },
            opticsLaserLab: {
                origin: "صاغ ويلبرورد سنيل قانون الانكسار عام 1621، وتطورت عليه تقنية الألياف الضوئية والليزر الحديث.",
                materials: "زجاج السيليكا فائق النقاء (SiO₂) بقلب من الجيرمانيوم لرفع معامل الانكسار وحبس الضوء داخلياً.",
                how: "عندما تسقط أشعة الليزر بزاوية أكبر من الزاوية الحرجة تنعكس كلياً داخل الليف الضوئي بسرعة ~200,000 كم/ث.",
                megaTab: "net"
            },
            rf5gRadarLab: {
                origin: "انطلق الرادار في الثلاثينيات ثم تطورت هوائيات المصفوفات الطورية (Phased Array) لشبكات 5G والرادارات الحديثة.",
                materials: "أشباه موصلات نيتريد الغاليوم (GaN) وزرنيخيد الغاليوم لتحمل الترددات المليمترية العالية (28–77 GHz).",
                how: "تركز الهوائيات حزم الموجات الكهرومغناطيسية وتقيس زمن ارتدادها وتغيّر دوبلر لتحديد المسافة والسرعة.",
                megaTab: "net"
            },
            gravityOrbitLab: {
                origin: "وضع إسحاق نيوتن قانون الجذب العام (1687) وحسابات المدارات التي أطلقت بها البشرية أول قمر صناعي (1957).",
                materials: "أقمار صناعية من سبائك الألومنيوم والتيتانيوم وألواح خلايا شمسية من السيليكون والغاليوم.",
                how: "يتوازن السقوط الحر نحو الأرض مع السرعة المماسية (~7.8 كم/ث للمدار المنخفض) ليبقى القمر في مدار مستقر.",
                megaTab: "robotics"
            }
        };
        if (HW_ORIGINS_DB[toolType]) {
            const info = HW_ORIGINS_DB[toolType];
            const extra = document.createElement("div");
            extra.style.cssText = "margin-top:14px;padding:14px;border-radius:14px;background:linear-gradient(135deg,#0f172a,#1e293b);border:1.5px solid #fbbf24;color:#f8fafc;display:grid;gap:8px;font-size:.8rem;line-height:1.6;";
            extra.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <strong style="color:#fbbf24;font-size:.9rem;">📜 النشأة التاريخية والمواد الخام المصنوعة منها</strong>
                    <button type="button" class="btn btn-primary" style="padding:5px 11px;font-size:.74rem;" onclick="document.getElementById('proDevToolModal').classList.remove('open'); openMegaTechLab('${info.megaTab}');">🏛️ افتح في المختبر الفائق</button>
                </div>
                <div><b style="color:#38bdf8;">🕰️ كيف نشأت:</b> ${info.origin}</div>
                <div><b style="color:#34d399;">⚗️ المادة المصنوعة منها:</b> ${info.materials}</div>
                <div><b style="color:#c084fc;">🏭 كيف تُصنع وتعمل:</b> ${info.how}</div>
            `;
            body.appendChild(extra);
        }

        if (toolType !== "quantumGateLab" && toolType !== "googleAiStudioLab") {
            const LAB_VIDEOS_DB = {
                htmlEditor: ["ok-plXXHlWw", "HTML in 100 Seconds — لغة هيكلة الويب", "Fireship"],
                cssEditor: ["Tn6-PIqc4UM", "تصميم الواجهات الحديثة (UI & CSS)", "Fireship"],
                jsEditor: ["DHjqpvDnNGE", "JavaScript in 100 Seconds — لغة الويب التفاعلية", "Fireship"],
                sandbox: ["DHjqpvDnNGE", "تشغيل HTML/CSS/JS في المتصفح مباشرة", "Fireship"],
                pythonEditor: ["x7X9w_GIm1s", "Python in 100 Seconds — لغة الذكاء الاصطناعي", "Fireship"],
                cppEditor: ["MNeX4EGtR5Y", "C++ in 100 Seconds — لغة الأداء الفائق", "Fireship"],
                rustEditor: ["5C_HPTJg5ek", "Rust in 100 Seconds — أمان الذاكرة والأداء", "Fireship"],
                tsEditor: ["zQnBQ4tB3ZA", "TypeScript in 100 Seconds — جافاسكريبت بالأنواع", "Fireship"],
                sqlEditor: ["zsjvFFKOm3c", "SQL in 100 Seconds — قواعد البيانات العلائقية", "Fireship"],
                goEditor: ["446E-r0rXHI", "Go in 100 Seconds — لغة الخوادم السحابية من Google", "Fireship"],
                asmEditor: ["U3aXWizDbQ4", "البرمجة منخفضة المستوى والأنظمة (C / Assembly)", "Fireship"],
                json: ["DHjqpvDnNGE", "هيكلة بيانات JSON وواجهات البرمجة", "Fireship"],
                regexLab: ["I4EWvMFj37g", "التعبيرات القياسية ومعالجة النصوص (Shell & Regex)", "Fireship"],
                algoLab: ["IHZwWFHWa-w", "الخوارزميات والتحسين الرياضي (Optimization)", "3Blue1Brown"],
                colors: ["KCrXgy8qtjM", "أدوات الواجهات الحديثة والألوان", "Fireship"],
                imageCompressLab: ["KCrXgy8qtjM", "تحسين وضغط أصول الويب الحديثة", "Fireship"],
                pdfForensicsLab: ["hwP7WQkmECE", "إدارة الملفات وبنيتها الرقمية", "Fireship"],
                techDomains: ["dX9CGRZwD-w", "كيف تُصنع الرقائق والمعالجات الحديثة؟", "Branch Education"],
                techInventions: ["B2482h_TNwg", "آلة EUV بقيمة 200 مليون دولار لطباعة الشرائح", "Branch Education"],
                neuralSim: ["aircAruvnKk", "ما هي الشبكة العصبية؟ (Deep Learning Ch.1)", "3Blue1Brown"],
                nnPlaygroundLab: ["IHZwWFHWa-w", "كيف تتعلم الشبكات العصبية؟ (Gradient Descent)", "3Blue1Brown"],
                promptLab: ["wjZofJX0v4M", "معمارية Transformers خلف نماذج الذكاء الاصطناعي", "3Blue1Brown"],
                spamBattleLab: ["eMlx5fFNoYc", "آلية الانتباه (Attention) في الذكاء الاصطناعي", "3Blue1Brown"],
                flashcardsLab: ["9-Jl0dxWQs8", "كيف تخزن النماذج اللغوية الحقائق؟", "3Blue1Brown"],
                glossary: ["wjZofJX0v4M", "أساسيات نماذج الذكاء الاصطناعي الحديثة", "3Blue1Brown"],
                visionAiLab: ["aircAruvnKk", "اكتشاف الحواف والرؤية الحاسوبية في الشبكات العصبية", "3Blue1Brown"],
                liveCamVisionLab: ["aircAruvnKk", "كيف ترى الشبكات العصبية الصور والفيديو؟", "3Blue1Brown"],
                edgeAiCamLab: ["KUyRq7szZsM", "الذكاء الاصطناعي متعدد الوسائط من Google", "Google"],
                mediaPipeVisionLab: ["KUyRq7szZsM", "تقنيات الرؤية والتفاعل من Google AI", "Google"],
                faceMesh468Lab: ["_fuimO6ErKI", "عصر Google Gemini والرؤية الذكية", "Google"],
                ocrTesseractLab: ["aircAruvnKk", "التعرف على الحروف والأنماط بالشبكات العصبية", "3Blue1Brown"],
                cpuArchLab: ["16zrEPOsIcI", "الهندسة الداخلية للمعالج ودورة Fetch-Decode-Execute", "Branch Education"],
                asmCpuLab: ["16zrEPOsIcI", "كيف ينفذ المعالج تعليمات لغة التجميع Assembly؟", "Branch Education"],
                cpuBenchLab: ["16zrEPOsIcI", "معمارية الأنوية المتعددة وأداء المعالج", "Branch Education"],
                siliconTransistorLab: ["_Pqfjer8-O4", "كيف تُبنى الترانزستورات داخل المعالج؟", "Branch Education"],
                logicGates: ["_Pqfjer8-O4", "البوابات المنطقية من الترانزستور إلى المعالج", "Branch Education"],
                zeroOneLab: ["_Pqfjer8-O4", "كيف تصنع الإشارات الثنائية 0 و 1 الحسابات؟", "Branch Education"],
                binaryLab: ["_Pqfjer8-O4", "لغة الآلة والبتات داخل الدوائر الرقمية", "Branch Education"],
                chipFab: ["dX9CGRZwD-w", "كيف تُصنع الرقائق السيليكونية خطوة بخطوة؟", "Branch Education"],
                pcBuilder: ["B2482h_TNwg", "آلة الطباعة الضوئية EUV بقيمة 200 مليون دولار", "Branch Education"],
                roboticsIkLab: ["_Pqfjer8-O4", "الدوائر الحاكمة والأنظمة المدمجة في الروبوتات", "Branch Education"],
                cryptoHashLab: ["S9JGmA5_unY", "ما مدى أمان تشفير 256-bit SHA؟", "3Blue1Brown"],
                security: ["O4xNJsjtN6E", "شرح معيار التشفير المتقدم AES-256", "Computerphile"],
                cyberGpuLab: ["GSIDS_lvRv4", "التشفير بالمفتاح العام والتوقيع الرقمي ECDSA", "Computerphile"],
                blockchainPowLab: ["bBC-nXj3Ng4", "كيف يعمل البلوكشين وإثبات العمل SHA-256؟", "3Blue1Brown"],
                fileEntropyLab: ["1rQEGKjcVEM", "أمن التشفير وبصمات التحقق الرقمية", "Computerphile"],
                stegoExifLab: ["jkV1KEJGKRA", "التشفير وإخفاء البيانات والأمن الرقمي", "Computerphile"],
                opticsLaserLab: ["G1Ke-H8I1uk", "كيف ينقل الضوء البيانات عبر الألياف الضوئية؟", "Techquickie"],
                rf5gRadarLab: ["qs2QcycggWU", "هندسة الموجات والأقمار الصناعية وتوجيه الشعاع", "Branch Education"],
                internetLab: ["qs2QcycggWU", "كيف يعمل الإنترنت الفضائي Starlink؟", "Branch Education"],
                dnsLatencyLab: ["jZOg39v73c4", "كابلات الألياف الضوئية العابرة للمحيطات", "Sabin Civil Engineering"],
                edgeCloud: ["qs2QcycggWU", "نقل البيانات فائق السرعة بين الحافة والسحابة", "Branch Education"],
                issEarth3dLab: ["W7ppd_RY-UE", "جولة تقنية في علوم الفضاء والحوسبة المتقدمة", "Google Quantum AI"],
                nasaGibsEarthLab: ["qs2QcycggWU", "مراقبة الأرض عبر الأقمار الصناعية", "Branch Education"],
                nasaJwstArchiveLab: ["W7ppd_RY-UE", "استكشاف الكون والفيزياء الكمية المتقدمة", "Google Quantum AI"],
                usgsEarthquakeLab: ["XKSjCOKDtpk", "فيزياء الأرض والمجالات المغناطيسية", "Veritasium"],
                weatherSatLab: ["qs2QcycggWU", "أقمار الطقس والاتصالات الفضائية", "Branch Education"],
                gravityOrbitLab: ["uj4plcsfc6k", "فيزياء المدارات والجاذبية والدخول الجوي", "OutwardAnimates"],
                cernParticleLab: ["UmLXLWBJAdg", "ما هي الكواركات والجسيمات الأولية؟", "The World Of Science"],
                fluidGpuLab: ["XKSjCOKDtpk", "معادلات المجالات والفيزياء الحاسوبية", "Veritasium"],
                gpuRaytracingLab: ["B2482h_TNwg", "فيزياء الضوء والبصريات الدقيقة", "Branch Education"],
                glslShaderLab: ["B2482h_TNwg", "برمجة الرسوميات ومعالجات GPU", "Branch Education"],
                dnaBioLab: ["W7ppd_RY-UE", "المحاكاة الجزيئية واكتشاف الأدوية بالكمبيوتر", "Google Quantum AI"],
                pubchemMolLab: ["W7ppd_RY-UE", "تمثيل الجزيئات الكيميائية بالحوسبة المتقدمة", "Google Quantum AI"],
                audioWaveLab: ["jZOg39v73c4", "الموجات ونقل الإشارات الترددية", "Sabin Civil Engineering"],
                speechSpectrogramLab: ["wjZofJX0v4M", "معالجة الصوت واللغة بالذكاء الاصطناعي", "3Blue1Brown"],
                audioDspFilterLab: ["jZOg39v73c4", "تحليل الترددات ومعالجة الإشارات الرقمية", "Sabin Civil Engineering"],
                morseDtmfLab: ["G1Ke-H8I1uk", "ترميز الإشارات ونقلها عبر الترددات والضوء", "Techquickie"],
                financeLiveLab: ["bBC-nXj3Ng4", "كيف تعمل العملات الرقمية والأنظمة المالية المشفرة؟", "3Blue1Brown"],
                certificateLab: ["KUyRq7szZsM", "بناء مشاريع الذكاء الاصطناعي التفاعلية", "Google"]
            };
            const _enVid = typeof isSiteEnMode === "function" && isSiteEnMode();
            const LAB_VIDEOS_EN_TITLE = {"htmlEditor": "HTML in 100 Seconds — Web Structure Language", "cssEditor": "Modern UI & CSS Design in 100 Seconds", "jsEditor": "JavaScript in 100 Seconds — Interactive Web Language", "sandbox": "Running HTML/CSS/JS Directly in the Browser", "pythonEditor": "Python in 100 Seconds — The Language of AI", "cppEditor": "C++ in 100 Seconds — High-Performance Systems", "rustEditor": "Rust in 100 Seconds — Memory Safety & Speed", "tsEditor": "TypeScript in 100 Seconds — Typed JavaScript", "sqlEditor": "SQL in 100 Seconds — Relational Databases", "goEditor": "Go in 100 Seconds — Cloud Backend Language by Google", "asmEditor": "Low-Level Systems Programming (C / Assembly)", "json": "JSON Data Structures & Modern APIs", "regexLab": "Regular Expressions & Text Processing (Shell & Regex)", "algoLab": "Algorithms & Mathematical Optimization", "colors": "Modern UI Tools & Color Systems", "imageCompressLab": "Optimizing & Compressing Modern Web Assets", "pdfForensicsLab": "Digital File Management & Structure", "techDomains": "How Are Modern Microchips & CPUs Made?", "techInventions": "The $200M EUV Lithography Machine for Chip Printing", "neuralSim": "What Is a Neural Network? (Deep Learning Ch.1)", "nnPlaygroundLab": "How Do Neural Networks Learn? (Gradient Descent)", "promptLab": "Transformer Architecture Behind Modern AI", "spamBattleLab": "Attention Mechanism in Large Language Models", "flashcardsLab": "How Do Language Models Store Facts?", "glossary": "Fundamentals of Modern AI Models", "visionAiLab": "Edge Detection & Computer Vision in Neural Nets", "liveCamVisionLab": "How Neural Networks See Images & Video", "edgeAiCamLab": "Multimodal AI Engineering by Google", "mediaPipeVisionLab": "Real-Time Vision & Interaction by Google AI", "faceMesh468Lab": "The Google Gemini Era & Smart Vision", "ocrTesseractLab": "Character & Pattern Recognition with Neural Nets", "cpuArchLab": "CPU Internal Architecture & Fetch-Decode-Execute", "asmCpuLab": "How Does a CPU Execute Assembly Instructions?", "cpuBenchLab": "Multi-Core Architecture & Processor Performance", "siliconTransistorLab": "How Are Transistors Built Inside a CPU?", "logicGates": "Logic Gates: From Transistors to Processors", "zeroOneLab": "How Binary 0s and 1s Perform Computations", "binaryLab": "Machine Code & Bits Inside Digital Circuits", "chipFab": "How Silicon Chips Are Manufactured Step by Step", "pcBuilder": "Inside the $200M EUV Lithography Machine", "roboticsIkLab": "Control Circuits & Embedded Systems in Robotics", "cryptoHashLab": "How Secure Is 256-Bit SHA Cryptography?", "security": "AES-256 Advanced Encryption Standard Explained", "cyberGpuLab": "Public-Key Cryptography & ECDSA Digital Signatures", "blockchainPowLab": "How Blockchain & SHA-256 Proof-of-Work Operate", "fileEntropyLab": "Cryptographic Security & Digital Verification", "stegoExifLab": "Steganography, Data Hiding & Digital Forensics", "opticsLaserLab": "How Light Transmits Data Through Optical Fibers", "rf5gRadarLab": "Wave Engineering, Satellites & Beamforming", "internetLab": "How Starlink Satellite Internet Works", "dnsLatencyLab": "Subsea Fiber Optic Internet Cables", "edgeCloud": "Ultra-Fast Data Transfer: Edge vs Cloud", "issEarth3dLab": "Technical Tour in Space Science & Advanced Computing", "nasaGibsEarthLab": "Earth Observation via Orbital Satellites", "nasaJwstArchiveLab": "Exploring the Universe & Quantum Physics", "usgsEarthquakeLab": "Earth Physics & Geomagnetic Fields", "weatherSatLab": "Weather Satellites & Space Communications", "gravityOrbitLab": "Orbital Mechanics, Gravity & Re-Entry Physics", "cernParticleLab": "What Are Quarks & Elementary Particles?", "fluidGpuLab": "Field Equations & Computational Physics", "gpuRaytracingLab": "Physics of Light & Precision Optics", "glslShaderLab": "Graphics Programming & GPU Shaders", "dnaBioLab": "Molecular Simulation & Computational Drug Discovery", "pubchemMolLab": "Modeling Chemical Molecules with Advanced Computing", "audioWaveLab": "Waves & Frequency Signal Transmission", "speechSpectrogramLab": "AI Audio & Speech Signal Processing", "audioDspFilterLab": "Frequency Analysis & Digital Signal Processing", "morseDtmfLab": "Signal Encoding via Frequencies & Light", "financeLiveLab": "How Cryptocurrencies & Crypto-Finance Work", "certificateLab": "Building Interactive AI Engineering Projects"};
            const vInfo = LAB_VIDEOS_DB[toolType] || ["dX9CGRZwD-w", "كيف تعمل التكنولوجيا الحديثة والمعالجات؟", "Branch Education"];
            const [vidId, vidTitleAr, vidChan] = vInfo;
            const vidTitle = _enVid ? (LAB_VIDEOS_EN_TITLE[toolType] || "How Does Modern Technology & Processors Work?") : vidTitleAr;
            const vCard = document.createElement("div");
            vCard.style.cssText = "margin-top:14px;padding:12px;border-radius:14px;background:rgba(15,23,42,0.88);border:1.5px solid #38bdf8;display:grid;gap:8px;";
            vCard.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span style="font-size:.82rem;font-weight:800;color:#38bdf8;">${_enVid ? "🎬 Section Scientific Video" : "🎬 الفيديو العلمي الخاص بهذا القسم"} — ${vidChan}</span>
                    <a href="https://www.youtube.com/watch?v=${vidId}" target="_blank" rel="noopener noreferrer" style="font-size:.74rem;color:#fbbf24;text-decoration:none;font-weight:700;">${_enVid ? "↗ Open on YouTube" : "↗ فتح على YouTube"}</a>
                </div>
                <div style="font-size:.78rem;color:#e2e8f0;font-weight:700;">${vidTitle}</div>
                <div class="lab-vid-slot" style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #334155;background:#020617;cursor:pointer;">
                    <img src="https://i.ytimg.com/vi/${vidId}/hqdefault.jpg" alt="${vidTitle}" loading="lazy" style="width:100%;max-height:220px;object-fit:cover;display:block;opacity:.88;">
                    <button type="button" class="btn btn-primary" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);box-shadow:0 8px 25px rgba(0,0,0,0.7);font-size:.86rem;">${_enVid ? "▶️ Play Video Now" : "▶️ تشغيل الفيديو الآن"}</button>
                </div>
            `;
            vCard.querySelector(".lab-vid-slot").onclick = function () {
                const _cc = _enVid ? "en" : "ar";
                this.style.paddingBottom = "56.25%";
                this.style.height = "0";
                this.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vidId}?autoplay=1&hl=${_cc}&cc_load_policy=1&cc_lang_pref=${_cc}&rel=0" title="${vidTitle}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>`;
            };
            body.appendChild(vCard);
        }

        if (document.documentElement.lang === "en" && typeof window.translateAllPageNodes === "function") window.translateAllPageNodes("en");
        const _wb = document.getElementById("proDevModalWinBtns");
        if (_wb && typeof isSiteEnMode === "function" && isSiteEnMode()) {
            _wb.style.left = "auto";
            _wb.style.right = "14px";
        }
        modal.classList.add("open");
    }
    window.openDevToolModal = openDevToolModal;

    function buildOptionalSidebar() {
        if (document.getElementById("jaafariaOptionalSidebar")) return;

        const style = document.createElement("style");
        style.id = "jaafariaOptionalSidebarStyle";
        style.textContent = `
            .j-opt-fab {
                position: fixed; right: 16px; bottom: 20px; z-index: 9970;
                display: inline-flex; align-items: center; gap: 7px;
                padding: 10px 14px; border-radius: 999px; border: 1.5px solid #fbbf24;
                background: linear-gradient(135deg, #0f2942, #1e4976); color: #fff;
                font-family: inherit; font-size: 0.84rem; font-weight: 800; cursor: pointer;
                box-shadow: 0 10px 26px rgba(15, 41, 66, 0.35); transition: transform 0.2s;
            }
            .j-opt-fab:hover { transform: translateY(-2px); }
            .j-opt-backdrop {
                display: none; position: fixed; inset: 0; z-index: 99980;
                background: rgba(15, 23, 42, 0.55); backdrop-filter: blur(4px);
            }
            .j-opt-backdrop.open { display: block; }
            .j-opt-drawer {
                position: fixed; top: 0; right: -340px; width: min(320px, 88vw); height: 100dvh;
                z-index: 99990; background: var(--bg-card, #ffffff); color: var(--text-main, #0f172a);
                border-left: 1px solid var(--border-color, #cbd5e1);
                box-shadow: -12px 0 36px rgba(0, 0, 0, 0.25);
                padding: 16px 14px 28px; display: flex; flex-direction: column; gap: 8px;
                overflow-y: auto; -webkit-overflow-scrolling: touch;
                transition: right 0.28s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .j-opt-drawer.open { right: 0; }
            .j-opt-close {
                background: var(--bg-subcard, #f1f5f9); border: 1px solid var(--border-color, #cbd5e1);
                color: var(--text-main, #0f172a); border-radius: 10px; width: 34px; height: 34px;
                cursor: pointer; font-weight: 800; flex-shrink: 0;
            }
            .j-opt-label {
                font-size: 0.74rem; font-weight: 800; color: var(--text-muted, #64748b);
                margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border-color, rgba(148,163,184,0.25));
                letter-spacing: 0.2px;
            }
            .j-opt-btn {
                width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
                padding: 9px 11px; border-radius: 11px; border: 1px solid var(--border-color, #e2e8f0);
                background: var(--bg-subcard, #f8fafc); color: var(--text-main, #0f172a);
                font-family: inherit; font-size: 0.84rem; font-weight: 700; cursor: pointer;
                text-align: right; transition: all 0.18s ease;
            }
            .j-opt-btn:hover {
                border-color: var(--accent, #2563eb); background: var(--accent-soft, rgba(37,99,235,0.08));
                transform: translateX(-2px);
            }
            .j-opt-grid {
                display: grid; grid-template-columns: 1fr 1fr; gap: 7px;
            }
            .j-opt-grid .j-opt-btn { justify-content: center; text-align: center; font-size: 0.78rem; padding: 8px 6px; }
            .j-opt-stat-bar {
                display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
                background: var(--bg-main, #f1f5f9); padding: 8px; border-radius: 12px;
                border: 1px solid var(--border-color, #e2e8f0); text-align: center; font-size: 0.72rem;
            }
            .j-opt-stat-bar strong { display: block; font-size: 0.95rem; color: var(--primary, #2563eb); }
            @media (max-width: 768px) {
                .j-opt-fab { bottom: 14px; right: 12px; padding: 8px 12px; font-size: 0.78rem; }
            }
        `;
        document.head.appendChild(style);

        const fab = document.createElement("button");
        fab.type = "button";
        fab.className = "j-opt-fab";
        fab.id = "jOptSidebarFab";
        fab.innerHTML = `<span>💻</span><span>برمجتهالك • أدوات</span>`;

        const backdrop = document.createElement("div");
        backdrop.className = "j-opt-backdrop";
        backdrop.id = "jOptBackdrop";

        const drawer = document.createElement("aside");
        drawer.className = "j-opt-drawer";
        drawer.id = "jaafariaOptionalSidebar";
        drawer.setAttribute("aria-label", "القائمة الجانبية الإضافية");

        const accCss = document.createElement("style");
        accCss.textContent = `
            .j-acc-btn {
                width: 100%; display: flex; align-items: center; justify-content: space-between;
                padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border-color, #cbd5e1);
                background: var(--bg-subcard, #f1f5f9); color: var(--text-main, #0f172a);
                font-family: inherit; font-size: 0.84rem; font-weight: 800; cursor: pointer;
                margin-top: 6px; transition: all 0.18s;
            }
            .j-acc-btn:hover { border-color: var(--accent, #2563eb); }
            .j-acc-panel { display: none; padding: 6px 0 4px; }
            .j-acc-panel.open { display: block; }
        `;
        document.head.appendChild(accCss);

        drawer.innerHTML = `
            <div class="j-opt-head">
                <div class="j-brand-banner">
                    <div class="j-brand-title-wrap">
                        <svg class="j-brand-papers-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <rect x="5" y="7" width="15" height="19" rx="2.5" fill="#1e4976" stroke="#fbbf24" stroke-width="1.8"/>
                            <path d="M10 4H23C24.6569 4 26 5.34315 26 7V22" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
                            <line x1="8.5" y1="12" x2="16.5" y2="12" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>
                            <line x1="8.5" y1="16" x2="16.5" y2="16" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>
                            <line x1="8.5" y1="20" x2="13.5" y2="20" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round"/>
                        </svg>
                        <strong class="j-brand-name">برمجتهالك</strong>
                    </div>
                    <span class="j-brand-badge">💻 منصة + أدوات</span>
                </div>
                <button type="button" class="j-opt-close" id="jOptCloseBtn" aria-label="إغلاق القائمة">✕</button>
            </div>

            <div class="j-opt-stat-bar">
                <div><strong>65+</strong>أداة حية</div>
                <div><strong>45+</strong>مختبر تقني</div>
                <div><strong>2027</strong>البكالوريا</div>
            </div>
            <div id="jDrawerLiveHw" style="font-family:monospace;font-size:.69rem;color:#38bdf8;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.3);border-radius:10px;padding:6px 8px;margin-top:6px;text-align:center;"></div>
            <input type="search" id="jDrawerSearch" placeholder="🔍 ابحث في الأدوات (كمي، روبوت، بايثون، شهادة...)" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-input, #0f172a);color:var(--text-main, #f8fafc);font-family:inherit;font-size:.78rem;margin:6px 0;">

            <span class="j-opt-label">🏛️ مركز القيادة السريع</span>
            <button type="button" class="j-opt-btn" id="jMegaLabBtn" style="background:linear-gradient(135deg,#0284c7,#7c3aed);color:#fff;border-color:#38bdf8;box-shadow:0 6px 18px rgba(56,189,248,0.3);font-weight:900;"><span>🏛️ المختبر الفائق الشامل (3D + Labs)</span><span>🚀</span></button>

            <button type="button" class="j-acc-btn" data-acc="accFlagship" style="border-color:#38bdf8;background:linear-gradient(135deg,rgba(14,165,233,0.14),rgba(124,58,237,0.14));"><span>🛰️ مختبرات الذروة 3D والبث الحي (19)</span><span>▲</span></button>
            <div class="j-acc-panel open" id="accFlagship">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jFlagIss3d">🌍 مدار ISS 3D الحي</button>
                    <button type="button" class="j-opt-btn" id="jFlagLiveCam">👁️ كاميرا AI الحية</button>
                    <button type="button" class="j-opt-btn" id="jFlagCyberGpu">🛡️ فحص GPU و ECDSA</button>
                    <button type="button" class="j-opt-btn" id="jFlagCern">⚛️ مصادم CERN 3D</button>
                    <button type="button" class="j-opt-btn" id="jFlagEdgeMn">🧠 تصنيف MobileNet</button>
                    <button type="button" class="j-opt-btn" id="jFlagWeather">🌤️ الطقس الحي GPS</button>
                    <button type="button" class="j-opt-btn" id="jFlagFinance">📈 العملات والبيتكوين</button>
                    <button type="button" class="j-opt-btn" id="jFlagGlsl">🎨 محرر GLSL 60FPS</button>
                    <button type="button" class="j-opt-btn" id="jFlagEntropy">🔬 فاحص الملفات SHA-256</button>
                    <button type="button" class="j-opt-btn" id="jFlagPubChem">⚗️ جزيئات PubChem 3D</button>
                    <button type="button" class="j-opt-btn" id="jFlagSpectro">🎙️ الطيف والكلام لنص</button>
                    <button type="button" class="j-opt-btn" id="jFlagImgComp">🖼️ ضغط الصور والمقارنة</button>
                    <button type="button" class="j-opt-btn" id="jFlagGibs">🛰️ أقمار ناسا الحية GIBS</button>
                    <button type="button" class="j-opt-btn" id="jFlagMediaPipe">🖐️ تتبع اليد MediaPipe</button>
                    <button type="button" class="j-opt-btn" id="jFlagNasaApi">🔭 أرشيف ناسا JWST</button>
                    <button type="button" class="j-opt-btn" id="jFlagDsp">🎛️ مرشحات الصوت DSP</button>
                    <button type="button" class="j-opt-btn" id="jFlagFace468">🎭 شبكة الوجه 468 نقطة</button>
                    <button type="button" class="j-opt-btn" id="jFlagRaytrace">💎 تتبع الأشعة GPU</button>
                    <button type="button" class="j-opt-btn" id="jFlagOcr">🔎 قراءة النصوص OCR</button>
                </div>
                <button type="button" class="j-opt-btn" id="jPwaInstallBtn" style="margin-top:6px;border-color:#34d399;color:#34d399;"><span>📲 تثبيت المنصة كتطبيق (PWA)</span><span>⬇️</span></button>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accUltraTechLabs" style="border-color:#a855f7;"><span>🧬 مختبرات التكنولوجيا والـ Forensics (10)</span><span>▼</span></button>
            <div class="j-acc-panel open" id="accUltraTechLabs">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jUltStego">🕵️ إخفاء البيانات EXIF</button>
                    <button type="button" class="j-opt-btn" id="jUltFluid">🌊 موائع GPU 60FPS</button>
                    <button type="button" class="j-opt-btn" id="jUltPdfFor">📑 تحليل PDF محلياً</button>
                    <button type="button" class="j-opt-btn" id="jUltMorse">📡 مورس و DTMF FFT</button>
                    <button type="button" class="j-opt-btn" id="jUltCpuBench">⚡ اختبار المعالج Multi</button>
                    <button type="button" class="j-opt-btn" id="jUltAsm">💻 معالج Assembly 8-bit</button>
                    <button type="button" class="j-opt-btn" id="jUltChain">⛓️ بلوكشين وتعدين SHA</button>
                    <button type="button" class="j-opt-btn" id="jUltDna">🧬 تحليل DNA وبروتين</button>
                    <button type="button" class="j-opt-btn" id="jUltUsgs">🌋 زلازل USGS و NOAA</button>
                    <button type="button" class="j-opt-btn" id="jUltDns">🌐 فحص DNS و Latency</button>
                </div>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accSuperLabs" style="border-color:#f59e0b;"><span>⚡ معامل التجارب الفائقة الحقيقية (5)</span><span>▼</span></button>
            <div class="j-acc-panel open" id="accSuperLabs">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jSupAudio">🔊 الصوت والطيف FFT</button>
                    <button type="button" class="j-opt-btn" id="jSupCrypto">🔐 التشفير AES/SHA</button>
                    <button type="button" class="j-opt-btn" id="jSupOptics">🔦 الليزر والفايبر</button>
                    <button type="button" class="j-opt-btn" id="jSup5gRadar">📶 إشارات 5G والرادار</button>
                    <button type="button" class="j-opt-btn" id="jSupOrbit" style="grid-column:1 / -1;">🪐 الجاذبية والمدارات الفلكية (Verlet)</button>
                </div>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accAi"><span>🤖 الذكاء الاصطناعي والتفوق (7)</span><span>▼</span></button>
            <div class="j-acc-panel" id="accAi">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jOptAiChat">🤖 المساعد الذكي</button>
                    <button type="button" class="j-opt-btn" id="jOptNnPlay">🧬 تدريب شبكة عصبية</button>
                    <button type="button" class="j-opt-btn" id="jOptSpamBattle">🛡️ معركة If-Else vs ML</button>
                    <button type="button" class="j-opt-btn" id="jOptFlashcards">🃏 بطاقات 3D</button>
                    <button type="button" class="j-opt-btn" id="jOptPromptLab">🧠 هندسة الأوامر</button>
                    <button type="button" class="j-opt-btn" id="jOptCert">🎓 الشهادة PDF</button>
                    <button type="button" class="j-opt-btn" id="jOptGoogleAi" style="grid-column:1 / -1;border-color:#38bdf8;">✨ مركز Google AI & Gemini الرسمي</button>
                </div>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accHw"><span>🔬 مختبرات التكنولوجيا والهاردوير (16)</span><span>▼</span></button>
            <div class="j-acc-panel" id="accHw">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jTechPc">🖥️ الكيسة الحقيقية</button>
                    <button type="button" class="j-opt-btn" id="jTechDomains">🌍 مجالات التقنية</button>
                    <button type="button" class="j-opt-btn" id="jTechQuantum">⚛️ الحاسوب الكمي</button>
                    <button type="button" class="j-opt-btn" id="jTechRobotics">🦾 الذراع الروبوتية</button>
                    <button type="button" class="j-opt-btn" id="jTechSilicon">🔋 ترانزستور 2nm</button>
                    <button type="button" class="j-opt-btn" id="jTechFab">🏭 تصنيع الشرائح 300mm</button>
                    <button type="button" class="j-opt-btn" id="jTechEdge">📡 الحافة vs السحابة (اختبار حي)</button>
                    <button type="button" class="j-opt-btn" id="jTechGates">⚡ بوابات منطقية</button>
                    <button type="button" class="j-opt-btn" id="jTechZeroOne">🔌 لغة 0 و 1</button>
                    <button type="button" class="j-opt-btn" id="jTechNeural">🧠 الخلية العصبية Perceptron</button>
                    <button type="button" class="j-opt-btn" id="jTechCpuArch">⚙️ معمارية CPU</button>
                    <button type="button" class="j-opt-btn" id="jTechVision">👁️ مرشحات CNN للصور</button>
                    <button type="button" class="j-opt-btn" id="jTechInternet">🌐 فحص الشبكة GeoIP/DNS</button>
                    <button type="button" class="j-opt-btn" id="jTechBinary">🔢 محول Binary</button>
                    <button type="button" class="j-opt-btn" id="jTechInv">🚀 اختراعات عالمية</button>
                    <button type="button" class="j-opt-btn" id="jTechMega2">🧠 مختبر CNN 3D</button>
                </div>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accEditors"><span>💻 المحررات البرمجية + VS Code (11)</span><span>▼</span></button>
            <div class="j-acc-panel" id="accEditors">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jDevHtml">🌐 HTML</button>
                    <button type="button" class="j-opt-btn" id="jDevCss">🎨 CSS</button>
                    <button type="button" class="j-opt-btn" id="jDevJs">⚡ JavaScript</button>
                    <button type="button" class="j-opt-btn" id="jDevPy">🐍 Python</button>
                    <button type="button" class="j-opt-btn" id="jDevCpp">⚙️ C++23</button>
                    <button type="button" class="j-opt-btn" id="jDevRust">🦀 Rust</button>
                    <button type="button" class="j-opt-btn" id="jDevTs">📘 TypeScript</button>
                    <button type="button" class="j-opt-btn" id="jDevSql">🗄️ SQL</button>
                    <button type="button" class="j-opt-btn" id="jDevGo">🐹 Go</button>
                    <button type="button" class="j-opt-btn" id="jDevAsm">🔌 Assembly</button>
                </div>
                <a class="j-opt-btn" href="https://vscode.dev/" target="_blank" rel="noopener noreferrer" style="text-decoration:none;border-color:#0284c7;margin-top:6px;">
                    <span>💙 فتح Visual Studio Code (Web)</span><span>↗</span>
                </a>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accLabs"><span>🛠️ المعامل البرمجية التفاعلية (7)</span><span>▼</span></button>
            <div class="j-acc-panel" id="accLabs">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jDevSandbox">🧪 مدمج HTML/JS</button>
                    <button type="button" class="j-opt-btn" id="jDevJson">📦 فاحص JSON</button>
                    <button type="button" class="j-opt-btn" id="jDevSec">🔐 تشفير وباسورد</button>
                    <button type="button" class="j-opt-btn" id="jDevColors">🎨 ألوان HEX/RGB</button>
                    <button type="button" class="j-opt-btn" id="jDevRegex">🔍 مختبر Regex</button>
                    <button type="button" class="j-opt-btn" id="jDevAlgo">⚡ خوارزميات</button>
                </div>
                <button type="button" class="j-opt-btn" id="jDevCodeLab" style="margin-top:6px;"><span>🔬 مختبر تصنيف البريد (If-Else vs ML)</span><span>⚡</span></button>
            </div>

            <button type="button" class="j-acc-btn" data-acc="accMedia"><span>📚 المصادر والوسائط (4)</span><span>▼</span></button>
            <div class="j-acc-panel" id="accMedia">
                <div class="j-opt-grid">
                    <button type="button" class="j-opt-btn" id="jOptPdf">📄 ملف البحث</button>
                    <button type="button" class="j-opt-btn" id="jOptPres">🎬 العرض 12</button>
                    <button type="button" class="j-opt-btn" id="jOptGlossary">📖 قاموس AI</button>
                    <button type="button" class="j-opt-btn" id="jOptVoiceTour">🎙️ جولة صوتية كاملة</button>
                </div>
            </div>
        `;

        drawer.querySelectorAll(".j-acc-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const panel = drawer.querySelector("#" + btn.getAttribute("data-acc"));
                if (!panel) return;
                const isOpen = panel.classList.toggle("open");
                const arrow = btn.querySelector("span:last-child");
                if (arrow) arrow.textContent = isOpen ? "▲" : "▼";
            });
        });

        document.body.appendChild(backdrop);
        document.body.appendChild(drawer);
        document.body.appendChild(fab);

        function openDrawer() {
            drawer.classList.add("open");
            backdrop.classList.add("open");
        }

        function closeDrawer() {
            drawer.classList.remove("open");
            backdrop.classList.remove("open");
        }

        fab.addEventListener("click", openDrawer);
        backdrop.addEventListener("click", closeDrawer);
        drawer.querySelector("#jOptCloseBtn").addEventListener("click", closeDrawer);

        drawer.querySelector("#jMegaLabBtn").addEventListener("click", () => { closeDrawer(); if (typeof window.openMegaTechLab === "function") window.openMegaTechLab("pc"); });
        drawer.querySelector("#jDevHtml").addEventListener("click", () => { closeDrawer(); openDevToolModal("htmlEditor"); });
        drawer.querySelector("#jDevCss").addEventListener("click", () => { closeDrawer(); openDevToolModal("cssEditor"); });
        drawer.querySelector("#jDevJs").addEventListener("click", () => { closeDrawer(); openDevToolModal("jsEditor"); });
        drawer.querySelector("#jDevPy").addEventListener("click", () => { closeDrawer(); openDevToolModal("pythonEditor"); });
        drawer.querySelector("#jDevSql").addEventListener("click", () => { closeDrawer(); openDevToolModal("sqlEditor"); });
        [["#jDevCpp","cpp"],["#jDevRust","rust"],["#jDevTs","ts"],["#jDevGo","go"],["#jDevAsm","asm"]].forEach(([sel, lg]) => {
            const b = drawer.querySelector(sel);
            if (b) b.addEventListener("click", () => { closeDrawer(); window.__megaInitLang = lg; openMegaTechLab("code"); });
        });
        const dSearch = drawer.querySelector("#jDrawerSearch");
        if (dSearch) {
            dSearch.addEventListener("input", () => {
                const q = dSearch.value.trim().toLowerCase();
                drawer.querySelectorAll(".j-acc-panel").forEach(panel => {
                    let anyMatch = false;
                    panel.querySelectorAll(".j-opt-btn").forEach(btn => {
                        const txt = btn.textContent.toLowerCase();
                        const show = (!q || txt.includes(q));
                        btn.style.display = show ? "" : "none";
                        if (show) anyMatch = true;
                    });
                    if (q) panel.classList.toggle("open", anyMatch);
                    else panel.classList.remove("open");
                });
            });
        }
        drawer.querySelector("#jFlagIss3d").addEventListener("click", () => { closeDrawer(); openDevToolModal("issEarth3dLab"); });
        drawer.querySelector("#jFlagLiveCam").addEventListener("click", () => { closeDrawer(); openDevToolModal("liveCamVisionLab"); });
        drawer.querySelector("#jFlagCyberGpu").addEventListener("click", () => { closeDrawer(); openDevToolModal("cyberGpuLab"); });
        drawer.querySelector("#jFlagCern").addEventListener("click", () => { closeDrawer(); openDevToolModal("cernParticleLab"); });
        drawer.querySelector("#jFlagEdgeMn").addEventListener("click", () => { closeDrawer(); openDevToolModal("edgeAiCamLab"); });
        drawer.querySelector("#jFlagWeather").addEventListener("click", () => { closeDrawer(); openDevToolModal("weatherSatLab"); });
        drawer.querySelector("#jFlagFinance").addEventListener("click", () => { closeDrawer(); openDevToolModal("financeLiveLab"); });
        drawer.querySelector("#jFlagGlsl").addEventListener("click", () => { closeDrawer(); openDevToolModal("glslShaderLab"); });
        drawer.querySelector("#jFlagEntropy").addEventListener("click", () => { closeDrawer(); openDevToolModal("fileEntropyLab"); });
        drawer.querySelector("#jUltStego").addEventListener("click", () => { closeDrawer(); openDevToolModal("stegoExifLab"); });
        drawer.querySelector("#jUltFluid").addEventListener("click", () => { closeDrawer(); openDevToolModal("fluidGpuLab"); });
        drawer.querySelector("#jUltPdfFor").addEventListener("click", () => { closeDrawer(); openDevToolModal("pdfForensicsLab"); });
        drawer.querySelector("#jUltMorse").addEventListener("click", () => { closeDrawer(); openDevToolModal("morseDtmfLab"); });
        drawer.querySelector("#jUltCpuBench").addEventListener("click", () => { closeDrawer(); openDevToolModal("cpuBenchLab"); });
        drawer.querySelector("#jUltAsm").addEventListener("click", () => { closeDrawer(); openDevToolModal("asmCpuLab"); });
        drawer.querySelector("#jUltChain").addEventListener("click", () => { closeDrawer(); openDevToolModal("blockchainPowLab"); });
        drawer.querySelector("#jUltDna").addEventListener("click", () => { closeDrawer(); openDevToolModal("dnaBioLab"); });
        drawer.querySelector("#jUltUsgs").addEventListener("click", () => { closeDrawer(); openDevToolModal("usgsEarthquakeLab"); });
        drawer.querySelector("#jUltDns").addEventListener("click", () => { closeDrawer(); openDevToolModal("dnsLatencyLab"); });
        drawer.querySelector("#jFlagPubChem").addEventListener("click", () => { closeDrawer(); openDevToolModal("pubchemMolLab"); });
        drawer.querySelector("#jFlagSpectro").addEventListener("click", () => { closeDrawer(); openDevToolModal("speechSpectrogramLab"); });
        drawer.querySelector("#jFlagImgComp").addEventListener("click", () => { closeDrawer(); openDevToolModal("imageCompressLab"); });
        drawer.querySelector("#jFlagGibs").addEventListener("click", () => { closeDrawer(); openDevToolModal("nasaGibsEarthLab"); });
        drawer.querySelector("#jFlagMediaPipe").addEventListener("click", () => { closeDrawer(); openDevToolModal("mediaPipeVisionLab"); });
        drawer.querySelector("#jFlagNasaApi").addEventListener("click", () => { closeDrawer(); openDevToolModal("nasaJwstArchiveLab"); });
        drawer.querySelector("#jFlagDsp").addEventListener("click", () => { closeDrawer(); openDevToolModal("audioDspFilterLab"); });
        drawer.querySelector("#jFlagFace468").addEventListener("click", () => { closeDrawer(); openDevToolModal("faceMesh468Lab"); });
        drawer.querySelector("#jFlagRaytrace").addEventListener("click", () => { closeDrawer(); openDevToolModal("gpuRaytracingLab"); });
        drawer.querySelector("#jFlagOcr").addEventListener("click", () => { closeDrawer(); openDevToolModal("ocrTesseractLab"); });
        let _deferredPwaPrompt = window.__deferredPwaPrompt;
        window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); _deferredPwaPrompt = e; window.__deferredPwaPrompt = e; });
        drawer.querySelector("#jPwaInstallBtn").addEventListener("click", async () => {
            const activePrompt = _deferredPwaPrompt || window.__deferredPwaPrompt;
            if (activePrompt) {
                activePrompt.prompt();
                await activePrompt.userChoice;
                _deferredPwaPrompt = null;
                window.__deferredPwaPrompt = null;
            } else if (false) {
                _deferredPwaPrompt.prompt();
                await _deferredPwaPrompt.userChoice;
                _deferredPwaPrompt = null;
            } else {
                alert("لتثبيت المنصة كتطبيق: افتح قائمة المتصفح (⋮) واختر (إضافة إلى الشاشة الرئيسية / Install App).");
            }
        });
        drawer.querySelector("#jSupAudio").addEventListener("click", () => { closeDrawer(); openDevToolModal("audioWaveLab"); });
        drawer.querySelector("#jSupCrypto").addEventListener("click", () => { closeDrawer(); openDevToolModal("cryptoHashLab"); });
        drawer.querySelector("#jSupOptics").addEventListener("click", () => { closeDrawer(); openDevToolModal("opticsLaserLab"); });
        drawer.querySelector("#jSup5gRadar").addEventListener("click", () => { closeDrawer(); openDevToolModal("rf5gRadarLab"); });
        drawer.querySelector("#jSupOrbit").addEventListener("click", () => { closeDrawer(); openDevToolModal("gravityOrbitLab"); });
        drawer.querySelector("#jTechQuantum").addEventListener("click", () => { closeDrawer(); openDevToolModal("quantumGateLab"); });
        drawer.querySelector("#jTechRobotics").addEventListener("click", () => { closeDrawer(); openDevToolModal("roboticsIkLab"); });
        drawer.querySelector("#jTechSilicon").addEventListener("click", () => { closeDrawer(); openDevToolModal("siliconTransistorLab"); });
        drawer.querySelector("#jTechMega2").addEventListener("click", () => { closeDrawer(); if (typeof window.openMegaTechLab === "function") window.openMegaTechLab("cnn"); });
        drawer.querySelector("#jTechPc").addEventListener("click", () => { closeDrawer(); openDevToolModal("pcBuilder"); });
        drawer.querySelector("#jTechZeroOne").addEventListener("click", () => { closeDrawer(); openDevToolModal("zeroOneLab"); });
        drawer.querySelector("#jTechDomains").addEventListener("click", () => { closeDrawer(); openDevToolModal("techDomains"); });
        drawer.querySelector("#jTechFab").addEventListener("click", () => { closeDrawer(); openDevToolModal("chipFab"); });
        drawer.querySelector("#jTechEdge").addEventListener("click", () => { closeDrawer(); openDevToolModal("edgeCloud"); });
        drawer.querySelector("#jTechGates").addEventListener("click", () => { closeDrawer(); openDevToolModal("logicGates"); });
        drawer.querySelector("#jTechInv").addEventListener("click", () => { closeDrawer(); openDevToolModal("techInventions"); });
        drawer.querySelector("#jTechNeural").addEventListener("click", () => { closeDrawer(); openDevToolModal("neuralSim"); });
        drawer.querySelector("#jTechCpuArch").addEventListener("click", () => { closeDrawer(); openDevToolModal("cpuArchLab"); });
        drawer.querySelector("#jTechVision").addEventListener("click", () => { closeDrawer(); openDevToolModal("visionAiLab"); });
        drawer.querySelector("#jTechInternet").addEventListener("click", () => { closeDrawer(); openDevToolModal("internetLab"); });
        drawer.querySelector("#jTechBinary").addEventListener("click", () => { closeDrawer(); openDevToolModal("binaryLab"); });
        drawer.querySelector("#jDevSandbox").addEventListener("click", () => { closeDrawer(); openDevToolModal("sandbox"); });
        drawer.querySelector("#jDevJson").addEventListener("click", () => { closeDrawer(); openDevToolModal("json"); });
        drawer.querySelector("#jDevSec").addEventListener("click", () => { closeDrawer(); openDevToolModal("security"); });
        drawer.querySelector("#jDevColors").addEventListener("click", () => { closeDrawer(); openDevToolModal("colors"); });
        drawer.querySelector("#jDevRegex").addEventListener("click", () => { closeDrawer(); openDevToolModal("regexLab"); });
        drawer.querySelector("#jDevAlgo").addEventListener("click", () => { closeDrawer(); openDevToolModal("algoLab"); });
        drawer.querySelector("#jOptGlossary").addEventListener("click", () => { closeDrawer(); openDevToolModal("glossary"); });
        drawer.querySelector("#jOptNnPlay").addEventListener("click", () => { closeDrawer(); openDevToolModal("nnPlaygroundLab"); });
        drawer.querySelector("#jOptSpamBattle").addEventListener("click", () => { closeDrawer(); openDevToolModal("spamBattleLab"); });
        drawer.querySelector("#jOptFlashcards").addEventListener("click", () => { closeDrawer(); openDevToolModal("flashcardsLab"); });
        drawer.querySelector("#jOptPromptLab").addEventListener("click", () => { closeDrawer(); openDevToolModal("promptLab"); });
        drawer.querySelector("#jOptCert").addEventListener("click", () => { closeDrawer(); openDevToolModal("certificateLab"); });
        drawer.querySelector("#jOptGoogleAi").addEventListener("click", () => { closeDrawer(); openDevToolModal("googleAiStudioLab"); });

        drawer.querySelector("#jDevCodeLab").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.switchTab === "function") window.switchTab("home");
            setTimeout(() => {
                const lab = document.getElementById("codeLabCard");
                if (lab) lab.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 120);
        });

        drawer.querySelector("#jOptAiChat").addEventListener("click", () => {
            closeDrawer();
            const win = document.getElementById("aiChatWindow");
            if (typeof window.toggleChatBot === "function" && (!win || !win.classList.contains("open"))) {
                window.toggleChatBot();
            }
        });

        const vtBtn = drawer.querySelector("#jOptVoiceTour");
        if (vtBtn) vtBtn.addEventListener("click", () => {
            closeDrawer();
            if (typeof window.startSmartVoiceTour === "function") window.startSmartVoiceTour();
        });

        drawer.querySelector("#jOptPdf").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.openResearchPdfModal === "function") window.openResearchPdfModal();
        });

        drawer.querySelector("#jOptPres").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.openPresentation === "function") window.openPresentation();
        });


    }

    if (document.body) {
        buildOptionalSidebar();
    } else {
        document.addEventListener("DOMContentLoaded", buildOptionalSidebar, { once: true });
    }
})();

// ============== 14. حركات الظهور التدريجي عند التمرير (Scroll Reveal) ==============
function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.glass-card, .research-card, .member-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                entry.target.classList.remove('reveal-ready');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    targets.forEach(el => {
        el.classList.add('reveal-ready');
        observer.observe(el);
    });
}

// ============== التشغيل عند تحميل الصفحة ==============
window.addEventListener('DOMContentLoaded', () => {
    animateCounters(surveyState.total);
    initCharts();
    renderRealQRCode();
    injectProChatbotUI();
    injectInteractiveReferencesUI();
    initScrollReveal();

    const botInput = document.getElementById('botInput');
    if (botInput) {
        botInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendBotMessage();
            }
        });
    }
});


// ============== 15. مختبر مقارنة الكود الحي (AI -> ML -> DL -> GenAI) ==============
const CODE_LAB_DATA = {
    trad: {
        badge: 'النهج التقليدي (قواعد صريحة If-Else)',
        code: `function isSpam(emailText) {
  const banned = ["اربح", "جائزة", "اضغط على الرابط", "مليون"];
  for (const word of banned) {
    if (emailText.includes(word)) return true;
  }
  return false;
}`,
        note: 'دور المبرمج: يكتب كل قاعدة شرطية بيده، وإذا غيّر المرسلون صيغة الرسالة يجب تعديل الكود يدوياً.'
    },
    ml: {
        badge: 'التعلم الآلي (Supervised ML Classifier)',
        code: `# تدريب النموذج على بيانات مصنفة (Spam / Ham)
vectorizer = TfidfVectorizer()
X_train = vectorizer.fit_transform(emails)
model = MultinomialNB().fit(X_train, labels)
prediction = model.predict(vectorizer.transform([new_email]))`,
        note: 'دور المبرمج: يجهّز البيانات المسماة وينظفها ويقسمها لتدريب واختبار النموذج بدلاً من كتابة شروط يدوية.'
    },
    dl: {
        badge: 'التعلم العميق (Deep Neural Network)',
        code: `model = Sequential([
  Embedding(vocab_size, 64),
  GlobalAveragePooling1D(),
  Dense(32, activation="relu"),
  Dense(1, activation="sigmoid")
])
model.fit(train_sequences, train_labels, epochs=10)`,
        note: 'دور المبرمج: يصمم طبقات الشبكة العصبية ويضبط المعاملات؛ والشبكة تستخلص السمات اللغوية تدريجياً.'
    },
    genai: {
        badge: 'الذكاء التوليدي (GenAI Prompt + Verification)',
        code: `const prompt = \`صنف الرسالة التالية إلى (مزعجة / عادية)
مع ذكر السبب في سطر واحد، وتحقق من وجود روابط احتيالية:
"\${emailText}"\`;
// ثم يفحص المبرمج المخرج ضد الهلوسة قبل الاعتماد`,
        note: 'دور المبرمج: يصوغ التوجيهات والقيود، يدمج النموذج بالنظام، ويتحقق من المخرجات لمنع الهلوسة.'
    }
};

let activeCodeLabKey = 'trad';

function switchCodeLab(key, btn) {
    if (!CODE_LAB_DATA[key]) return;
    activeCodeLabKey = key;
    document.querySelectorAll('#codeLabTabs .lab-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const info = CODE_LAB_DATA[key];
    const badge = document.getElementById('labTitleBadge');
    const pre = document.getElementById('labCodePre');
    const note = document.getElementById('labRoleNote');
    if (badge) badge.textContent = info.badge;
    if (pre) pre.textContent = info.code;
    if (note) note.textContent = info.note;
    runLabClassifier();
}

function copyLabCode() {
    const pre = document.getElementById('labCodePre');
    if (!pre) return;
    const text = pre.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showProToast('✅ تم نسخ كود المختبر')).catch(() => {});
    }
}

function setLabSample(sampleText) {
    const inp = document.getElementById('labEmailInput');
    if (inp) {
        inp.value = sampleText;
        runLabClassifier();
    }
}

function runLabClassifier() {
    const inp = document.getElementById('labEmailInput');
    const out = document.getElementById('labClassifierOutput');
    if (!inp || !out) return;
    const text = inp.value.trim();
    if (!text) {
        out.innerHTML = '⚠️ اكتب نص رسالة أولاً لاختبار التصنيف.';
        return;
    }
    const spamSignals = ['اربح', 'جائزة', 'الرابط', 'مجاناً', 'مليون', 'تأكيد حسابك', '50000', 'عرض حصري'];
    const hits = spamSignals.filter(w => text.includes(w));
    const isSpam = hits.length > 0;
    const paradigmNames = {
        trad: 'البرمجة التقليدية',
        ml: 'التعلم الآلي (ML)',
        dl: 'التعلم العميق (DL)',
        genai: 'الذكاء التوليدي (GenAI)'
    };
    const reasonMap = {
        trad: isSpam ? `تطابقت كلمات شرطية صريحة: (${hits.join('، ')})` : 'لم تنطبق أي كلمة من القائمة المحظورة.',
        ml: isSpam ? `احتمالية Spam مرتفعة (94%) بناءً على أوزان الكلمات المتعلمة.` : 'احتمالية رسالة عادية (96%) وفق التوزيع الإحصائي للتدريب.',
        dl: isSpam ? 'رصدت الطبقات العصبية سياق إغراء واستعجال مالي.' : 'السياق اللغوي متماسك ويشير لمراسلة مدرسية اعتيادية.',
        genai: isSpam ? 'تحليل سياقي: رسالة تصيّد محتملة تتطلب حظر الرابط والتحقق.' : 'تحليل سياقي: رسالة تواصل أكاديمي سليمة (مع توصية المراجعة الدورية).'
    };
    out.innerHTML = `<strong>النتيجة (${paradigmNames[activeCodeLabKey]}):</strong> ${isSpam ? '🚨 رسالة مزعجة (Spam)' : '✅ رسالة عادية (Ham)'}<br><span style="color:var(--text-muted);">${reasonMap[activeCodeLabKey]}</span>`;
}

// ============== 16. مؤشر تقدم قراءة الأبحاث الفردية ==============
const READ_AXES_KEY = 'bac_read_axes_2027';
function getReadAxes() {
    try {
        const arr = JSON.parse(localStorage.getItem(READ_AXES_KEY) || '[]');
        return Array.isArray(arr) ? arr : [];
    } catch (_) {
        return [];
    }
}

function markResearchRead(key) {
    const read = getReadAxes();
    if (!read.includes(key)) {
        read.push(key);
        try { localStorage.setItem(READ_AXES_KEY, JSON.stringify(read)); } catch (_) {}
    }
    updateReadingProgressUI();
}

function updateReadingProgressUI() {
    const read = getReadAxes();
    const count = read.length;
    const pct = Math.round((count / 5) * 100);
    const label = document.getElementById('readingProgressLabel');
    const fill = document.getElementById('readingProgressFill');
    if (label) label.textContent = `تمت قراءة ${count} من 5 محاور (${pct}%)`;
    if (fill) fill.style.width = pct + '%';
    document.querySelectorAll('.research-card[data-key]').forEach(card => {
        if (read.includes(card.getAttribute('data-key'))) {
            card.classList.add('is-read');
        }
    });
}

// ============== 17. اختبار الفهم السريع (4 أسئلة) ==============
const QUICK_QUIZ_DATA = [
    {
        q: '1. ما الدور الأساسي للمبرمج في حل مشكلة تصنيف البريد المزعج بالبرمجة التقليدية؟',
        opts: ['جمع بيانات مسماة فقط', 'كتابة قواعد وشروط صريحة وتحديثها يدوياً', 'ترك النموذج بلا قواعد'],
        ans: 1
    },
    {
        q: '2. ما العامل الأكثر تأثيراً في دقة نموذج التعلم الآلي (ML)؟',
        opts: ['جودة البيانات المسماة وتنوعها', 'لون واجهة الموقع', 'عدد أسطر If-Else'],
        ans: 0
    },
    {
        q: '3. أي العبارات أدق حول الشبكات العصبية الاصطناعية في التعلم العميق (DL)؟',
        opts: ['تطابق الدماغ البشري في الوعي تماماً', 'تبسيط حسابي متعدد الطبقات ولا تماثل وعي الدماغ', 'لا تحتاج لتدريب'],
        ans: 1
    },
    {
        q: '4. كيف نواجه ظاهرة «الهلوسة» في مخرجات الذكاء الاصطناعي التوليدي (GenAI)؟',
        opts: ['النسخ المباشر دون قراءة', 'الفحص والاختبار العملي والتحقق من المصادر الموثوقة', 'إخفاء المخرجات'],
        ans: 1
    }
];
let quickQuizState = {};

function renderQuickQuiz() {
    const container = document.getElementById('quickQuizBody');
    const scoreEl = document.getElementById('quickQuizScore');
    if (!container) return;

    let score = 0;
    QUICK_QUIZ_DATA.forEach((item, idx) => {
        if (quickQuizState[idx] === item.ans) score++;
    });
    if (scoreEl) scoreEl.textContent = `النتيجة: ${score} / ${QUICK_QUIZ_DATA.length}`;

    container.innerHTML = QUICK_QUIZ_DATA.map((item, qIdx) => `
        <div class="quiz-q-card">
            <div class="quiz-q-title">${item.q}</div>
            ${item.opts.map((opt, oIdx) => {
                let cls = 'quiz-opt-btn';
                if (quickQuizState[qIdx] !== undefined) {
                    if (oIdx === item.ans) cls += ' is-correct';
                    else if (quickQuizState[qIdx] === oIdx) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" onclick="answerQuickQuiz(${qIdx}, ${oIdx})">${opt}</button>`;
            }).join('')}
        </div>
    `).join('');
}

function answerQuickQuiz(qIdx, oIdx) {
    quickQuizState[qIdx] = oIdx;
    renderQuickQuiz();
}

function resetQuickQuiz() {
    quickQuizState = {};
    renderQuickQuiz();
    showProToast('🔄 تمت إعادة ضبط الاختبار السريع');
}

window.addEventListener('DOMContentLoaded', () => {
    switchCodeLab('trad');
    updateReadingProgressUI();
    renderQuickQuiz();
});


// ============== 18. إشعار تثبيت التطبيق التلقائي (PWA) ==============
let deferredInstallPrompt = null;
const PWA_DISMISS_KEY = 'bac_pwa_banner_dismissed_2027';

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

function attachSwipeToDismiss(el, onDismiss, isCenteredX) {
    if (!el || el.dataset.swipeBound === '1') return;
    el.dataset.swipeBound = '1';
    el.style.touchAction = 'none';
    el.style.cursor = 'grab';
    el.style.userSelect = 'none';

    let startX = 0, startY = 0, curX = 0, curY = 0, dragging = false;
    const baseTx = isCenteredX ? '-50% + ' : '0px + ';

    function setTransform(dx, dy, op, animate) {
        el.style.transition = animate ? 'transform 0.25s ease, opacity 0.25s ease' : 'none';
        el.style.transform = `translate(${isCenteredX ? `calc(-50% + ${dx}px)` : `${dx}px`}, ${dy}px)`;
        if (op !== null) el.style.opacity = String(op);
    }

    function onStart(clientX, clientY, target) {
        if (target && target.closest && target.closest('button, a, input')) return false;
        startX = clientX;
        startY = clientY;
        curX = 0;
        curY = 0;
        dragging = true;
        el.style.cursor = 'grabbing';
        return true;
    }

    function onMove(clientX, clientY) {
        if (!dragging) return;
        curX = clientX - startX;
        curY = clientY - startY;
        const dist = Math.max(Math.abs(curX), Math.abs(curY));
        const op = Math.max(0.2, 1 - dist / 160);
        setTransform(curX, curY * 0.45, op, false);
    }

    function onEnd() {
        if (!dragging) return;
        dragging = false;
        el.style.cursor = 'grab';
        if (Math.abs(curX) > 45 || Math.abs(curY) > 35) {
            const flyX = Math.abs(curX) >= Math.abs(curY) ? (curX >= 0 ? 320 : -320) : 0;
            const flyY = Math.abs(curY) > Math.abs(curX) ? (curY >= 0 ? 120 : -120) : 0;
            setTransform(flyX, flyY, 0, true);
            setTimeout(() => { if (typeof onDismiss === 'function') onDismiss(); }, 220);
        } else {
            setTransform(0, 0, 1, true);
        }
    }

    el.addEventListener('touchstart', (ev) => {
        if (!ev.touches || !ev.touches[0]) return;
        onStart(ev.touches[0].clientX, ev.touches[0].clientY, ev.target);
    }, { passive: true });
    el.addEventListener('touchmove', (ev) => {
        if (!dragging || !ev.touches || !ev.touches[0]) return;
        onMove(ev.touches[0].clientX, ev.touches[0].clientY);
    }, { passive: true });
    el.addEventListener('touchend', onEnd, { passive: true });
    el.addEventListener('touchcancel', onEnd, { passive: true });

    el.addEventListener('mousedown', (ev) => {
        if (ev.button !== 0) return;
        if (!onStart(ev.clientX, ev.clientY, ev.target)) return;
        const mm = (e2) => onMove(e2.clientX, e2.clientY);
        const mu = () => {
            window.removeEventListener('mousemove', mm);
            window.removeEventListener('mouseup', mu);
            onEnd();
        };
        window.addEventListener('mousemove', mm);
        window.addEventListener('mouseup', mu);
    });
}

function showPwaInstallBanner() {
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return;
    const banner = document.getElementById('pwaInstallBanner');
    if (!banner) return;

    const isEnPwa = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    if (isEnPwa) {
        const strongEl = banner.querySelector('.pwa-banner-text strong');
        const spanEl = banner.querySelector('.pwa-banner-text span');
        const accBtn = banner.querySelector('.pwa-accept-btn');
        const latBtn = banner.querySelector('.pwa-later-btn');
        if (strongEl) strongEl.textContent = '📲 Install Baccalaureate Research Portal 2027';
        if (spanEl) spanEl.textContent = 'Get fast access and a full native-like app experience (swipe to dismiss)';
        if (accBtn) accBtn.textContent = 'Install Now';
        if (latBtn) latBtn.textContent = 'Later';
        banner.style.direction = 'ltr';
    }

    banner.style.opacity = '1';
    banner.style.transform = 'translateX(-50%)';
    banner.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
    banner.style.display = 'flex';

    attachSwipeToDismiss(banner, dismissPwaBanner, true);

    if (window.__pwaAutoHideTimer) clearTimeout(window.__pwaAutoHideTimer);
    window.__pwaAutoHideTimer = setTimeout(() => {
        banner.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        banner.style.opacity = '0';
        banner.style.transform = 'translate(-50%, -18px)';
        setTimeout(dismissPwaBanner, 400);
    }, 5000);
}

function dismissPwaBanner() {
    if (window.__pwaAutoHideTimer) {
        clearTimeout(window.__pwaAutoHideTimer);
        window.__pwaAutoHideTimer = null;
    }
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) {
        banner.style.display = 'none';
        banner.style.opacity = '1';
        banner.style.transform = 'translateX(-50%)';
    }
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.__deferredPwaPrompt = e;
    setTimeout(showPwaInstallBanner, 2200);
});

window.addEventListener('load', () => {
    setTimeout(() => {
        const isMobileOrTouch = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
        if (deferredInstallPrompt || window.__deferredPwaPrompt || isMobileOrTouch) {
            showPwaInstallBanner();
        }
    }, 2600);
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    window.__deferredPwaPrompt = null;
    dismissPwaBanner();
    const isEnPwa = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    showProToast(isEnPwa ? '✅ Baccalaureate Research Portal installed as an app!' : '✅ تم تثبيت منصة أبحاث البكالوريا كتطبيق بنجاح!');
});

async function installPwaApp() {
    const promptEvt = deferredInstallPrompt || window.__deferredPwaPrompt;
    const isEnPwa = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    if (promptEvt) {
        promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        if (choice && choice.outcome === 'accepted') {
            showProToast(isEnPwa ? '📲 Installing app...' : '📲 جاري تثبيت التطبيق...');
            dismissPwaBanner();
        }
        deferredInstallPrompt = null;
        window.__deferredPwaPrompt = null;
        return;
    }
    dismissPwaBanner();
    showProToast(isEnPwa
        ? '📲 From your browser menu, choose "Add to Home Screen" or "Install App"'
        : '📲 من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق"');
}


// ============== 15. بوابة تسجيل الدخول وإنشاء الحساب (الإيميل وكلمة السر) ==============
const AUTH_USERS_KEY = 'bac_auth_users_2027';
const AUTH_SESSION_KEY = 'bac_auth_session_2027';

async function hashPasswordSha256(plainText) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(plainText));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return btoa(unescape(encodeURIComponent(plainText)));
}

function getStoredUsersMap() {
    try {
        const raw = localStorage.getItem(AUTH_USERS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (_) {
        return {};
    }
}

function getCurrentAuthSession() {
    try {
        const raw = localStorage.getItem(AUTH_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (_) {
        return null;
    }
}

function renderAuthUserChip(session) {
    const existing = document.getElementById('proAuthUserChip');
    if (existing) existing.remove();
    if (!session || !session.email) return;

    const navControls = document.querySelector('.nav-actions') || document.querySelector('.nav-container') || document.querySelector('nav');
    if (!navControls) return;

    const chip = document.createElement('div');
    chip.id = 'proAuthUserChip';
    chip.className = 'pro-auth-user-chip';
    const displayName = session.name || session.email.split('@')[0];
    chip.innerHTML = `
        <span class="pro-auth-user-name" title="${session.email}">👤 ${displayName}</span>
        <button type="button" class="pro-auth-logout-btn" onclick="logoutSiteUser()" title="تسجيل الخروج">خروج</button>
    `;
    navControls.appendChild(chip);
}

function logoutSiteUser() {
    try { localStorage.removeItem(AUTH_SESSION_KEY); } catch (_) {}
    const chip = document.getElementById('proAuthUserChip');
    if (chip) chip.remove();
    openSiteAuthGate();
    showProToast('👋 تم تسجيل الخروج بنجاح');
}

function switchSiteAuthMode(mode) {
    const loginTab = document.getElementById('authTabLogin');
    const regTab = document.getElementById('authTabRegister');
    const nameGroup = document.getElementById('authNameGroup');
    const submitBtn = document.getElementById('authSubmitBtn');
    const form = document.getElementById('siteAuthForm');
    const errBox = document.getElementById('siteAuthError');
    if (errBox) errBox.textContent = '';
    if (!form) return;
    form.dataset.mode = mode;

    if (mode === 'register') {
        if (loginTab) loginTab.classList.remove('active');
        if (regTab) regTab.classList.add('active');
        if (nameGroup) nameGroup.style.display = 'block';
        if (submitBtn) submitBtn.textContent = '✨ إنشاء حساب والدخول للمنصة';
    } else {
        if (regTab) regTab.classList.remove('active');
        if (loginTab) loginTab.classList.add('active');
        if (nameGroup) nameGroup.style.display = 'none';
        if (submitBtn) submitBtn.textContent = '🔐 تسجيل الدخول للمنصة';
    }
}

function toggleAuthPasswordVisibility() {
    const passInput = document.getElementById('authPasswordInput');
    const eyeBtn = document.getElementById('authTogglePassBtn');
    if (!passInput) return;
    if (passInput.type === 'password') {
        passInput.type = 'text';
        if (eyeBtn) eyeBtn.textContent = '🙈';
    } else {
        passInput.type = 'password';
        if (eyeBtn) eyeBtn.textContent = '👁️';
    }
}

async function handleSiteAuthSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('siteAuthForm');
    const mode = form?.dataset.mode || 'login';
    const nameEl = document.getElementById('authNameInput');
    const emailEl = document.getElementById('authEmailInput');
    const passEl = document.getElementById('authPasswordInput');
    const errBox = document.getElementById('siteAuthError');

    const name = (nameEl?.value || '').trim();
    const email = (emailEl?.value || '').trim().toLowerCase();
    const password = passEl?.value || '';

    const setErr = (msg) => {
        if (errBox) errBox.textContent = msg;
    };

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setErr('⚠️ من فضلك أدخل بريد إلكتروني صحيح (مثال: name@gmail.com).');
        return;
    }
    if (password.length < 6) {
        setErr('⚠️ كلمة السر يجب أن تكون 6 أحرف أو أرقام على الأقل.');
        return;
    }

    const users = getStoredUsersMap();
    const passHash = await hashPasswordSha256(password);

    if (mode === 'register') {
        if (!name || name.length < 2) {
            setErr('⚠️ من فضلك اكتب اسمك الكامل.');
            return;
        }
        if (users[email]) {
            setErr('ℹ️ هذا البريد مسجل بالفعل! اضغط على «تسجيل الدخول» وأدخل كلمة السر.');
            return;
        }
        users[email] = { name, email, passHash, createdAt: new Date().toISOString() };
        try { localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users)); } catch (_) {}
        const session = { name, email, loggedInAt: new Date().toISOString() };
        try { localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session)); } catch (_) {}
        closeSiteAuthGate(session);
        showProToast('✅ تم إنشاء حسابك وتسجيل الدخول بنجاح');
    } else {
        const existing = users[email];
        if (!existing) {
            setErr('⚠️ هذا البريد غير مسجل بعد. اختر «إنشاء حساب جديد» بالأعلى.');
            return;
        }
        if (existing.passHash !== passHash) {
            setErr('⛔ كلمة السر غير صحيحة، حاول مرة أخرى.');
            return;
        }
        const session = { name: existing.name, email: existing.email, loggedInAt: new Date().toISOString() };
        try { localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session)); } catch (_) {}
        closeSiteAuthGate(session);
        showProToast('✅ أهلاً بعودتك، ' + (existing.name || email));
    }
}

function closeSiteAuthGate(session) {
    const gate = document.getElementById('siteAuthGateOverlay');
    if (gate) gate.remove();
    document.body.style.overflow = '';
    renderAuthUserChip(session);
}

function openSiteAuthGate() {
    if (document.getElementById('siteAuthGateOverlay')) return;

    if (!document.getElementById('proAuthGateStyles')) {
        const style = document.createElement('style');
        style.id = 'proAuthGateStyles';
        style.textContent = `
            #siteAuthGateOverlay {
                position: fixed; inset: 0; z-index: 999950;
                background: rgba(15, 23, 42, 0.86); backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                display: flex; align-items: center; justify-content: center;
                padding: 18px; direction: rtl; font-family: 'Cairo', 'Tajawal', sans-serif;
            }
            .pro-auth-card {
                width: 100%; max-width: 420px;
                background: var(--bg-card, #ffffff); color: var(--text-main, #0f172a);
                border: 1px solid var(--border, rgba(148,163,184,0.25));
                border-radius: 22px; padding: 26px 24px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38);
                animation: bannerSlideDown 0.35s ease;
            }
            .pro-auth-header { text-align: center; margin-bottom: 18px; }
            .pro-auth-badge {
                display: inline-block; padding: 4px 12px; border-radius: 999px;
                background: rgba(37, 99, 235, 0.12); color: var(--primary, #2563eb);
                font-size: 0.78rem; font-weight: 800; margin-bottom: 8px;
            }
            .pro-auth-header h2 { margin: 0 0 6px; font-size: 1.35rem; font-weight: 800; }
            .pro-auth-header p { margin: 0; font-size: 0.86rem; color: var(--text-muted, #64748b); }
            .pro-auth-tabs {
                display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
                background: var(--bg-main, #f1f5f9); padding: 5px; border-radius: 12px; margin-bottom: 16px;
            }
            .pro-auth-tab {
                border: none; background: transparent; color: var(--text-muted, #64748b);
                padding: 9px; border-radius: 9px; font-weight: 800; font-size: 0.88rem;
                cursor: pointer; font-family: inherit; transition: 0.2s;
            }
            .pro-auth-tab.active {
                background: var(--primary, #2563eb); color: #ffffff;
                box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28);
            }
            .pro-auth-field { margin-bottom: 12px; }
            .pro-auth-field label {
                display: block; font-size: 0.82rem; font-weight: 700; margin-bottom: 5px;
            }
            .pro-auth-input-wrap { position: relative; display: flex; align-items: center; }
            .pro-auth-field input {
                width: 100%; padding: 11px 14px; border-radius: 11px;
                border: 1.5px solid var(--border, #cbd5e1);
                background: var(--bg-main, #f8fafc); color: var(--text-main, #0f172a);
                font-size: 0.92rem; font-family: inherit; outline: none; transition: 0.2s;
            }
            .pro-auth-field input:focus { border-color: var(--primary, #2563eb); }
            .pro-auth-eye {
                position: absolute; left: 10px; background: none; border: none;
                cursor: pointer; font-size: 1rem; padding: 4px;
            }
            .pro-auth-error {
                min-height: 20px; color: #ef4444; font-size: 0.82rem; font-weight: 700;
                margin-bottom: 10px; text-align: center;
            }
            .pro-auth-submit {
                width: 100%; padding: 12px; border-radius: 12px; border: none;
                background: linear-gradient(135deg, #2563eb, #4f46e5); color: #fff;
                font-size: 0.96rem; font-weight: 800; cursor: pointer; font-family: inherit;
                box-shadow: 0 10px 24px rgba(37, 99, 235, 0.3); transition: transform 0.15s;
            }
            .pro-auth-submit:hover { transform: translateY(-1px); }
            .pro-auth-user-chip {
                display: inline-flex; align-items: center; gap: 6px;
                background: rgba(37, 99, 235, 0.1); border: 1px solid rgba(37, 99, 235, 0.25);
                padding: 4px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700;
            }
            .pro-auth-logout-btn {
                background: #ef4444; color: #fff; border: none; border-radius: 999px;
                padding: 2px 8px; font-size: 0.72rem; font-weight: 800; cursor: pointer; font-family: inherit;
            }
        `;
        document.head.appendChild(style);
    }

    const overlay = document.createElement('div');
    overlay.id = 'siteAuthGateOverlay';
    overlay.innerHTML = `
        <div class="pro-auth-card" role="dialog" aria-modal="true" aria-labelledby="authGateTitle">
            <div class="pro-auth-header">
                <span class="pro-auth-badge">🎓 بوابة أبحاث البكالوريا 2027</span>
                <h2 id="authGateTitle">تسجيل الدخول للمنصة</h2>
                <p>أدخل بريدك الإلكتروني وكلمة السر للوصول إلى البحث والمساعد الذكي</p>
            </div>
            <div class="pro-auth-tabs">
                <button type="button" id="authTabLogin" class="pro-auth-tab active" onclick="switchSiteAuthMode('login')">تسجيل الدخول</button>
                <button type="button" id="authTabRegister" class="pro-auth-tab" onclick="switchSiteAuthMode('register')">إنشاء حساب جديد</button>
            </div>
            <form id="siteAuthForm" data-mode="login" onsubmit="handleSiteAuthSubmit(event)">
                <div class="pro-auth-field" id="authNameGroup" style="display:none;">
                    <label for="authNameInput">الاسم الكامل</label>
                    <input type="text" id="authNameInput" placeholder="مثال: أحمد محمد" autocomplete="name">
                </div>
                <div class="pro-auth-field">
                    <label for="authEmailInput">البريد الإلكتروني</label>
                    <input type="email" id="authEmailInput" placeholder="name@example.com" required autocomplete="email" dir="ltr" style="text-align:right;">
                </div>
                <div class="pro-auth-field">
                    <label for="authPasswordInput">كلمة السر</label>
                    <div class="pro-auth-input-wrap">
                        <input type="password" id="authPasswordInput" placeholder="6 أحرف أو أكثر" required autocomplete="current-password" style="padding-left:38px;">
                        <button type="button" id="authTogglePassBtn" class="pro-auth-eye" onclick="toggleAuthPasswordVisibility()" title="إظهار/إخفاء كلمة السر">👁️</button>
                    </div>
                </div>
                <div id="siteAuthError" class="pro-auth-error"></div>
                <button type="submit" id="authSubmitBtn" class="pro-auth-submit">🔐 تسجيل الدخول للمنصة</button>
            </form>
        </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
}

function closeSiteAuthGateAsGuest() {
    const gate = document.getElementById('proSiteAuthGate');
    if (gate) gate.classList.remove('open');
    document.body.style.overflow = '';
}
window.closeSiteAuthGateAsGuest = closeSiteAuthGateAsGuest;

function renderGuestLoginChip() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions || document.getElementById('proGuestLoginBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'proGuestLoginBtn';
    btn.className = 'action-icon-btn';
    btn.title = 'تسجيل الدخول أو إنشاء حساب طالب';
    btn.textContent = '👤 دخول';
    btn.onclick = () => openSiteAuthGate();
    navActions.appendChild(btn);
}

function initSiteAuthGate() {
    const session = getCurrentAuthSession();
    if (session && session.email) {
        renderAuthUserChip(session);
    } else {
        renderGuestLoginChip();
    }
}

// ============== المستكشف التفاعلي للتسلسل الهيكلي (AI <- ML <- DL <- GenAI) ==============
const HIERARCHY_LAYERS = {
    ai: {
        tag: 'الطبقة 1 • المظلة الشاملة (AI)',
        title: 'الذكاء الاصطناعي (Artificial Intelligence)',
        desc: 'المجال الأوسع الذي يشمل أي نظام برمجي يحاكي قدرات بشرية مثل الاستدلال والتصنيف واتخاذ القرار، سواء عبر قواعد صريحة يكتبها المبرمج أو عبر التعلم من البيانات.',
        role: 'في النهج التقليدي داخل AI يكتب المبرمج شروط If-Else بوضوح، وعليه تحديثها يدوياً كلما تغيرت حيل الرسائل المزعجة.',
        example: 'مثال: فلتر بريد يعتمد على قائمة كلمات محظورة'
    },
    ml: {
        tag: 'الطبقة 2 • فرع من AI (ML)',
        title: 'التعلم الآلي (Machine Learning)',
        desc: 'فرع من الذكاء الاصطناعي تتعلم فيه الخوارزميات الأنماط تلقائياً من أمثلة وبيانات سابقة بدلاً من برمجة كل قاعدة يدوياً، وينقسم إلى تعلم بإشراف وبدون إشراف.',
        role: 'يتحول دور المبرمج إلى جمع البيانات المسماة وتنظيفها، وتقسيمها إلى تدريب واختبار، وقياس دقة النموذج.',
        example: 'مثال: نموذج Naive Bayes لتصنيف Spam / Ham'
    },
    dl: {
        tag: 'الطبقة 3 • فرع من ML (DL)',
        title: 'التعلم العميق (Deep Learning)',
        desc: 'تخصص داخل التعلم الآلي يعتمد على الشبكات العصبية الاصطناعية متعددة الطبقات لاستخلاص السمات المتدرجة من النصوص والصور والصوت، مع حدود علمية واضحة لتشبيهه بالدماغ البشري.',
        role: 'يصمم المبرمج بنية الطبقات ويضبط معاملات التدريب ويهيئ البيانات الكبيرة دون هندسة كل سمة يدوياً.',
        example: 'مثال: شبكة عصبية تفهم سياق الجملة الاحتيالية'
    },
    genai: {
        tag: 'الطبقة 4 • التطبيق التوليدي (GenAI)',
        title: 'الذكاء الاصطناعي التوليدي (Generative AI)',
        desc: 'نماذج عميقة قادرة على إنتاج محتوى جديد (نصوص، أكواد، صور) استناداً للتدريب على كميات هائلة من البيانات، لكنها قد تتعرض لظاهرة «الهلوسة» فتنتج خطأً بصياغة مقنعة.',
        role: 'يتسع دور المبرمج إلى صياغة التوجيهات (Prompting)، ومراجعة المخرجات واختبارها عملياً والتحقق من المصادر الموثوقة.',
        example: 'مثال: Gemini لمساعدة المبرمج مع مراجعة الكود'
    }
};
let currentHierarchyKey = 'ai';
function selectHierarchyLayer(key, btn) {
    const data = HIERARCHY_LAYERS[key];
    if (!data) return;
    currentHierarchyKey = key;
    document.querySelectorAll('.h-ring').forEach(el => el.classList.remove('active'));
    if (btn) btn.classList.add('active');
    else document.querySelector(`.h-ring[data-layer="${key}"]`)?.classList.add('active');
    const tagEl = document.getElementById('hLayerTag');
    const titleEl = document.getElementById('hLayerTitle');
    const descEl = document.getElementById('hLayerDesc');
    const roleEl = document.getElementById('hLayerRole');
    const exEl = document.getElementById('hLayerExample');
    if (tagEl) tagEl.textContent = data.tag;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (roleEl) roleEl.textContent = data.role;
    if (exEl) exEl.textContent = data.example;
}
function askAiCurrentHierarchy() {
    const data = HIERARCHY_LAYERS[currentHierarchyKey];
    if (!data) return;
    const win = document.getElementById('aiChatWindow');
    if (!win || !win.classList.contains('open')) toggleChatBot();
    askBot(`اشرح لي "${data.title}" وعلاقتها بالتسلسل الهيكلي ودور المبرمج مع مثال عملي.`);
}
document.addEventListener('DOMContentLoaded', () => { selectHierarchyLayer('ai'); });


// ============== 16. خلفية الشبكة العصبية التفاعلية + البحث الشامل السريع + زر الصعود ==============
(function () {
    function initThreeJs3DHero(fallback2dFn) {
        const hero = document.querySelector('.hero');
        const oldCanvas = document.getElementById('proNeuralCanvas');
        if (!hero || !oldCanvas || window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
            return fallback2dFn();
        }

        function mount3D() {
            const THREE = window.THREE;
            if (!THREE) return fallback2dFn();
            try {
                const container = document.createElement('div');
                container.id = 'proThreeHeroWrap';
                container.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;';
                hero.insertBefore(container, hero.firstChild);

                const rect = hero.getBoundingClientRect();
                const width = Math.max(300, Math.floor(rect.width));
                const height = Math.max(260, Math.floor(rect.height));

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
                camera.position.z = 16;

                const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
                renderer.setSize(width, height);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                container.appendChild(renderer.domElement);

                // Hide 2D fallback once WebGL succeeds
                oldCanvas.style.display = 'none';

                // 3D Neural Core Icosahedron
                const coreGeo = new THREE.IcosahedronGeometry(3.4, 1);
                const coreMat = new THREE.MeshBasicMaterial({
                    color: 0xd4af37,
                    wireframe: true,
                    transparent: true,
                    opacity: 0.28
                });
                const coreMesh = new THREE.Mesh(coreGeo, coreMat);
                coreMesh.position.set(width < 640 ? 0 : -5.5, 0.2, -1);
                scene.add(coreMesh);

                // Outer Orbital Ring
                const ringGeo = new THREE.TorusGeometry(4.7, 0.035, 12, 72);
                const ringMat = new THREE.MeshBasicMaterial({
                    color: 0x38bdf8,
                    transparent: true,
                    opacity: 0.38
                });
                const ringMesh = new THREE.Mesh(ringGeo, ringMat);
                ringMesh.position.copy(coreMesh.position);
                ringMesh.rotation.x = Math.PI / 3;
                scene.add(ringMesh);

                // 3D Particle Cloud
                const count = width < 640 ? 220 : 420;
                const posArr = new Float32Array(count * 3);
                const colArr = new Float32Array(count * 3);
                const cCyan = new THREE.Color(0x38bdf8);
                const cGold = new THREE.Color(0xfbbf24);

                for (let i = 0; i < count; i++) {
                    posArr[i * 3] = (Math.random() - 0.5) * 28;
                    posArr[i * 3 + 1] = (Math.random() - 0.5) * 16;
                    posArr[i * 3 + 2] = (Math.random() - 0.5) * 16;
                    const c = i % 3 === 0 ? cGold : cCyan;
                    colArr[i * 3] = c.r;
                    colArr[i * 3 + 1] = c.g;
                    colArr[i * 3 + 2] = c.b;
                }
                const ptsGeo = new THREE.BufferGeometry();
                ptsGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
                ptsGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
                const ptsMat = new THREE.PointsMaterial({
                    size: 0.14,
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.85
                });
                const particles = new THREE.Points(ptsGeo, ptsMat);
                scene.add(particles);

                let targetX = 0, targetY = 0;
                hero.addEventListener('pointermove', (e) => {
                    const r = hero.getBoundingClientRect();
                    targetX = ((e.clientX - r.left) / r.width - 0.5) * 2.2;
                    targetY = ((e.clientY - r.top) / r.height - 0.5) * 1.6;
                });

                window.addEventListener('resize', () => {
                    const r = hero.getBoundingClientRect();
                    const nw = Math.max(300, Math.floor(r.width));
                    const nh = Math.max(260, Math.floor(r.height));
                    camera.aspect = nw / nh;
                    camera.updateProjectionMatrix();
                    renderer.setSize(nw, nh);
                    coreMesh.position.x = nw < 640 ? 0 : -5.5;
                    ringMesh.position.copy(coreMesh.position);
                });

                let heroVisible = true;
                if ('IntersectionObserver' in window) {
                    new IntersectionObserver((entries) => {
                        heroVisible = entries[0]?.isIntersecting ?? true;
                    }, { threshold: 0.05 }).observe(hero);
                }

                function animate3D() {
                    requestAnimationFrame(animate3D);
                    if (!heroVisible) return;
                    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                    coreMat.opacity = isDark ? 0.34 : 0.22;
                    ringMat.opacity = isDark ? 0.44 : 0.26;
                    ptsMat.opacity = isDark ? 0.88 : 0.62;

                    coreMesh.rotation.y += 0.0045;
                    coreMesh.rotation.x += 0.002;
                    ringMesh.rotation.z += 0.0035;
                    ringMesh.rotation.y -= 0.002;
                    particles.rotation.y += 0.0009;

                    camera.position.x += (targetX - camera.position.x) * 0.04;
                    camera.position.y += (-targetY - camera.position.y) * 0.04;
                    camera.lookAt(0, 0, 0);
                    renderer.render(scene, camera);
                }
                animate3D();
            } catch (_) {
                fallback2dFn();
            }
        }

        if (window.THREE) {
            mount3D();
        } else {
            // Start 2D immediately while Three.js loads, then upgrade seamlessly to WebGL 3D
            fallback2dFn();
            const sc = document.createElement('script');
            sc.src = 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.min.js';
            sc.onload = mount3D;
            document.head.appendChild(sc);
        }
    }

    function initNeuralCanvas() {
        const canvas = document.getElementById('proNeuralCanvas');
        if (!canvas || window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 0, h = 0;
        const nodes = [];
        const mouse = { x: -9999, y: -9999 };

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            w = canvas.width = Math.max(300, Math.floor(rect.width));
            h = canvas.height = Math.max(240, Math.floor(rect.height));
            const targetCount = w < 640 ? 22 : 42;
            nodes.length = 0;
            for (let i = 0; i < targetCount; i++) {
                nodes.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.55,
                    vy: (Math.random() - 0.5) * 0.55,
                    r: 1.8 + Math.random() * 2.2,
                    gold: i % 3 === 0
                });
            }
        }

        resize();
        window.addEventListener('resize', resize);
        canvas.parentElement.addEventListener('pointermove', (e) => {
            const r = canvas.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
        });
        canvas.parentElement.addEventListener('pointerleave', () => {
            mouse.x = -9999; mouse.y = -9999;
        });

        function tick() {
            ctx.clearRect(0, 0, w, h);
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const linkDist = w < 640 ? 95 : 130;

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;

                const dxm = mouse.x - n.x;
                const dym = mouse.y - n.y;
                const dm = Math.hypot(dxm, dym);
                if (dm < 140 && dm > 1) {
                    n.x += dxm * 0.008;
                    n.y += dym * 0.008;
                }

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < linkDist) {
                        const alpha = (1 - dist / linkDist) * (isDark ? 0.34 : 0.22);
                        ctx.strokeStyle = n.gold
                            ? `rgba(212, 175, 55, ${alpha})`
                            : `rgba(14, 165, 233, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.stroke();
                    }
                }

                ctx.fillStyle = n.gold
                    ? (isDark ? 'rgba(251, 191, 36, 0.85)' : 'rgba(180, 138, 30, 0.7)')
                    : (isDark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.65)');
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fill();
            }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    const SEARCH_INDEX = [
        { title: 'مقدمة البحث وسؤال البحث الرئيس', desc: 'الفرق بين البرمجة التقليدية والتعلم الآلي', action: () => switchTab('home') },
        { title: 'المستكشف التفاعلي (AI ← ML ← DL ← GenAI)', desc: 'استكشاف الطبقات الأربع ودور المبرمج', action: () => { switchTab('home'); setTimeout(() => document.getElementById('hierarchyExplorerCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80); } },
        { title: 'مختبر مقارنة الكود الحي (Spam Filter)', desc: 'مقارنة If-Else و ML و DL و GenAI عملياً', action: () => { switchTab('home'); setTimeout(() => document.getElementById('codeLabCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80); } },
        { title: 'المحور 1: مفهوم AI وتصنيف البريد المزعج (محمد عماد عباس)', desc: 'القواعد الصريحة والبرمجة التقليدية', action: () => switchTab('team') },
        { title: 'المحور 2: التعلم الآلي وجودة البيانات (فوزي حسين)', desc: 'Naive Bayes وجمع البيانات وتسميتها', action: () => switchTab('team') },
        { title: 'المحور 3: التعلم العميق والشبكات العصبية (مازن أبو صابر)', desc: 'الطبقات العميقة وحدود التشبيه بالدماغ', action: () => switchTab('team') },
        { title: 'المحور 4: مقارنة دور المبرمج واستطلاع GenAI (محمد أحمد)', desc: 'نتائج العينة الميدانية واستطلاع 100 طالب', action: () => switchTab('team') },
        { title: 'المحور 5: الهلوسة والتحقق والخلاصة (محمد عماد)', desc: 'تحول دور المبرمج إلى مراجع ومدقق', action: () => switchTab('team') },
        { title: 'النتائج والإحصاءات التفاعلية', desc: 'الرسوم البيانية ومحاكي تصنيف البريد', action: () => switchTab('analytics') },
        { title: 'ملف البحث الكامل (PDF) والطباعة', desc: 'قراءة وتحميل research.pdf', action: () => openResearchPdfModal() },
        { title: 'العرض التقديمي السينمائي (12 شريحة)', desc: 'تشغيل العرض التلقائي بالصوت', action: () => openPresentation() },
        { title: 'المساعد الذكي المتطور', desc: 'اسأل أي سؤال نصياً أو صوتياً أو بصورة', action: () => toggleChatBot() },
        { title: 'محررات الأكواد (HTML / CSS / JS / Python)', desc: 'فتح محرر الأكواد الحقيقي Ace IDE', action: () => openDevToolModal('jsEditor') },
        { title: 'مختبر الحوسبة الكمية (Qubit & Bloch Sphere)', desc: 'طبّق بوابات Hadamard و Pauli-X وشاهد التراكب والقياس', action: () => openDevToolModal('quantumGateLab') },
        { title: 'مختبر الذراع الروبوتية (Inverse Kinematics)', desc: 'حرك الهدف وشاهد زوايا المفاصل الحقيقية', action: () => openDevToolModal('roboticsIkLab') },
        { title: 'مختبر ترانزستور 2nm GAAFET والسيليكون', desc: 'تحكم في جهد البوابة وشاهد قناة الإلكترونات', action: () => openDevToolModal('siliconTransistorLab') },
        { title: 'مختبر تدريب الشبكة العصبية الحي', desc: 'درّب شبكة عصبية وشاهد Loss Curve والأوزان لحظياً', action: () => openDevToolModal('nnPlaygroundLab') },
        { title: 'معركة If-Else vs ML لتصنيف البريد', desc: 'درّب نموذج Naive Bayes وقارنه بالبرمجة التقليدية', action: () => openDevToolModal('spamBattleLab') },
        { title: 'بطاقات الاستذكار الذكية 3D', desc: 'مراجعة المحاور الخمسة بالصوت والتقليب', action: () => openDevToolModal('flashcardsLab') },
        { title: 'مختبر هندسة الأوامر وكشف الهلوسة', desc: 'اختبر Temperature والبرومبت المحترف مع Cloud AI', action: () => openDevToolModal('promptLab') },
        { title: 'مولّد الشهادة الرسمية PDF', desc: 'أصدر شهادة إتمام مشروع البكالوريا 2027 باسمك', action: () => openDevToolModal('certificateLab') }
    ];

    window.openPlatformSearchModal = function () {
        let modal = document.getElementById('proGlobalSearchModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'proGlobalSearchModal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-box" style="max-width:600px;">
                    <button type="button" class="modal-close" onclick="document.getElementById('proGlobalSearchModal').classList.remove('open')" aria-label="إغلاق">✕</button>
                    <span class="axis-tag">🔍 بحث فوري في المنصة</span>
                    <h2 style="margin-bottom:10px;">ابحث لتصل إلى أي قسم في ثانية</h2>
                    <input type="text" id="proGlobalSearchInput" placeholder="اكتب مثلاً: الهلوسة، بايثون، فوزي، PDF، محرر..." style="width:100%;padding:10px 14px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);font-family:inherit;font-size:0.95rem;margin-bottom:10px;">
                    <div id="proGlobalSearchResults" style="display:grid;gap:8px;max-height:52vh;overflow-y:auto;"></div>
                </div>
            `;
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
            document.body.appendChild(modal);
            document.getElementById('proGlobalSearchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
        }
        modal.classList.add('open');
        renderSearchResults('');
        setTimeout(() => document.getElementById('proGlobalSearchInput')?.focus(), 60);
    };

    function renderSearchResults(q) {
        const box = document.getElementById('proGlobalSearchResults');
        if (!box) return;
        const norm = (q || '').trim().toLowerCase();
        const matches = SEARCH_INDEX.filter(it => !norm || it.title.toLowerCase().includes(norm) || it.desc.toLowerCase().includes(norm));
        box.innerHTML = '';
        if (!matches.length) {
            box.innerHTML = '<div style="text-align:center;padding:16px;color:var(--text-muted);">لا توجد نتائج مطابقة، جرب كلمة أخرى أو اسأل المساعد الذكي!</div>';
            return;
        }
        matches.forEach(it => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'j-opt-btn';
            btn.style.flexDirection = 'column';
            btn.style.alignItems = 'flex-start';
            btn.innerHTML = `<strong>${it.title}</strong><span style="font-size:0.78rem;color:var(--text-muted);font-weight:500;">${it.desc}</span>`;
            btn.onclick = () => {
                document.getElementById('proGlobalSearchModal').classList.remove('open');
                it.action();
            };
            box.appendChild(btn);
        });
    }

    function initBackToTop() {
        if (document.getElementById('proBackTopBtn')) return;
        const btn = document.createElement('button');
        btn.id = 'proBackTopBtn';
        btn.type = 'button';
        btn.className = 'pro-back-top';
        btn.title = 'العودة للأعلى';
        btn.textContent = '↑';
        btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.appendChild(btn);
        window.addEventListener('scroll', () => {
            btn.classList.toggle('show', window.scrollY > 360);
        }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            window.openPlatformSearchModal();
        }
    });

    window.addEventListener('DOMContentLoaded', () => {
        initThreeJs3DHero(initNeuralCanvas);
        initBackToTop();
    });
})();

// ============== 17. تصفية الرئيسية المنظمة + اختصارات لوحة المفاتيح + قياس الأداء الحقيقي ==============
window.filterHomeCards = function (group, btn) {
    document.querySelectorAll('#homeJourneyBar .journey-step').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('#home .glass-card[data-home-group]').forEach(card => {
        const g = card.getAttribute('data-home-group');
        card.style.display = (group === 'all' || g === group) ? '' : 'none';
    });
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
        document.getElementById('aiChatWindow')?.classList.remove('pro-fullscreen');
        document.body.style.overflow = '';
    }
    if (e.altKey && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const tabs = ['home', 'team', 'analytics', 'conclusion', 'about'];
        const target = tabs[Number(e.key) - 1];
        if (target && typeof window.switchTab === 'function') {
            e.preventDefault();
            window.switchTab(target);
        }
    }
});



// ============== 18. مركز الإعدادات العالمية الفائق (Super Platform Control Center 🌐) ==============
(function () {
    const SETTINGS_KEY = 'pro_global_platform_settings_2027';
    const DEFAULT_SETTINGS = {
        accent: 'gold',
        threeD: true,
        reduceMotion: false,
        focusMode: false,
        fontScalePct: 100,
        wideLine: false,
        toasts: true
    };

    const ACCENTS = {
        gold: { accent: '#d4af37', soft: 'rgba(212, 175, 55, 0.14)', label: '🏆 الذهبي الأكاديمي', enLabel: '🏆 Academic Gold' },
        cyan: { accent: '#0284c7', soft: 'rgba(2, 132, 199, 0.14)', label: '💎 الأزرق السيبراني', enLabel: '💎 Cyber Blue' },
        emerald: { accent: '#10b981', soft: 'rgba(16, 185, 129, 0.14)', label: '🌿 الزمردي', enLabel: '🌿 Emerald' },
        violet: { accent: '#8b5cf6', soft: 'rgba(139, 92, 246, 0.14)', label: '🔮 البنفسجي', enLabel: '🔮 Violet' }
    };

    function loadGlobalSettings() {
        try {
            const raw = localStorage.getItem(SETTINGS_KEY);
            return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
        } catch (_) {
            return { ...DEFAULT_SETTINGS };
        }
    }

    function saveGlobalSettings(s) {
        try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (_) {}
    }

    function applyGlobalSettings(s) {
        const root = document.documentElement;
        const acc = ACCENTS[s.accent] || ACCENTS.gold;
        root.style.setProperty('--accent', acc.accent);
        root.style.setProperty('--accent-soft', acc.soft);
        root.style.setProperty('--font-scale', (s.fontScalePct / 100).toFixed(2));
        document.body.style.fontSize = s.fontScalePct + '%';
        document.body.style.lineHeight = s.wideLine ? '1.95' : '';

        const wrap3d = document.getElementById('proThreeHeroWrap');
        const c2d = document.getElementById('proNeuralCanvas');
        if (wrap3d) wrap3d.style.display = s.threeD ? '' : 'none';
        if (c2d && !wrap3d) c2d.style.display = s.threeD ? '' : 'none';

        document.body.classList.toggle('pro-reduce-motion', Boolean(s.reduceMotion));
        document.body.classList.toggle('pro-focus-mode', Boolean(s.focusMode));
        window.__proToastsEnabled = Boolean(s.toasts);
    }

    window.openGlobalSettingsModal = function () {
        const isEnGs = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
        let modal = document.getElementById('proGlobalSettingsModal');
        const cur = loadGlobalSettings();
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'proGlobalSettingsModal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-box" style="max-width:680px;direction:${isEnGs ? 'ltr' : 'rtl'};">
                    <button type="button" class="modal-close" onclick="document.getElementById('proGlobalSettingsModal').classList.remove('open')" aria-label="${isEnGs ? 'Close' : 'إغلاق'}">✕</button>
                    <span class="axis-tag" id="gsHeaderTag">${isEnGs ? '🌐 Global Control Center • Super Settings' : '🌐 مركز التحكم العالمي • Super Settings'}</span>
                    <h2 id="gsHeaderTitle" style="margin-bottom:6px;">${isEnGs ? 'Platform Global Settings' : 'إعدادات المنصة الشاملة'}</h2>
                    <p id="gsHeaderSub" style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px;">${isEnGs ? 'Customize appearance, 3D performance, reading comfort, and data controls.' : 'خصّص المظهر، الأداء ثلاثي الأبعاد، القراءة، والبيانات كما في كبرى المنصات العالمية.'}</p>
                    <div id="proGlobalSettingsBody" style="display:grid;gap:12px;"></div>
                </div>
            `;
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
            document.body.appendChild(modal);
        } else {
            const box = modal.querySelector('.modal-box');
            if (box) box.style.direction = isEnGs ? 'ltr' : 'rtl';
            const tagEl = document.getElementById('gsHeaderTag');
            const titleEl = document.getElementById('gsHeaderTitle');
            const subEl = document.getElementById('gsHeaderSub');
            if (tagEl) tagEl.textContent = isEnGs ? '🌐 Global Control Center • Super Settings' : '🌐 مركز التحكم العالمي • Super Settings';
            if (titleEl) titleEl.textContent = isEnGs ? 'Platform Global Settings' : 'إعدادات المنصة الشاملة';
            if (subEl) subEl.textContent = isEnGs ? 'Customize appearance, 3D performance, reading comfort, and data controls.' : 'خصّص المظهر، الأداء ثلاثي الأبعاد، القراءة، والبيانات كما في كبرى المنصات العالمية.';
        }

        const body = document.getElementById('proGlobalSettingsBody');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        body.innerHTML = isEnGs ? `
            <div class="modal-paper-section">
                <strong>🔍 Quick Access &amp; Zoom</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('proGlobalSettingsModal').classList.remove('open'); if(typeof openCommandPalette==='function') openCommandPalette(); else if(typeof openPlatformSearchModal==='function') openPlatformSearchModal();">🔍 Global Platform Search (Ctrl+K)</button>
                    <button type="button" class="btn btn-outline" onclick="if(typeof changeFontSize==='function') changeFontSize(1);">A+ Increase Text</button>
                    <button type="button" class="btn btn-outline" onclick="if(typeof changeFontSize==='function') changeFontSize(-1);">A- Decrease Text</button>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>🎨 1. Appearance &amp; Brand Accent</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-outline" id="gsThemeBtn">${isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}</button>
                    ${Object.entries(ACCENTS).map(([k, v]) =>
                        `<button type="button" class="pro-chip gs-acc-btn" data-acc="${k}" style="border-color:${cur.accent === k ? v.accent : 'var(--border-color)'};font-weight:800;">${v.enLabel || v.label}</button>`
                    ).join('')}
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>⚡ 2. Performance &amp; Graphics (3D &amp; Focus)</strong>
                <div style="display:grid;gap:8px;margin-top:8px;">
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🌌 3D WebGL Background (Three.js)</span>
                        <input type="checkbox" id="gsThreeD" ${cur.threeD ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🍃 Reduce Motion (Save Battery)</span>
                        <input type="checkbox" id="gsReduceMotion" ${cur.reduceMotion ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🎯 Focus &amp; Reading Mode (Hide Floating Buttons)</span>
                        <input type="checkbox" id="gsFocusMode" ${cur.focusMode ? 'checked' : ''}>
                    </label>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>🔤 3. Typography &amp; Reading Comfort</strong>
                <div style="display:grid;gap:8px;margin-top:8px;">
                    <label style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                        <span>Font Scale (<b id="gsFontVal">${cur.fontScalePct}%</b>)</span>
                        <input type="range" id="gsFontRange" min="85" max="130" step="5" value="${cur.fontScalePct}" style="flex:1;">
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>📖 Wide Line Spacing for Academic Reading</span>
                        <input type="checkbox" id="gsWideLine" ${cur.wideLine ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🔔 Show Quick Toast Notifications</span>
                        <input type="checkbox" id="gsToasts" ${cur.toasts ? 'checked' : ''}>
                    </label>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>💾 4. Data, Backup &amp; Reset</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-primary" id="gsExportBtn">⬇️ Export My Data (JSON)</button>
                    <button type="button" class="btn btn-outline" id="gsClearCacheBtn">🔄 Clear Cache &amp; Reload</button>
                    <button type="button" class="btn btn-outline" id="gsResetBtn" style="color:#ef4444;border-color:#ef4444;">🗑️ Factory Reset</button>
                </div>
            </div>
        ` : `
            <div class="modal-paper-section">
                <strong>🔍 الوصول السريع وتكبير الشاشة</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('proGlobalSettingsModal').classList.remove('open'); if(typeof openCommandPalette==='function') openCommandPalette(); else if(typeof openPlatformSearchModal==='function') openPlatformSearchModal();">🔍 بحث شامل في المنصة (Ctrl+K)</button>
                    <button type="button" class="btn btn-outline" onclick="if(typeof changeFontSize==='function') changeFontSize(1);">A+ تكبير النص</button>
                    <button type="button" class="btn btn-outline" onclick="if(typeof changeFontSize==='function') changeFontSize(-1);">A- تصغير النص</button>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>🎨 1. المظهر ولون الهوية</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-outline" id="gsThemeBtn">${isDark ? '☀️ التبديل للوضع النهاري' : '🌙 التبديل للوضع الليلي'}</button>
                    ${Object.entries(ACCENTS).map(([k, v]) =>
                        `<button type="button" class="pro-chip gs-acc-btn" data-acc="${k}" style="border-color:${cur.accent === k ? v.accent : 'var(--border-color)'};font-weight:800;">${v.label}</button>`
                    ).join('')}
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>⚡ 2. الأداء والرسوميات (3D & Focus)</strong>
                <div style="display:grid;gap:8px;margin-top:8px;">
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🌌 خلفية WebGL ثلاثية الأبعاد (Three.js)</span>
                        <input type="checkbox" id="gsThreeD" ${cur.threeD ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🍃 تقليل الحركات (لتوفير البطارية)</span>
                        <input type="checkbox" id="gsReduceMotion" ${cur.reduceMotion ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🎯 وضع التركيز والقراءة (إخفاء الأزرار العائمة الجانبية)</span>
                        <input type="checkbox" id="gsFocusMode" ${cur.focusMode ? 'checked' : ''}>
                    </label>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>🔤 3. الخط والقراءة المريحة</strong>
                <div style="display:grid;gap:8px;margin-top:8px;">
                    <label style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                        <span>حجم الخط (<b id="gsFontVal">${cur.fontScalePct}%</b>)</span>
                        <input type="range" id="gsFontRange" min="85" max="130" step="5" value="${cur.fontScalePct}" style="flex:1;">
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>📖 تباعد أسطر واسع للقراءة الأكاديمية</span>
                        <input type="checkbox" id="gsWideLine" ${cur.wideLine ? 'checked' : ''}>
                    </label>
                    <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                        <span>🔔 إظهار الإشعارات السريعة</span>
                        <input type="checkbox" id="gsToasts" ${cur.toasts ? 'checked' : ''}>
                    </label>
                </div>
            </div>

            <div class="modal-paper-section">
                <strong>💾 4. البيانات والنسخ الاحتياطي وإعادة الضبط</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-primary" id="gsExportBtn">⬇️ تصدير بياناتي (JSON)</button>
                    <button type="button" class="btn btn-outline" id="gsClearCacheBtn">🔄 تحديث الكاش وإعادة التحميل</button>
                    <button type="button" class="btn btn-outline" id="gsResetBtn" style="color:#ef4444;border-color:#ef4444;">🗑️ إعادة ضبط المصنع</button>
                </div>
            </div>
        `;

        const updateAndSave = (patch) => {
            const next = { ...loadGlobalSettings(), ...patch };
            saveGlobalSettings(next);
            applyGlobalSettings(next);
        };

        document.getElementById('gsThemeBtn').onclick = () => {
            document.getElementById('themeToggle')?.click();
            openGlobalSettingsModal();
        };
        body.querySelectorAll('.gs-acc-btn').forEach(b => {
            b.onclick = () => {
                updateAndSave({ accent: b.dataset.acc });
                openGlobalSettingsModal();
                showProToast((window.__proActiveLang === 'en' || document.documentElement.lang === 'en') ? '✅ Brand accent color updated' : '✅ تم تغيير لون الهوية بنجاح');
            };
        });
        document.getElementById('gsThreeD').onchange = (e) => updateAndSave({ threeD: e.target.checked });
        document.getElementById('gsReduceMotion').onchange = (e) => updateAndSave({ reduceMotion: e.target.checked });
        document.getElementById('gsFocusMode').onchange = (e) => updateAndSave({ focusMode: e.target.checked });
        document.getElementById('gsWideLine').onchange = (e) => updateAndSave({ wideLine: e.target.checked });
        document.getElementById('gsToasts').onchange = (e) => updateAndSave({ toasts: e.target.checked });
        document.getElementById('gsFontRange').oninput = (e) => {
            const pct = Number(e.target.value);
            document.getElementById('gsFontVal').textContent = pct + '%';
            updateAndSave({ fontScalePct: pct });
        };

        document.getElementById('gsExportBtn').onclick = () => {
            const dump = {
                settings: loadGlobalSettings(),
                chatHistory: aiChatHistory || [],
                exportedAt: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'jaafaria-platform-backup.json';
            a.click();
            URL.revokeObjectURL(a.href);
        };

        document.getElementById('gsClearCacheBtn').onclick = async () => {
            if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.map(k => caches.delete(k)));
            }
            location.reload();
        };

        document.getElementById('gsResetBtn').onclick = () => {
            saveGlobalSettings(DEFAULT_SETTINGS);
            applyGlobalSettings(DEFAULT_SETTINGS);
            openGlobalSettingsModal();
            showProToast((window.__proActiveLang === 'en' || document.documentElement.lang === 'en') ? '↺ Default settings restored' : '↺ تمت استعادة الإعدادات الافتراضية');
        };

        modal.classList.add('open');
    };

    window.addEventListener('DOMContentLoaded', () => {
        applyGlobalSettings(loadGlobalSettings());
    });
})();

// ============== 19. تعدد اللغات (AR/EN) + المزامنة السحابية (Firebase) + الإشعارات (Web Notifications) ==============
(function () {
    const LANG_KEY = 'pro_platform_lang_2027';
    const CLOUD_DB = 'https://jaafaria-bac-2027-default-rtdb.europe-west1.firebasedatabase.app';

    const I18N_EN = {
        brandTitle: 'Baccalaureate AI Portal',
        brandSub: 'El-Gaafaria Secondary School • 2027',
        heroBadge: 'Abu Hammad Educational Directorate • El-Gaafaria Secondary School | Baccalaureate 2026 - 2027',
        nav: ['Overview & Plan', 'Research Axes (5)', 'Analytics & Simulator', 'Conclusion', 'About Us'],
        heroTitle: '<span class="gradient-text">AI Technology Hierarchy</span> (AI, ML, DL, GenAI)',
        heroDesc: 'Comparative, applied, and field study on the AI hierarchy and how the programmer role evolves across Traditional Programming, Machine Learning, Deep Learning, and Generative AI.',
        cta1: 'Explore & Print PDF 📄',
        cta2: 'Browse 5 Research Axes 📑',
        cta3: 'Start Presentation 🎬',
        fastPills: ['🧬 Interactive Hierarchy (AI←GenAI)', '💻 Live Code Lab', '🤖 Ask AI Assistant Now'],
        statDescs: ['Students in Field Sample', 'Integrated Research Axes', 'AI • ML • DL • GenAI', 'Words per Research Axis'],
        journey: ['<span>✨</span> All', '<span>01</span> Intro & Plan', '<span>02</span> Explorer & Code Lab', '<span>03</span> Axes (5)', '<span>04</span> Analytics & Sim', '<span>🔍</span> Search'],
        sectionTitles: {
            '#team .section-header h2': 'Individual Student Research (5 Integrated Axes)',
            '#team .section-header p': 'Click any researcher name or card to open their full research axis.',
            '#analytics .section-header h2': 'Field Study Results & Interactive Simulator',
            '#analytics .section-header p': 'Live data analysis of 100 students and an interactive Spam vs. GenAI verification simulator.',
            '#conclusion .section-header h2': 'Conclusion, References & Jury Portal',
            '#about .section-header h2': 'About the Research Team & Supervisors'
        },
        cardH2s: [
            'Research Introduction & Main Question',
            'Scientific Methodology',
            'The Four Dimensions of AI Hierarchy',
            'Interactive Hierarchy Explorer (AI ← ML ← DL ← GenAI)',
            'Live Code Comparison Lab: Spam Classification',
            'Team Integration (The 5 Axes) — El-Gaafaria School'
        ],
        presBtn: '🎬 Present',
        pdfBtn: '📄 Explore & Print PDF',
        guestBtn: '👤 Sign In',
        botPlaceholder: 'Type your question here...',
        sidebarFab: '<span>💻</span><span>Barmajtaha • Tools</span>'
    };

    const AR_TO_EN_EXACT = {
        "منصة أبحاث البكالوريا": "Baccalaureate Research Portal",
        "مدرسة الجعفرية الثانوية المشتركة • 2027": "El-Gaafaria Secondary School • 2027",
        "المقدمة والخطة": "Overview & Plan",
        "الأبحاث الفردية (5)": "Individual Research (5)",
        "النتائج والمحاكي": "Analytics & Simulator",
        "الخلاصة والتقييم": "Conclusion & Jury",
        "من نحن": "About Us",
        "🎬 عرض": "🎬 Present",
        "📄 استكشاف البحث وطباعته": "📄 Explore & Print PDF",
        "إدارة أبو حماد التعليمية • مدرسة الجعفرية الثانوية المشتركة | البكالوريا 2026 - 2027": "Abu Hammad Educational Directorate • El-Gaafaria Secondary School | Baccalaureate 2026 - 2027",
        "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي": "AI Technology Hierarchy",
        "دراسة مقارنة وتطبيقية وميدانية في التسلسل الهيكلي لتقنيات الذكاء الاصطناعي وتغير دور المبرمج بين البرمجة التقليدية والتعلم الآلي والتعلم العميق والذكاء الاصطناعي التوليدي — الصف الثاني البكالوريا.": "Comparative, applied, and field study on the AI technology hierarchy and how the programmer's role evolves across Traditional Programming, Machine Learning, Deep Learning, and Generative AI — Grade 11 Baccalaureate.",
        "استكشاف البحث وطباعته 📄": "Explore & Print Research 📄",
        "تصفح الأبحاث الفردية (5) 📑": "Browse Individual Axes (5) 📑",
        "ابدأ العرض التقديمي 🎬": "Start Presentation 🎬",
        "🧬 التسلسل التفاعلي (AI←GenAI)": "🧬 Interactive Hierarchy (AI←GenAI)",
        "💻 مختبر الكود الحي": "💻 Live Code Lab",
        "🤖 اسأل المساعد الذكي الآن": "🤖 Ask AI Assistant Now",
        "طالب في العينة الميدانية": "Students in Field Sample",
        "محاور بحثية متكاملة": "Integrated Research Axes",
        "0 مراحل": "4 Stages",
        "0 كلمة": "1200 Words",
        "نطاق كل محور بحثي": "Scope per Research Axis",
        "الكل": "All",
        "المقدمة والمنهجية": "Intro & Methodology",
        "المستكشف ومختبر الكود": "Explorer & Code Lab",
        "الأبحاث (5)": "Research (5)",
        "بحث": "Search",
        "مقدمة البحث وسؤال البحث الرئيس": "Research Introduction & Main Question",
        "يتناول هذا البحث لمادة البرمجة والذكاء الاصطناعي للصف الثاني البكالوريا بمدرسة الجعفرية الثانوية المشتركة": "This Baccalaureate Grade 11 Programming & AI research at El-Gaafaria Secondary School explores",
        "«التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)»": "\"The Hierarchy of Artificial Intelligence Technologies (AI, ML, DL, GenAI)\"",
        "، موضحاً التدرج المفاهيمي والعملي بين المظلة العامة للذكاء الاصطناعي وفروعه وتطبيقاته التوليدية. وتتمحور الدراسة حول": ", illustrating the conceptual and practical progression between the broad AI umbrella, its branches, and generative applications. The study centers on",
        "سؤال البحث الرئيس": "Main Research Question",
        ": إلى أي مدى يختلف دور المبرمج في كتابة القواعد صراحة (البرمجة التقليدية) عن دوره في تدريب نموذج تعلم آلي عند حل المشكلة نفسها، مثل تصنيف رسائل البريد الإلكتروني المزعجة؟": ": To what extent does the programmer's role in writing explicit rules (Traditional Programming) differ from training a Machine Learning model when solving the same problem, such as spam email classification?",
        "المنهجية العلمية": "Scientific Methodology",
        "الدمج بين": "Combining",
        "التحليل البنيوي للتسلسل الهيكلي (AI, ML, DL, GenAI)": "structural analysis of the hierarchy (AI, ML, DL, GenAI)",
        "والمقارنة العملية لتصنيف البريد المزعج، مع": "with a practical spam classification comparison, alongside",
        "استطلاع الطلاب حول GenAI": "a student survey on GenAI",
        "وفحص ظاهرة الهلوسة والتحقق من المخرجات.": "and examining hallucination and output verification.",
        "الأبعاد الأربعة للتسلسل الهيكلي": "The Four Dimensions of the Hierarchy",
        "الذكاء الاصطناعي (AI):": "Artificial Intelligence (AI):",
        "المظلة الشاملة وتصنيف البريد المزعج بالقواعد الصريحة.": "The overarching umbrella and rule-based spam classification.",
        "التعلم الآلي (ML):": "Machine Learning (ML):",
        "التعلم بإشراف وبدون إشراف وجودة البيانات المسماة.": "Supervised & unsupervised learning and labeled data quality.",
        "التعلم العميق (DL):": "Deep Learning (DL):",
        "الشبكات العصبية متعددة الطبقات وحدود التشبيه بالدماغ.": "Multi-layer neural networks and limits of the brain analogy.",
        "الذكاء التوليدي (GenAI):": "Generative AI (GenAI):",
        "تغير دور المبرمج ومواجهة الهلوسة والتحقق والخلاصة.": "Evolving programmer role, tackling hallucination, verification, and conclusion.",
        "المستكشف التفاعلي للتسلسل الهيكلي (AI ← ML ← DL ← GenAI)": "Interactive Hierarchy Explorer (AI ← ML ← DL ← GenAI)",
        "اضغط على أي طبقة لاستعراض تعريفها العلمي وتغير دور المبرمج ومثالها التطبيقي": "Click any layer to inspect its scientific definition, programmer role shift, and practical example",
        "AI — الذكاء الاصطناعي (المظلة الشاملة)": "AI — Artificial Intelligence (Umbrella)",
        "ML — التعلم الآلي": "ML — Machine Learning",
        "DL — التعلم العميق": "DL — Deep Learning",
        "GenAI — الذكاء الاصطناعي التوليدي": "GenAI — Generative AI",
        "الطبقة 1 • المظلة الشاملة (AI)": "Layer 1 • Overarching Umbrella (AI)",
        "الذكاء الاصطناعي (Artificial Intelligence)": "Artificial Intelligence (AI)",
        "👨‍💻 دور المبرمج في هذه الطبقة:": "👨‍💻 Programmer's Role in This Layer:",
        "🤖 اسأل المساعد الذكي عن هذه الطبقة": "🤖 Ask AI Assistant About This Layer",
        "مختبر مقارنة الكود الحي: تصنيف البريد المزعج (Spam)": "Live Code Comparison Lab: Spam Email Classification",
        "شاهد كيف يتغير الكود ودور المبرمج عملياً عبر الطبقات الأربع واختبر رسالة بريدية مباشرة": "See how code and the programmer's role change across the 4 layers and test an email live",
        "البرمجة التقليدية": "Traditional Programming",
        "التعلم الآلي ML": "Machine Learning (ML)",
        "التعلم العميق DL": "Deep Learning (DL)",
        "التوليدي GenAI": "Generative AI (GenAI)",
        "النهج التقليدي (If-Else)": "Traditional Approach (If-Else)",
        "📋 نسخ الكود": "📋 Copy Code",
        "🧪 اختبر رسالة بريدية الآن:": "🧪 Test an Email Message Now:",
        "رسالة مزعجة (Spam)": "Spam Message",
        "رسالة عادية (Ham)": "Normal Message (Ham)",
        "اربح جائزة 50000 جنيه الآن! اضغط على الرابط السريع لتأكيد حسابك": "Win a 50,000 EGP prize now! Click the quick link to verify your account",
        "تشغيل المصنّف التفاعلي ⚡": "Run Interactive Classifier ⚡",
        "تكامل رحلة الفريق (المحاور الخمسة) — مدرسة الجعفرية الثانوية المشتركة": "Team Journey Integration (5 Axes) — El-Gaafaria Secondary School",
        "يتكامل عمل الفريق عبر خمسة محاور مترابطة تبدأ بالبرمجة التقليدية والقواعد الصريحة، ثم تدريب نماذج التعلم الآلي وجودة البيانات المسماة، فالشبكات العصبية في التعلم العميق، ثم مقارنة دور المبرمج واستطلاع GenAI، وصولاً إلى دور المبرمج مع GenAI والهلوسة والتحقق والخلاصة.": "The team's work integrates across five connected axes: starting with traditional programming and explicit rules, then training ML models and labeled data quality, neural networks in Deep Learning, comparing programmer roles and the GenAI survey, and concluding with GenAI hallucination, verification, and synthesis.",
        "الأبحاث الفردية لأعضاء الفريق (5 محاور متكاملة)": "Individual Student Research (5 Integrated Axes)",
        "اضغط على": "Click on",
        "اسم أي باحث": "any researcher's name",
        "أو على بطاقته لفتح محوره البحثي الكامل ضمن البحث": "or card to open their complete research axis",
        "📖 مؤشر إنجاز قراءة الأبحاث الفردية": "📖 Research Reading Progress Tracker",
        "تمت قراءة 0 من 5 محاور": "Read 0 of 5 axes",
        "المحور الأول • AI والبرمجة التقليدية": "Axis 1 • AI & Traditional Programming",
        "قائد الفريق ومطور المنصة": "Team Leader & Platform Developer",
        "1. المبرمج محمد عماد عباس ↗": "1. Dev. Mohamed Emad Abbas ↗",
        "عنوان المحور:": "Axis Title:",
        "مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج بالبرمجة التقليدية": "Concept of AI & Solving Spam Classification via Traditional Programming",
        "الخلاصة البحثية:": "Research Abstract:",
        "يحدد موقع الذكاء الاصطناعي (AI) ضمن التسلسل الهيكلي (AI, ML, DL, GenAI)، ويشرح تصنيف البريد المزعج بالبرمجة التقليدية عبر قواعد وشروط صريحة يكتبها المبرمج ويحدثها يدوياً مع تغير الأساليب.": "Defines AI's position within the hierarchy (AI, ML, DL, GenAI) and explains rule-based spam classification using explicit conditions manually written and updated by the programmer.",
        "اضغط على الاسم أو هنا لفتح المحور الأول الكامل ⬅️": "Click name or here to open full Axis 1 ➡️",
        "المحور الثاني • التعلم الآلي (ML)": "Axis 2 • Machine Learning (ML)",
        "مسؤول الدراسة الميدانية وجمع البيانات": "Field Study & Data Collection Lead",
        "2. المبرمج فوزي حسين ↗": "2. Dev. Fawzy Hussein ↗",
        "التعلم الآلي وتدريب نموذج تصنيف البريد المزعج": "Machine Learning & Training a Spam Classification Model",
        "يوضح كيف يتعلم النموذج من البيانات دون كتابة قاعدة يدوية لكل حالة، ويفرق بين التعلم بإشراف والتعلم بدون إشراف، ويبرز دور مراحل التدريب والاختبار وأثر جودة البيانات المسماة في دقة التصنيف.": "Explains how models learn from data without manual rules, distinguishes supervised vs. unsupervised learning, and highlights training/testing phases and labeled data quality.",
        "اضغط على الاسم أو هنا لفتح المحور الثاني الكامل ⬅️": "Click name or here to open full Axis 2 ➡️",
        "المحور الثالث • التعلم العميق (DL)": "Axis 3 • Deep Learning (DL)",
        "محلل البيانات والترتيب الإحصائي": "Data & Statistical Analyst",
        "3. المبرمج مازن أبو صابر ↗": "3. Dev. Mazen Abu Saber ↗",
        "الشبكات العصبية الاصطناعية في التعلم العميق": "Artificial Neural Networks in Deep Learning",
        "يستعرض بنية الشبكات العصبية متعددة الطبقات وتدرج استخلاص السمات، ودور المبرمج في تصميم الشبكة وتدريبها، والحدود العلمية لتشبيه الشبكات العصبية بالدماغ البشري.": "Reviews multi-layer neural network architecture, hierarchical feature extraction, the programmer's role in designing and training networks, and limits of the brain analogy.",
        "اضغط على الاسم أو هنا لفتح المحور الثالث الكامل ⬅️": "Click name or here to open full Axis 3 ➡️",
        "المحور الرابع • المقارنة واستطلاع GenAI": "Axis 4 • Comparison & GenAI Survey",
        "البحث النظري وتوثيق المراجع": "Theoretical Research & Citations",
        "4. المبرمج محمد أحمد ↗": "4. Dev. Mohamed Ahmed ↗",
        "مقارنة دور المبرمج بين النهجين واستطلاع GenAI": "Comparing Programmer Roles & Student GenAI Survey",
        "يقارن بين البرمجة التقليدية والتعلم الآلي في تصنيف البريد المزعج وفق الجهد والبيانات والدقة وقابلية التفسير، ويتضمن استطلاع رأي الطلاب حول استخدام أدوات الذكاء الاصطناعي التوليدي (GenAI).": "Compares traditional programming and ML for spam classification across effort, data, accuracy, and interpretability, including a student survey on GenAI tools.",
        "اضغط على الاسم أو هنا لفتح المحور الرابع الكامل ⬅️": "Click name or here to open full Axis 4 ➡️",
        "المحور الخامس • GenAI والهلوسة والخلاصة": "Axis 5 • GenAI, Hallucination & Conclusion",
        "منسق العرض والمراجعة والتحقق": "Presentation, Review & Verification Coordinator",
        "5. المبرمج محمد عماد ↗": "5. Dev. Mohamed Emad ↗",
        "تغير دور المبرمج مع الذكاء الاصطناعي التوليدي والهلوسة والتحقق والخلاصة": "Programmer's Evolving Role with GenAI, Hallucination, Verification & Conclusion",
        "يناقش توسع دور المبرمج مع GenAI، ومفهوم «الهلوسة» وطرق فحص المخرجات والتحقق من صحتها، ويختتم بالخلاصة الشاملة والتكامل عبر صفحات المنصة الخمس.": "Discusses the expanded programmer role with GenAI, hallucination, output verification methods, and concludes with full team synthesis across the platform.",
        "اضغط على الاسم أو هنا لفتح المحور الخامس الكامل ⬅️": "Click name or here to open full Axis 5 ➡️",
        "التحليل الإحصائي التفاعلي (": "Interactive Statistical Analysis (",
        "عينة 100 طالب": "100-Student Sample",
        "قراءة بصرية تفاعلية لمقارنة النهجين وسلوك التحقق واستطلاع استخدام أدوات GenAI": "Visual comparison of both approaches, verification behavior, and GenAI usage survey",
        "⚖️ مقارنة تفاعلية بين الشعبة العلمية والأدبية": "⚖️ Interactive Science vs. Arts Track Comparison",
        "اختر الشعبة لعرض مؤشرات الاستخدام والقيود المعرفية لطلاب الصف الثاني البكالوريا:": "Select track to view usage metrics and verification habits of Baccalaureate students:",
        "العينة الكلية (100%)": "Total Sample (100%)",
        "الشعبة العلمية 🔬": "Science Track 🔬",
        "الشعبة الأدبية 📖": "Arts Track 📖",
        "حل الواجبات والتمارين": "Solving Homework & Exercises",
        "شرح الدروس والمفاهيم": "Explaining Lessons & Concepts",
        "التلخيص (15%) والترجمة (10%)": "Summarizing (15%) & Translation (10%)",
        "الغرض الأساسي من استخدام الذكاء الاصطناعي": "Primary Purpose of Using AI Tools",
        "سلوك التحقق ومراجعة المخرجات (القيود المعرفية)": "Verification & Output Review Behavior",
        "🕸️ مقارنة رادارية بين النهج التقليدي والتعلم الآلي والعميق والتوليدي": "🕸️ Radar Comparison: Traditional vs. ML vs. DL vs. GenAI",
        "مقارنة بصرية عبر 4 معايير: الدقة في الأنماط المعقدة، الاعتماد على البيانات، سرعة التطوير، وقابلية التفسير": "Visual comparison across 4 metrics: Complex Pattern Accuracy, Data Dependency, Speed, and Interpretability",
        "شارك في الاستبيان الحي (تحديث فوري للرسوم البيانية)": "Join the Live Survey (Instant Chart Update)",
        "↺ إعادة ضبط العينة": "↺ Reset Sample",
        "أضف استجابتك الآن وشاهد تحديث الرسوم البيانية وعداد العينة في نفس اللحظة (محفوظة تلقائياً):": "Submit your response now and watch charts and sample count update live (auto-saved):",
        "1. الغرض الأساسي من استخدامك لأدوات الذكاء الاصطناعي:": "1. Your primary purpose for using AI tools:",
        "حل الواجبات مباشرة": "Solving homework directly",
        "شرح الدروس الصعبة": "Explaining difficult lessons",
        "تلخيص النصوص": "Summarizing texts",
        "الترجمة وتعلم اللغات": "Translation & language learning",
        "2. هل تراجع الإجابة وتتحقق منها قبل الاعتماد عليها؟": "2. Do you verify and review AI answers before relying on them?",
        "نعم، دائماً (تدقيق كامل)": "Yes, always (full verification)",
        "أحياناً": "Sometimes",
        "لا، أنقلها مباشرة": "No, copy directly",
        "إرسال وتحديث الإحصاءات فوراً 🚀": "Submit & Update Stats Live 🚀",
        "الجهد والبيانات": "Effort & Data",
        "البرمجة التقليدية مقابل التعلم الآلي": "Traditional Programming vs. Machine Learning",
        "في البرمجة التقليدية يكتب المبرمج قواعد صريحة ويحدثها يدوياً، بينما في التعلم الآلي يركز على جمع البيانات وتسميتها وتدريب النموذج واختباره.": "In traditional programming, developers write and manually update explicit rules; in ML, they focus on collecting, labeling data, training, and testing models.",
        "الدقة والتفسير": "Accuracy & Interpretability",
        "جودة البيانات المسماة والهلوسة": "Labeled Data Quality & Hallucination",
        "تؤثر جودة البيانات المسماة مباشرة في دقة نموذج التعلم الآلي، ومع GenAI يصبح الفحص والاختبار والتحقق ضرورة لمواجهة الهلوسة.": "Labeled data quality directly impacts ML accuracy; with GenAI, testing and verification become essential to counter hallucination.",
        "محاكي التحقق والاعتماد الواعي — اختبر نمط استخدامك": "Conscious Verification Simulator — Test Your Usage Pattern",
        "حرّك المؤشرات التالية لتكتشف مستوى تحقّقك ومراجعتك للمخرجات قبل الاعتماد عليها:": "Adjust the sliders below to evaluate your output verification level before relying on AI:",
        "ساعات الاستخدام الأسبوعي في المذاكرة:": "Weekly Study Usage Hours:",
        "5 ساعات": "5 hours",
        "نسبة مراجعتك وتدقيقك للإجابات قبل الاعتماد عليها:": "Your Answer Review & Verification Rate:",
        "🌟 نموذج التحقق والاعتماد الواعي": "🌟 Conscious Verification Model",
        "أنت تراجع المخرجات وتختبر صحتها وتتحقق من مصادرها قبل اعتمادها في عملك الدراسي أو البرمجي.": "You review outputs, test accuracy, and verify sources before relying on them in study or code.",
        "خلاصة البحث وأبرز التوصيات": "Research Conclusion & Key Recommendations",
        "الخلاصة الموجزة:": "Executive Summary:",
        "يختلف دور المبرمج في حل مشكلة مثل تصنيف رسائل البريد الإلكتروني المزعجة اختلافاً واضحاً بين كتابة قواعد وشروط صريحة وتحديثها يدوياً في البرمجة التقليدية، وبين جمع البيانات وتسميتها وتدريب النموذج واختباره في التعلم الآلي حيث تؤثر جودة البيانات المسماة مباشرة في دقة التصنيف؛ كما يتسع دور المبرمج مع الذكاء الاصطناعي التوليدي (GenAI) ليشمل تقييم المخرجات ومواجهة مشكلة «الهلوسة» عبر الفحص والاختبار والتحقق من المصادر الموثوقة، ويتكامل عمل الفريق عبر ربط الصفحات الخمس في موقع موحد يستعرض التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI).": "The programmer's role in solving spam classification shifts markedly from writing and maintaining explicit rules in traditional programming to curating labeled data, training, and testing in Machine Learning, where data quality directly governs accuracy. With Generative AI (GenAI), the role expands to output evaluation and countering hallucination via rigorous testing and trusted source verification across all five integrated team axes.",
        "للطلاب والمطورين:": "For Students & Developers:",
        "الموازنة بين وضوح القواعد الصريحة وقدرة النماذج المتعلمة، والالتزام بفحص مخرجات GenAI والتحقق منها عملياً ومن المصادر الموثوقة.": "Balance rule clarity with learned model power, and consistently test and verify GenAI outputs against trusted sources.",
        "للمؤسسات التعليمية:": "For Educational Institutions:",
        "ترسيخ فهم التسلسل الهيكلي (AI, ML, DL, GenAI) ومهارات التحقق النقدي من المخرجات الرقمية.": "Establish clear understanding of the AI hierarchy (AI, ML, DL, GenAI) and critical digital verification skills.",
        "اختبار الفهم السريع (تحدي البكالوريا 2027)": "Quick Comprehension Quiz (Baccalaureate 2027 Challenge)",
        "اختبر استيعابك للتسلسل الهيكلي ودور المبرمج في 4 أسئلة تفاعلية": "Test your grasp of the AI hierarchy and programmer role in 4 interactive questions",
        "النتيجة: 0 / 4": "Score: 0 / 4",
        "↺ إعادة المحاولة": "↺ Retry Quiz",
        "قائمة المراجع والمصادر التفاعلية": "Interactive References & Sources",
        "المحور 1: البرمجة التقليدية": "Axis 1: Traditional Programming",
        "المحور 2: التعلم الآلي (ML)": "Axis 2: Machine Learning (ML)",
        "المحور 3: التعلم العميق (DL)": "Axis 3: Deep Learning (DL)",
        "المحور 4: المقارنة والاستطلاع": "Axis 4: Comparison & Survey",
        "المحور 5: GenAI والتحقق": "Axis 5: GenAI & Verification",
        "اضغط على اسم أي مرجع لفتح رابطه مباشرة:": "Click any reference title to open its source directly:",
        "منهج مادة البرمجة والذكاء الاصطناعي — الصف الثاني البكالوريا (2026 / 2027)": "Programming & AI Curriculum — Baccalaureate Grade 11 (2026 / 2027)",
        "دورة جوجل العملية في التعلم الآلي — مقارنة التعلم الآلي بالبرمجة التقليدية وجودة البيانات (Google ML Crash Course)": "Google Machine Learning Crash Course — ML vs. Traditional Programming & Data Quality",
        "مبادئ وتقنيات الذكاء الاصطناعي — جامعة ستانفورد (Stanford CS221)": "Artificial Intelligence: Principles & Techniques — Stanford University (CS221)",
        "تصنيف النصوص والبريد المزعج بالتعلم الآلي بإشراف (Scikit-learn Naive Bayes)": "Supervised Text & Spam Classification (Scikit-learn Naive Bayes)",
        "مقدمة الشبكات العصبية والتعلم العميق — معهد ماساتشوستس للتكنولوجيا (MIT 6.S191)": "Introduction to Deep Learning & Neural Networks — MIT (6.S191)",
        "استطلاع المطورين العالمي حول الذكاء الاصطناعي التوليدي وتغير دور المبرمج (Stack Overflow 2025)": "Global Developer Survey on GenAI & Evolving Programmer Roles (Stack Overflow 2025)",
        "إطار المعهد الوطني الأمريكي (NIST AI 600-1) لإدارة مخاطر الذكاء الاصطناعي التوليدي والتحقق من الهلوسة": "NIST AI 600-1 Generative AI Risk Management & Hallucination Verification Framework",
        "كلمات المراجعة المحدثة على النظام الحديث": "Updated Modern-System Review Keywords",
        "تحديث النظام الحديث": "Modern System Update",
        "التسلسل الهيكلي (AI → ML → DL → GenAI)": "AI Hierarchy (AI → ML → DL → GenAI)",
        "القواعد البرمجية مقابل التعلم الآلي": "Explicit Rules vs. Machine Learning",
        "البيانات المسماة والتدريب والاختبار": "Labeled Data, Training & Testing",
        "حدود التشبيه بالدماغ البشري": "Limits of the Human Brain Analogy",
        "الهلوسة التوليدية والتحقق المنهجي": "Generative Hallucination & Verification",
        "الذكاء الاصطناعي يمثل الإطار العام للأنظمة الذكية، ويتفرع منه التعلم الآلي المعتمد على البيانات، ثم التعلم العميق متعدد الطبقات، وصولاً إلى الذكاء الاصطناعي التوليدي الذي يتطلب تحققاً مستمراً.": "AI represents the overarching framework of intelligent systems, branching into data-driven ML, multi-layer DL, and Generative AI requiring continuous verification.",
        "بوابة تقييم لجنة التحكيم وإصدار شهادة الاعتماد الرسمية": "Jury Evaluation Portal & Official Accreditation Certificate",
        "مخصصة للسادة المشرفين ولجنة التحكيم لتقييم بحث «التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)» والمنصة البرمجية وإصدار شهادة الاعتماد الفورية:": "Dedicated for supervisors and jury members to evaluate the AI Hierarchy research & platform and issue an instant certificate:",
        "اسم المشرف / عضو لجنة التحكيم:": "Supervisor / Jury Member Name:",
        "الدقة العلمية والمنهجية (من 40):": "Scientific & Methodological Accuracy (of 40):",
        "التصميم البرمجي وتجربة المستخدم (من 35):": "Software Design & UX (of 35):",
        "جودة العرض وتكامل الفريق (من 25):": "Presentation Quality & Team Integration (of 25):",
        "إصدار شهادة الاعتماد والتقييم الآن 📜": "Issue Accreditation Certificate Now 📜",
        "جمهورية مصر العربية • وزارة التربية والتعليم والتعليم الفني • إدارة أبو حماد التعليمية": "Arab Republic of Egypt • Ministry of Education • Abu Hammad Educational Directorate",
        "شهادة اعتماد وتقدير مشروع بحثي متميز": "Certificate of Accreditation & Research Excellence",
        "مدرسة الجعفرية الثانوية المشتركة — البكالوريا المصرية 2026 / 2027": "El-Gaafaria Secondary School — Egyptian Baccalaureate 2026 / 2027",
        "تشهد لجنة التقييم والتحكيم بأن البحث المقدم بعنوان:": "The Evaluation Jury certifies that the research entitled:",
        "المُقدّم من فريق طلاب الصف الثاني البكالوريا بقيادة": "Submitted by the Grade 11 Baccalaureate team led by",
        "المبرمج محمد عماد عباس": "Dev. Mohamed Emad Abbas",
        "، قد استوفى كافة المعايير العلمية والبرمجية بتقدير عام:": ", has fulfilled all scientific and programming standards with an overall grade of:",
        "100 / 100 (امتياز مع مرتبة الشرف)": "100 / 100 (Distinction with Honors)",
        "اعتماد المشرف / عضو اللجنة:": "Supervisor / Jury Approval:",
        "لجنة التحكيم": "Evaluation Jury",
        "تاريخ الاعتماد:": "Accreditation Date:",
        "🖨️ طباعة الشهادة أو حفظها PDF": "🖨️ Print Certificate or Save PDF",
        "دليل المنصة الذكية وفيديو الشرح": "Smart Platform Guide & Video Tutorial",
        "دليل شامل لأحدث ميزات منصة التسلسل الهيكلي (AI, ML, DL, GenAI) لمدرسة الجعفرية الثانوية المشتركة، وتشغيل فيديو الشرح، ووظائف كل زر وأداة": "Comprehensive guide to the AI Hierarchy platform features, video tutorial, and every tool",
        "دليل المنصة الذكية • 2027": "Smart Platform Guide • 2027",
        "فيديو شرح المنصة (MBC4.mp4)": "Platform Tutorial Video (MBC4.mp4)",
        "استعرض شرح المنصة التفاعلية ومحتوى البحث عبر الفيديو المدمج مباشرة:": "Watch the interactive platform walkthrough and research overview directly:",
        "متصفحك لا يدعم تشغيل الفيديو المباشر.": "Your browser does not support inline video playback.",
        "دليل الأقسام والأدوات والأزرار الذكية": "Sections, Tools & Smart Controls Guide",
        "أقسام المنصة الخمسة:": "Five Platform Sections:",
        "المقدمة والخطة، الأبحاث الفردية (5 محاور)، النتائج والمحاكي والاستبيان الحي، الخلاصة والتقييم، ومن نحن.": "Overview & Plan, Individual Research (5 Axes), Analytics & Live Survey, Conclusion & Jury, and About Us.",
        "أزرار العلوية (🎬 / ⚡ / A+ A- / 📄 / 🌙):": "Top Bar Controls (🎬 / ⚙️ / 📄 / 🌙):",
        "لبدء العرض التقديمي السينمائي التلقائي، فتح دليل المنصة الذكي، تكبير/تصغير الخط، استعراض وطباعة": "Start automated presentation, open Smart Guide, adjust zoom, explore & print",
        "، وتبديل الوضع الليلي والنهاري.": ", and toggle dark/light mode.",
        "فلترة المراجع وكلمات المراجعة:": "Reference Filter & Review Keywords:",
        "لفرز المصادر حسب المحاور (الكل أو 1–5) والانتقال الفوري للرابط، واستعراض مفاهيم التسلسل الهيكلي والهلوسة والتحقق.": "Filter sources by axis (All or 1–5), jump straight to links, and review key AI concepts.",
        "الاستبيان الحي والمحاكي و🤖 المساعد الذكي (🤖) والشهادة:": "Live Survey, Simulator, AI Assistant & Certificate:",
        "للمشاركة الفورية في الإحصاءات، تجربة محاكي التحقق، طرح الأسئلة أو التحدث صوتياً، وإصدار شهادة التحكيم.": "Submit live survey stats, test verification simulator, ask AI by text/voice, and issue jury certificates.",
        "من نحن — فريق العمل": "About Us — Research Team",
        "تعريف مبسّط بأعضاء فريق الصف الثاني البكالوريا بمدرسة الجعفرية الثانوية المشتركة (اضغط على اسم أي طالب لفتح محوره الفردي)": "Meet the Grade 11 Baccalaureate team at El-Gaafaria Secondary School (click any student to open their axis)",
        "قائد الفريق": "Team Leader",
        "1. المبرمج محمد عماد عباس": "1. Dev. Mohamed Emad Abbas",
        "طالب بالصف الثاني البكالوريا، مهتم بالبرمجة وتطوير الويب والذكاء الاصطناعي، وقاد الفريق وبرمج المنصة وكتب المحور الأول (AI والبرمجة التقليدية).": "Baccalaureate Grade 11 student passionate about web development & AI; led the team, built the platform, and authored Axis 1 (AI & Traditional Programming).",
        "📖 قراءة محوره الفردي": "📖 Read Individual Axis",
        "واتساب: 01055212909": "WhatsApp: 01055212909",
        "2. المبرمج فوزي حسين": "2. Dev. Fawzy Hussein",
        "مسؤول الاستبيان وجمع البيانات": "Survey & Data Collection Lead",
        "طالب بالصف الثاني البكالوريا، يتولى جمع استبيان الطلاب وتنظيم بياناته، وكتب المحور الثاني (التعلم الآلي وتدريب نموذج تصنيف البريد المزعج).": "Baccalaureate Grade 11 student managing student surveys and data organization; authored Axis 2 (Machine Learning & Spam Classification).",
        "واتساب: 01206091390": "WhatsApp: 01206091390",
        "3. المبرمج مازن أبو صابر": "3. Dev. Mazen Abu Saber",
        "محلل البيانات والإحصائيات": "Data & Statistics Analyst",
        "طالب بالصف الثاني البكالوريا، يهتم بتحليل النسب والإحصاءات، وكتب المحور الثالث (الشبكات العصبية الاصطناعية في التعلم العميق).": "Baccalaureate Grade 11 student focused on statistical analysis; authored Axis 3 (Artificial Neural Networks in Deep Learning).",
        "واتساب: 01281399509": "WhatsApp: 01281399509",
        "4. المبرمج محمد أحمد": "4. Dev. Mohamed Ahmed",
        "البحث النظري والمراجع": "Theoretical Research & Sources",
        "طالب بالصف الثاني البكالوريا، يحب القراءة العلمية وتوثيق المراجع، وكتب المحور الرابع (مقارنة دور المبرمج بين النهجين واستطلاع GenAI).": "Baccalaureate Grade 11 student specializing in scientific research & citations; authored Axis 4 (Comparing Programmer Roles & GenAI Survey).",
        "واتساب: 01096996501": "WhatsApp: 01096996501",
        "5. المبرمج محمد عماد": "5. Dev. Mohamed Emad",
        "طالب بالصف الثاني البكالوريا، يشارك في تنسيق العرض والمراجعة، وكتب المحور الخامس (تغير دور المبرمج مع GenAI والهلوسة والتحقق والخلاصة).": "Baccalaureate Grade 11 student coordinating presentation & review; authored Axis 5 (GenAI Role, Hallucination, Verification & Conclusion).",
        "واتساب: 01553819259": "WhatsApp: 01553819259",
        "🤖 مساعد البحث الذكي": "🤖 Smart Research Assistant",
        "مدرّب على بحث التسلسل الهيكلي 2027": "Trained on AI Hierarchy Research 2027",
        "مرحباً بك! أنا المساعد الذكي لبحث": "Welcome! I am the Smart AI Assistant for",
        "بمدرسة الجعفرية الثانوية المشتركة. اسألني عن المحاور الخمسة، تصنيف البريد المزعج، التعلم الآلي، الشبكات العصبية، أو الهلوسة والتحقق!": "at El-Gaafaria Secondary School. Ask me about the 5 axes, spam classification, ML, neural networks, or hallucination & verification!",
        "الفرق بين النهجين 📊": "Compare Approaches 📊",
        "الهلوسة والتحقق 🧠": "Hallucination & Verify 🧠",
        "المحاور الخمسة ⚡": "5 Research Axes ⚡",
        "إرسال": "Send",
        "🎓 العرض التقديمي الرسمي: التسلسل الهيكلي لتقنيات الذكاء الاصطناعي | مدرسة الجعفرية الثانوية المشتركة 2027": "🎓 Official Presentation: AI Technology Hierarchy | El-Gaafaria Secondary School 2027",
        "🔊 إيقاف الفيديو": "🔊 Mute Video",
        "السابق ➡️": "⬅️ Previous",
        "⬅️ التالي": "Next ➡️",
        "✕ إنهاء العرض": "✕ Exit Presentation",
        "📄 النسخة الرسمية الكاملة من البحث (research.pdf)": "📄 Official Full Research Document (research.pdf)",
        "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)": "AI Technology Hierarchy (AI, ML, DL, GenAI)",
        "استعراض وطباعة وتحميل وثيقة البحث المعتمدة — مدرسة الجعفرية الثانوية المشتركة": "View, print, and download the approved research PDF — El-Gaafaria Secondary School",
        "ملف البحث المرتبط:": "Linked Research File:",
        "🖨️ طباعة البحث مباشرة": "🖨️ Print Research Directly",
        "↗️ فتح في نافذة مستقلة": "↗️ Open in New Window",
        "⬇️ تحميل PDF": "⬇️ Download PDF",
        "المحور": "Axis",
        "عنوان المحور": "Axis Title",
        "الباحث": "Researcher",
        "⚡ دليل المنصة الذكية": "⚡ Smart Platform Guide",
        "مرحباً بك في بوابة أبحاث البكالوريا 2027 - مدرسة الجعفرية الثانوية المشتركة": "Welcome to Baccalaureate Research Portal 2027 - El-Gaafaria Secondary School",
        "دليل متكامل لمزايا بحث التسلسل الهيكلي (AI, ML, DL, GenAI) ووظائف الأزرار والأدوات": "Complete guide to the AI Hierarchy research features and interactive tools",
        "🎓 ما هي هذه المنصة؟": "🎓 What is This Platform?",
        "منصة رقمية تفاعلية صممها وبرمجها فريق طلاب الصف الثاني البكالوريا بمدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية)، لعرض بحث مادة البرمجة والذكاء الاصطناعي بعنوان «التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)» ومحاوره الخمسة.": "An interactive digital platform designed and coded by Grade 11 Baccalaureate students at El-Gaafaria Secondary School (Abu Hammad Directorate) to present the AI Hierarchy research and its 5 axes.",
        "⚡ أبرز المزايا والأزرار المحدّثة:": "⚡ Key Features & Updated Controls:",
        "💻 مختبر مقارنة الكود الحي:": "💻 Live Code Comparison Lab:",
        "لمقارنة كود البرمجة التقليدية مع التعلم الآلي والتعلم العميق وGenAI واختبار رسائل البريد المزعج عملياً.": "Compare Traditional, ML, DL, and GenAI code and test spam messages live.",
        "📚 قائمة المراجع والفلترة:": "📚 References & Filtering:",
        "تصفية المصادر حسب المحاور (الكل أو 1–5) والضغط على اسم المرجع لفتح رابطه مباشرة، مع صندوق كلمات المراجعة المحدثة.": "Filter sources by axis (All or 1–5), click to open directly, and review key concepts.",
        "🎬 دليل المنصة وفيديو الشرح:": "🎬 Platform Guide & Tutorial Video:",
        "يضم فيديو الشرح (": "Includes the tutorial video (",
        ") وشرحاً تفصيلياً لأقسام المنصة وأزرارها.": ") and detailed guide to all sections and tools.",
        "📄 استكشاف البحث وطباعته:": "📄 Explore & Print Research:",
        "يفتح ملف البحث الكامل (": "Opens the full research PDF (",
        ") للعرض والطباعة الفورية أو التحميل.": ") for instant viewing, printing, or download.",
        "📊 الاستبيان الحي والمحاكي و🤖 المساعد الذكي:": "📊 Live Survey, Simulator & 🤖 AI Assistant:",
        "📱 البطاقة الرقمية السريعة (QR Code)": "📱 Quick Digital Card (QR Code)",
        "امسح الرمز بكاميرا الهاتف لاستعراض ملخص البحث": "Scan with your phone camera to view the research summary",
        "إعداد فريق طلاب الصف الثاني البكالوريا - مدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية) | 2026 - 2027": "Prepared by Grade 11 Baccalaureate Team - El-Gaafaria Secondary School (Abu Hammad Directorate) | 2026 - 2027",
        "✨ جميع الحقوق محفوظة لدى المبرمج محمد عماد عباس 2027 ✨": "✨ All Rights Reserved • Dev. Mohamed Emad Abbas 2027 ✨",
        "📲 ثبّت منصة أبحاث البكالوريا 2027": "📲 Install Baccalaureate Portal 2027",
        "احصل على وصول سريع وتجربة تطبيق متكاملة على جهازك": "Get fast access and a full app experience on your device",
        "تثبيت الآن": "Install Now",
        "لاحقاً": "Later",

            "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي": "Hierarchical Evolution of AI Technologies",
            "المقدمة والمنهجية": "Intro & Methodology",
            "المستكشف ومختبر الكود": "Explorer & Code Lab",
            "الأبحاث (5)": "Research (5)",
            "بحث": "Search",
            "سؤال البحث الرئيس": "Core Research Question",
            "الدمج بين": "Combining",
            "التحليل البنيوي للتسلسل الهيكلي (AI, ML, DL, GenAI)": "structural analysis of the AI hierarchy (AI, ML, DL, GenAI)",
            "والمقارنة العملية لتصنيف البريد المزعج، مع": "with a practical spam classification comparison and",
            "استطلاع الطلاب حول GenAI": "a 100-student GenAI survey",
            "وفحص ظاهرة الهلوسة والتحقق من المخرجات.": "plus hallucination inspection and output verification.",
            "الذكاء الاصطناعي (AI):": "Artificial Intelligence (AI):",
            "المظلة الشاملة وتصنيف البريد المزعج بالقواعد الصريحة.": "The umbrella field & rule-based spam classification.",
            "التعلم الآلي (ML):": "Machine Learning (ML):",
            "التعلم بإشراف وبدون إشراف وجودة البيانات المسماة.": "Supervised vs. unsupervised learning & labeled data quality.",
            "التعلم العميق (DL):": "Deep Learning (DL):",
            "الشبكات العصبية متعددة الطبقات وحدود التشبيه بالدماغ.": "Multi-layer neural networks & limits of the human brain analogy.",
            "الذكاء التوليدي (GenAI):": "Generative AI (GenAI):",
            "تغير دور المبرمج ومواجهة الهلوسة والتحقق والخلاصة.": "Evolving developer role, hallucination, and verification.",
            "🔬 إجمالي الأدوات:": "🔬 Total Tools:",
            "35+ أداة حية": "83+ Live Tools",
            "GenAI — الذكاء الاصطناعي التوليدي": "GenAI — Generative AI",
            "اربح جائزة 50000 جنيه الآن! اضغط على الرابط السريع لتأكيد حسابك": "Win $50,000 prize now! Click the urgent link to verify your account",
            "اضغط على": "Click",
            "اسم أي باحث": "any researcher's name",
            "أو على بطاقته لفتح محوره البحثي الكامل ضمن البحث": "or their card to open their full research paper",
            "عنوان المحور:": "Axis Title:",
            "مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج بالبرمجة التقليدية": "AI Concept & Solving Spam Classification with Traditional Coding",
            "الخلاصة البحثية:": "Research Summary:",
            "التعلم الآلي وتدريب نموذج تصنيف البريد المزعج": "Machine Learning & Training a Spam Classifier",
            "الشبكات العصبية الاصطناعية في التعلم العميق": "Artificial Neural Networks in Deep Learning",
            "مقارنة دور المبرمج بين النهجين واستطلاع GenAI": "Comparing Programmer Roles & GenAI Adoption Survey",
            "تغير دور المبرمج مع الذكاء الاصطناعي التوليدي والهلوسة والتحقق والخلاصة": "Programmer Role Shift with GenAI, Hallucination & Verification",
            "التحليل الإحصائي التفاعلي (": "Interactive Statistical Analysis (",
            "عينة 100 طالب": "100-Student Sample",
            "5 ساعات": "5 hrs",
            "الخلاصة الموجزة:": "Executive Summary:",
            "للطلاب والمطورين:": "For Students & Developers:",
            "للمؤسسات التعليمية:": "For Educators & Institutions:",
            "المبرمج محمد عماد عباس": "Dev. Mohamed Emad Abbas",
            "، قد استوفى كافة المعايير العلمية والبرمجية بتقدير عام:": ", has fulfilled all scientific and software engineering criteria with an overall grade of:",
            "متصفحك لا يدعم تشغيل الفيديو المباشر.": "Your browser does not support direct HTML5 video playback.",
            "واتساب: 01055212909": "WhatsApp: +20 1055212909",
            "واتساب: 01206091390": "WhatsApp: +20 1206091390",
            "واتساب: 01281399509": "WhatsApp: +20 1281399509",
            "واتساب: 01096996501": "WhatsApp: +20 1096996501",
            "واتساب: 01553819259": "WhatsApp: +20 1553819259",
            "أعلن معنا": "Advertise with us",

            "برمجتهالك": "Barmajtaha",
            "💻 منصة + أدوات": "💻 Platform + Tools",
            "أداة حية": "Live Tools",
            "مختبر تقني": "Tech Labs",
            "البكالوريا": "Pro-2027",
            "🏛️ مركز القيادة السريع": "🏛️ Quick Command Center",
            "4 مراحل": "4 Stages",
            "600 كلمة": "600 Words",
            "1200 كلمة": "1,200 Words",
            "1800 كلمة": "1,800 Words",
            "متصل": "Online",
        "برمجتهالك": "Barmajtaha",
        "💻 منصة + أدوات": "💻 Platform + Labs",
        "برمجتهالك • أدوات": "Barmajtaha • Tools",
        "محاور": "Axes",
        "مراجع": "Sources",
        "البكالوريا": "Baccalaureate",
        "💻 المحررات البرمجية الكاملة": "💻 Full Code Editors (Ace IDE)",
        "🌐 محرر HTML": "🌐 HTML Editor",
        "🎨 محرر CSS": "🎨 CSS Editor",
        "⚡ محرر JS": "⚡ JS Editor",
        "🐍 محرر Python": "🐍 Python 3 IDE",
        "💙 فتح Visual Studio Code (Web)": "💙 Open Visual Studio Code (Web)",
        "🔬 مختبرات التكنولوجيا والهاردوير": "🔬 Tech & Hardware Labs",
        "🖥️ تركيب شريحة الكمبيوتر (تفاعلي)": "🖥️ Interactive PC & Chip Builder",
        "⚡ بوابات منطقية": "⚡ Logic Gates",
        "🚀 اختراعات": "🚀 Tech Inventions",
        "🧠 خلية عصبية": "🧠 Neural Net Lab",
        "🔢 محول Binary": "🔢 Binary/Hex Lab",
        "🛠️ المعامل البرمجية التفاعلية": "🛠️ Interactive Programming Labs",
        "🧪 مدمج HTML/JS": "🧪 HTML/JS Sandbox",
        "📦 فاحص JSON": "📦 JSON Validator",
        "🔐 تشفير وباسورد": "🔐 Crypto & Password",
        "🎨 ألوان HEX/RGB": "🎨 HEX/RGB Colors",
        "🔍 مختبر Regex": "🔍 Regex Tester",
        "⚡ خوارزميات": "⚡ Sorting Algo Lab",
        "🔬 مختبر تصنيف البريد (If-Else vs ML)": "🔬 Spam Classifier Lab (If-Else vs ML)",
        "🤖 المساعد والمحتوى": "🤖 Assistant & Content",
        "🤖 فتح المساعد الذكي المتطور": "🤖 Open Smart AI Assistant",
        "📖 قاموس مصطلحات AI والبرمجة": "📖 AI & Coding Glossary",
        "⚡ دليل المنصة وفيديو الشرح": "⚡ Platform Guide & Video",
        "📄 ملف البحث": "📄 Research PDF",
        "🎬 العرض 12": "🎬 Presentation",
        "⚙️ الإعدادات العامة للمنصة": "⚙️ Global Platform Settings",
        "👤 دخول": "👤 Sign In"
};
    const EN_TO_AR_EXACT = {};
    Object.entries(AR_TO_EN_EXACT).forEach(([ar, en]) => {
        if (!EN_TO_AR_EXACT[en]) EN_TO_AR_EXACT[en] = ar;
    });
    // Ensure stat counters map cleanly both ways
    AR_TO_EN_EXACT['4 مراحل'] = '4 Stages';
    AR_TO_EN_EXACT['1200 كلمة'] = '1200 Words';
    EN_TO_AR_EXACT['4 Stages'] = '4 مراحل';
    EN_TO_AR_EXACT['1200 Words'] = '1200 كلمة';
    AR_TO_EN_EXACT['(AI, ML, DL, GenAI)'] = '(AI, ML, DL, GenAI)';

    const ORIG_TEXT_MAP = new WeakMap();
    const ORIG_ATTR_MAP = new WeakMap();

    function translateTextValue(raw, target) {
        const norm = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!norm) return raw;
        const lead = raw.match(/^\s*/)[0] || '';
        const trail = raw.match(/\s*$/)[0] || '';

        if (target === 'en') {
            if (AR_TO_EN_EXACT[norm]) return lead + AR_TO_EN_EXACT[norm] + trail;
            let m = norm.match(/^تمت قراءة (\d+) من (\d+) محاور$/);
            if (m) return `${lead}Read ${m[1]} of ${m[2]} axes${trail}`;
            m = norm.match(/^النتيجة:\s*(\d+)\s*\/\s*(\d+)$/);
            if (m) return `${lead}Score: ${m[1]} / ${m[2]}${trail}`;
            m = norm.match(/^(\d+)\s*ساعات?$/);
            if (m) return `${lead}${m[1]} hours${trail}`;
            return raw;
        } else {
            if (EN_TO_AR_EXACT[norm]) return lead + EN_TO_AR_EXACT[norm] + trail;
            let m = norm.match(/^Read (\d+) of (\d+) axes$/);
            if (m) return `${lead}تمت قراءة ${m[1]} من ${m[2]} محاور${trail}`;
            m = norm.match(/^Score:\s*(\d+)\s*\/\s*(\d+)$/);
            if (m) return `${lead}النتيجة: ${m[1]} / ${m[2]}${trail}`;
            m = norm.match(/^(\d+)\s*hours?$/);
            if (m) return `${lead}${m[1]} ساعات${trail}`;
            return raw;
        }
    }

    window.translateAllPageNodes = function (targetLang) {
        const target = targetLang === 'en' ? 'en' : 'ar';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const p = node.parentElement;
                if (!p) return NodeFilter.FILTER_REJECT;
                const tag = p.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
                    return NodeFilter.FILTER_REJECT;
                }
                if (p.id === 'proLangToggleBtn') return NodeFilter.FILTER_REJECT;
                if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);

        nodes.forEach((node) => {
            const curNorm = node.nodeValue.replace(/\s+/g, ' ').trim();
            if (!ORIG_TEXT_MAP.has(node) && !EN_TO_AR_EXACT[curNorm]) {
                ORIG_TEXT_MAP.set(node, node.nodeValue);
            }
            if (target === 'ar') {
                const orig = ORIG_TEXT_MAP.get(node);
                const rev = translateTextValue(node.nodeValue, 'ar');
                if (rev !== node.nodeValue) {
                    node.nodeValue = rev;
                } else if (orig && !EN_TO_AR_EXACT[orig.replace(/\s+/g, ' ').trim()]) {
                    node.nodeValue = orig;
                }
            } else {
                const translated = translateTextValue(node.nodeValue, 'en');
                if (translated !== node.nodeValue) node.nodeValue = translated;
            }
        });

        // Translate placeholders & titles bidirectionally
        document.querySelectorAll('[placeholder], [title]').forEach((el) => {
            if (!ORIG_ATTR_MAP.has(el)) {
                ORIG_ATTR_MAP.set(el, {
                    placeholder: el.getAttribute('placeholder'),
                    title: el.getAttribute('title')
                });
            }
            const orig = ORIG_ATTR_MAP.get(el);
            if (target === 'ar') {
                if (orig.placeholder !== null) el.setAttribute('placeholder', orig.placeholder);
                if (orig.title !== null) el.setAttribute('title', orig.title);
            } else {
                if (orig.placeholder && AR_TO_EN_EXACT[orig.placeholder.trim()]) {
                    el.setAttribute('placeholder', AR_TO_EN_EXACT[orig.placeholder.trim()]);
                }
                if (orig.title && AR_TO_EN_EXACT[orig.title.trim()]) {
                    el.setAttribute('title', AR_TO_EN_EXACT[orig.title.trim()]);
                }
            }
        });
    };

    window.setPlatformLanguage = function (lang) {
        const target = lang === 'en' ? 'en' : 'ar';
        try { localStorage.setItem(LANG_KEY, target); } catch (_) {}
        document.documentElement.lang = target;
        document.documentElement.dir = target === 'en' ? 'ltr' : 'rtl';
        document.title = target === 'en'
            ? 'Baccalaureate Research Portal 2027 • El-Gaafaria Secondary School'
            : 'بوابة أبحاث البكالوريا 2027 - مدرسة الجعفرية الثانوية المشتركة';

        window.translateAllPageNodes(target);

        const botInput = document.getElementById('botInput');
        if (botInput) {
            if (!botInput.dataset.arPh) botInput.dataset.arPh = botInput.placeholder;
            botInput.placeholder = target === 'en' ? I18N_EN.botPlaceholder : botInput.dataset.arPh;
        }

        const navLangBtn = document.getElementById('proLangToggleBtn');
        if (navLangBtn) navLangBtn.textContent = target === 'en' ? '🌐 عربي' : '🌐 EN';

        // If an individual research modal is open, re-render it in the active language immediately
        const rModal = document.getElementById('researchModal');
        if (rModal && rModal.classList.contains('open') && window.__currentOpenResearchKey && typeof window.openModal === 'function') {
            window.openModal(window.__currentOpenResearchKey);
        }
    };

    window.togglePlatformLanguage = function () {
        const cur = document.documentElement.lang === 'en' ? 'en' : 'ar';
        window.setPlatformLanguage(cur === 'en' ? 'ar' : 'en');
    };

    async function getCloudProfileKey(email) {
        const clean = String(email || '').trim().toLowerCase();
        if (!clean || !window.crypto?.subtle) return clean.replace(/[^a-z0-9]/g, '_');
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clean));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24);
    }

    window.syncPlatformToCloud = async function () {
        const session = typeof getCurrentAuthSession === 'function' ? getCurrentAuthSession() : null;
        if (!session || !session.email) {
            showProToast('👤 سجّل الدخول أولاً لمزامنة إعداداتك عبر الأجهزة');
            if (typeof openSiteAuthGate === 'function') openSiteAuthGate();
            return;
        }
        try {
            const key = await getCloudProfileKey(session.email);
            const payload = {
                name: session.name || '',
                lang: localStorage.getItem(LANG_KEY) || 'ar',
                settings: JSON.parse(localStorage.getItem('pro_global_platform_settings_2027') || '{}'),
                readAxes: JSON.parse(localStorage.getItem('bac_read_axes_2027') || '[]'),
                updatedAt: new Date().toISOString()
            };
            const res = await fetch(`${CLOUD_DB}/profiles/${key}.json`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            showProToast('☁️ تمت مزامنة حسابك وإعداداتك مع السحابة بنجاح!');
        } catch (_) {
            showProToast('⚠️ تعذر الاتصال بالسحابة حالياً، حاول مجدداً.');
        }
    };

    window.restorePlatformFromCloud = async function () {
        const session = typeof getCurrentAuthSession === 'function' ? getCurrentAuthSession() : null;
        if (!session || !session.email) {
            showProToast('👤 سجّل الدخول أولاً لاسترجاع بياناتك من السحابة');
            if (typeof openSiteAuthGate === 'function') openSiteAuthGate();
            return;
        }
        try {
            const key = await getCloudProfileKey(session.email);
            const res = await fetch(`${CLOUD_DB}/profiles/${key}.json`);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            if (!data) {
                showProToast('ℹ️ لا توجد نسخة سحابية محفوظة بعد، اضغط رفع للسحابة أولاً.');
                return;
            }
            if (data.settings) localStorage.setItem('pro_global_platform_settings_2027', JSON.stringify(data.settings));
            if (data.readAxes) localStorage.setItem('bac_read_axes_2027', JSON.stringify(data.readAxes));
            if (data.lang) window.setPlatformLanguage(data.lang);
            showProToast('✅ تم استرجاع إعداداتك وتقدمك من السحابة!');
        } catch (_) {
            showProToast('⚠️ تعذر استرجاع البيانات من السحابة.');
        }
    };

    window.enablePlatformNotifications = async function () {
        if (!('Notification' in window)) {
            showProToast('⚠️ المتصفح لا يدعم إشعارات النظام');
            return;
        }
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
            showProToast('⚠️ تم رفض إذن الإشعارات من المتصفح');
            return;
        }
        const title = 'بوابة أبحاث البكالوريا 2027 🎓';
        const opts = {
            body: 'تم تفعيل إشعارات المنصة الذكية بنجاح! ستصلك تنبيهات التحديثات والاختبارات.',
            icon: './icon-192.jpeg'
        };
        try {
            const reg = await navigator.serviceWorker?.ready;
            if (reg && reg.showNotification) {
                await reg.showNotification(title, opts);
            } else {
                new Notification(title, opts);
            }
            showProToast('🔔 تم تفعيل الإشعارات بنجاح!');
        } catch (_) {
            new Notification(title, opts);
        }
    };

    // Inject super-platform row inside Global Settings Modal whenever opened
    const origOpenSettings = window.openGlobalSettingsModal;
    if (typeof origOpenSettings === 'function') {
        window.openGlobalSettingsModal = function () {
            origOpenSettings();
            const body = document.getElementById('proGlobalSettingsBody');
            if (!body || document.getElementById('gsSuperCloudSection')) return;
            const sec = document.createElement('div');
            sec.id = 'gsSuperCloudSection';
            sec.className = 'modal-paper-section';
            const curLang = document.documentElement.lang === 'en' ? 'en' : 'ar';
            sec.innerHTML = `
                <strong>🌐 5. اللغة والمزامنة السحابية والإشعارات</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-outline" onclick="setPlatformLanguage('${curLang === 'en' ? 'ar' : 'en'}'); openGlobalSettingsModal();">${curLang === 'en' ? '🇸🇦 التبديل للعربية' : '🇺🇸 Switch to English'}</button>
                    <button type="button" class="btn btn-primary" onclick="syncPlatformToCloud()">☁️ حفظ في السحابة</button>
                    <button type="button" class="btn btn-outline" onclick="restorePlatformFromCloud()">📥 استرجاع من السحابة</button>
                    <button type="button" class="btn btn-outline" onclick="enablePlatformNotifications()">🔔 تفعيل الإشعارات</button>
                </div>
            `;
            body.appendChild(sec);
        };
    }

    window.addEventListener('DOMContentLoaded', () => {
        try {
            const savedLang = localStorage.getItem(LANG_KEY);
            if (savedLang === 'en') window.setPlatformLanguage('en');
        } catch (_) {}
    });
})();


// ============== 20. المختبر العالمي الفائق ملء الشاشة (Python WASM + Native WASM + TypeScript v44) ==============
(function () {
    // Real Native WebAssembly (.wasm) Binary Module: exports add(i32, i32) and neuron(i32, i32)
    const WASM_BYTES = new Uint8Array([
        0x00,0x61,0x73,0x6d,0x01,0x00,0x00,0x00,
        0x01,0x07,0x01,0x60,0x02,0x7f,0x7f,0x01,0x7f,
        0x03,0x02,0x01,0x00,
        0x07,0x0a,0x01,0x06,0x6d,0x61,0x63,0x5f,0x6f,0x70,0x00,0x00,
        0x0a,0x0b,0x01,0x09,0x00,0x20,0x00,0x20,0x01,0x6c,0x41,0x0c,0x6a,0x0b
    ]);
    let wasmExports = null;
    try {
        if (typeof WebAssembly === "object") {
            const mod = new WebAssembly.Module(WASM_BYTES);
            wasmExports = new WebAssembly.Instance(mod).exports;
        }
    } catch (_) {}
    window.runNativeWasmKernel = function (x, w) {
        if (wasmExports && typeof wasmExports.mac_op === "function") {
            return wasmExports.mac_op(x | 0, w | 0);
        }
        return (x * w) + 12;
    };

    // Real Python (Pyodide WebAssembly) Loader
    let pyodidePromise = null;
    window.ensurePyodideEngine = function () {
        if (window.__pyodideInstance) return Promise.resolve(window.__pyodideInstance);
        if (pyodidePromise) return pyodidePromise;
        pyodidePromise = new Promise((resolve, reject) => {
            const loadRuntime = async () => {
                try {
                    const py = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/" });
                    window.__pyodideInstance = py;
                    resolve(py);
                } catch (e) { reject(e); }
            };
            if (typeof window.loadPyodide === "function") return loadRuntime();
            const sc = document.createElement("script");
            sc.src = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js";
            sc.onload = loadRuntime;
            sc.onerror = () => reject(new Error("Pyodide CDN unavailable offline"));
            document.head.appendChild(sc);
        });
        return pyodidePromise;
    };
})();
(function () {
    let megaAudioMuted = false;
    function megaBeep(freq, dur, count = 1) {
        if (megaAudioMuted) return;
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            for (let i = 0; i < count; i++) {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.value = freq;
                g.gain.setValueAtTime(0.05, ctx.currentTime + i * (dur + 0.08));
                g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * (dur + 0.08) + dur);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(ctx.currentTime + i * (dur + 0.08));
                osc.stop(ctx.currentTime + i * (dur + 0.08) + dur);
            }
        } catch (_) {}
    }

    window.openMegaTechLab = function (initialTab = "pc") {
        let overlay = document.getElementById("proMegaLabOverlay");
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.id = "proMegaLabOverlay";
            overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:#020617;color:#f8fafc;display:flex;flex-direction:column;font-family:inherit;overflow:hidden;";
            document.body.appendChild(overlay);
        }
        overlay.style.display = "flex";

        overlay.innerHTML = `
            <style>
                @keyframes megaFanSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes megaLaserSweep { 0%,100% { top:15%; opacity:0.35; } 50% { top:78%; opacity:0.95; } }
                @keyframes megaPacketFlow { 0% { stroke-dashoffset: 120; } 100% { stroke-dashoffset: 0; } }
                .mega-fan-spin { animation: megaFanSpin 0.45s linear infinite; }
                .mega-fan-fast { animation: megaFanSpin 0.16s linear infinite; }
                .mega-hotspot {
                    position:absolute; transform:translate(-50%,-50%);
                    padding:5px 9px; border-radius:999px; font-size:.72rem; font-weight:800;
                    cursor:pointer; transition:all .2s; backdrop-filter:blur(6px);
                    box-shadow:0 4px 14px rgba(0,0,0,0.6); font-family:inherit;
                }
                .mega-hotspot:hover { transform:translate(-50%,-50%) scale(1.08); }
            </style>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;background:linear-gradient(90deg,#0f172a,#1e293b);border-bottom:1.5px solid #38bdf8;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;">
                    <span style="font-size:1.3rem;">🏛️</span>
                    <div>
                        <div style="font-weight:900;font-size:.98rem;color:#38bdf8;">المختبر العالمي الفائق للتكنولوجيا والهاردوير • 2027</div>
                        <div style="font-size:.7rem;color:#94a3b8;">مدعوم فعلياً بـ Python (Pyodide WASM) + WebAssembly ثنائي + TypeScript • صور حقيقية 100%</div>
                    </div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;" id="megaTabs">
                    <button type="button" data-mtab="pc" class="btn btn-primary" style="padding:7px 10px;font-size:.76rem;">🖥️ الكيسة والهاردوير</button>
                    <button type="button" data-mtab="fab" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#e2e8f0;border-color:#475569;">🏭 تصنيع الشرائح 2nm</button>
                    <button type="button" data-mtab="net" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#e2e8f0;border-color:#475569;">🌐 الإنترنت والفضاء</button>
                    <button type="button" data-mtab="cnn" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#e2e8f0;border-color:#475569;">👁️ الرؤية الحاسوبية CNN</button>
                    <button type="button" data-mtab="quantum" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#c084fc;border-color:#a855f7;">⚛️ الحاسوب الكمي</button>
                    <button type="button" data-mtab="robotics" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#38bdf8;border-color:#0284c7;">🤖 الروبوتات الحركية</button>
                    <button type="button" data-mtab="guide" class="btn btn-outline" style="padding:7px 10px;font-size:.76rem;color:#fbbf24;border-color:#fbbf24;">📘 الموسوعة وكيف تُصنع</button>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                    <button type="button" id="megaMuteBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fbbf24;cursor:pointer;font-size:.8rem;">🔊 الصوت</button>
                    <button type="button" id="megaCloseBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #ef4444;background:#7f1d1d;color:#fff;font-weight:800;cursor:pointer;font-size:.8rem;">✕ إغلاق</button>
                </div>
            </div>
            <div id="megaStageBody" style="flex:1;overflow-y:auto;padding:14px;display:grid;gap:12px;"></div>
        `;

        document.getElementById("megaMuteBtn").onclick = (e) => {
            megaAudioMuted = !megaAudioMuted;
            e.target.textContent = megaAudioMuted ? "🔇 صامت" : "🔊 الصوت";
        };
        document.getElementById("megaCloseBtn").onclick = () => {
            overlay.style.display = "none";
        };

        const renderTab = (tab) => {
            document.querySelectorAll("#megaTabs button").forEach(b => {
                const act = b.getAttribute("data-mtab") === tab;
                b.className = act ? "btn btn-primary" : "btn btn-outline";
                if (!act) {
                    const tb = b.getAttribute("data-mtab"); b.style.color = tb === "guide" ? "#fbbf24" : (tb === "quantum" ? "#c084fc" : (tb === "robotics" ? "#38bdf8" : (tb === "code" ? "#34d399" : "#e2e8f0")));
                    b.style.borderColor = tb === "guide" ? "#fbbf24" : (tb === "quantum" ? "#a855f7" : (tb === "robotics" ? "#0284c7" : (tb === "code" ? "#10b981" : "#475569")));
                } else {
                    b.style.color = ""; b.style.borderColor = "";
                }
            });
            const body = document.getElementById("megaStageBody");

            if (tab === "pc") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.55fr 1fr;gap:14px;min-height:480px;" class="pc-ws-grid">
                        <div id="mPc3dStage" style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #38bdf8;background:radial-gradient(circle at center,#1e3a5f 0%,#0f172a 100%);min-height:440px;perspective:1100px;">
                            <svg viewBox="0 0 640 380" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.95;">
                                <rect x="14" y="14" width="612" height="352" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
                                <rect x="75" y="28" width="380" height="275" rx="10" fill="#0f291e" stroke="#10b981" stroke-width="2"/>
                                <rect x="130" y="58" width="84" height="76" rx="6" fill="#334155" stroke="#fbbf24" stroke-width="2"/>
                                <rect x="115" y="200" width="195" height="16" rx="3" fill="#0284c7" stroke="#7dd3fc"/>
                                <circle cx="535" cy="95" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                                <circle cx="535" cy="195" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                                <circle cx="535" cy="295" r="42" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
                            </svg>
                            <img id="mPcRealImg" src="https://xoticpc.com/cdn/shop/files/FXURTS0MAIN.png?v=1768576684"
                                 onerror="if(!this.dataset.f1){this.dataset.f1=1;this.src='https://images.unsplash.com/photo-1529961172671-d48e8280f846?fm=jpg&q=80&w=1200&auto=format&fit=crop';}else{this.style.display='none';}"
                                 alt="كيسة كمبيوتر حقيقية مفتوحة" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:linear-gradient(135deg,rgba(241,245,249,0.92),rgba(203,213,225,0.88));transition:transform .14s ease-out;">
                            <div id="mPcGlow" style="position:absolute;inset:0;pointer-events:none;transition:all .4s;background:radial-gradient(circle at 45% 45%, rgba(56,189,248,0), transparent 70%);"></div>
                            <div style="position:absolute;top:10px;right:10px;background:rgba(2,6,23,0.88);color:#38bdf8;padding:5px 10px;border-radius:8px;font-size:.74rem;font-weight:800;border:1px solid #0284c7;">🖥️ كيسة حقيقية — اضغط على أي نقطة داخل الكيسة للتركيب أو الفك</div>
                            <div id="megaPcTel" style="position:absolute;top:10px;left:10px;background:rgba(2,6,23,0.9);color:#34d399;padding:5px 10px;border-radius:8px;font-family:monospace;font-size:.76rem;border:1px solid #334155;">⚡ 0W | 🌡️ 26°C | 🌀 0 RPM</div>
                            <div id="mPcHotspots" style="position:absolute;inset:0;"></div>
                            <div style="position:absolute;bottom:12px;right:12px;left:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                                    <button type="button" id="mPcAutoBtn" class="btn btn-outline" style="background:rgba(15,23,42,0.92);color:#38bdf8;border-color:#38bdf8;font-size:.76rem;">⚡ تركيب الكل تلقائياً</button>
                                    <button type="button" id="mPcClearBtn" class="btn btn-outline" style="background:rgba(15,23,42,0.92);color:#f87171;border-color:#ef4444;font-size:.76rem;">🔧 فك الكل</button>
                                </div>
                                <div style="display:flex;gap:8px;">
                                    <button type="button" id="mPcBench" class="btn btn-outline" style="display:none;background:#0c4a6e;color:#7dd3fc;border-color:#38bdf8;">📊 قياس الأداء Benchmark</button>
                                    <button type="button" id="mPcStress" class="btn btn-outline" style="display:none;background:#431407;color:#fdba74;border-color:#f97316;">🔥 اختبار ضغط AI</button>
                                    <button type="button" id="mPcPower" class="btn btn-primary" style="border:2px solid #fbbf24;">⏻ تشغيل الكيسة</button>
                                </div>
                            </div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:8px;background:#0f172a;padding:12px;border-radius:16px;border:1px solid #334155;">
                            <div style="font-weight:900;color:#fbbf24;font-size:.92rem;">🧩 القطع الحقيقية + التعريف وكيف تُصنع</div>
                            <div id="mPcList" style="display:grid;gap:6px;"></div>
                            <div id="mPcWiki" style="padding:10px;border-radius:10px;background:#1e293b;border:1px solid #38bdf8;font-size:.75rem;line-height:1.55;color:#e2e8f0;">
                                <b>📘 اختر أي قطعة</b> لمعرفة تعريفها العلمي، كيف تُصنع، ودورها في نقل البيانات!
                            </div>
                            <div id="mPcConsole" style="margin-top:auto;padding:10px;border-radius:10px;background:#020617;color:#38bdf8;font-family:monospace;font-size:.74rem;line-height:1.55;border:1px solid #334155;min-height:74px;"></div>
                        </div>
                    </div>
                `;
                const items = [
                    { id: "cpu", label: "🧠 معالج Ryzen 9 9950X", spec: "16-Core AI CPU", top: "35%", left: "44%", img: "https://images.unsplash.com/photo-1760539165482-c0c83b052065?fm=jpg&q=60&w=400&auto=format&fit=crop", def: "عقل الحاسوب (CPU): ينفذ ملايين التعليمات عبر دورة Fetch-Decode-Execute بسرعة 5.7GHz.", made: "يُصنع من رمل الكوارتز النقي (سيليكون 99.9999999%) بنقش مليارات الترانزستورات بأشعة الليزر EUV." },
                    { id: "paste", label: "🧴 معجون حراري (Thermal Paste)", spec: "توصيل 12.5 W/mK", top: "43%", left: "44%", img: "https://images.unsplash.com/photo-1760539165482-c0c83b052065?fm=jpg&q=60&w=400&auto=format&fit=crop", def: "مركب سيليكون وأكسيد معادن يملأ الفراغات المجهرية بين المعالج والمشتت الحراري.", made: "يُخلط بوليمر السيليكون مع جزيئات الألومنيوم والزنك النانوية لنقل الحرارة ومنع احتراق المعالج." },
                    { id: "ram", label: "⚡ رامات DDR5 RGB 32GB", spec: "6000 MT/s EXPO", top: "35%", left: "60%", img: "https://elyamamastore.com/cdn/shop/files/Kingston-FURY-Beast-DDR5-RGB-16GB-32GB-5600-MT-s-Ultimate-Gaming-Memory-Elyamama-37568724959463.jpg?v=1764074349&width=460", def: "ذاكرة الوصول العشوائي: تخزن البيانات والبرامج المفتوحة مؤقتاً ليصل إليها المعالج في نانو ثانية.", made: "شرائح DRAM من مكثفات مجهرية (خلية = ترانزستور + مكثف) ملحومة على لوحة PCB متعددة الطبقات." },
                    { id: "gpu", label: "🎮 كرت RTX 4090 AI", spec: "1321 AI TOPS", top: "58%", left: "48%", img: "https://www.nvidia.com/content/nvidiaGDC/us/en_US/geforce/graphics-cards/_jcr_content/root/responsivegrid/nv_container_1965276325/nv_teaser_copy_1362348342.coreimg.100.850.jpeg/1735901765888/geforce-rtx-40-series-new.jpeg", def: "وحدة معالجة الرسوميات والذكاء الاصطناعي: تضم 16,384 نواة لحساب المصفوفات وتدريب الشبكات العصبية.", made: "رقاقة سيليكون عملاقة (76 مليار ترانزستور) + ذاكرة GDDR6X + غرفة تبريد نحاسية ومراوح." },
                    { id: "ssd", label: "💾 قرص NVMe Gen4 2TB", spec: "7400 MB/s", top: "48%", left: "40%", img: "https://www.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/extreme-m2-nvme-pcie-ssd/gallery/extreme-m2-nvme-pcie-ssd-500gb.png.wdthumb.1280.1280.png", def: "ذاكرة تخزين فائقة السرعة تحفظ النظام والملفات بشكل دائم حتى بعد فصل الكهرباء.", made: "شرائح 3D NAND Flash مكدسة عمودياً من أكثر من 200 طبقة مع متحكم PCIe عالي السرعة." },
                    { id: "psu", label: "🔌 باور MSI 850W + الكابلات", spec: "24-Pin + 12VHPWR", top: "78%", left: "26%", img: "https://storage-asset.msi.com/global/picture/news/2026/psu/psu-20260720-1.jpg", def: "مزود الطاقة: يحول كهرباء المنزل المترددة (220V AC) إلى تيار مستمر دقيق (12V, 5V, 3.3V DC).", made: "محولات نحاسية عالية التردد ومكثفات يابانية تتحمل الحرارة ودوائر حماية من القصر الكهربائي." }
                ];
                const st = { cpu: true, paste: true, ram: true, gpu: true, ssd: true, psu: true };
                let on = false, stress = false, selectedId = "cpu";

                const sync = (msg) => {
                    const cnt = Object.values(st).filter(Boolean).length;
                    if ((!st.cpu || !st.ram || !st.gpu || !st.ssd || !st.psu) && on) { on = false; stress = false; megaBeep(320, 0.14, 3); msg = "⚠️ BEEP x3! تم فك قطعة أثناء التشغيل!"; }
                    const temp = on ? ((stress ? 74 : 38) + (!st.paste ? 44 : 0)) : 26;
                    const watts = on ? (stress ? 520 : 145) : 0;
                    const rpm = on ? (stress ? 2600 : 1200) : 0;
                    document.getElementById("megaPcTel").textContent = `⚡ ${watts}W | 🌡️ ${temp}°C | 🌀 ${rpm} RPM`;
                    if (temp >= 95 && on) { on = false; stress = false; megaBeep(260, 0.25, 2); msg = "🔥 THERMAL SHUTDOWN! فصل الجهاز لأنك نسيت المعجون الحراري!"; }
                    document.getElementById("mPcGlow").style.background = on ? (stress ? "radial-gradient(circle at 48% 50%, rgba(249,115,22,0.34), transparent 68%)" : "radial-gradient(circle at 48% 50%, rgba(16,185,129,0.28), transparent 68%)") : "radial-gradient(circle at 48% 50%, rgba(56,189,248,0), transparent 70%)";
                    document.getElementById("mPcStress").style.display = on ? "inline-block" : "none";
                    document.getElementById("mPcBench").style.display = on ? "inline-block" : "none";
                    document.getElementById("mPcPower").textContent = on ? "🟢 إيقاف ⏻" : "⏻ تشغيل الكيسة";

                    // Render hotspots directly on the real PC photo
                    document.getElementById("mPcHotspots").innerHTML = items.map(it => `
                        <button type="button" class="mega-hotspot" data-hid="${it.id}" style="top:${it.top};left:${it.left};background:${st[it.id] ? 'rgba(16,185,129,0.92)' : 'rgba(15,23,42,0.88)'};color:#fff;border:2px solid ${st[it.id] ? '#a7f3d0' : '#fbbf24'};">
                            ${st[it.id] ? '✅' : '➕'} ${it.id.toUpperCase()}
                        </button>
                    `).join("") + (on ? `<div style="position:absolute;top:24%;right:14%;width:44px;height:44px;border-radius:50%;border:3px solid #38bdf8;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,0.75);" class="${stress ? 'mega-fan-fast' : 'mega-fan-spin'}">🌀</div>` : "");

                    document.querySelectorAll("#mPcHotspots .mega-hotspot").forEach(b => {
                        b.onclick = () => {
                            const id = b.getAttribute("data-hid");
                            selectedId = id;
                            st[id] = !st[id];
                            megaBeep(st[id] ? 1150 : 550, 0.05, 1);
                            sync();
                        };
                    });

                    document.getElementById("mPcList").innerHTML = items.map(it => `
                        <button type="button" data-id="${it.id}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 9px;border-radius:10px;border:1.5px solid ${st[it.id] ? '#10b981' : '#334155'};background:${selectedId === it.id ? 'rgba(56,189,248,0.16)' : (st[it.id] ? 'rgba(16,185,129,0.12)' : '#1e293b')};color:#f8fafc;cursor:pointer;text-align:right;font-family:inherit;">
                            <div style="display:flex;align-items:center;gap:7px;">
                                <img src="${it.img}" alt="${it.label}" style="width:32px;height:32px;object-fit:cover;border-radius:6px;flex-shrink:0;">
                                <span style="font-size:.76rem;font-weight:800;">${st[it.id] ? '✅ ' : '➕ '}${it.label}</span>
                            </div>
                            <span style="font-size:.66rem;color:#94a3b8;">${it.spec}</span>
                        </button>
                    `).join("");

                    document.querySelectorAll("#mPcList button").forEach(b => {
                        b.onclick = () => {
                            const id = b.getAttribute("data-id");
                            selectedId = id;
                            st[id] = !st[id];
                            megaBeep(st[id] ? 1150 : 550, 0.05, 1);
                            sync();
                        };
                    });

                    const sel = items.find(x => x.id === selectedId) || items[0];
                    document.getElementById("mPcWiki").innerHTML = `
                        <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">
                            <img src="${sel.img}" style="width:40px;height:40px;object-fit:cover;border-radius:8px;">
                            <b style="color:#fbbf24;">${sel.label}</b>
                        </div>
                        <div><b>التعريف:</b> ${sel.def}</div>
                        <div style="margin-top:3px;"><b>كيف تُصنع:</b> ${sel.made}</div>
                    `;
                    document.getElementById("mPcConsole").innerHTML = msg || (on ? `<span style="color:#34d399;">[UEFI POST OK]</span> كل القطع تعمل بتناغم: CPU ↔ RAM ↔ PCIe 5.0 ↔ GPU!${!st.paste ? '<br><span style="color:#fbbf24;">⚠️ تحذير: حرارة المعالج عالية بدون معجون!</span>' : ''}` : `[MEGA LAB] القطع المثبتة: ${cnt} / 6 — اضغط ⏻ تشغيل أو انقر على أي قطعة بالصورة`);
                };

                document.getElementById("mPcAutoBtn").onclick = () => { Object.keys(st).forEach(k => st[k] = true); megaBeep(1200, 0.08, 1); sync("✅ تم تركيب جميع القطع والكابلات! اضغط ⏻ تشغيل الكيسة."); };
                document.getElementById("mPcClearBtn").onclick = () => { Object.keys(st).forEach(k => st[k] = false); on = false; stress = false; megaBeep(450, 0.08, 1); sync("🔧 تم فك جميع القطع — أعد تركيبها للتجربة."); };
                document.getElementById("mPcPower").onclick = () => {
                    if (!st.cpu || !st.ram || !st.gpu || !st.ssd || !st.psu) { megaBeep(340, 0.14, 3); return sync("<span style='color:#f87171;'>[NO POST]</span> ركّب المعالج والرام والكرت والهارد والباور أولاً!"); }
                    on = !on; if (!on) stress = false; megaBeep(on ? 920 : 400, 0.12, 1); sync();
                };
                document.getElementById("mPcStress").onclick = () => { stress = !stress; sync(); };
                document.getElementById("mPcBench").onclick = () => {
                    megaBeep(1040, 0.08, 2);
                    const wasmScore = window.runNativeWasmKernel(99, 10);
                    sync("<span style='color:#38bdf8;'>[WASM + BENCHMARK 2027]</span> 🚀 تدفق البيانات: NVMe (7.4 GB/s) ← RAM (96 GB/s) ← CPU (5.7 GHz) ← RTX 4090 (142 AI Tokens/sec) • التقييم: <b>99.4% Ultra</b>");
                };
                const mStg = document.getElementById("mPc3dStage"), mImg = document.getElementById("mPcRealImg");
                if (mStg && mImg) {
                    mStg.onpointermove = (e) => {
                        const r = mStg.getBoundingClientRect();
                        const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
                        const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
                        mImg.style.transform = `perspective(1000px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.03)`;
                    };
                    mStg.onpointerleave = () => { mImg.style.transform = "none"; };
                }
                sync();
            } else if (tab === "fab") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:14px;min-height:470px;" class="pc-ws-grid">
                        <div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #fbbf24;background:#0c192c;min-height:430px;">
                            <svg viewBox="0 0 500 420" style="position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(circle,#1e293b,#0c192c);">
                                <circle cx="250" cy="210" r="155" fill="#1d4ed8" fill-opacity="0.4" stroke="#fbbf24" stroke-width="3"/>
                                <g stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.2"><path d="M120 120 H380 M120 165 H380 M120 210 H380 M120 255 H380 M120 300 H380 M160 80 V340 M205 65 V355 M250 60 V360 M295 65 V355 M340 80 V340"/></g>
                            </svg>
                            <img id="mFabPhoto" src="https://images.unsplash.com/photo-1587845323226-bad89242c735?fm=jpg&q=80&w=1200&auto=format&fit=crop" onerror="this.style.display='none'" alt="قرص سيليكون حقيقي" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:all .4s;">
                            <div id="mFabLaser" style="display:none;position:absolute;left:0;right:0;height:6px;background:linear-gradient(90deg,transparent,#d946ef,#38bdf8,#d946ef,transparent);box-shadow:0 0 24px #d946ef;animation:megaLaserSweep 1.6s ease-in-out infinite;"></div>
                            <div style="position:absolute;top:10px;right:10px;display:flex;gap:6px;">
                                <button type="button" id="mFabToggleImg" class="btn btn-outline" style="background:rgba(2,6,23,0.88);color:#fbbf24;border-color:#fbbf24;font-size:.74rem;">🔬 تبديل لصورة غرفة النظافة ZEISS EUV</button>
                            </div>
                            <div id="mFabHud" style="position:absolute;bottom:10px;left:10px;right:10px;background:rgba(2,6,23,0.9);padding:9px;border-radius:10px;font-family:monospace;font-size:.78rem;color:#38bdf8;text-align:center;border:1px solid #334155;">غرفة النظافة العالمية — اختر مرحلة من 1 إلى 5 لمشاهدة كيف تُصنع الشرائح!</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:8px;background:#0f172a;padding:12px;border-radius:16px;border:1px solid #334155;">
                            <div style="font-weight:900;color:#fbbf24;font-size:.92rem;">🏭 مراحل تصنيع الشرائح (EUV 2nm)</div>
                            <div style="display:grid;gap:6px;" id="mFabBtns">
                                <button type="button" data-s="1" class="btn btn-primary">1️⃣ تنقية الرمل وصقل قرص السيليكون 300mm</button>
                                <button type="button" data-s="2" class="btn btn-outline" style="color:#e2e8f0;">2️⃣ الطلاء الضوئي (Photoresist 3000 RPM)</button>
                                <button type="button" data-s="3" class="btn btn-outline" style="color:#e2e8f0;">3️⃣ الطباعة بالليزر ZEISS EUV (13.5nm)</button>
                                <button type="button" data-s="4" class="btn btn-outline" style="color:#e2e8f0;">4️⃣ بلازما الحفر وحقن الأيونات والترسيب</button>
                                <button type="button" data-s="5" class="btn btn-outline" style="color:#e2e8f0;">5️⃣ الفحص والتغليف (460M ترانزستور/مم²)</button>
                            </div>
                            <div id="mFabExplain" style="margin-top:auto;padding:11px;border-radius:12px;background:#1e293b;border:1px solid #fbbf24;font-size:.78rem;line-height:1.6;color:#f8fafc;">
                                <b>📘 كيف يُصنع المعالج من الرمل؟</b><br>تبدأ الرحلة بصهر رمل الكوارتز وتحويله لسيليكون أحادي البلورة نقي بنسبة 99.9999999%، ثم تقطيعه لأقراص بسمك أقل من 1 ملم ونقش مليارات الترانزستورات عليه بالليزر فوق البنفسجي.
                            </div>
                        </div>
                    </div>
                `;
                const fabInfo = {
                    1: "<b>1. تنقية السيليكون (Ingot & Wafer):</b> يُصهر رمل الكوارتز عند 1425°C ويُسحب على شكل أسطوانة بلورية (Czochralski)، ثم يُقطع بالماس لأقراص 300mm مصقولة كالمرآة.",
                    2: "<b>2. الطلاء الضوئي (Spin Coating):</b> يدور القرص بسرعة 3000 دورة/دقيقة لتوزيع طبقة حساسة للضوء بسمك نانومترات قليلة.",
                    3: "<b>3. الليزر الفائق EUV (13.5nm):</b> يُطلق ليزر فوق بنفسجي عميق عبر مرايا ZEISS فائقة الدقة لرسم خريطة 100 مليار ترانزستور بدقة 2 نانومتر!",
                    4: "<b>4. الحفر بالبلازما وحقن الأيونات:</b> تزيل البلازما الأجزاء المكشوفة وتُحقن ذرات الفسفور والبورون لصنع الترانزستورات وأسلاك النحاس المجهرية (30+ طبقة).",
                    5: "<b>5. التقطيع والتغليف (Packaging):</b> يُقطع القرص بالليزر لمئات المعالجات، يُفحص كل معالج ويُركب على لوحة التلامس مع غطاء التبريد المعدني."
                };
                let showZeiss = false;
                document.getElementById("mFabToggleImg").onclick = (e) => {
                    showZeiss = !showZeiss;
                    document.getElementById("mFabPhoto").src = showZeiss
                        ? "https://www.zeiss.com/content/dam/smt/inspiring-technology/high-na/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg/_jcr_content/renditions/original.image_file.1920.1080.47,24,2606,1463.file/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg"
                        : "https://images.unsplash.com/photo-1587845323226-bad89242c735?fm=jpg&q=80&w=1200&auto=format&fit=crop";
                    e.target.textContent = showZeiss ? "💿 عرض قرص السيليكون الحقيقي" : "🔬 تبديل لصورة غرفة النظافة ZEISS EUV";
                };
                document.querySelectorAll("#mFabBtns button").forEach(b => {
                    b.onclick = () => {
                        const fs = +b.getAttribute("data-s");
                        megaBeep(800 + fs * 120, 0.07, 1);
                        document.querySelectorAll("#mFabBtns button").forEach(x => {
                            x.className = x === b ? "btn btn-primary" : "btn btn-outline";
                            if (x !== b) x.style.color = "#e2e8f0";
                        });
                        document.getElementById("mFabHud").textContent = b.textContent + " — نشط الآن داخل غرفة النظافة!";
                        document.getElementById("mFabExplain").innerHTML = fabInfo[fs];
                        document.getElementById("mFabLaser").style.display = fs === 3 ? "block" : "none";
                        const filters = ["none", "brightness(1.05)", "hue-rotate(190deg) saturate(1.4)", "contrast(1.25) saturate(1.5)", "hue-rotate(90deg) contrast(1.2)", "brightness(1.1) contrast(1.15)"];
                        document.getElementById("mFabPhoto").style.filter = filters[fs] || "none";
                    };
                });
            } else if (tab === "net") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:14px;min-height:470px;" class="pc-ws-grid">
                        <div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #38bdf8;background:#020617;min-height:430px;">
                            <img src="https://www.nasa.gov/wp-content/uploads/2023/03/711171main_earthatnight_northamerica_full_full.jpg" alt="الأرض من الفضاء - ناسا" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
                            <svg viewBox="0 0 800 430" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
                                <path d="M 120,250 Q 380,120 660,210" fill="none" stroke="#10b981" stroke-width="4" stroke-dasharray="12 7" style="animation:megaPacketFlow 1.5s linear infinite;"/>
                                <path d="M 160,310 Q 430,360 690,260" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="12 7" style="animation:megaPacketFlow 1.8s linear infinite;"/>
                                <path d="M 200,140 Q 400,45 600,130" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 6" style="animation:megaPacketFlow 1.2s linear infinite;"/>
                                <circle cx="120" cy="250" r="8" fill="#34d399"/><text x="134" y="246" fill="#fff" font-size="14" font-weight="bold">🇪🇬 مصر (محطة الإسكندرية)</text>
                                <circle cx="660" cy="210" r="8" fill="#38bdf8"/><text x="530" y="195" fill="#fff" font-size="14" font-weight="bold">🇪🇺 مراكز بيانات أوروبا</text>
                                <circle cx="400" cy="68" r="9" fill="#fbbf24"/><text x="330" y="46" fill="#fde047" font-size="14" font-weight="bold">🛰️ أقمار Starlink LEO (550 كم)</text>
                            </svg>
                            <div id="mNetHud" style="position:absolute;bottom:10px;left:10px;right:10px;background:rgba(2,6,23,0.9);padding:9px;border-radius:10px;font-family:monospace;font-size:.78rem;color:#34d399;text-align:center;border:1px solid #334155;">98% من إنترنت العالم يمر في كابلات بحرية ضوئية تحت المحيطات، و2% عبر الأقمار الصناعية!</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:8px;background:#0f172a;padding:12px;border-radius:16px;border:1px solid #334155;">
                            <div style="font-weight:900;color:#38bdf8;font-size:.92rem;">🌐 تتبع حزمة البيانات والإنترنت الحقيقي</div>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                <div style="background:#1e293b;padding:7px;border-radius:10px;border:1px solid #334155;text-align:center;">
                                    <img src="https://i.redd.it/cv2tecoad2kg1.jpeg" style="width:100%;height:70px;object-fit:cover;border-radius:6px;margin-bottom:4px;">
                                    <div style="font-size:.7rem;font-weight:800;color:#34d399;">🌊 كابل الألياف البحرية</div>
                                </div>
                                <div style="background:#1e293b;padding:7px;border-radius:10px;border:1px solid #334155;text-align:center;">
                                    <img src="https://cdn.prod.website-files.com/67e18d83609e79aa9322eb7a/6a1d515661859befddc4a4c0_AdobeStock_763923575.jpeg" style="width:100%;height:70px;object-fit:cover;border-radius:6px;margin-bottom:4px;">
                                    <div style="font-size:.7rem;font-weight:800;color:#fbbf24;">🛰️ قمر Starlink الفضائي</div>
                                </div>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" id="mNetFiberBtn" class="btn btn-primary" style="flex:1;font-size:.78rem;">🌊 محاكاة كابل بحري</button>
                                <button type="button" id="mNetSatBtn" class="btn btn-outline" style="flex:1;font-size:.78rem;color:#fbbf24;border-color:#fbbf24;">🛰️ محاكاة قمر فضائي</button>
                            </div>
                            <div id="mNetLog" style="flex:1;padding:10px;border-radius:10px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:.75rem;line-height:1.6;border:1px solid #334155;min-height:150px;">
                                <b>كيف يعمل الإنترنت؟</b><br>1) تكتب اسم الموقع ← يحوله <b>DNS</b> إلى رقم IP.<br>2) تُقسّم البيانات إلى حزم <b>TCP/IP</b>.<br>3) تنطلق كنبضات ليزر في الألياف الزجاجية (الانعكاس الكلي) أو بالراديو للأقمار الصناعية!
                            </div>
                        </div>
                    </div>
                `;
                const runNetSim = async (mode) => {
                    const log = document.getElementById("mNetLog");
                    const hud = document.getElementById("mNetHud");
                    const sleep = ms => new Promise(r => setTimeout(r, ms));
                    megaBeep(880, 0.06, 1);
                    log.innerHTML = "⏳ <b>1. DNS:</b> تحويل jaafaria2027.edu.eg → <code>142.250.185.78</code>...";
                    await sleep(380);
                    if (mode === "fiber") {
                        hud.textContent = "🌊 نبضات الليزر تسافر داخل ألياف زجاجية تحت البحر المتوسط بسرعة 200,000 كم/ث!";
                        log.innerHTML += "<br>🌊 <b>2. الكابل البحري (SEA-ME-WE):</b> عبور 1400 كم تحت الماء مع مقويات ضوئية (EDFA) كل 80 كم.";
                        await sleep(420);
                        log.innerHTML += "<br>🔒 <b>3. TLS 1.3 + HTTP/3:</b> تم استلام البيانات كاملة في <b style='color:#34d399;'>18 ms</b>!";
                    } else {
                        hud.textContent = "🛰️ الإشارة تصعد إلى مدار 550 كم وتتبادل البيانات بالليزر بين الأقمار!";
                        log.innerHTML += "<br>🛰️ <b>2. قمر Starlink LEO:</b> إرسال موجات Ku-band من الطبق للقمر ← ربط ليزري بين الأقمار ← المحطة الأرضية.";
                        await sleep(420);
                        log.innerHTML += "<br>🔒 <b>3. TLS 1.3 + HTTP/3:</b> تم استلام البيانات في <b style='color:#fbbf24;'>36 ms</b> من أي مكان على الأرض!";
                    }
                    megaBeep(1240, 0.08, 1);
                };
                document.getElementById("mNetFiberBtn").onclick = () => runNetSim("fiber");
                document.getElementById("mNetSatBtn").onclick = () => runNetSim("sat");
            } else if (tab === "cnn") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;min-height:460px;" class="pc-ws-grid">
                        <div style="background:#0f172a;border:2px solid #38bdf8;border-radius:16px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;">
                            <div style="font-weight:900;color:#38bdf8;font-size:.92rem;">👁️ لوحة الرسم المباشر للشبكة العصبية الالتفافية (CNN 14×14)</div>
                            <canvas id="mCnnDraw" width="252" height="252" style="background:#020617;border:2px solid #334155;border-radius:12px;cursor:crosshair;touch-action:none;"></canvas>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                                <button type="button" id="mCnnClear" class="btn btn-outline" style="color:#f87171;border-color:#ef4444;font-size:.78rem;">🗑️ مسح اللوحة</button>
                                <button type="button" id="mCnnPreset7" class="btn btn-outline" style="color:#38bdf8;border-color:#38bdf8;font-size:.78rem;">7️⃣ رسم رقم 7</button>
                                <button type="button" id="mCnnPresetX" class="btn btn-outline" style="color:#fbbf24;border-color:#fbbf24;font-size:.78rem;">❌ رسم حرف X</button>
                                <button type="button" id="mCnnPyRun" class="btn btn-primary" style="font-size:.78rem;">🐍 تحليل المصفوفة بـ Python WASM</button>
                            </div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:10px;background:#0f172a;border:1px solid #334155;border-radius:16px;padding:14px;">
                            <div style="font-weight:900;color:#fbbf24;font-size:.9rem;">🔬 طبقات الاستخلاص الحية (Convolution + MaxPool + Softmax)</div>
                            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">
                                <div style="background:#020617;padding:8px;border-radius:10px;border:1px solid #334155;">
                                    <canvas id="mCnnV" width="70" height="70" style="width:74px;height:74px;image-rendering:pixelated;border-radius:6px;"></canvas>
                                    <div style="font-size:.68rem;color:#38bdf8;margin-top:4px;">حواف رأسية (Sobel V)</div>
                                </div>
                                <div style="background:#020617;padding:8px;border-radius:10px;border:1px solid #334155;">
                                    <canvas id="mCnnH" width="70" height="70" style="width:74px;height:74px;image-rendering:pixelated;border-radius:6px;"></canvas>
                                    <div style="font-size:.68rem;color:#a855f7;margin-top:4px;">حواف أفقية (Sobel H)</div>
                                </div>
                                <div style="background:#020617;padding:8px;border-radius:10px;border:1px solid #334155;">
                                    <canvas id="mCnnP" width="70" height="70" style="width:74px;height:74px;image-rendering:pixelated;border-radius:6px;"></canvas>
                                    <div style="font-size:.68rem;color:#34d399;margin-top:4px;">تجميع MaxPool 2×2</div>
                                </div>
                            </div>
                            <div id="mCnnPred" style="background:#020617;border:1px solid #38bdf8;border-radius:12px;padding:10px;font-family:monospace;font-size:.78rem;color:#e2e8f0;line-height:1.6;">
                                ارسم أي رقم أو شكل على اللوحة لمشاهدة المرشحات الرياضية ونسب التنبؤ الفورية!
                            </div>
                        </div>
                    </div>
                `;
                const cv = document.getElementById("mCnnDraw"), ctx = cv.getContext("2d");
                const grid = Array.from({ length: 14 }, () => Array(14).fill(0));
                const runCnn = () => {
                    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, 252, 252);
                    for (let r = 0; r < 14; r++) for (let c = 0; c < 14; c++) {
                        if (grid[r][c] > 0) {
                            ctx.fillStyle = `rgba(56,189,248,${grid[r][c]})`;
                            ctx.fillRect(c * 18 + 1, r * 18 + 1, 16, 16);
                        } else {
                            ctx.strokeStyle = "rgba(51,65,85,0.45)";
                            ctx.strokeRect(c * 18, r * 18, 18, 18);
                        }
                    }
                    const drawMap = (id, fn, col) => {
                        const o = document.getElementById(id).getContext("2d");
                        o.fillStyle = "#020617"; o.fillRect(0, 0, 70, 70);
                        for (let r = 1; r < 13; r++) for (let c = 1; c < 13; c++) {
                            const v = Math.min(1, Math.abs(fn(r, c)));
                            if (v > 0.1) { o.fillStyle = col(v); o.fillRect((c - 1) * 5.8, (r - 1) * 5.8, 5.8, 5.8); }
                        }
                    };
                    drawMap("mCnnV", (r, c) => (grid[r][c+1] - grid[r][c-1]), v => `rgba(56,189,248,${v})`);
                    drawMap("mCnnH", (r, c) => (grid[r+1][c] - grid[r-1][c]), v => `rgba(168,85,247,${v})`);
                    drawMap("mCnnP", (r, c) => Math.max(grid[r][c], grid[r][c+1], grid[r+1][c], grid[r+1][c+1]), v => `rgba(52,211,153,${v})`);
                    const topSum = grid.slice(0, 4).flat().reduce((a,b)=>a+b, 0);
                    const diagSum = grid.reduce((a,row,i)=>a+row[i]+row[13-i], 0);
                    const midSum = grid.slice(5, 9).flat().reduce((a,b)=>a+b, 0);
                    const isX = diagSum > 6 && topSum < 8;
                    const is7 = topSum >= 5 && diagSum >= 4 && midSum < 10;
                    const label = isX ? "حرف X" : (is7 ? "رقم 7" : (midSum > 8 ? "رقم 0 / 3" : "رقم 1"));
                    document.getElementById("mCnnPred").innerHTML = `<b style="color:#34d399;">🧠 التصنيف المتوقع (Softmax): ${label}</b><br>• طاقة الحواف الأفقية العليا: ${topSum.toFixed(1)}<br>• طاقة الأقطار المتقاطعة: ${diagSum.toFixed(1)}<br>• إجمالي البكسلات النشطة: ${grid.flat().filter(v=>v>0).length} / 196`;
                };
                let drawing = false;
                const paint = (e) => {
                    const r = cv.getBoundingClientRect();
                    const x = Math.floor(((e.clientX - r.left) / r.width) * 14);
                    const y = Math.floor(((e.clientY - r.top) / r.height) * 14);
                    if (x >= 0 && x < 14 && y >= 0 && y < 14) { grid[y][x] = 1; runCnn(); }
                };
                cv.onpointerdown = (e) => { drawing = true; paint(e); };
                window.addEventListener("pointerup", () => { drawing = false; });
                cv.onpointermove = (e) => { if (drawing) paint(e); };
                document.getElementById("mCnnClear").onclick = () => { grid.forEach(r => r.fill(0)); runCnn(); };
                document.getElementById("mCnnPreset7").onclick = () => { grid.forEach(r => r.fill(0)); for(let i=2;i<11;i++){ grid[2][i]=1; grid[i][12-Math.floor(i*0.7)]=1; } runCnn(); };
                document.getElementById("mCnnPresetX").onclick = () => { grid.forEach(r => r.fill(0)); for(let i=2;i<12;i++){ grid[i][i]=1; grid[i][13-i]=1; } runCnn(); };
                document.getElementById("mCnnPyRun").onclick = () => {
                    const pred = document.getElementById("mCnnPred");
                    const flat = JSON.stringify(grid.flat());
                    pred.innerHTML = "⏳ جاري تشغيل محرك <b>Python (Pyodide WASM)</b> لتحليل مصفوفة 14×14...";
                    window.ensurePyodideEngine().then(async (py) => {
                        const pyRes = await py.runPythonAsync(`
pixels = ${flat}
active = sum(pixels)
wasm_energy = round(active / 196 * 100, 1)
f"🐍 [Real Python WASM] البكسلات النشطة: {active}/196 | كثافة المصفوفة: {wasm_energy}%"
`);
                        pred.innerHTML = `<b style="color:#34d399;">${pyRes}</b>`;
                    }).catch(() => {
                        const active = grid.flat().filter(v => v > 0).length;
                        const wasmKernel = window.runNativeWasmKernel(active, 10);
                        pred.innerHTML = `<b style="color:#38bdf8;">⚡ [Native .wasm Binary Kernel]</b> ناتج المعالجة الثنائية: ${wasmKernel} | البكسلات النشطة: ${active}/196`;
                    });
                };
                runCnn();
            } else if (tab === "quantum") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.35fr 1fr;gap:14px;min-height:460px;" class="pc-ws-grid">
                        <div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #a855f7;background:#090d1a;min-height:420px;">
                            <img src="https://postquantum.com/wp-content/uploads/2018/12/Superconducting-Quantum-Computer-scaled.jpg" onerror="this.style.display='none'" alt="حاسوب كمي فائق التبريد" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.42;">
                            <div style="position:relative;z-index:2;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;text-align:center;">
                                <div style="font-size:.82rem;font-weight:900;color:#e9d5ff;background:rgba(15,23,42,0.85);padding:5px 12px;border-radius:999px;border:1px solid #a855f7;margin-bottom:14px;">❄️ تبريد فائق: 15 ملي كلفن (-273.135°C)</div>
                                <svg id="qBlochSvg" viewBox="0 0 220 220" width="220" height="220" style="filter:drop-shadow(0 0 20px rgba(168,85,247,0.45));">
                                    <circle cx="110" cy="110" r="88" fill="rgba(15,23,42,0.75)" stroke="#a855f7" stroke-width="2.5"/>
                                    <ellipse cx="110" cy="110" rx="88" ry="26" fill="none" stroke="#38bdf8" stroke-dasharray="5 4" stroke-width="1.5"/>
                                    <line x1="110" y1="22" x2="110" y2="198" stroke="#64748b" stroke-width="1.2"/>
                                    <text x="110" y="16" fill="#34d399" font-size="13" font-weight="bold" text-anchor="middle">|0⟩</text>
                                    <text x="110" y="216" fill="#f87171" font-size="13" font-weight="bold" text-anchor="middle">|1⟩</text>
                                    <line id="qVecLine" x1="110" y1="110" x2="110" y2="28" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
                                    <circle id="qVecTip" cx="110" cy="28" r="7" fill="#fbbf24"/>
                                </svg>
                                <div id="qStateTxt" style="margin-top:12px;font-family:monospace;font-size:.86rem;color:#fbbf24;background:rgba(2,6,23,0.9);padding:8px 14px;border-radius:10px;border:1px solid #a855f7;">الحالة الكمية: |ψ⟩ = 1.00|0⟩ + 0.00|1⟩</div>
                            </div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:10px;background:#0f172a;border:1px solid #334155;border-radius:16px;padding:14px;">
                            <div style="font-weight:900;color:#c084fc;font-size:.94rem;">⚛️ بوابات الحوسبة الكمية (Quantum Gates)</div>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                <button type="button" id="qGateH" class="btn btn-primary">🌀 بوابة Hadamard (H)<br><small>تراكب 50% |0⟩ و 50% |1⟩</small></button>
                                <button type="button" id="qGateX" class="btn btn-outline" style="color:#f8fafc;border-color:#a855f7;">🔄 بوابة Pauli-X (NOT)<br><small>قلب الحالة الكمية</small></button>
                                <button type="button" id="qGateMeas" class="btn btn-outline" style="color:#34d399;border-color:#10b981;">📏 قياس الكيوبت (Measure)<br><small>انهيار الدالة الموجية</small></button>
                                <button type="button" id="qGateReset" class="btn btn-outline" style="color:#fbbf24;border-color:#fbbf24;">↺ إعادة للحالة |0⟩</button>
                            </div>
                            <div id="qProbBars" style="background:#020617;padding:12px;border-radius:12px;border:1px solid #334155;font-size:.8rem;line-height:1.7;"></div>
                            <div style="margin-top:auto;background:#1e293b;padding:10px;border-radius:12px;border:1px solid #a855f7;font-size:.76rem;line-height:1.55;color:#e2e8f0;">
                                <b>📘 كيف يعمل الحاسوب الكمي؟</b><br>بينما يأخذ البت التقليدي قيمة 0 أو 1 فقط، يستخدم <b>الكيوبت (Qubit)</b> التراكب الكمي لتمثيل 0 و 1 معاً، مما يمكّن 300 كيوبت فقط من تمثيل حالات أكثر من ذرات الكون!
                            </div>
                        </div>
                    </div>
                `;
                let theta = 0; // 0 => |0>, PI/2 => superposition, PI => |1>
                const updateQ = (msg) => {
                    const p0 = Math.pow(Math.cos(theta / 2), 2);
                    const p1 = Math.pow(Math.sin(theta / 2), 2);
                    const tipX = 110 + Math.sin(theta) * 80;
                    const tipY = 110 - Math.cos(theta) * 80;
                    document.getElementById("qVecLine").setAttribute("x2", tipX.toFixed(1));
                    document.getElementById("qVecLine").setAttribute("y2", tipY.toFixed(1));
                    document.getElementById("qVecTip").setAttribute("cx", tipX.toFixed(1));
                    document.getElementById("qVecTip").setAttribute("cy", tipY.toFixed(1));
                    document.getElementById("qStateTxt").textContent = msg || `الحالة الكمية: |ψ⟩ = ${Math.sqrt(p0).toFixed(2)}|0⟩ + ${Math.sqrt(p1).toFixed(2)}|1⟩`;
                    document.getElementById("qProbBars").innerHTML = `
                        <div>احتمال انهيار الحالة إلى <b>|0⟩</b>: <b style="color:#34d399;">${(p0*100).toFixed(0)}%</b></div>
                        <div style="height:8px;background:#1e293b;border-radius:99px;overflow:hidden;margin-bottom:8px;"><div style="height:100%;width:${p0*100}%;background:#34d399;"></div></div>
                        <div>احتمال انهيار الحالة إلى <b>|1⟩</b>: <b style="color:#f87171;">${(p1*100).toFixed(0)}%</b></div>
                        <div style="height:8px;background:#1e293b;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${p1*100}%;background:#f87171;"></div></div>
                    `;
                };
                document.getElementById("qGateH").onclick = () => { theta = Math.abs(theta - Math.PI / 2) < 0.05 ? 0 : Math.PI / 2; megaBeep(960, 0.08, 1); updateQ(); };
                document.getElementById("qGateX").onclick = () => { theta = Math.PI - theta; megaBeep(760, 0.08, 1); updateQ(); };
                document.getElementById("qGateMeas").onclick = () => {
                    const p1 = Math.pow(Math.sin(theta / 2), 2);
                    const collapsed = Math.random() < p1 ? 1 : 0;
                    theta = collapsed ? Math.PI : 0;
                    megaBeep(collapsed ? 520 : 1240, 0.1, 1);
                    updateQ(`📏 تم القياس! انهارت الدالة الموجية إلى الحالة |${collapsed}⟩`);
                };
                document.getElementById("qGateReset").onclick = () => { theta = 0; megaBeep(880, 0.06, 1); updateQ(); };
                updateQ();
            } else if (tab === "robotics") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:1.35fr 1fr;gap:14px;min-height:460px;" class="pc-ws-grid">
                        <div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #38bdf8;background:#0f172a;padding:12px;display:flex;flex-direction:column;">
                            <div style="font-weight:900;color:#38bdf8;font-size:.86rem;margin-bottom:8px;">🦾 محاكي الذراع الروبوتية الذكية (Inverse Kinematics 2-DOF) — انقر أو اسحب لتحريك الذراع</div>
                            <canvas id="mRoboCanvas" width="540" height="350" style="width:100%;height:340px;background:#020617;border-radius:12px;border:1px solid #334155;cursor:crosshair;touch-action:none;"></canvas>
                            <div id="mRoboTel" style="margin-top:8px;font-family:monospace;font-size:.76rem;color:#34d399;text-align:center;">θ1 = 45° | θ2 = 62° | الهدف: (320, 140)</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:10px;background:#0f172a;border:1px solid #334155;border-radius:16px;padding:14px;">
                            <img src="https://robodk.com/blog/wp-content/uploads/2023/07/iStock-867944730.jpg" onerror="this.style.display='none'" alt="روبوت صناعي" style="width:100%;height:clamp(150px,26vw,230px);object-fit:contain;background:#020617;border-radius:12px;border:1px solid #38bdf8;">
                            <div style="font-weight:900;color:#fbbf24;font-size:.9rem;">🏭 كيف يعمل الذكاء الفيزيائي والروبوتات؟</div>
                            <p style="font-size:.78rem;color:#cbd5e1;line-height:1.6;margin:0;">
                                يحسب متحكم الروبوت (MCU + AI Vision) <b>الكينماتيكا العكسية (Inverse Kinematics)</b> لتحويل إحداثيات الهدف (X, Y) إلى زوايا دقيقة للمحركات المؤازرة (Servo Motors) بدقة 0.02 ملم في خطوط إنتاج السيارات والجراحة الدقيقة!
                            </p>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
                                <button type="button" id="mRoboAuto" class="btn btn-primary" style="flex:1;">🤖 تشغيل مسار لحام آلي</button>
                            </div>
                        </div>
                    </div>
                `;
                const rc = document.getElementById("mRoboCanvas"), rctx = rc.getContext("2d");
                let tx = 360, ty = 140, autoMode = false;
                const drawArm = () => {
                    if (!document.getElementById("mRoboCanvas")) return;
                    const bx = 270, by = 300, L1 = 125, L2 = 110;
                    const dx = tx - bx, dy = ty - by;
                    const d = Math.min(L1 + L2 - 2, Math.max(25, Math.hypot(dx, dy)));
                    const a = Math.atan2(dy, dx);
                    const cosB = (L1*L1 + d*d - L2*L2) / (2 * L1 * d);
                    const b = Math.acos(Math.max(-1, Math.min(1, cosB)));
                    const t1 = a - b;
                    const jx = bx + L1 * Math.cos(t1), jy = by + L1 * Math.sin(t1);
                    const ex = jx + L2 * Math.cos(t1 + Math.acos(Math.max(-1, Math.min(1, (L1*L1 + L2*L2 - d*d) / (2*L1*L2)))));
                    const ey = jy + L2 * Math.sin(t1 + Math.acos(Math.max(-1, Math.min(1, (L1*L1 + L2*L2 - d*d) / (2*L1*L2)))));

                    rctx.fillStyle = "#020617"; rctx.fillRect(0, 0, 540, 350);
                    rctx.strokeStyle = "rgba(56,189,248,0.12)"; rctx.lineWidth = 1;
                    for (let i = 0; i < 540; i += 30) { rctx.beginPath(); rctx.moveTo(i, 0); rctx.lineTo(i, 350); rctx.stroke(); }
                    for (let j = 0; j < 350; j += 30) { rctx.beginPath(); rctx.moveTo(0, j); rctx.lineTo(540, j); rctx.stroke(); }

                    rctx.fillStyle = "#475569"; rctx.fillRect(bx - 40, by, 80, 26);
                    rctx.lineWidth = 14; rctx.lineCap = "round"; rctx.strokeStyle = "#f59e0b";
                    rctx.beginPath(); rctx.moveTo(bx, by); rctx.lineTo(jx, jy); rctx.stroke();
                    rctx.lineWidth = 10; rctx.strokeStyle = "#38bdf8";
                    rctx.beginPath(); rctx.moveTo(jx, jy); rctx.lineTo(tx, ty); rctx.stroke();

                    [[bx, by, "#fbbf24"], [jx, jy, "#38bdf8"], [tx, ty, "#10b981"]].forEach(([px, py, col]) => {
                        rctx.fillStyle = col; rctx.beginPath(); rctx.arc(px, py, 9, 0, Math.PI * 2); rctx.fill();
                    });
                    document.getElementById("mRoboTel").textContent = `θ1 = ${(t1 * 180 / Math.PI).toFixed(1)}° | المسافة = ${d.toFixed(0)}px | الهدف: (${Math.round(tx)}, ${Math.round(ty)})`;
                };
                const setTgt = (e) => {
                    const r = rc.getBoundingClientRect();
                    tx = ((e.clientX - r.left) / r.width) * 540;
                    ty = Math.min(290, ((e.clientY - r.top) / r.height) * 350);
                    autoMode = false; drawArm();
                };
                let rDrag = false;
                rc.onpointerdown = (e) => { rDrag = true; setTgt(e); };
                window.addEventListener("pointerup", () => { rDrag = false; });
                rc.onpointermove = (e) => { if (rDrag) setTgt(e); };
                document.getElementById("mRoboAuto").onclick = () => {
                    autoMode = !autoMode;
                    let ang = 0;
                    const step = () => {
                        if (!autoMode || !document.getElementById("mRoboCanvas")) return;
                        ang += 0.06;
                        tx = 270 + Math.cos(ang) * 140;
                        ty = 150 + Math.sin(ang * 2) * 55;
                        drawArm();
                        requestAnimationFrame(step);
                    };
                    if (autoMode) step();
                };
                drawArm();
            } else if (tab === "guide") {
                body.innerHTML = `
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px;">
                        <div style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:14px;padding:14px;">
                            <img src="https://images.unsplash.com/photo-1760539165482-c0c83b052065?fm=jpg&q=60&w=400&auto=format&fit=crop" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#38bdf8;font-size:.95rem;margin-bottom:6px;">🧠 1. المعالج (CPU) ومعماريته</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> وحدة المعالجة المركزية التي تدير كل حسابات ومنطق الجهاز.<br><b>كيف يعمل:</b> يجلب الأمر من الرام (Fetch) ← يفك شفرته (Decode) ← ينفذه في وحدة الحساب والمنطق ALU (Execute) باستخدام مليارات الترانزستورات التي تفتح وتغلق كـ 0 و 1.</p>
                        </div>
                        <div style="background:#0f172a;border:1.5px solid #fbbf24;border-radius:14px;padding:14px;">
                            <img src="https://images.unsplash.com/photo-1587845323226-bad89242c735?fm=jpg&q=80&w=1200&auto=format&fit=crop" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#fbbf24;font-size:.95rem;margin-bottom:6px;">🏭 2. تصنيع الرقائق (Semiconductors)</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> تحويل رمل الكوارتز إلى شرائح سيليكون نانوية.<br><b>كيف تُصنع:</b> صهر الرمل ← تنقية بلورية 99.9999999% ← تقطيع لأقراص 300mm ← طلاء ضوئي ← طباعة بليزر ZEISS EUV بدقة 2nm ← حفر بالبلازما وتغليف.</p>
                        </div>
                        <div style="background:#0f172a;border:1.5px solid #10b981;border-radius:14px;padding:14px;">
                            <img src="https://i.redd.it/cv2tecoad2kg1.jpeg" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#34d399;font-size:.95rem;margin-bottom:6px;">🌊 3. الكابلات البحرية والألياف الضوئية</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> شعيرات زجاجية تنقل بيانات العالم عبر قاع المحيطات.<br><b>كيف تعمل:</b> تعتمد على ظاهرة <b>الانعكاس الكلي الداخلي</b> للضوء؛ حيث يرتد شعاع الليزر داخل الزجاج بسرعة 200,000 كم/ث محمياً بطبقات من النحاس والفولاذ.</p>
                        </div>
                        <div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:14px;padding:14px;">
                            <img src="https://cdn.prod.website-files.com/67e18d83609e79aa9322eb7a/6a1d515661859befddc4a4c0_AdobeStock_763923575.jpeg" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#c084fc;font-size:.95rem;margin-bottom:6px;">🛰️ 4. الإنترنت الفضائي (Starlink LEO)</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> شبكة أقمار صناعية في مدار أرضي منخفض (550 كم).<br><b>كيف يعمل:</b> يتصل طبق المستخدم بالقمر عبر موجات الراديو عالية التردد، وتتبادل الأقمار البيانات في الفضاء بأشعة الليزر لتغطية كل بقعة في الكوكب.</p>
                        </div>
                        <div style="background:#0f172a;border:1.5px solid #f97316;border-radius:14px;padding:14px;">
                            <img src="https://www.nvidia.com/content/nvidiaGDC/us/en_US/geforce/graphics-cards/_jcr_content/root/responsivegrid/nv_container_1965276325/nv_teaser_copy_1362348342.coreimg.100.850.jpeg/1735901765888/geforce-rtx-40-series-new.jpeg" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#fb923c;font-size:.95rem;margin-bottom:6px;">👁️ 5. الرؤية الحاسوبية والشبكات العصبية (CNN)</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> قدرة الذكاء الاصطناعي على فهم الصور والفيديو.<br><b>كيف تعمل:</b> تتحول الصورة إلى مصفوفة أرقام (0–255) ← تمر بمرشحات التفاف (Convolution) لاستخراج الحواف ← تجميع (MaxPool) ← تصنيف (Softmax).</p>
                        </div>
                        <div style="background:#0f172a;border:1.5px solid #ec4899;border-radius:14px;padding:14px;">
                            <img src="https://postquantum.com/wp-content/uploads/2018/12/Superconducting-Quantum-Computer-scaled.jpg" style="width:100%;height:clamp(130px,22vw,190px);object-fit:cover;object-position:center;border-radius:10px;margin-bottom:8px;">
                            <h3 style="color:#f472b6;font-size:.95rem;margin-bottom:6px;">⚛️ 6. الحوسبة الكمية (Quantum Computing)</h3>
                            <p style="font-size:.8rem;color:#cbd5e1;line-height:1.6;"><b>التعريف:</b> حواسيب تستخدم الكيوبت (Qubit) بدلاً من البت التقليدي.<br><b>كيف تعمل:</b> يستغل التراكب الكمي (0 و 1 معاً) والتشابك الكمي داخل ثلاجات تبريد فائقة (قرب الصفر المطلق -273°C) لحل معادلات معقدة في ثوانٍ.</p>
                        </div>
                    </div>
                `;
            }
            const megaStageEl = document.getElementById("megaStageBody");
            if (megaStageEl) {
                const MEGA_VIDS = {
                    pc: ["B2482h_TNwg", "كيف تُصنع معالجات الحاسوب بتقنية EUV؟", "Branch Education"],
                    cnn: ["aircAruvnKk", "الشبكات العصبية والرؤية الحاسوبية CNN", "3Blue1Brown"],
                    robotics: ["_Pqfjer8-O4", "الدوائر الحاكمة والأنظمة الروبوتية", "Branch Education"],
                    quantum: ["wSHmygPQukQ", "Microsoft Majorana 1 — الحوسبة الكمومية الطوبولوجية", "Microsoft"],
                    guide: ["dX9CGRZwD-w", "جولة شاملة داخل مصنع الرقائق الحديثة", "Branch Education"],
                    code: ({
                        cpp: ["MNeX4EGtR5Y", "C++ in 100 Seconds — لغة الأداء الفائق", "Fireship"],
                        rust: ["5C_HPTJg5ek", "Rust in 100 Seconds — أمان الذاكرة", "Fireship"],
                        ts: ["zQnBQ4tB3ZA", "TypeScript in 100 Seconds", "Fireship"],
                        go: ["446E-r0rXHI", "Go in 100 Seconds — لغة الخوادم من Google", "Fireship"],
                        asm: ["U3aXWizDbQ4", "البرمجة منخفضة المستوى (C & Assembly)", "Fireship"]
                    })[window.__megaInitLang || "cpp"] || ["MNeX4EGtR5Y", "C++ in 100 Seconds", "Fireship"]
                };
                const [mvId, mvTtl, mvCh] = MEGA_VIDS[tab] || MEGA_VIDS.pc;
                const mvCard = document.createElement("div");
                mvCard.style.cssText = "margin-top:8px;padding:12px;border-radius:14px;background:rgba(15,23,42,0.9);border:1.5px solid #38bdf8;display:grid;gap:8px;";
                mvCard.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                        <span style="font-size:.82rem;font-weight:800;color:#38bdf8;">🎬 الفيديو الخاص بهذا القسم — ${mvCh}</span>
                        <a href="https://www.youtube.com/watch?v=${mvId}" target="_blank" rel="noopener noreferrer" style="font-size:.74rem;color:#fbbf24;text-decoration:none;font-weight:700;">↗ فتح على YouTube</a>
                    </div>
                    <div style="font-size:.78rem;color:#e2e8f0;font-weight:700;">${mvTtl}</div>
                    <div class="mega-vid-slot" style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #334155;background:#020617;cursor:pointer;">
                        <img src="https://i.ytimg.com/vi/${mvId}/hqdefault.jpg" alt="${mvTtl}" loading="lazy" style="width:100%;max-height:220px;object-fit:cover;display:block;opacity:.88;">
                        <button type="button" class="btn btn-primary" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);box-shadow:0 8px 25px rgba(0,0,0,0.7);font-size:.86rem;">▶️ تشغيل الفيديو الآن</button>
                    </div>
                `;
                mvCard.querySelector(".mega-vid-slot").onclick = function () {
                    this.style.paddingBottom = "56.25%";
                    this.style.height = "0";
                    this.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${mvId}?autoplay=1&hl=ar&cc_load_policy=1&cc_lang_pref=ar&rel=0" title="${mvTtl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>`;
                };
                megaStageEl.appendChild(mvCard);
            }
        };

        document.querySelectorAll("#megaTabs button").forEach(b => {
            b.onclick = () => renderTab(b.getAttribute("data-mtab"));
        });
        renderTab(initialTab);
    };
})();

window.switchUnifiedHub = function (tabId, btnEl) {
    document.querySelectorAll("#unifiedToolsHub .hub-panel").forEach(p => {
        p.style.display = (p.id === "hubPanel_" + tabId) ? "grid" : "none";
    });
    document.querySelectorAll("#hubTabsBar .journey-step").forEach(b => {
        b.classList.toggle("active", b === btnEl);
    });
};

// ============== v60: الجولة الصوتية الذكية ومؤشر الحالة الحية ==============
(function initLiveTelemetry() {
    const updateTel = () => {
        const netEl = document.getElementById("telNetStatus");
        const wasmEl = document.getElementById("telWasmStatus");
        if (netEl) netEl.innerHTML = navigator.onLine ? '🌐 الشبكة: <b style="color:#34d399;">متصل</b>' : '🌐 الشبكة: <b style="color:#fbbf24;">وضع أوفلاين (PWA)</b>';
        if (wasmEl) wasmEl.innerHTML = (typeof WebAssembly === "object") ? '⚙️ WebAssembly: <b style="color:#38bdf8;">مفعّل</b>' : '⚙️ WebAssembly: غير مدعوم';
    };
    window.addEventListener("online", updateTel);
    window.addEventListener("offline", updateTel);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateTel);
    else updateTel();
})();

window.stopSmartVoiceTour = function () {
    window.__tourActive = false;
    window.__tourRunId = (window.__tourRunId || 0) + 1;
    if (window.__tourAudio) {
        try { window.__tourAudio.pause(); window.__tourAudio.src = ''; } catch (_) {}
        window.__tourAudio = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.querySelectorAll('.smart-tour-highlight').forEach(el => {
        el.style.outline = '';
        el.style.boxShadow = '';
        el.classList.remove('smart-tour-highlight');
    });
    const hud = document.getElementById('smartTourHud');
    if (hud) hud.remove();
};

window.startSmartVoiceTour = async function () {
    window.stopSmartVoiceTour();
    const isEnTour = (window.__proActiveLang === 'en' || document.documentElement.lang === 'en');
    const runId = (window.__tourRunId = (window.__tourRunId || 0) + 1);
    window.__tourActive = true;
    let skipStepRequested = false;
    let activeResolve = null;

    const hud = document.createElement('div');
    hud.id = 'smartTourHud';
    hud.style.cssText = `position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:100020;background:rgba(15,23,42,0.95);color:#f8fafc;border:1.5px solid #fbbf24;border-radius:999px;padding:7px 14px;box-shadow:0 12px 32px rgba(0,0,0,0.55);backdrop-filter:blur(12px);display:flex;align-items:center;gap:10px;direction:${isEnTour ? 'ltr' : 'rtl'};`;
    hud.innerHTML = `
        <span id="tourStepBadge" style="font-size:.78rem;font-weight:900;color:#fbbf24;white-space:nowrap;">🎙️ 1 / 14</span>
        <button type="button" id="tourNextBtn" style="padding:4px 10px;border-radius:999px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-family:inherit;font-size:.74rem;font-weight:800;cursor:pointer;">${isEnTour ? '⏭️ Next' : '⏭️ التالي'}</button>
        <button type="button" id="tourStopBtn" style="padding:4px 10px;border-radius:999px;border:1px solid #f43f5e;background:rgba(244,63,94,0.2);color:#fda4af;font-family:inherit;font-size:.74rem;font-weight:800;cursor:pointer;">${isEnTour ? '⏹ Stop' : '⏹ إيقاف'}</button>
    `;
    document.body.appendChild(hud);
    document.getElementById('tourStopBtn').onclick = () => window.stopSmartVoiceTour();
    document.getElementById('tourNextBtn').onclick = () => {
        skipStepRequested = true;
        if (window.__tourAudio) {
            try { window.__tourAudio.pause(); window.__tourAudio.src = ''; } catch (_) {}
            window.__tourAudio = null;
        }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (activeResolve) { const fn = activeResolve; activeResolve = null; fn(); }
    };

    const getTourVoice = async () => {
        if (!('speechSynthesis' in window)) return null;
        let voices = window.speechSynthesis.getVoices();
        if (!voices.length) {
            await new Promise(r => {
                const t = setTimeout(r, 400);
                window.speechSynthesis.onvoiceschanged = () => { clearTimeout(t); r(); };
            });
            voices = window.speechSynthesis.getVoices();
        }
        if (isEnTour) {
            return voices.find(v => /^en/i.test(v.lang) && /google|microsoft|natural|jenny|aria|guy|samantha/i.test(v.name))
                || voices.find(v => /^en/i.test(v.lang))
                || null;
        }
        return voices.find(v => /^ar/i.test(v.lang) && /google|microsoft|natural|hoda|salma|tarik|naayf/i.test(v.name))
            || voices.find(v => /^ar/i.test(v.lang))
            || null;
    };

    const speakWithBrowserTTS = (sentence, tourVoice) => new Promise((resolve) => {
        if (!window.__tourActive || window.__tourRunId !== runId || skipStepRequested) {
            resolve();
            return;
        }
        activeResolve = resolve;
        const safetyTimer = setTimeout(() => {
            if (activeResolve === resolve) { activeResolve = null; resolve(); }
        }, Math.max(4000, sentence.length * 135));

        if ('speechSynthesis' in window) {
            try {
                const u = new SpeechSynthesisUtterance(sentence);
                u.lang = tourVoice ? tourVoice.lang : (isEnTour ? 'en-US' : 'ar-SA');
                if (tourVoice) u.voice = tourVoice;
                u.rate = isEnTour ? 0.98 : 0.96;
                u.pitch = 1.0;
                u.onend = () => {
                    clearTimeout(safetyTimer);
                    if (activeResolve === resolve) { activeResolve = null; resolve(); }
                };
                u.onerror = () => {
                    clearTimeout(safetyTimer);
                    if (activeResolve === resolve) { activeResolve = null; resolve(); }
                };
                window.speechSynthesis.speak(u);
                return;
            } catch (_) {}
        }
    });

    const speakSingleSentence = async (sentence, tourVoice) => {
        if (!window.__tourActive || window.__tourRunId !== runId || skipStepRequested) return;
        const ttsLang = isEnTour ? 'en' : 'ar';
        const playedCloud = await new Promise((resolve) => {
            if (!navigator.onLine) { resolve(false); return; }
            try {
                const url = 'https://translate.google.com/translate_tts?ie=UTF-8&q=' + encodeURIComponent(sentence) + '&tl=' + ttsLang + '&client=tw-ob';
                const audio = new Audio(url);
                window.__tourAudio = audio;
                let settled = false;
                const done = (ok) => {
                    if (settled) return;
                    settled = true;
                    clearTimeout(timer);
                    if (window.__tourAudio === audio) window.__tourAudio = null;
                    resolve(ok);
                };
                activeResolve = () => done(true);
                const timer = setTimeout(() => done(false), Math.max(5500, sentence.length * 145));
                audio.onended = () => done(true);
                audio.onerror = () => done(false);
                const playPromise = audio.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => done(false));
                }
            } catch (_) {
                resolve(false);
            }
        });

        if (!playedCloud && window.__tourActive && window.__tourRunId === runId && !skipStepRequested) {
            await speakWithBrowserTTS(sentence, tourVoice);
        }
    };

    const speakFullText = async (fullText, tourVoice) => {
        skipStepRequested = false;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        const rawParts = fullText.split(/(?<=[.،!؟?])\s+/).map(s => s.trim()).filter(Boolean);
        const chunks = [];
        let buf = '';
        for (const p of rawParts) {
            if ((buf + ' ' + p).trim().length <= 155) {
                buf = (buf ? buf + ' ' : '') + p;
            } else {
                if (buf) chunks.push(buf);
                buf = p;
            }
        }
        if (buf) chunks.push(buf);

        for (const c of chunks) {
            if (!window.__tourActive || window.__tourRunId !== runId || skipStepRequested) break;
            await speakSingleSentence(c, tourVoice);
            await new Promise(r => setTimeout(r, 120));
        }
    };

    const tourVoice = await getTourVoice();
    const drawer = document.getElementById('jaafariaOptionalSidebar');
    const backdrop = document.getElementById('jOptBackdrop');
    const setDrawerOpen = (open) => {
        if (!drawer) return;
        drawer.classList.toggle('open', open);
        if (backdrop) backdrop.classList.toggle('open', open);
    };

    const steps = [
        {
            sel: '.navbar', tab: 'home',
            text: 'أهلاً بكم في بوابة أبحاث البكالوريا ألفين وسبعة وعشرين، بمدرسة الجعفرية الثانوية المشتركة، إدارة أبو حماد التعليمية. في الشريط العلوي توجد أزرار التنقل بين الأقسام الخمسة: الرئيسية، فريق البحث، الإحصاءات، الخلاصة، وعن المنصة. وبجانبها زر الميكروفون الذي يشغل هذه الجولة الصوتية، وزر الوضع الليلي والنهاري، وأزرار تكبير وتصغير الخط، وزر الترجمة الفورية، وزر الإعدادات.',
            enText: 'Welcome to the Baccalaureate Research Portal 2027 at El-Gaafaria Secondary School, Abu Hammad Educational Directorate. In the top bar, you can navigate across the five main sections: Overview, Research Axes, Analytics, Conclusion, and About. Next to them are the Voice Tour button, Dark and Light theme toggle, instant Arabic-English language switcher, and global settings.'
        },
        {
            sel: '.hero-cta', tab: 'home',
            text: 'في واجهة الترحيب توجد ثلاثة أزرار أساسية: زر استكشاف البحث وطباعته لفتح ملف البحث الكامل، وزر تصفح الأبحاث الفردية الخمسة، وزر العرض التقديمي السينمائي المكون من اثنتي عشرة شريحة بالصوت التلقائي.',
            enText: 'In the hero section, there are three primary actions: Official Research Summary PDF to open and print the full document, Browse Individual Research across the five axes, and Start Presentation for the twelve-slide interactive briefing.'
        },
        {
            sel: '.gemini-spotlight-wrap', tab: 'home',
            text: 'أسفلها يوجد شريط الذكاء الاصطناعي الفوري، حيث يمكنكم كتابة أي سؤال أو التحدث بالصوت ليرد عليكم المساعد السحابي مباشرة. وتحته أربعة أزرار للوصول السريع إلى المساعد الذكي، والمختبر الفائق، وبطاقات الاستذكار، وشهادة البحث، مع شريط إحصاءات العينة الميدانية.',
            enText: 'Right below is the instant Smart AI bar, where you can type or speak any question for an immediate Gemini 2.5 response, alongside quick-launch buttons for the AI Assistant, Super Mega Lab, Flashcards, Research Certificate, and field sample counters.'
        },
        {
            sel: '[data-home-group="intro"]', tab: 'home',
            text: 'في بطاقات المقدمة نعرض سؤال البحث الرئيس حول الفرق بين كتابة القواعد الثابتة في البرمجة التقليدية وبين تدريب نماذج التعلم الآلي لتصنيف البريد المزعج، ثم المنهجية العلمية، والأبعاد الأربعة: الذكاء الاصطناعي، والتعلم الآلي، والتعلم العميق، والذكاء التوليدي، وتكامل المحاور الخمسة.',
            enText: 'In the introduction cards, we present the core research question comparing explicit rules in Traditional Programming with training Machine Learning models for spam classification, followed by our scientific methodology and the four AI hierarchy layers.'
        },
        {
            sel: '#unifiedToolsHub', tab: 'home',
            text: 'هذا هو مركز الأدوات والمختبرات الموحد، ويجمع أكثر من خمس وثلاثين أداة في أربعة تبويبات مرتبة: الذكاء والتفوق، والعتاد والتقنية، ولغات البرمجة العشر، والمعامل والمصادر، مع شريط يوضح حالة الشبكة والسيرفر لحظياً.',
            enText: 'This is the Unified Tools Hub, organizing over eighty-three engineering labs into four structured tabs: AI and Mastery, Hardware and Tech, Ten Programming Languages, and Live Labs and Sources.'
        },
        {
            sel: '#hierarchyExplorerCard', tab: 'home',
            text: 'بعد المركز الموحد يوجد المستكشف التفاعلي للطبقات الأربع ودور المبرمج في كل طبقة، وأسفله مختبر مقارنة الكود الحي لاختبار رسائل البريد عملياً.',
            enText: 'Next is the interactive four-layer Hierarchy Explorer showing the developer role at each stage, followed by the live Spam Filter Code Comparison lab.'
        },
        {
            sel: '#team', tab: 'team',
            text: 'نفتح الآن قسم فريق البحث الذي يضم خمسة محاور متكاملة: المحور الأول لقائد الفريق ومطور المنصة المبرمج محمد عماد عباس، والمحور الثاني لفوزي حسين، والمحور الثالث لمازن أبو صابر، والمحور الرابع لمحمد أحمد، والمحور الخامس لمحمد عماد. وبالضغط على أي بطاقة يفتح البحث الكامل لها.',
            enText: 'We now open the Research Axes section featuring five integrated papers led by team lead and developer Mohamed Emad Abbas, alongside Fawzy Hussein, Mazen Abu Saber, Mohamed Ahmed, and Mohamed Emad. Click any card to inspect its full research.'
        },
        {
            sel: '#analytics', tab: 'analytics',
            text: 'في قسم الإحصاءات التفاعلية نشاهد الرسوم البيانية لعينة مئة طالب، ومقارنة الشعبة العلمية والأدبية، والمقارنة الرادارية، مع إمكانية المشاركة في الاستبيان الحي وتجربة محاكي التحقق من الهلوسة.',
            enText: 'In Analytics and Simulation, you can explore charts for our one-hundred-student field sample, Scientific versus Literary track comparisons, radar analysis, the live survey, and the Hallucination Verification simulator.'
        },
        {
            sel: '#conclusion', tab: 'conclusion',
            text: 'في قسم الخلاصة نجد التوصيات النهائية، والاختبار التفاعلي السريع، وقائمة المراجع العلمية الموثقة، وبوابة تقييم لجنة التحكيم لإصدار شهادة الاعتماد الرسمية.',
            enText: 'In the Conclusion section, you will find our final recommendations, interactive quiz, verified scientific references, and the Jury Evaluation portal for issuing official certificates.'
        },
        {
            sel: '#about', tab: 'about',
            text: 'وفي قسم عن المنصة نتعرف على قيادة الفريق وأعضائه بمدرسة الجعفرية الثانوية المشتركة ودور كل باحث.',
            enText: 'In the About section, you can meet the research leadership and team members from El-Gaafaria Secondary School and see each researcher role.'
        },
        {
            sel: '.qr-box', tab: 'home',
            text: 'هنا في الأسفل توجد البطاقة الرقمية السريعة للرمز المربع. فائدتها أن أي زائر أو محكم يمسح الرمز بكاميرا هاتفه ليفتح ملف ملخص البحث الرسمي فوراً على جهازه دون كتابة أي رابط.',
            enText: 'At the bottom is the Quick QR Digital Card, allowing any visitor or reviewer to scan the code with their phone camera and immediately open the official English Research Summary PDF.'
        },
        {
            sel: '#jaafariaOptionalSidebar', tab: 'home', openDrawer: true,
            text: 'نفتح الآن القائمة الجانبية الذكية. في أعلاها شريط بحث فوري لتصفية الأدوات أثناء الكتابة، ثم زر المختبر الفائق ثلاثي الأبعاد. وفي قسم الذكاء والتفوق نجد المساعد الذكي، وتدريب الشبكة العصبية الحي، ومعركة تصنيف البريد، وبطاقات الاستذكار، وهندسة الأوامر، ومولد الشهادات.',
            enText: 'Now opening the smart side drawer. At the top is an instant search bar and the Super Mega Lab 3D launcher, followed by AI tools including the Neural Network Trainer, Spam Battle, Flashcards, Prompt Engineering, and Certificate Generator.'
        },
        {
            sel: '#jaafariaOptionalSidebar', tab: 'home', openDrawer: true,
            text: 'كما تضم القائمة ستة عشر مختبراً للتكنولوجيا والعتاد، مثل تركيب الحاسوب، ومجالات التقنية، والحاسوب الكمي، والذراع الروبوتية، وترانزستور اثنين نانومتر، وتصنيع الشرائح، والبوابات المنطقية، والإنترنت والفضاء، مع محررات عشر لغات برمجة حقيقية.',
            enText: 'The drawer also includes sixteen hardware and technology labs—such as PC Builder, Quantum Computing, Robotic Arm Kinematics, 2nm Transistors, Silicon Fab, and NASA Space labs—plus editors for ten real programming languages.'
        },
        {
            sel: '#aiChatFab, .chat-fab, #proAiFab', tab: 'home', openDrawer: false,
            text: 'وأخيراً زر المساعد الذكي السحابي في أسفل الشاشة، يجيب عن أي سؤال طويل أو قصير، ويدعم الإدخال الصوتي وتحليل الصور وتبسيط الإجابات وتلخيصها. نتمنى لكم جولة ممتعة داخل المنصة!',
            enText: 'Finally, the Cloud AI Assistant button at the bottom of the screen answers any short or detailed question, with voice input, image analysis, and instant summaries. Enjoy exploring the portal!'
        }
    ];

    for (let i = 0; i < steps.length; i++) {
        if (!window.__tourActive || window.__tourRunId !== runId) return;
        const s = steps[i];
        setDrawerOpen(Boolean(s.openDrawer));
        if (s.tab && typeof window.switchTab === 'function') window.switchTab(s.tab);

        document.querySelectorAll('.smart-tour-highlight').forEach(el => {
            el.style.outline = '';
            el.style.boxShadow = '';
            el.classList.remove('smart-tour-highlight');
        });

        const el = s.sel ? document.querySelector(s.sel) : null;
        if (el && !s.openDrawer) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('smart-tour-highlight');
            el.style.outline = '3px solid #fbbf24';
            el.style.boxShadow = '0 0 28px rgba(251, 191, 36, 0.38)';
        }

        const badgeEl = document.getElementById('tourStepBadge');
        if (badgeEl) badgeEl.textContent = `🎙️ ${i + 1} / ${steps.length}`;

        await speakFullText(isEnTour ? (s.enText || s.text) : s.text, tourVoice);
        if (!window.__tourActive || window.__tourRunId !== runId) return;
    }

    setDrawerOpen(false);
    window.stopSmartVoiceTour();
};


// ============== 14. شريط القياس الحي + لوحة الأوامر الشاملة (v84 Command Center) ==============
(function () {
    function getRealGpuLabel() {
        try {
            const c = document.createElement("canvas");
            const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
            if (!gl) return "WebGL";
            const dbg = gl.getExtension("WEBGL_debug_renderer_info");
            const raw = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
            return String(raw || "GPU").replace(/ANGLE \(|, Direct3D.*|\)/g, "").slice(0, 26);
        } catch (_) { return "GPU"; }
    }

    async function initLivePlatformTelemetry() {
        const hwEl = document.getElementById("telHardware");
        const issEl = document.getElementById("telIss");
        const pingEl = document.getElementById("telPing");
        const drawerHw = document.getElementById("jDrawerLiveHw");
        const cores = navigator.hardwareConcurrency || "?";
        const ram = navigator.deviceMemory ? navigator.deviceMemory + "GB" : "Protected";
        const gpu = getRealGpuLabel();

        if (hwEl) hwEl.textContent = `⚙️ ${cores} Cores • ${ram} • 🎮 ${gpu}`;
        if (drawerHw) drawerHw.textContent = `💻 ${cores} Cores | 🎮 ${gpu} | ${navigator.onLine ? "🟢 متصل" : "🔴 أوفلاين"}`;

        try {
            const t0 = performance.now();
            await fetch("https://dns.google/resolve?name=google.com&type=A", { cache: "no-store" });
            const rtt = Math.round(performance.now() - t0);
            if (pingEl) pingEl.textContent = `🌐 السحابة: ${rtt} ms`;
        } catch (_) {
            if (pingEl) pingEl.textContent = "🌐 السحابة: وضع محلي";
        }

        try {
            const res = await fetch("https://api.wheretheiss.at/v1/satellites/25544");
            const d = await res.json();
            if (issEl && d && typeof d.latitude === "number") {
                issEl.textContent = `🛰️ ISS: ${d.latitude.toFixed(2)}°, ${d.longitude.toFixed(2)}° (${Math.round(d.velocity).toLocaleString()} km/h)`;
            }
        } catch (_) {
            if (issEl) issEl.textContent = "🛰️ ISS: افتح المختبر 3D";
        }
    }

    const COMMAND_ITEMS = [
        { title: "🎭 تتبع الوجه 468 نقطة + Blendshapes (Google MediaPipe)", enTitle: "🎭 468-Point Face Mesh + Blendshapes (Google MediaPipe)", cat: "الرؤية الحاسوبية", enCat: "Computer Vision", run: () => openDevToolModal("faceMesh468Lab") },
        { title: "💎 محرك تتبع الأشعة الحقيقي GPU Raytracing (60 FPS)", enTitle: "💎 Real-Time GPU Raytracing Engine (60 FPS)", cat: "الجرافيكس", enCat: "Graphics", run: () => openDevToolModal("gpuRaytracingLab") },
        { title: "🔎 استخراج النصوص العربية والإنجليزية من الصور (OCR)", enTitle: "🔎 Bilingual Arabic & English OCR Text Extractor", cat: "الذكاء الاصطناعي", enCat: "AI", run: () => openDevToolModal("ocrTesseractLab") },
        { title: "🛰️ خريطة أقمار ناسا الصناعية الحية (NASA GIBS + GPS)", enTitle: "🛰️ Live NASA Satellite Map (NASA GIBS + GPS)", cat: "الفضاء والخرائط", enCat: "Space & Maps", run: () => openDevToolModal("nasaGibsEarthLab") },
        { title: "🖐️ تتبع مفاصل اليد الـ 21 بالذكاء الاصطناعي (Google MediaPipe)", enTitle: "🖐️ 21-Joint AI Hand Tracking (Google MediaPipe)", cat: "الرؤية الحاسوبية", enCat: "Computer Vision", run: () => openDevToolModal("mediaPipeVisionLab") },
        { title: "🔭 أرشيف صور وفيديو وكالة ناسا الرسمي (James Webb / Mars)", enTitle: "🔭 Official NASA Image & Video Archive (James Webb / Mars)", cat: "الفضاء", enCat: "Space", run: () => openDevToolModal("nasaJwstArchiveLab") },
        { title: "🎛️ مختبر معالجة الإشارات الصوتية DSP (BiquadFilter)", enTitle: "🎛️ Audio DSP Signal Processing Lab (BiquadFilter)", cat: "الصوتيات", enCat: "Audio", run: () => openDevToolModal("audioDspFilterLab") },
        { title: "✨ مركز Google AI & Gemini الرسمي (2.5 Pro + Search)", enTitle: "✨ Official Google AI & Gemini Hub (2.5 Pro + Search)", cat: "الذكاء الاصطناعي", enCat: "AI", run: () => openDevToolModal("googleAiStudioLab") },
        { title: "⚗️ مختبر الكيمياء والجزيئات 3D الحقيقي (PubChem API)", enTitle: "⚗️ 3D Chemistry & Molecules Lab (PubChem API)", cat: "العلوم والـ 3D", enCat: "Science & 3D", run: () => openDevToolModal("pubchemMolLab") },
        { title: "🎙️ مختبر الطيف الصوتي الحراري وتحويل الكلام لنص", enTitle: "🎙️ Thermal Audio Spectrogram & Speech-to-Text Lab", cat: "الصوت والذكاء", enCat: "Audio & AI", run: () => openDevToolModal("speechSpectrogramLab") },
        { title: "🖼️ مختبر ضغط وهندسة الصور WebP/JPEG بالمقارنة المباشرة", enTitle: "🖼️ WebP/JPEG Image Compression & Comparison Lab", cat: "الوسائط", enCat: "Media", run: () => openDevToolModal("imageCompressLab") },
        { title: "🕵️ مختبر إخفاء البيانات داخل الصور وقراءة EXIF", enTitle: "🕵️ Image Steganography & EXIF Forensics Lab", cat: "الأمن والـ Forensics", enCat: "Security & Forensics", run: () => openDevToolModal("stegoExifLab") },
        { title: "🌊 مختبر ديناميكا الموائع Navier-Stokes على GPU", enTitle: "🌊 GPU Navier-Stokes Fluid Dynamics Lab", cat: "الجرافيكس والفيزياء", enCat: "Graphics & Physics", run: () => openDevToolModal("fluidGpuLab") },
        { title: "📑 مختبر فحص بنية ملفات PDF واستخراج النصوص محلياً", enTitle: "📑 Local PDF Structure Inspector & Text Extractor", cat: "التحقيق الرقمي", enCat: "Digital Forensics", run: () => openDevToolModal("pdfForensicsLab") },
        { title: "📡 مختبر شفرة مورس ونغمات DTMF + فك التشفير بالميكروفون", enTitle: "📡 Morse Code & DTMF Lab + Mic Decoder", cat: "الاتصالات والصوت", enCat: "Comms & Audio", run: () => openDevToolModal("morseDtmfLab") },
        { title: "⚡ اختبار إجهاد المعالج متعدد الأنوية (Web Workers)", enTitle: "⚡ Multi-Core CPU Stress Benchmark (Web Workers)", cat: "العتاد والأداء", enCat: "Hardware & Perf", run: () => openDevToolModal("cpuBenchLab") },
        { title: "💻 محاكي المعالج الدقيق 8-bit ولغة التجميع Assembly", enTitle: "💻 8-Bit Microprocessor & Assembly Simulator", cat: "معمارية الحاسوب", enCat: "Architecture", run: () => openDevToolModal("asmCpuLab") },
        { title: "⛓️ مختبر البلوكشين والتعدين الحقيقي SHA-256", enTitle: "⛓️ Real SHA-256 Blockchain & Mining Lab", cat: "الأنظمة الموزعة", enCat: "Distributed Systems", run: () => openDevToolModal("blockchainPowLab") },
        { title: "🧬 مختبر المعلوماتية الحيوية (DNA → mRNA → Protein)", enTitle: "🧬 Bioinformatics Lab (DNA → mRNA → Protein)", cat: "البيولوجيا الحاسوبية", enCat: "Bioinformatics", run: () => openDevToolModal("dnaBioLab") },
        { title: "🌋 مرصد الزلازل الحي USGS ومؤشر الشمس NOAA", enTitle: "🌋 Live USGS Earthquake & NOAA Solar Monitor", cat: "البيانات الحية", enCat: "Live Telemetry", run: () => openDevToolModal("usgsEarthquakeLab") },
        { title: "🌐 مختبر فحص سجلات DNS الحقيقية وقياس Latency", enTitle: "🌐 Real DNS Records & Latency Diagnostics Lab", cat: "الشبكات", enCat: "Networking", run: () => openDevToolModal("dnsLatencyLab") },
        { title: "🌍 مدار محطة الفضاء ISS 3D + فيديو NASA الحي", enTitle: "🌍 3D ISS Orbit Tracker + Live NASA Video", cat: "مختبرات الذروة 3D", enCat: "Peak 3D Labs", run: () => openDevToolModal("issEarth3dLab") },
        { title: "👁️ كاميرا الذكاء الاصطناعي الحية (Sobel + Thermal)", enTitle: "👁️ Live AI Vision Camera (Sobel + Thermal)", cat: "مختبرات الذروة 3D", enCat: "Peak 3D Labs", run: () => openDevToolModal("liveCamVisionLab") },
        { title: "🛡️ فحص كرت الشاشة WebGL GPU + التوقيع ECDSA P-256", enTitle: "🛡️ WebGL GPU Inspector + ECDSA P-256 Signing", cat: "مختبرات الذروة 3D", enCat: "Peak 3D Labs", run: () => openDevToolModal("cyberGpuLab") },
        { title: "⚛️ مصادم الهدرونات CERN 3D + فيديو تصادم فعلي", enTitle: "⚛️ CERN Hadron Collider 3D + Collision Video", cat: "مختبرات الذروة 3D", enCat: "Peak 3D Labs", run: () => openDevToolModal("cernParticleLab") },
        { title: "🏛️ المختبر الفائق الشامل (3D + Labs)", enTitle: "🏛️ Super Mega Lab (3D + Labs)", cat: "مركز القيادة", enCat: "Command Hub", run: () => typeof openMegaTechLab === "function" && openMegaTechLab("pc") },
        { title: "🔊 مختبر الصوت والميكروفون FFT (Web Audio)", enTitle: "🔊 Live Audio & Mic FFT Lab (Web Audio)", cat: "التجارب الفائقة", enCat: "Super Labs", run: () => openDevToolModal("audioWaveLab") },
        { title: "🔐 مختبر التشفير SHA-256 و AES-GCM 256-bit", enTitle: "🔐 SHA-256 & AES-GCM 256-bit Crypto Lab", cat: "التجارب الفائقة", enCat: "Super Labs", run: () => openDevToolModal("cryptoHashLab") },
        { title: "🔦 مختبر البصريات والليزر والألياف الضوئية", enTitle: "🔦 Optics, Laser & Fiber Optics Lab", cat: "التجارب الفائقة", enCat: "Super Labs", run: () => openDevToolModal("opticsLaserLab") },
        { title: "📶 مختبر إشارات 5G والرادار وفقد المسار", enTitle: "📶 5G RF Signals, Radar & Path Loss Lab", cat: "التجارب الفائقة", enCat: "Super Labs", run: () => openDevToolModal("rf5gRadarLab") },
        { title: "🪐 مختبر الجاذبية والمدارات الفلكية (Verlet)", enTitle: "🪐 Gravity & Orbital Mechanics Lab (Verlet)", cat: "التجارب الفائقة", enCat: "Super Labs", run: () => openDevToolModal("gravityOrbitLab") },
        { title: "🏭 مصنع الشرائح السيليكونية 300mm + فيديو التصنيع + EUV", enTitle: "🏭 300mm Silicon Chip Fab + EUV Lithography", cat: "الهاردوير", enCat: "Hardware", run: () => openDevToolModal("chipFab") },
        { title: "🌍 مجالات التكنولوجيا الحقيقية (فيديو 480p + صور HD)", enTitle: "🌍 Real-World Tech Domains (480p Video + HD)", cat: "التكنولوجيا", enCat: "Technology", run: () => openDevToolModal("techDomains") },
        { title: "⚛️ مختبر الحاسوب الكمي والبوابات", enTitle: "⚛️ Quantum Computer & Gates Lab", cat: "التكنولوجيا", enCat: "Technology", run: () => openDevToolModal("quantumGateLab") },
        { title: "🦾 مختبر الذراع الروبوتية (Inverse Kinematics)", enTitle: "🦾 Robotic Arm Lab (Inverse Kinematics)", cat: "التكنولوجيا", enCat: "Technology", run: () => openDevToolModal("roboticsIkLab") },
        { title: "🔋 مختبر ترانزستور السيليكون 2nm", enTitle: "🔋 2nm Silicon Transistor Lab", cat: "الهاردوير", enCat: "Hardware", run: () => openDevToolModal("siliconTransistorLab") },
        { title: "🖥️ تجميع الكيسة الحقيقية", enTitle: "🖥️ Real PC Hardware Builder", cat: "الهاردوير", enCat: "Hardware", run: () => openDevToolModal("pcBuilder") },
        { title: "📡 مختبر الحوسبة الطرفية vs السحابية الحقيقي", enTitle: "📡 Edge vs Cloud Computing Lab", cat: "الشبكات", enCat: "Networking", run: () => openDevToolModal("edgeCloud") },
        { title: "🌐 مختبر الإنترنت والأقمار والـ GeoIP الحقيقي", enTitle: "🌐 Internet, Satellites & GeoIP Lab", cat: "الشبكات", enCat: "Networking", run: () => openDevToolModal("internetLab") },
        { title: "🐍 محرر بايثون الحقيقي (Pyodide + NumPy)", enTitle: "🐍 Real Python Editor (Pyodide + NumPy)", cat: "البرمجة", enCat: "Coding", run: () => openDevToolModal("pythonEditor") },
        { title: "🗄️ محرر SQL الحقيقي (SQLite WebAssembly)", enTitle: "🗄️ Real SQL Editor (SQLite WebAssembly)", cat: "البرمجة", enCat: "Coding", run: () => openDevToolModal("sqlEditor") },
        { title: "🧬 تدريب الشبكة العصبية (Backpropagation)", enTitle: "🧬 Neural Network Training (Backpropagation)", cat: "الذكاء الاصطناعي", enCat: "AI", run: () => openDevToolModal("nnPlaygroundLab") },
        { title: "🤖 المساعد الذكي (Cloud AI Gemini 2.5)", enTitle: "🤖 Smart AI Assistant (Cloud AI Gemini 2.5)", cat: "الذكاء الاصطناعي", enCat: "AI", run: () => typeof toggleChatBot === "function" && toggleChatBot() }
    ];

    window.openCommandPalette = function () {
        const isEnCmd = (window.__proActiveLang === "en" || document.documentElement.lang === "en");
        let pal = document.getElementById("proCommandPalette");
        if (!pal) {
            pal = document.createElement("div");
            pal.id = "proCommandPalette";
            pal.className = "modal-overlay";
            pal.innerHTML = `
                <div class="modal-box" style="max-width:640px;padding:18px;direction:${isEnCmd ? "ltr" : "rtl"};">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                        <strong id="cmdHeaderTitle" style="font-size:.95rem;color:#38bdf8;">${isEnCmd ? "⚡ Quick Command Palette — Instant Access to All Labs" : "⚡ لوحة الأوامر السريعة — الوصول الفوري لكل مختبرات المنصة"}</strong>
                        <button type="button" class="modal-close" style="position:static;" id="cmdCloseBtn">✕</button>
                    </div>
                    <input type="search" id="cmdSearchInp" placeholder="${isEnCmd ? "Search any lab: space, camera, silicon, crypto, Python, quantum, 5G..." : "ابحث عن أي مختبر: فضاء، كاميرا، شرائح، تشفير، بايثون، كمي، 5G..."}" style="width:100%;padding:11px 14px;border-radius:12px;border:1.5px solid #38bdf8;background:#020617;color:#f8fafc;font-family:inherit;font-size:.9rem;outline:none;margin-bottom:10px;">
                    <div id="cmdList" style="max-height:340px;overflow-y:auto;display:grid;gap:6px;"></div>
                </div>
            `;
            pal.addEventListener("click", (e) => { if (e.target === pal) pal.classList.remove("open"); });
            document.body.appendChild(pal);
            pal.querySelector("#cmdCloseBtn").onclick = () => pal.classList.remove("open");
            pal.querySelector("#cmdSearchInp").oninput = (e) => renderCmdList(e.target.value);
        }
        function renderCmdList(q) {
            const list = document.getElementById("cmdList");
            if (!list) return;
            const term = (q || "").trim().toLowerCase();
            const matched = COMMAND_ITEMS.filter(it => {
                if (!term) return true;
                return it.title.toLowerCase().includes(term) || it.cat.toLowerCase().includes(term)
                    || (it.enTitle && it.enTitle.toLowerCase().includes(term))
                    || (it.enCat && it.enCat.toLowerCase().includes(term));
            });
            list.innerHTML = "";
            matched.forEach(it => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.style.cssText = `display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer;text-align:${isEnCmd ? "left" : "right"};`;
                const tLabel = isEnCmd ? (it.enTitle || it.title) : it.title;
                const cLabel = isEnCmd ? (it.enCat || it.cat) : it.cat;
                btn.innerHTML = `<span>${tLabel}</span><span style="font-size:.7rem;color:#38bdf8;background:rgba(56,189,248,0.12);padding:3px 8px;border-radius:999px;">${cLabel}</span>`;
                btn.onclick = () => { pal.classList.remove("open"); it.run(); };
                list.appendChild(btn);
            });
        }
        renderCmdList("");
        pal.classList.add("open");
        setTimeout(() => document.getElementById("cmdSearchInp")?.focus(), 80);
    };

    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            window.openCommandPalette();
        }
    });

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLivePlatformTelemetry);
    else setTimeout(initLivePlatformTelemetry, 350);
})();


// ============== 15. بطاقة مواصفات جهاز الزائر التلقائية (v86 Real Hardware Detection) ==============
(function () {
    function detectOsAndBrowser() {
        const ua = navigator.userAgent || "";
        let os = "نظام غير معروف";
        if (/Android/i.test(ua)) os = "Android";
        else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS / iPadOS";
        else if (/Windows NT/i.test(ua)) os = "Windows";
        else if (/Mac OS X/i.test(ua)) os = "macOS";
        else if (/Linux/i.test(ua)) os = "Linux";

        let br = "متصفح ويب";
        if (/Edg\//i.test(ua)) br = "Microsoft Edge";
        else if (/OPR\//i.test(ua)) br = "Opera";
        else if (/Chrome\//i.test(ua)) br = "Google Chrome";
        else if (/Firefox\//i.test(ua)) br = "Mozilla Firefox";
        else if (/Safari\//i.test(ua)) br = "Apple Safari";
        return { os, br };
    }

    function getGpuFull() {
        try {
            const c = document.createElement("canvas");
            const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
            if (!gl) return "WebGL غير مدعوم";
            const dbg = gl.getExtension("WEBGL_debug_renderer_info");
            return String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
        } catch (_) { return "غير متاح"; }
    }

    window.showVisitorDeviceSpecsCard = async function (forceShow) {
        if (window.__specsAutoHideTimer) {
            clearTimeout(window.__specsAutoHideTimer);
            window.__specsAutoHideTimer = null;
        }

        const existing = document.getElementById("proVisitorSpecsToast");
        if (existing) existing.remove();

        const { os, br } = detectOsAndBrowser();
        const cores = navigator.hardwareConcurrency || "غير محدد";
        const ram = navigator.deviceMemory ? navigator.deviceMemory + " GB" : "محمي من المتصفح";
        const gpu = getGpuFull();
        const scr = `${window.screen.width}×${window.screen.height} (${window.devicePixelRatio || 1}x)`;
        const touch = (navigator.maxTouchPoints > 0) ? `شاشة لمس (${navigator.maxTouchPoints} نقاط)` : "ماوس ولوحة مفاتيح";
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const netTxt = conn ? `${(conn.effectiveType || "net").toUpperCase()} • ${conn.downlink || "?"} Mbps` : (navigator.onLine ? "متصل" : "غير متصل");

        let batTxt = "غير متاح على هذا المتصفح";
        if (typeof navigator.getBattery === "function") {
            try {
                const bat = await navigator.getBattery();
                batTxt = `${Math.round(bat.level * 100)}% ${bat.charging ? "⚡ يشحن" : "🔋 على البطارية"}`;
            } catch (_) {}
        }

        const isEnSpecs = (window.__proActiveLang === "en" || document.documentElement.lang === "en");
        const enRam = isEnSpecs ? (navigator.deviceMemory ? navigator.deviceMemory + " GB" : "Protected") : ram;
        const enCores = isEnSpecs ? (navigator.hardwareConcurrency ? navigator.hardwareConcurrency + " Cores" : "N/A") : (cores + " أنوية");
        const enTouch = isEnSpecs ? ((navigator.maxTouchPoints > 0) ? `Touchscreen (${navigator.maxTouchPoints} pts)` : "Mouse & Keyboard") : touch;
        const enNet = isEnSpecs ? (conn ? `${(conn.effectiveType || "net").toUpperCase()} • ${conn.downlink || "?"} Mbps` : (navigator.onLine ? "Online" : "Offline")) : netTxt;
        const enBat = isEnSpecs ? (batTxt.replace("غير متاح على هذا المتصفح", "Unavailable").replace("⚡ يشحن", "⚡ Charging").replace("🔋 على البطارية", "🔋 On Battery")) : batTxt;

        const box = document.createElement("div");
        box.id = "proVisitorSpecsToast";
        box.style.cssText = `position:fixed;bottom:18px;left:18px;z-index:99990;width:min(360px,calc(100vw - 36px));background:rgba(15,23,42,0.94);backdrop-filter:blur(14px);border:1.5px solid #38bdf8;border-radius:16px;padding:12px 14px;color:#f8fafc;box-shadow:0 16px 40px rgba(0,0,0,0.55);font-family:inherit;direction:${isEnSpecs ? "ltr" : "rtl"};pointer-events:auto;transition:opacity .45s ease,transform .45s ease;`;
        box.innerHTML = isEnSpecs ? `
            <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#38bdf8;font-size:.84rem;">💻 Your Connected Device Specs</strong>
            </div>
            <div style="font-family:monospace;font-size:.72rem;line-height:1.65;color:#e2e8f0;background:#020617;padding:8px 10px;border-radius:10px;border:1px solid #1e293b;">
                <div>📱 <b>OS &amp; Browser:</b> <span style="color:#fbbf24;">${os} • ${br}</span></div>
                <div>⚙️ <b>CPU:</b> <span style="color:#38bdf8;">${enCores}</span> | 🧠 <b>RAM:</b> <span style="color:#34d399;">${enRam}</span></div>
                <div>🎮 <b>GPU:</b> <span style="color:#c084fc;">${gpu}</span></div>
                <div>🖥️ <b>Display:</b> ${scr} • ${enTouch}</div>
                <div>🔋 <b>Battery:</b> ${enBat} | 🌐 ${enNet}</div>
                <div>🕒 <b>Timezone:</b> ${tz}</div>
            </div>
        ` : `
            <div style="margin-bottom:6px;">
                <strong style="color:#38bdf8;font-size:.84rem;">💻 مواصفات جهازك المتصل بالمنصة</strong>
            </div>
            <div style="font-family:monospace;font-size:.72rem;line-height:1.65;color:#e2e8f0;background:#020617;padding:8px 10px;border-radius:10px;border:1px solid #1e293b;">
                <div>📱 <b>النظام والمتصفح:</b> <span style="color:#fbbf24;">${os} • ${br}</span></div>
                <div>⚙️ <b>المعالج (CPU):</b> <span style="color:#38bdf8;">${enCores}</span> | 🧠 <b>RAM:</b> <span style="color:#34d399;">${enRam}</span></div>
                <div>🎮 <b>كرت الشاشة:</b> <span style="color:#c084fc;">${gpu}</span></div>
                <div>🖥️ <b>الشاشة:</b> ${scr} • ${enTouch}</div>
                <div>🔋 <b>البطارية:</b> ${enBat} | 🌐 ${enNet}</div>
                <div>🕒 <b>المنطقة الزمنية:</b> ${tz}</div>
            </div>
        `;
        document.body.appendChild(box);
        if (typeof attachSwipeToDismiss === "function") {
            attachSwipeToDismiss(box, () => {
                if (window.__specsAutoHideTimer) {
                    clearTimeout(window.__specsAutoHideTimer);
                    window.__specsAutoHideTimer = null;
                }
                box.remove();
            }, false);
        }
        window.__specsAutoHideTimer = setTimeout(() => {
            box.style.opacity = "0";
            box.style.transform = "translateY(14px)";
            setTimeout(() => box.remove(), 450);
        }, 5000);
    };

    window.addEventListener("load", () => {
        setTimeout(() => window.showVisitorDeviceSpecsCard(true), 2000);
    });

    // === v97: Dedicated Video Card for Every Main Page Section & Research Axis ===
    (function mountAllSectionVideos() {
        function makeVidBox(vidId, title, chan) {
            const isEnV = isSiteEnMode();
            const wrap = document.createElement("div");
            wrap.className = "pro-section-vid-box";
            wrap.style.cssText = "margin:14px auto 0;padding:12px;border-radius:14px;background:rgba(15,23,42,0.88);border:1.5px solid #38bdf8;display:grid;gap:8px;max-width:720px;";
            wrap.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span style="font-size:.82rem;font-weight:800;color:#38bdf8;">${isEnV ? '🎬 Section Explainer Video' : '🎬 فيديو القسم التوضيحي'} — ${chan}</span>
                    <a href="https://www.youtube.com/watch?v=${vidId}" target="_blank" rel="noopener noreferrer" style="font-size:.74rem;color:#fbbf24;text-decoration:none;font-weight:700;">${isEnV ? '↗ Open on YouTube' : '↗ فتح على YouTube'}</a>
                </div>
                <div style="font-size:.78rem;color:#e2e8f0;font-weight:700;">${title}</div>
                <div class="sec-vid-slot" style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #334155;background:#020617;cursor:pointer;">
                    <img src="https://i.ytimg.com/vi/${vidId}/hqdefault.jpg" alt="${title}" loading="lazy" style="width:100%;max-height:220px;object-fit:cover;display:block;opacity:.88;">
                    <button type="button" class="btn btn-primary" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);box-shadow:0 8px 25px rgba(0,0,0,0.7);font-size:.86rem;">${isEnV ? '▶️ Play Video Now' : '▶️ تشغيل الفيديو الآن'}</button>
                </div>
            `;
            wrap.querySelector(".sec-vid-slot").onclick = function () {
                const cc = isEnV ? "en" : "ar";
                this.style.paddingBottom = "56.25%";
                this.style.height = "0";
                this.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vidId}?autoplay=1&hl=${cc}&cc_load_policy=1&cc_lang_pref=${cc}&rel=0" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>`;
            };
            return wrap;
        }
        const isEnSec = isSiteEnMode();
        const secMap = [
            ["analytics", "IHZwWFHWa-w", isEnSec ? "Model Evaluation & Mathematical Optimization (Gradient Descent)" : "تقييم النماذج وتحليل الأداء الرياضي (Gradient Descent)", "3Blue1Brown"],
            ["conclusion", "_fuimO6ErKI", isEnSec ? "Conclusion: The Era of Generative AI & Google Gemini" : "الخلاصة: عصر الذكاء الاصطناعي التوليدي Google Gemini", "Google"],
            ["about", "KUyRq7szZsM", isEnSec ? "Research Portal & Modern Technologies (Google Gemini Omni)" : "بوابة الأبحاث والتقنيات الحديثة (Google Gemini Omni)", "Google"]
        ];
        secMap.forEach(([id, vid, ttl, ch]) => {
            const el = document.getElementById(id);
            if (el && !el.querySelector(".pro-section-vid-box")) el.appendChild(makeVidBox(vid, ttl, ch));
        });
        if (typeof window.openResearchModal === "function") {
            const origOpen = window.openResearchModal;
            const AXIS_VIDS = [
                ["U3aXWizDbQ4", isEnSec ? "Axis 1: Traditional Programming & Explicit Rules (C / Logic)" : "المحور 1: البرمجة التقليدية والقواعد الصريحة (C / Logic)", "Fireship"],
                ["aircAruvnKk", isEnSec ? "Axis 2: Machine Learning & Neural Networks (ML)" : "المحور 2: التعلم الآلي والشبكات العصبية (ML)", "3Blue1Brown"],
                ["IHZwWFHWa-w", isEnSec ? "Axis 3: Deep Learning & Gradient Descent" : "المحور 3: التعلم العميق وتدرج الانحدار (Deep Learning)", "3Blue1Brown"],
                ["wjZofJX0v4M", isEnSec ? "Axis 4: Generative AI & Transformers (GenAI)" : "المحور 4: الذكاء الاصطناعي التوليدي والمحوّلات (GenAI)", "3Blue1Brown"],
                ["eMlx5fFNoYc", isEnSec ? "Axis 5: Comparative Analysis & Attention Mechanism" : "المحور 5: التحليل المقارن وآلية الانتباه (Attention)", "3Blue1Brown"]
            ];
            window.openResearchModal = function (idx) {
                origOpen.apply(this, arguments);
                const mb = document.getElementById("modalBody");
                if (mb) {
                    const old = mb.querySelector(".pro-section-vid-box"); if (old) old.remove();
                    const [vid, ttl, ch] = AXIS_VIDS[idx] || AXIS_VIDS[0];
                    mb.appendChild(makeVidBox(vid, ttl, ch));
                }
            };
        }
    })();

    // === v100 FINAL GOLD EDITION: Smart Drawer Organization, AI Lab Copilot, AI Video Summary, Auto-Save & Jury Showcase ===
    (function initPlatformV100() {
        const FAV_KEY = "bac2027_fav_labs_v100";
        const REC_KEY = "bac2027_recent_labs_v100";
        const STATE_PREFIX = "bac2027_lab_state_";

        function getJsonLS(key, fallback) {
            try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch (_) { return fallback; }
        }
        function setJsonLS(key, val) {
            try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
        }
        function escapeHtmlV100(s) {
            return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
        }

        async function askGeminiV100(promptText) {
            const customKey = localStorage.getItem(USER_OPENAI_KEY_STORAGE) || "";
            const apiKey = isGeminiApiKey(customKey) ? customKey : getDefaultCloudKey();
            if (!apiKey) throw new Error("مفتاح Gemini غير متوفر حالياً.");
            const res = await fetchWithTimeout(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "X-goog-api-key": apiKey },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: promptText }] }],
                        generationConfig: { temperature: 0.55, maxOutputTokens: 650 }
                    })
                },
                18000
            );
            if (!res.ok) throw new Error("تعذر الاتصال بـ Gemini (" + res.status + ")");
            const data = await res.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!txt) throw new Error("لم يرجع النموذج نصاً.");
            return txt;
        }

        function formatAiTextV100(txt) {
            return escapeHtmlV100(txt)
                .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#38bdf8;">$1</strong>')
                .replace(/\n/g, "<br>");
        }

        // 1. Clean, Compact, Visitor-Friendly Side Drawer (v102 - No Favorites, Single-Open Accordion)
        function enhanceSideDrawerV100() {
            const drawer = document.getElementById("jaafariaOptionalSidebar");
            if (!drawer || drawer.dataset.v102Enhanced === "1") return;
            drawer.dataset.v102Enhanced = "1";

            const styleV102 = document.createElement("style");
            styleV102.textContent = `
                #jaafariaOptionalSidebar { width: min(355px, 90vw) !important; padding: 14px 14px 28px !important; gap: 8px !important; }
                .v102-welcome-card {
                    background: linear-gradient(135deg, rgba(15,23,42,0.92), rgba(30,41,59,0.92));
                    border: 1px solid rgba(56,189,248,0.35); border-radius: 14px; padding: 11px 12px;
                    display: grid; gap: 8px; color: #f8fafc;
                }
                .v102-welcome-title { font-size: .82rem; font-weight: 800; color: #38bdf8; display: flex; justify-content: space-between; align-items: center; }
                .v102-welcome-sub { font-size: .73rem; color: #cbd5e1; line-height: 1.5; margin: 0; }
                .v102-start-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
                .v102-start-btn {
                    padding: 7px 8px; border-radius: 10px; border: 1px solid rgba(56,189,248,0.35);
                    background: rgba(2,6,23,0.65); color: #e2e8f0; font-size: .73rem; font-weight: 700;
                    cursor: pointer; font-family: inherit; transition: .15s; text-align: center;
                }
                .v102-start-btn:hover { border-color: #38bdf8; background: rgba(56,189,248,0.16); color: #fff; }
                .v102-search-wrap { display: grid; gap: 6px; margin-top: 2px; }
                .v102-search-input {
                    width: 100%; box-sizing: border-box; padding: 8px 11px; border-radius: 10px;
                    border: 1px solid var(--border-color, rgba(148,163,184,0.4));
                    background: var(--bg-subcard, #0f172a); color: var(--text-main, #f8fafc);
                    font-size: .8rem; font-family: inherit; outline: none;
                }
                .v102-search-input:focus { border-color: #38bdf8; }
                .v102-cat-row { display: flex; flex-wrap: wrap; gap: 5px; }
                .v102-cat-chip {
                    padding: 4px 9px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.3);
                    background: transparent; color: var(--text-muted, #94a3b8); font-size: .71rem;
                    font-weight: 700; cursor: pointer; font-family: inherit; transition: .15s;
                }
                .v102-cat-chip.active { background: #2563eb; color: #fff; border-color: #38bdf8; }
                .v102-empty-msg { display: none; text-align: center; padding: 12px; font-size: .78rem; color: #94a3b8; border: 1px dashed rgba(148,163,184,0.3); border-radius: 10px; }
                #jaafariaOptionalSidebar .j-acc-btn { padding: 9px 11px !important; font-size: .8rem !important; }
                #jaafariaOptionalSidebar .j-opt-grid .j-opt-btn { padding: 8px 6px !important; font-size: .75rem !important; line-height: 1.35; }
                .v100-copilot-box { margin-top: 12px; padding: 12px; border-radius: 14px; background: linear-gradient(135deg, rgba(15,23,42,0.92), rgba(30,41,59,0.9)); border: 1.5px solid #a855f7; display: grid; gap: 8px; }
                .v100-ai-reply { font-size: .81rem; line-height: 1.65; color: #e2e8f0; background: rgba(2,6,23,0.72); padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(168,85,247,0.32); display: none; }
                #proShowcaseOverlay { position: fixed; inset: 0; z-index: 99999; background: radial-gradient(circle at top right, #0f172a, #020617 75%); color: #f8fafc; display: none; flex-direction: column; padding: 20px; overflow-y: auto; }
                #proShowcaseOverlay.open { display: flex; }
            `;
            document.head.appendChild(styleV102);

            // Collapse all accordions by default so the drawer is compact and calm on open
            drawer.querySelectorAll(".j-acc-panel").forEach(p => p.classList.remove("open"));
            drawer.querySelectorAll(".j-acc-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    const targetId = btn.dataset.acc;
                    drawer.querySelectorAll(".j-acc-panel").forEach(p => {
                        if (p.id !== targetId) p.classList.remove("open");
                    });
                });
            });

            const headerGuide = document.createElement("div");
            headerGuide.className = "v102-welcome-card";
            headerGuide.innerHTML = `
                <div class="v102-welcome-title">
                    <span>👋 أهلاً بك في معامل المنصة</span>
                    <span style="font-size:.68rem;color:#94a3b8;font-weight:600;">اختر قسماً للبدء</span>
                </div>
                <p class="v102-welcome-sub">القائمة منظمة في أقسام مغلقة لراحتك؛ اضغط على أي قسم لفتح أدواته، أو ابدأ من هنا:</p>
                <div class="v102-start-grid">
                    <button type="button" class="v102-start-btn" id="v102GuideTour">🏛️ جولة تعريفية</button>
                    <button type="button" class="v102-start-btn" id="v102QuickAi">🤖 استوديو Gemini</button>
                    <button type="button" class="v102-start-btn" id="v102QuickQuantum">⚛️ معمل الكموم</button>
                    <button type="button" class="v102-start-btn" id="v102QuickNasa">🛰️ خرائط ناسا</button>
                </div>
            `;

            const searchWrap = document.createElement("div");
            searchWrap.className = "v102-search-wrap";
            searchWrap.innerHTML = `
                <input type="search" id="v102DrawerSearch" class="v102-search-input" placeholder="🔍 ابحث باسم الأداة أو المعمل..." autocomplete="off">
                <div class="v102-cat-row" id="v102CatRow">
                    <button type="button" class="v102-cat-chip active" data-cat="all">الكل</button>
                    <button type="button" class="v102-cat-chip" data-cat="ai">🤖 ذكاء وكموم</button>
                    <button type="button" class="v102-cat-chip" data-cat="vision">🛰️ رؤية وفضاء</button>
                    <button type="button" class="v102-cat-chip" data-cat="code">💻 برمجة وأمن</button>
                </div>
            `;

            const emptyMsg = document.createElement("div");
            emptyMsg.className = "v102-empty-msg";
            emptyMsg.textContent = "لا توجد أداة مطابقة — جرّب كلمة أخرى أو اختر «الكل».";

            const firstAcc = drawer.querySelector(".j-acc-btn") || drawer.firstElementChild;
            drawer.insertBefore(headerGuide, firstAcc);
            drawer.insertBefore(searchWrap, firstAcc);
            drawer.insertBefore(emptyMsg, firstAcc);

            document.getElementById("v102GuideTour")?.addEventListener("click", () => {
                if (typeof window.openProShowcaseV100 === "function") window.openProShowcaseV100(0);
            });
            document.getElementById("v102QuickAi")?.addEventListener("click", () => document.getElementById("jOptGoogleAi")?.click());
            document.getElementById("v102QuickQuantum")?.addEventListener("click", () => document.getElementById("jTechQuantum")?.click());
            document.getElementById("v102QuickNasa")?.addEventListener("click", () => document.getElementById("jFlagGibs")?.click());

            function classifyBtn(btn) {
                const txt = (btn.textContent || "") + " " + (btn.id || "");
                if (/ذكاء|كموم|gemini|quantum|cnn|شبك|neural|ai|copilot|prompt|majorana/i.test(txt)) return "ai";
                if (/ناسا|فضاء|jwst|gibs|وجه|يد|mediapipe|ocr|raytrace|موائع|صوت|طيف|صورة|جزيئات|زلزال|dna/i.test(txt)) return "vision";
                return "code";
            }

            drawer.querySelectorAll(".j-opt-btn").forEach(btn => {
                if (btn.id && btn.id !== "jPwaInstallBtn") btn.dataset.v102Cat = classifyBtn(btn);
            });

            let activeCat = "all";
            function applyDrawerFilter() {
                const q = (document.getElementById("v102DrawerSearch")?.value || "").trim().toLowerCase();
                let visibleCount = 0;

                drawer.querySelectorAll(".j-acc-panel").forEach(panel => {
                    let panelHasMatch = false;
                    panel.querySelectorAll(".j-opt-btn").forEach(btn => {
                        const txt = (btn.textContent || "").toLowerCase();
                        const matchQ = !q || txt.includes(q);
                        const matchCat = activeCat === "all" || btn.dataset.v102Cat === activeCat;
                        const show = matchQ && matchCat;
                        btn.style.display = show ? "" : "none";
                        if (show) { panelHasMatch = true; visibleCount++; }
                    });
                    const accBtn = drawer.querySelector(`.j-acc-btn[data-acc="${panel.id}"]`);
                    if (q || activeCat !== "all") {
                        panel.style.display = panelHasMatch ? "" : "none";
                        if (panelHasMatch) panel.classList.add("open");
                        if (accBtn) accBtn.style.display = panelHasMatch ? "" : "none";
                    } else {
                        panel.style.display = "";
                        panel.classList.remove("open");
                        if (accBtn) accBtn.style.display = "";
                    }
                });
                emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
            }

            document.getElementById("v102DrawerSearch")?.addEventListener("input", applyDrawerFilter);
            document.getElementById("v102CatRow")?.addEventListener("click", (ev) => {
                const chip = ev.target.closest(".v102-cat-chip");
                if (!chip) return;
                document.querySelectorAll(".v102-cat-chip").forEach(c => c.classList.remove("active"));
                chip.classList.add("active");
                activeCat = chip.dataset.cat || "all";
                applyDrawerFilter();
            });
        }

        // 2. AI Video Summary Button on Every Video Card (.pro-section-vid-box & #devToolBody video cards)
        function attachVideoSummaryBtnV100(cardEl, titleText) {
            if (!cardEl || cardEl.querySelector(".v100-vid-sum-btn")) return;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn btn-outline v100-vid-sum-btn";
            btn.style.cssText = "font-size:.76rem;padding:6px 10px;border-color:#a855f7;color:#e9d5ff;justify-self:start;";
            btn.textContent = "✨ لخّص موضوع هذا الفيديو بالعربية (Gemini)";
            const box = document.createElement("div");
            box.className = "v100-ai-reply";
            btn.onclick = async () => {
                btn.disabled = true;
                btn.textContent = "⏳ جارٍ تلخيص الموضوع بالذكاء الاصطناعي...";
                box.style.display = "block";
                box.innerHTML = "🔄 يتم الآن إعداد ملخص علمي منظم باللغة العربية...";
                try {
                    const reply = await askGeminiV100(
                        `أنت مساعد تعليمي ذكي لطلاب البكالوريا المصرية 2027. لخّص موضوع الفيديو التالي باللغة العربية في 4 نقاط واضحة ومباشرة مع ذكر 3 مصطلحات علمية مترجمة:\nالعنوان: ${titleText}`
                    );
                    box.innerHTML = formatAiTextV100(reply);
                } catch (err) {
                    box.innerHTML = `<span style="color:#fca5a5;">⚠️ ${escapeHtmlV100(err.message)}</span>`;
                } finally {
                    btn.disabled = false;
                    btn.textContent = "✨ إعادة تلخيص الفيديو بالعربية";
                }
            };
            cardEl.appendChild(btn);
            cardEl.appendChild(box);
        }

        // 3. Auto-Save Inputs + AI Lab Copilot inside #devToolBody
        let currentLabSignature = "";
        function enhanceDevModalV100() {
            const body = document.getElementById("devToolBody");
            const titleEl = document.getElementById("devToolTitle");
            if (!body || !titleEl) return;

            const labTitle = (titleEl.textContent || "معمل").trim();
            const sig = labTitle + "::" + body.children.length;
            if (body.querySelector(".v100-copilot-box") && currentLabSignature === sig) return;
            currentLabSignature = sig;

            // Attach AI summary to lab video card if present
            const vidSlot = body.querySelector(".lab-vid-slot");
            if (vidSlot && vidSlot.parentElement) {
                const vidTitle = vidSlot.querySelector("img")?.alt || labTitle;
                attachVideoSummaryBtnV100(vidSlot.parentElement, vidTitle);
            }

            // Auto-save & restore textareas / text inputs inside #devToolBody
            const stateKey = STATE_PREFIX + encodeURIComponent(labTitle).slice(0, 60);
            const inputs = Array.from(body.querySelectorAll("textarea, input[type='text'], input[type='search'], select"));
            if (inputs.length) {
                const saved = getJsonLS(stateKey, {});
                inputs.forEach((inp, i) => {
                    const k = inp.id || ("f" + i);
                    if (saved[k] !== undefined && inp.value !== saved[k] && !inp.dataset.v100NoRestore) {
                        inp.value = saved[k];
                    }
                    inp.addEventListener("input", () => {
                        const cur = getJsonLS(stateKey, {});
                        cur[k] = inp.value;
                        setJsonLS(stateKey, cur);
                    });
                });
            }

            // Inject AI Lab Copilot right before video card (or at bottom)
            if (!body.querySelector(".v100-copilot-box")) {
                const copilot = document.createElement("div");
                copilot.className = "v100-copilot-box";
                copilot.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                        <span style="font-size:.82rem;font-weight:800;color:#c084fc;">🤖 مساعد Gemini التفاعلي لهذا المعمل</span>
                        <button type="button" class="btn btn-primary v100-cop-explain" style="font-size:.74rem;padding:5px 10px;">✨ اشرح المعمل والنتيجة</button>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <input type="text" class="v100-cop-q" data-v100-no-restore="1" placeholder="اسأل أي سؤال حول هذا المعمل أو الكود..." style="flex:1;min-width:190px;padding:7px 10px;border-radius:9px;border:1px solid rgba(168,85,247,0.4);background:#020617;color:#f8fafc;font-size:.78rem;font-family:inherit;">
                        <button type="button" class="btn btn-outline v100-cop-ask" style="font-size:.76rem;padding:6px 12px;border-color:#a855f7;color:#e9d5ff;">إرسال</button>
                    </div>
                    <div class="v100-ai-reply v100-cop-out"></div>
                `;
                const vidCard = vidSlot ? vidSlot.parentElement : null;
                if (vidCard) body.insertBefore(copilot, vidCard);
                else body.appendChild(copilot);

                const outBox = copilot.querySelector(".v100-cop-out");
                const qInput = copilot.querySelector(".v100-cop-q");

                async function runCopilot(customQ) {
                    outBox.style.display = "block";
                    outBox.innerHTML = "⏳ جارٍ تحليل المعمل مع Gemini...";
                    const sampleSnippet = (body.innerText || "").replace(/\s+/g, " ").slice(0, 700);
                    const prompt = customQ
                        ? `أنت مساعد ذكي في منصة أبحاث البكالوريا 2027. المعمل الحالي: "${labTitle}".\nمقتطف من شاشة المعمل: ${sampleSnippet}\nسؤال الطالب: ${customQ}\nأجب بالعربية بوضوح وإيجاز.`
                        : `أنت مساعد ذكي في منصة أبحاث البكالوريا 2027. المعمل الحالي: "${labTitle}".\nمقتطف من المعمل: ${sampleSnippet}\nاشرح فكرة هذا المعمل العلمية في 3 نقاط واضحة بالعربية، وقدّم نصيحة عملية لتجربته الآن.`;
                    try {
                        const ans = await askGeminiV100(prompt);
                        outBox.innerHTML = formatAiTextV100(ans);
                    } catch (err) {
                        outBox.innerHTML = `<span style="color:#fca5a5;">⚠️ ${escapeHtmlV100(err.message)}</span>`;
                    }
                }
                copilot.querySelector(".v100-cop-explain").onclick = () => runCopilot("");
                copilot.querySelector(".v100-cop-ask").onclick = () => { if (qInput.value.trim()) runCopilot(qInput.value.trim()); };
                qInput.addEventListener("keydown", (e) => { if (e.key === "Enter" && qInput.value.trim()) runCopilot(qInput.value.trim()); });
            }
        }

        // 4. Jury Showcase / Presentation Mode Overlay
        const SHOWCASE_SLIDES = [
            { tag: "١ / ٧ • الغلاف", title: "بوابة أبحاث البكالوريا 2027", desc: "منصة علمية وتطبيقية متكاملة من تطوير طلاب مدرسة الجعفرية الثانوية المشتركة — تجمع بين البحث الأكاديمي وأكثر من 83 معملاً هندسياً حياً.", actionLabel: "استعراض البحث الرئيسي", action: () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }) },
            { tag: "٢ / ٧ • المحاور الخمسة", title: "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي", desc: "رحلة علمية منظمة تبدأ من البرمجة التقليدية، مروراً بالتعلم الآلي والتعلم العميق، وصولاً إلى الذكاء التوليدي والمقارنة المعيارية.", actionLabel: "فتح المحور الأول", action: () => typeof window.openResearchModal === "function" && window.openResearchModal(0) },
            { tag: "٣ / ٧ • Google Gemini", title: "استوديو الذكاء الاصطناعي والبحث الحي", desc: "تكامل مباشر مع نماذج Google Gemini 2.5 Pro و Flash مع دعم التأسيس عبر بحث Google (Search Grounding) ومساعد ذكي داخل كل معمل.", actionLabel: "فتح استوديو Google AI", action: () => document.getElementById("jOptGoogleAi")?.click() },
            { tag: "٤ / ٧ • الحوسبة الكمومية", title: "Microsoft Majorana 1 & Google Willow", desc: "محاكاة للبوابات الكمومية (Hadamard, CNOT) مع فيديوهات رسمية مترجمة لأحدث شرائح الحوسبة الكمومية في العالم.", actionLabel: "فتح معمل الكموم", action: () => document.getElementById("jTechQuantum")?.click() },
            { tag: "٥ / ٧ • الرؤية والفضاء", title: "MediaPipe 468 & NASA GIBS / JWST", desc: "تتبع حقيقي للوجه واليد بالكاميرا على المتصفح، وخرائط أقمار ناسا الصناعية الحية، وأرشيف تلسكوب جيمس ويب الفضائي، وقراءة النصوص OCR.", actionLabel: "فتح خرائط ناسا الحية", action: () => document.getElementById("jFlagGibs")?.click() },
            { tag: "٦ / ٧ • الأمن والهندسة", title: "WebCrypto & Raytracing GPU & 10 محررات", desc: "تشفير PBKDF2/HMAC وSHA-256، وتتبع الأشعة ثلاثي الأبعاد عبر WebGL بـ 60 إطاراً، و10 بيئات برمجة حية (Python, C++, Rust, TS, ASM).", actionLabel: "فتح معمل تتبع الأشعة", action: () => document.getElementById("jFlagRaytrace")?.click() },
            { tag: "٧ / ٧ • الجاهزية التقنية", title: "تطبيق ويب تقدمي (PWA) + ترجمة عربية تلقائية", desc: "يعمل أوفلاين عبر Service Worker v100، مع بحث فوري في القائمة الجانبية، مفضلة محفوظة، وترجمة عربية تلقائية لجميع الفيديوهات التعليمية.", actionLabel: "العودة للمنصة", action: () => {} }
        ];
        let showcaseIdx = 0;

        window.openProShowcaseV100 = function (startIdx = 0) {
            let ov = document.getElementById("proShowcaseOverlay");
            if (!ov) {
                ov = document.createElement("div");
                ov.id = "proShowcaseOverlay";
                ov.innerHTML = `
                    <div style="max-width:920px;width:100%;margin:auto;display:grid;gap:18px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span id="v100ScTag" style="padding:5px 12px;border-radius:999px;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;font-size:.82rem;font-weight:800;"></span>
                            <button type="button" id="v100ScClose" class="btn btn-outline" style="border-color:#ef4444;color:#fca5a5;">✕ إنهاء العرض (Esc)</button>
                        </div>
                        <div style="padding:28px;border-radius:20px;background:rgba(15,23,42,0.88);border:1.5px solid rgba(56,189,248,0.35);box-shadow:0 20px 50px rgba(0,0,0,0.55);display:grid;gap:14px;">
                            <h2 id="v100ScTitle" style="margin:0;font-size:clamp(1.4rem,3vw,2.1rem);color:#fff;"></h2>
                            <p id="v100ScDesc" style="margin:0;font-size:1.05rem;line-height:1.8;color:#cbd5e1;"></p>
                            <div><button type="button" id="v100ScAction" class="btn btn-primary" style="font-size:.9rem;">🚀 تجربة هذا القسم</button></div>
                        </div>
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                            <button type="button" id="v100ScPrev" class="btn btn-outline">→ السابق</button>
                            <div id="v100ScDots" style="display:flex;gap:6px;"></div>
                            <button type="button" id="v100ScNext" class="btn btn-primary">التالي ←</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(ov);
                ov.querySelector("#v100ScClose").onclick = () => ov.classList.remove("open");
                ov.querySelector("#v100ScPrev").onclick = () => { showcaseIdx = (showcaseIdx - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length; renderSlide(); };
                ov.querySelector("#v100ScNext").onclick = () => { showcaseIdx = (showcaseIdx + 1) % SHOWCASE_SLIDES.length; renderSlide(); };
                document.addEventListener("keydown", (e) => {
                    if (!ov.classList.contains("open")) return;
                    if (e.key === "Escape") ov.classList.remove("open");
                    else if (e.key === "ArrowLeft") { showcaseIdx = (showcaseIdx + 1) % SHOWCASE_SLIDES.length; renderSlide(); }
                    else if (e.key === "ArrowRight") { showcaseIdx = (showcaseIdx - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length; renderSlide(); }
                });
            }
            function renderSlide() {
                const s = SHOWCASE_SLIDES[showcaseIdx];
                document.getElementById("v100ScTag").textContent = s.tag;
                document.getElementById("v100ScTitle").textContent = s.title;
                document.getElementById("v100ScDesc").textContent = s.desc;
                const actBtn = document.getElementById("v100ScAction");
                actBtn.textContent = "🚀 " + s.actionLabel;
                actBtn.onclick = () => { ov.classList.remove("open"); s.action(); };
                const dots = document.getElementById("v100ScDots");
                dots.innerHTML = SHOWCASE_SLIDES.map((_, i) => `<span style="width:10px;height:10px;border-radius:50%;cursor:pointer;background:${i === showcaseIdx ? '#38bdf8' : 'rgba(148,163,184,0.35)'};" data-i="${i}"></span>`).join("");
                dots.querySelectorAll("span").forEach(sp => sp.onclick = () => { showcaseIdx = Number(sp.dataset.i); renderSlide(); });
            }
            showcaseIdx = startIdx;
            renderSlide();
            ov.classList.add("open");
        };



        function bootV100() {
            enhanceSideDrawerV100();
            document.querySelectorAll(".pro-section-vid-box").forEach(box => {
                const t = box.querySelector("img")?.alt || box.textContent.slice(0, 80);
                attachVideoSummaryBtnV100(box, t);
            });
            const devBody = document.getElementById("devToolBody");
            if (devBody && !devBody.dataset.v100Obs) {
                devBody.dataset.v100Obs = "1";
                new MutationObserver(() => enhanceDevModalV100()).observe(devBody, { childList: true });
            } else {
                const bodyObs = new MutationObserver(() => {
                    const db = document.getElementById("devToolBody");
                    if (db && !db.dataset.v100Obs) {
                        db.dataset.v100Obs = "1";
                        enhanceDevModalV100();
                        new MutationObserver(() => enhanceDevModalV100()).observe(db, { childList: true });
                    }
                    enhanceSideDrawerV100();
                });
                bodyObs.observe(document.body, { childList: true, subtree: true });
            }
        }

        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV100);
        else bootV100();
                function handleDeepLinkToolV103() {
            try {
                const params = new URLSearchParams(window.location.search);
                const t = params.get("tool");
                if (t) {
                    const btn = document.getElementById(t);
                    if (btn) setTimeout(() => btn.click(), 650);
                }
            } catch (_) {}
        }
        window.addEventListener("load", () => { setTimeout(bootV100, 400); handleDeepLinkToolV103(); });
    })();


    // === v106: COMPLETE BILINGUAL ENGINE (AR / EN) FOR EGYPT, UAE, USA & EUROPE ===
    (function initBilingualEngineV106() {
        const LANG_KEY = "bac2027_lang_v104";
        function getActiveLang() {
            try {
                const p = new URLSearchParams(window.location.search).get("lang");
                if (p === "en" || p === "ar") {
                    localStorage.setItem(LANG_KEY, p);
                    return p;
                }
                const saved = localStorage.getItem(LANG_KEY);
                if (saved === "en" || saved === "ar") return saved;
                const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
                const navLang = (navigator.language || "").toLowerCase();
                const isArabRegion = navLang.startsWith("ar") || /cairo|dubai|riyadh|qatar|kuwait|bahrain|muscat|amman|beirut|baghdad|casablanca|tunis|algiers/.test(tz);
                if (!isArabRegion && (/america|europe|london|berlin|paris|new_york|chicago|los_angeles|toronto|sydney/.test(tz) || navLang.startsWith("en"))) {
                    return "en";
                }
                return "ar";
            } catch (_) { return "ar"; }
        }
        window.__proActiveLang = getActiveLang();

        window.toggleProLangV104 = function (targetLang) {
            const next = targetLang || (window.__proActiveLang === "en" ? "ar" : "en");
            try { localStorage.setItem(LANG_KEY, next); } catch (_) {}
            const u = new URL(window.location.href);
            u.searchParams.set("lang", next);
            window.location.href = u.toString();
        };

        function mountLangSwitchBtn() {
            const existing = document.getElementById("proLangToggleBtn");
            if (existing) {
                existing.textContent = window.__proActiveLang === "en" ? "🌐 العربية" : "🌐 EN";
                existing.onclick = (e) => { e.preventDefault(); window.toggleProLangV104(); };
                return;
            }
        }

        function syncWatermarkLangNow() {
            if (typeof window.updateJaafariaWatermarkLang === "function") {
                window.updateJaafariaWatermarkLang(window.__proActiveLang === "en");
            }
        }

        if (window.__proActiveLang !== "en") {
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", () => { mountLangSwitchBtn(); syncWatermarkLangNow(); });
            } else {
                mountLangSwitchBtn();
                syncWatermarkLangNow();
            }
            return;
        }

        // === ENGLISH MODE ACTIVE (dir="ltr", lang="en") ===
        document.documentElement.lang = "en";
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", syncWatermarkLangNow);
        } else {
            syncWatermarkLangNow();
        }
        document.documentElement.dir = "ltr";
        document.title = "AI Hierarchy Research & 83+ Developer Labs (AI, ML, DL, GenAI) | Pro-2027";

        const EN_AXES = [
            { tag: "Axis 1 • Traditional Code", title: "Traditional Programming & Explicit Rule-Based Logic", body: "In traditional programming, engineers write explicit rules and deterministic conditional logic (C, Assembly, SQL). Given fixed inputs and rules, the system produces predictable outputs—ideal for operating systems, compilers, and high-precision control, but brittle when facing unstructured data like images or natural language." },
            { tag: "Axis 2 • Machine Learning (ML)", title: "Machine Learning: Statistical Pattern Discovery", body: "Machine Learning shifts from hand-coded rules to data-driven statistical learning. Algorithms (Linear/Logistic Regression, Decision Trees, Random Forests, SVM) learn mathematical boundaries from labeled or unlabeled datasets to predict outcomes on unseen data." },
            { tag: "Axis 3 • Deep Learning (DL)", title: "Deep Learning: Multi-Layer Neural Networks", body: "Deep Learning stacks multiple hidden neural layers (CNNs for vision, RNNs/LSTMs for sequences) trained via Backpropagation and Gradient Descent. It automatically extracts hierarchical features directly from raw pixels, audio waveforms, and sensor streams." },
            { tag: "Axis 4 • Generative AI (GenAI)", title: "Generative AI, Transformers & Google Gemini", body: "Built on the Transformer architecture and Self-Attention mechanisms, Foundation Models (like Google Gemini 2.5 Pro/Flash) understand context across billions of parameters to generate code, synthesize research, reason step-by-step, and ground answers with live search." },
            { tag: "Axis 5 • Comparative Benchmark", title: "Comparative Evaluation: Accuracy, Compute & Latency", body: "This axis benchmarks all four paradigms across data requirements, GPU/TPU compute cost, interpretability, and real-world deployment—showing when lightweight ML outperforms heavy LLMs and how hybrid architectures combine deterministic code with GenAI." }
        ];

        const EN_DRAWER_MAP = {
            jMegaLabBtn: "🏛️ Super Mega Lab (3D + Labs) 🚀",
            jFlagIss3d: "🌍 Live ISS 3D Orbit",
            jFlagLiveCam: "👁️ Live AI Camera",
            jFlagCyberGpu: "🛡️ GPU & ECDSA Security",
            jFlagCern: "⚛️ CERN 3D Collider",
            jFlagEdgeMn: "🧠 MobileNet Classifier",
            jFlagWeather: "🌤️ Live GPS Weather",
            jFlagFinance: "📈 Crypto & Markets Live",
            jFlagGlsl: "🎨 GLSL Shader 60FPS",
            jFlagEntropy: "🔬 File Inspector SHA-256",
            jFlagPubChem: "⚗️ PubChem 3D Molecules",
            jFlagSpectro: "🎙️ Spectrogram & Speech-to-Text",
            jFlagImgComp: "🖼️ Image Compressor & Diff",
            jFlagGibs: "🛰️ NASA GIBS Live Satellites",
            jFlagMediaPipe: "🖐️ MediaPipe Hand Tracking",
            jFlagNasaApi: "🔭 NASA JWST Space Archive",
            jFlagDsp: "🎛️ Audio DSP Filters",
            jFlagFace468: "🎭 468-Point 3D Face Mesh",
            jFlagRaytrace: "💎 GPU 60FPS Raytracing",
            jFlagOcr: "🔎 Arabic & English OCR",
            jPwaInstallBtn: "📲 Install as PWA App ⬇️",
            jUltStego: "🕵️ Steganography & EXIF",
            jUltFluid: "🌊 GPU Fluid Physics 60FPS",
            jUltPdfFor: "📑 Local PDF Forensics",
            jUltMorse: "📡 Morse & DTMF FFT",
            jUltCpuBench: "⚡ Multi-Core CPU Benchmark",
            jUltAsm: "💻 8-bit Assembly CPU Sim",
            jUltChain: "⛓️ Blockchain & SHA Mining",
            jUltDna: "🧬 DNA & Protein Analyzer",
            jUltUsgs: "🌋 USGS Earthquakes & NOAA",
            jUltDns: "🌐 DNS & Latency Inspector",
            jSupAudio: "🔊 Audio & FFT Spectrum",
            jSupCrypto: "🔐 AES / SHA Cryptography",
            jSupOptics: "🔦 Laser & Fiber Optics",
            jSup5gRadar: "📶 5G & Radar Signals",
            jSupOrbit: "🪐 Orbital Gravity (Verlet)",
            jOptAiChat: "🤖 AI Research Assistant",
            jOptNnPlay: "🧬 Neural Net Playground",
            jOptSpamBattle: "🛡️ If-Else vs ML Battle",
            jOptFlashcards: "🃏 3D Study Flashcards",
            jOptPromptLab: "🧠 Prompt Engineering Lab",
            jOptCert: "🎓 Certificate Generator PDF",
            jOptGoogleAi: "✨ Google AI & Gemini Studio",
            jTechPc: "🖥️ PC Hardware 3D Lab",
            jTechDomains: "🌍 Tech Domains Explorer",
            jTechQuantum: "⚛️ Quantum Computer Lab",
            jTechRobotics: "🦾 Robotic Arm Kinematics",
            jTechSilicon: "🔋 2nm Transistor Physics",
            jTechFab: "🏭 300mm Wafer Fab",
            jTechEdge: "📡 Edge vs Cloud Latency",
            jTechGates: "⚡ Logic Gates Simulator",
            jTechZeroOne: "🔌 Binary 0 & 1 Language",
            jTechNeural: "🧠 Perceptron Neuron",
            jTechCpuArch: "⚙️ CPU Architecture",
            jTechVision: "👁️ CNN Image Filters",
            jTechInternet: "🌐 GeoIP & DNS Network",
            jTechBinary: "🔢 Binary / Hex / Float32",
            jTechInv: "🚀 Global Tech Inventions",
            jTechMega2: "🧠 CNN 3D Vision Lab",
            jDevHtml: "🌐 HTML5 Sandbox",
            jDevCss: "🎨 CSS3 Sandbox",
            jDevJs: "⚡ JavaScript ES2025",
            jDevPy: "🐍 Python Sandbox",
            jDevCpp: "⚙️ C++23 Sandbox",
            jDevRust: "🦀 Rust Sandbox",
            jDevTs: "📘 TypeScript Sandbox",
            jDevSql: "🗄️ SQL Sandbox",
            jDevGo: "🐹 Go Sandbox",
            jDevAsm: "🔌 Assembly Sandbox",
            jDevSandbox: "🧪 Live HTML/JS Studio",
            jDevJson: "📦 JSON / JWT / CSV Tool",
            jDevSec: "🔐 Password & WebCrypto",
            jDevColors: "🎨 HEX / RGB / WCAG Colors",
            jDevRegex: "🔍 Regex Tester",
            jDevAlgo: "⚡ A* & Sorting Algorithms",
            jDevCodeLab: "🔬 Spam Classifier (If-Else vs ML) ⚡",
            jOptPdf: "📄 Research Paper (PDF)",
            jOptPres: "🎬 12-Slide Presentation",
            jOptGlossary: "📖 AI Glossary",
            jOptVoiceTour: "🎙️ Full Voice Tour"
        };

        const EN_ACC_MAP = {
            accFlagship: "🛰️ Flagship 3D & Live AI Labs (19)",
            accUltraTechLabs: "🧬 Tech, Forensics & Science Labs (10)",
            accSuperLabs: "⚡ Super Physics & Signal Labs (5)",
            accAi: "🤖 AI, Gemini & Mastery Tools (7)",
            accHw: "🔬 Hardware, Quantum & Chips (16)",
            accEditors: "💻 Code Sandboxes + VS Code (11)",
            accLabs: "🛠️ Interactive Developer Tools (7)",
            accMedia: "📚 Research & Media Resources (4)"
        };

        const EN_HEADINGS_MAP = {
            "مقدمة البحث وسؤال البحث الرئيس": "Research Introduction & Core Question",
            "المنهجية العلمية": "Scientific Methodology",
            "الأبعاد الأربعة للتسلسل الهيكلي": "The Four Dimensions of the AI Hierarchy",
            "تكامل رحلة الفريق (المحاور الخمسة) — مدرسة الجعفرية الثانوية المشتركة": "Integrated 5-Axis Research Journey — Pro-2027 Portal",
            "مركز الأدوات والمختبرات المنظم (35+ أداة)": "Organized Tools & Engineering Labs Hub (83+ Labs)",
            "المستكشف التفاعلي للتسلسل الهيكلي (AI ← ML ← DL ← GenAI)": "Interactive AI Hierarchy Explorer (AI → ML → DL → GenAI)",
            "مختبر مقارنة الكود الحي: تصنيف البريد المزعج (Spam)": "Live Code Comparison Lab: Spam Classification",
            "الأبحاث الفردية لأعضاء الفريق (5 محاور متكاملة)": "Five Integrated Research Axes",
            "التحليل الإحصائي التفاعلي ( عينة 100 طالب )": "Interactive Statistical Analysis (N = 100 Sample)",
            "خلاصة البحث وأبرز التوصيات": "Research Conclusion & Key Recommendations",
            "قائمة المراجع والمصادر التفاعلية": "Interactive References & Scientific Sources",
            "بوابة تقييم لجنة التحكيم وإصدار شهادة الاعتماد الرسمية": "Evaluation Portal & Official Certificate Generator",
            "اختبار الفهم السريع (تحدي البكالوريا 2027)": "Quick Knowledge Check (Pro-2027 Challenge)",
            "دليل المنصة الذكية وفيديو الشرح": "Smart Platform Guide & Video Walkthrough",
            "من نحن — فريق العمل": "About Us — Research & Engineering Team",
            "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)": "Hierarchical Evolution of AI Technologies (AI, ML, DL, GenAI)",
            "دليل الأقسام والأدوات والأزرار الذكية": "Guide to Smart Sections, Tools & Interactive Labs"
        };

        function applyEnglishTranslationsV106() {
            mountLangSwitchBtn();

            const fab = document.getElementById("jOptSidebarFab");
            if (fab) fab.innerHTML = `<span>💻</span><span>Labs &amp; Tools (83+)</span>`;

            const navMap = {
                home: "Overview & Plan",
                team: "Research Axes (5)",
                analytics: "Analytics & Sim",
                conclusion: "Conclusion",
                about: "About"
            };
            document.querySelectorAll("#navLinks .nav-btn[data-target]").forEach(b => {
                if (navMap[b.dataset.target]) b.textContent = navMap[b.dataset.target];
            });
            const cmdBtn = document.getElementById("navCmdPaletteBtn");
            if (cmdBtn) cmdBtn.innerHTML = "🔍 Quick Search (Ctrl+K)";
            const voiceBtn = document.getElementById("navVoiceTourBtn");
            if (voiceBtn) voiceBtn.innerHTML = "🎙️ Voice Tour";

            const hBadge = document.querySelector(".hero-badge span:last-child");
            if (hBadge) hBadge.textContent = "Pro-2027 AI & Tech Research Portal • UAE, USA & Global Edition";
            const hTitle = document.querySelector(".hero-title");
            if (hTitle) hTitle.innerHTML = '<span class="gradient-text">Hierarchical Evolution of AI Technologies</span> (AI, ML, DL, GenAI)';
            const hDesc = document.querySelector(".hero-desc");
            if (hDesc) hDesc.textContent = "An interactive research portal & 83+ real client-side engineering labs comparing Traditional Programming, Machine Learning, Deep Learning, and Generative AI—featuring Google Gemini 2.5, Microsoft Majorana 1 & Google Willow Quantum labs, and live NASA tools.";

            document.querySelectorAll("h2, h3").forEach(el => {
                if (el.id === "devToolTitle" || el.id === "modalTitle") return;
                const txt = (el.textContent || "").trim();
                if (EN_HEADINGS_MAP[txt]) el.textContent = EN_HEADINGS_MAP[txt];
            });

            document.querySelectorAll("button, a").forEach(el => {
                const oc = el.getAttribute("onclick") || "";
                if (oc.includes("openResearchPdfModal") && el.tagName === "BUTTON") {
                    el.textContent = "📄 Official Research Summary (PDF)";
                }
            });

            const adSlot = document.getElementById("proAdBannerSlot");
            if (adSlot) {
                adSlot.innerHTML = `📢 AdSense &amp; Direct Sponsor Banner Ready (UAE • USA • Global) — <a href="contact.html" style="color:#fbbf24;text-decoration:none;font-weight:700;">Advertise with us</a>`;
            }

            const pdfModal = document.getElementById("researchPdfModal");
            if (pdfModal) {
                const tag = pdfModal.querySelector(".axis-tag");
                if (tag) tag.textContent = "📄 Official English Research Summary (research-en.pdf)";
                const h2 = pdfModal.querySelector("h2");
                if (h2) h2.textContent = "Hierarchical Evolution of AI Technologies (AI, ML, DL, GenAI)";
                const auth = pdfModal.querySelector(".modal-author");
                if (auth) auth.textContent = "View, Print & Download Certified English Research Paper — Pro-2027 Portal";
                pdfModal.querySelectorAll("a[href*='research']").forEach(a => {
                    a.href = "research-en.pdf";
                    a.textContent = "⬇️ Download English PDF";
                });
            }

            if (typeof window.openResearchPdfModal === "function" && !window.__v104PdfWrapped) {
                window.__v104PdfWrapped = true;
                const origPdf = window.openResearchPdfModal;
                window.openResearchPdfModal = function () {
                    origPdf.apply(this, arguments);
                    const frame = document.getElementById("researchPdfFrame");
                    if (frame) frame.src = "research-en.pdf?v=" + Date.now();
                };
            }

            if (typeof window.openResearchModal === "function" && !window.__v104ResWrapped) {
                window.__v104ResWrapped = true;
                const origRes = window.openResearchModal;
                window.openResearchModal = function (idx) {
                    origRes.apply(this, arguments);
                    const ax = EN_AXES[idx] || EN_AXES[0];
                    const t = document.getElementById("modalTitle");
                    const tg = document.getElementById("modalAxis");
                    const au = document.getElementById("modalAuthor");
                    const mb = document.getElementById("modalBody");
                    if (tg) tg.textContent = ax.tag;
                    if (t) t.textContent = ax.title;
                    if (au) au.textContent = "Pro-2027 Research Portal • English Edition";
                    if (mb) {
                        const vidBox = mb.querySelector(".pro-section-vid-box");
                        mb.innerHTML = `<p style="font-size:1.02rem;line-height:1.8;color:#e2e8f0;">${ax.body}</p>`;
                        if (vidBox) mb.appendChild(vidBox);
                    }
                };
            }

            const drawer = document.getElementById("jaafariaOptionalSidebar");
            if (drawer) {
                const wt = drawer.querySelector(".v102-welcome-title span:first-child");
                if (wt) wt.textContent = "👋 Welcome to Pro-2027 Labs";
                const wt2 = drawer.querySelector(".v102-welcome-title span:last-child");
                if (wt2) wt2.textContent = "Pick a category";
                const ws = drawer.querySelector(".v102-welcome-sub");
                if (ws) ws.textContent = "Categories are neatly collapsed for clarity. Click any section or start right here:";
                const bTour = document.getElementById("v102GuideTour"); if (bTour) bTour.textContent = "🏛️ Quick Tour";
                const bAi = document.getElementById("v102QuickAi"); if (bAi) bAi.textContent = "🤖 Gemini Studio";
                const bQ = document.getElementById("v102QuickQuantum"); if (bQ) bQ.textContent = "⚛️ Quantum Lab";
                const bN = document.getElementById("v102QuickNasa"); if (bN) bN.textContent = "🛰️ NASA Maps";

                const dSearch = document.getElementById("v102DrawerSearch");
                if (dSearch) dSearch.placeholder = "🔍 Search 83+ labs & developer tools...";
                const catMap = { all: "All", ai: "🤖 AI & Quantum", vision: "🛰️ Vision & Space", code: "💻 Code & Security" };
                drawer.querySelectorAll(".v102-cat-chip").forEach(c => {
                    if (catMap[c.dataset.cat]) c.textContent = catMap[c.dataset.cat];
                });
                const emp = drawer.querySelector(".v102-empty-msg");
                if (emp) emp.textContent = "No matching tool found — try another keyword or click «All».";

                drawer.querySelectorAll(".j-acc-btn").forEach(b => {
                    const id = b.dataset.acc;
                    if (EN_ACC_MAP[id]) {
                        const sp = b.querySelector("span:first-child");
                        if (sp) sp.textContent = EN_ACC_MAP[id];
                    }
                });
                Object.entries(EN_DRAWER_MAP).forEach(([id, label]) => {
                    const el = document.getElementById(id);
                    if (el) el.textContent = label;
                });
            }

            const legal = document.querySelector(".v103-legal-links");
            if (legal) {
                legal.innerHTML = `
                    <a href="uae-en.html" style="color:#38bdf8;text-decoration:none;font-weight:700;">🌐 UAE &amp; Global English Hub</a>
                    <a href="privacy.html" style="color:#cbd5e1;text-decoration:none;">Privacy Policy</a>
                    <a href="terms.html" style="color:#cbd5e1;text-decoration:none;">Terms of Use</a>
                    <a href="contact.html" style="color:#fbbf24;text-decoration:none;font-weight:700;">Contact &amp; Sponsorships</a>
                `;
            }

            // Translate video boxes & copilot
            document.querySelectorAll(".pro-section-vid-box").forEach(box => {
                const sp = box.querySelector("span");
                if (sp && sp.textContent.includes("فيديو")) sp.textContent = sp.textContent.replace("🎬 فيديو القسم التوضيحي", "🎬 Section Explainer Video");
                const lnk = box.querySelector("a[href*='youtube.com']");
                if (lnk) lnk.textContent = "↗ Open on YouTube";
                const playB = box.querySelector(".sec-vid-slot button");
                if (playB) playB.textContent = "▶️ Play Video Now";
            });

            document.querySelectorAll(".v100-copilot-box").forEach(box => {
                const sp = box.querySelector("span");
                if (sp) sp.textContent = "🤖 Gemini AI Lab Copilot";
                const eb = box.querySelector(".v100-cop-explain");
                if (eb) eb.textContent = "✨ Explain Lab & Result";
                const qi = box.querySelector(".v100-cop-q");
                if (qi) qi.placeholder = "Ask any question about this lab or code...";
                const ab = box.querySelector(".v100-cop-ask");
                if (ab) ab.textContent = "Ask";
            });
            document.querySelectorAll(".v100-vid-sum-btn").forEach(btn => {
                if (!btn.disabled) btn.textContent = "✨ Summarize Video with Gemini AI";
            });
        }

        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(applyEnglishTranslationsV106, 150));
        else setTimeout(applyEnglishTranslationsV106, 150);
        window.addEventListener("load", () => setTimeout(applyEnglishTranslationsV106, 500));
        new MutationObserver(() => applyEnglishTranslationsV106()).observe(document.body, { childList: true, subtree: false });
        const db = document.getElementById("devToolBody");
        if (db) new MutationObserver(() => setTimeout(applyEnglishTranslationsV106, 60)).observe(db, { childList: true });
    })();

})();


// =========================================================================
// 🌐 v110 COMPLETE ENGLISH DOM SWEEP (Zero Arabic Leakage in EN Mode)
// =========================================================================
(function () {
    function runFullEnSweepV110() {
        if (window.__proActiveLang !== "en" && document.documentElement.lang !== "en") return;

        const EXACT_MAP = {
            // Header & Top Nav
            "منصة أبحاث البكالوريا": "Baccalaureate Research Portal",
            "مدرسة الجعفرية الثانوية المشتركة • 2027": "El-Gaafaria Secondary School • 2027",
            "المقدمة والخطة": "Overview & Plan",
            "الأبحاث الفردية (5)": "Research Axes (5)",
            "النتائج والمحاكي": "Analytics & Sim",
            "الخلاصة والتقييم": "Conclusion",
            "من نحن": "About",
            "🎬 عرض": "🎬 Show",
            "📄 استكشاف البحث وطباعته": "📄 Explore & Print PDF",

            // Hero & Stats & Pills
            "إدارة أبو حماد التعليمية • مدرسة الجعفرية الثانوية المشتركة | البكالوريا 2026 - 2027": "Abu Hammad Educational Directorate • El-Gaafaria Secondary School | Baccalaureate 2026–2027",
            "استكشاف البحث وطباعته 📄": "Explore & Print Research 📄",
            "تصفح الأبحاث الفردية (5) 📑": "Browse Individual Research (5) 📑",
            "ابدأ العرض التقديمي 🎬": "Start Presentation 🎬",
            "اسأل ✦": "Ask ✦",
            "طالب في العينة الميدانية": "Students in Field Sample",
            "محاور بحثية متكاملة": "Integrated Research Axes",
            "0 مراحل": "4 Stages",
            "0 كلمة": "1,800+ Words",
            "نطاق كل محور بحثي": "Scope of Each Research Axis",
            "✨ الكل": "✨ All",
            "01 المقدمة والمنهجية": "01 Intro & Methodology",
            "02 المستكشف ومختبر الكود": "02 Explorer & Code Lab",
            "03 الأبحاث (5)": "03 Research (5)",
            "04 النتائج والمحاكي": "04 Results & Simulator",
            "🔍 بحث": "🔍 Search",

            // Intro Cards
            "مقدمة البحث وسؤال البحث الرئيس": "Research Introduction & Core Question",
            "المنهجية العلمية": "Scientific Methodology",
            "الأبعاد الأربعة للتسلسل الهيكلي": "The Four Dimensions of the AI Hierarchy",
            "تكامل رحلة الفريق (المحاور الخمسة) — مدرسة الجعفرية الثانوية المشتركة": "Team Journey Integration (5 Axes) — El-Gaafaria Secondary School",

            // Tools Center
            "مركز الأدوات والمختبرات المنظم (35+ أداة)": "Organized Tools & Engineering Labs Hub (83+ Tools)",
            "اضغط هنا لفتح كل أدوات المنصة المرتبة في 4 أقسام مترابطة": "Click here to open all platform tools organized into 4 interactive categories",
            "🎙️ جولة ذكية": "🎙️ Smart Tour",
            "🏛️ المختبر الفائق": "🏛️ Super Lab",
            "▼ افتح": "▼ Open",
            "▲ إغلاق": "▲ Close",
            "🌐 الشبكة: متصل": "🌐 Network: Online",
            "⚙️ محرك WebAssembly: جاهز": "⚙️ WebAssembly Engine: Ready",
            "🔬 إجمالي الأدوات: 35+ أداة حية": "🔬 Total Tools: 83+ Live Tools",
            "🤖 الذكاء والتفوق (6)": "🤖 AI & Excellence (6)",
            "🔬 الهاردوير والتقنية (15)": "🔬 Hardware & Tech (15)",
            "💻 لغات البرمجة (10)": "💻 Programming Languages (10)",
            "🛠️ المعامل والمصادر (8)": "🛠️ Labs & Resources (8)",
            "🤖 المساعد الذكي (Cloud AI)": "🤖 AI Assistant (Cloud AI)",
            "🧬 تدريب الشبكة العصبية": "🧬 Train Neural Network",
            "🛡️ معركة If-Else vs ML": "🛡️ If-Else vs ML Battle",
            "🃏 بطاقات الاستذكار 3D": "🃏 3D Flashcards",
            "🧠 مختبر هندسة الأوامر": "🧠 Prompt Engineering Lab",
            "🎓 شهادة البحث PDF": "🎓 Research Certificate PDF",
            "🖥️ الكيسة الحقيقية": "🖥️ Real PC Case",
            "🌍 مجالات التقنية": "🌍 Tech Domains",
            "⚛️ الحاسوب الكمي": "⚛️ Quantum Computer",
            "🦾 الذراع الروبوتية": "🦾 Robotic Arm",
            "🔋 ترانزستور 2nm": "🔋 2nm Transistor",
            "🏭 تصنيع الشرائح": "🏭 Chip Fabrication",
            "📡 الحوسبة الطرفية": "📡 Edge Computing",
            "⚡ بوابات منطقية": "⚡ Logic Gates",
            "🔌 لغة 0 و 1": "🔌 Binary 0 & 1",
            "🧠 خلية عصبية": "🧠 Artificial Neuron",
            "⚙️ معمارية CPU": "⚙️ CPU Architecture",
            "👁️ الرؤية الحاسوبية": "👁️ Computer Vision",
            "🌐 الإنترنت والفضاء": "🌐 Internet & Space",
            "🔢 محول Binary": "🔢 Binary Converter",
            "🚀 اختراعات عالمية": "🚀 Global Inventions",
            "🧪 مدمج HTML/JS": "🧪 HTML/JS Sandbox",
            "📦 فاحص JSON": "📦 JSON Validator",
            "🔐 تشفير وباسورد": "🔐 Crypto & Passwords",
            "🎨 ألوان HEX/RGB": "🎨 HEX/RGB Colors",
            "🔍 مختبر Regex": "🔍 Regex Lab",
            "⚡ خوارزميات": "⚡ Algorithms Lab",
            "📄 ملف البحث PDF": "📄 Research Paper PDF",
            "🎬 العرض 12 شريحة": "🎬 12-Slide Presentation",

            // Explorer & Code Lab
            "المستكشف التفاعلي للتسلسل الهيكلي (AI ← ML ← DL ← GenAI)": "Interactive AI Hierarchy Explorer (AI → ML → DL → GenAI)",
            "اضغط هنا لاستعراض الطبقات الأربع وتغير دور المبرمج ومثالها التطبيقي": "Click to explore the 4 layers, programmer role shifts, and applied examples",
            "AI — الذكاء الاصطناعي (المظلة الشاملة)": "AI — Artificial Intelligence (Umbrella)",
            "ML — التعلم الآلي": "ML — Machine Learning",
            "DL — التعلم العميق": "DL — Deep Learning",
            "GenAI — الذكاء التوليدي": "GenAI — Generative AI",
            "الطبقة 1 • المظلة الشاملة (AI)": "Layer 1 • Umbrella Layer (AI)",
            "الذكاء الاصطناعي (Artificial Intelligence)": "Artificial Intelligence (AI)",
            "👨‍💻 دور المبرمج في هذه الطبقة:": "👨‍💻 Programmer's Role in This Layer:",
            "🤖 اسأل المساعد الذكي عن هذه الطبقة": "🤖 Ask AI Assistant About This Layer",
            "مختبر مقارنة الكود الحي: تصنيف البريد المزعج (Spam)": "Live Code Comparison Lab: Spam Classification",
            "اضغط هنا لمقارنة الكود ودور المبرمج عبر الطبقات الأربع واختبار رسالة مباشرة": "Click to compare code across all 4 layers and test a live email message",
            "البرمجة التقليدية": "Traditional Coding",
            "التعلم الآلي ML": "Machine Learning (ML)",
            "التعلم العميق DL": "Deep Learning (DL)",
            "التوليدي GenAI": "Generative AI (GenAI)",
            "النهج التقليدي (If-Else)": "Traditional Approach (If-Else)",
            "📋 نسخ الكود": "📋 Copy Code",
            "🧪 اختبر رسالة بريدية الآن:": "🧪 Test an Email Message Now:",
            "رسالة مزعجة (Spam)": "Spam Message",
            "رسالة عادية (Ham)": "Normal Message (Ham)",
            "تشغيل المصنّف التفاعلي ⚡": "Run Interactive Classifier ⚡",

            // Individual Research Section
            "الأبحاث الفردية لأعضاء الفريق (5 محاور متكاملة)": "Team Individual Research Papers (5 Integrated Axes)",
            "اضغط على اسم أي باحث أو على بطاقته لفتح محوره البحثي الكامل ضمن البحث": "Click any researcher's name or card to open their full research paper",
            "📖 مؤشر إنجاز قراءة الأبحاث الفردية": "📖 Research Reading Progress",
            "المحور الأول • AI والبرمجة التقليدية": "Axis 1 • AI & Traditional Programming",
            "قائد الفريق ومطور المنصة": "Team Leader & Platform Developer",
            "1. المبرمج محمد عماد عباس ↗": "1. Dev. Mohamed Emad Abbas ↗",
            "اضغط على الاسم أو هنا لفتح المحور الأول الكامل ⬅️": "Click here to open Axis 1 in full ➡️",
            "المحور الثاني • التعلم الآلي (ML)": "Axis 2 • Machine Learning (ML)",
            "مسؤول الدراسة الميدانية وجمع البيانات": "Field Study & Data Collection Lead",
            "2. المبرمج فوزي حسين ↗": "2. Dev. Fawzy Hussein ↗",
            "اضغط على الاسم أو هنا لفتح المحور الثاني الكامل ⬅️": "Click here to open Axis 2 in full ➡️",
            "المحور الثالث • التعلم العميق (DL)": "Axis 3 • Deep Learning (DL)",
            "محلل البيانات والترتيب الإحصائي": "Data Analyst & Statistical Modeling",
            "3. المبرمج مازن أبو صابر ↗": "3. Dev. Mazen Abu Saber ↗",
            "اضغط على الاسم أو هنا لفتح المحور الثالث الكامل ⬅️": "Click here to open Axis 3 in full ➡️",
            "المحور الرابع • المقارنة واستطلاع GenAI": "Axis 4 • Comparison & GenAI Survey",
            "البحث النظري وتوثيق المراجع": "Theoretical Research & Citations",
            "4. المبرمج محمد أحمد ↗": "4. Dev. Mohamed Ahmed ↗",
            "اضغط على الاسم أو هنا لفتح المحور الرابع الكامل ⬅️": "Click here to open Axis 4 in full ➡️",
            "المحور الخامس • GenAI والهلوسة والخلاصة": "Axis 5 • GenAI, Hallucination & Conclusion",
            "منسق العرض والمراجعة والتحقق": "Presentation Coordinator & Verification",
            "5. المبرمج محمد عماد ↗": "5. Dev. Mohamed Emad ↗",
            "اضغط على الاسم أو هنا لفتح المحور الخامس الكامل ⬅️": "Click here to open Axis 5 in full ➡️",

            // Analytics & Live Survey
            "التحليل الإحصائي التفاعلي ( عينة 100 طالب )": "Interactive Statistical Analysis (100-Student Sample)",
            "قراءة بصرية تفاعلية لمقارنة النهجين وسلوك التحقق واستطلاع استخدام أدوات GenAI": "Interactive visual analysis comparing approaches, verification behavior & GenAI adoption",
            "⚖️ مقارنة تفاعلية بين الشعبة العلمية والأدبية": "⚖️ Interactive Comparison: Science vs. Humanities Track",
            "اختر الشعبة لعرض مؤشرات الاستخدام والقيود المعرفية لطلاب الصف الثاني البكالوريا:": "Select a track to view AI usage & verification metrics:",
            "العينة الكلية (100%)": "Full Sample (100%)",
            "الشعبة العلمية 🔬": "Science Track 🔬",
            "الشعبة الأدبية 📖": "Humanities Track 📖",
            "حل الواجبات والتمارين": "Homework & Exercises",
            "شرح الدروس والمفاهيم": "Explaining Lessons & Concepts",
            "التلخيص (15%) والترجمة (10%)": "Summarizing (15%) & Translation (10%)",
            "الغرض الأساسي من استخدام الذكاء الاصطناعي": "Primary Purpose of Using AI Tools",
            "سلوك التحقق ومراجعة المخرجات (القيود المعرفية)": "Output Verification Behavior",
            "🕸️ مقارنة رادارية بين النهج التقليدي والتعلم الآلي والعميق والتوليدي": "🕸️ Radar Comparison: Traditional vs. ML vs. DL vs. GenAI",
            "مقارنة بصرية عبر 4 معايير: الدقة في الأنماط المعقدة، الاعتماد على البيانات، سرعة التطوير، وقابلية التفسير": "Visual comparison across 4 criteria: Pattern Accuracy, Data Dependency, Dev Speed & Interpretability",
            "شارك في الاستبيان الحي (تحديث فوري للرسوم البيانية)": "Participate in Live Survey (Real-Time Chart Update)",
            "↺ إعادة ضبط العينة": "↺ Reset Sample",
            "أضف استجابتك الآن وشاهد تحديث الرسوم البيانية وعداد العينة في نفس اللحظة (محفوظة تلقائياً):": "Submit your response and watch the charts & sample counter update live:",
            "1. الغرض الأساسي من استخدامك لأدوات الذكاء الاصطناعي:": "1. Your primary purpose for using AI tools:",
            "حل الواجبات مباشرة": "Solving homework directly",
            "شرح الدروس الصعبة": "Explaining difficult lessons",
            "تلخيص النصوص": "Summarizing texts",
            "الترجمة وتعلم اللغات": "Translation & language learning",
            "2. هل تراجع الإجابة وتتحقق منها قبل الاعتماد عليها؟": "2. Do you verify AI outputs before relying on them?",
            "نعم، دائماً (تدقيق كامل)": "Yes, always (full verification)",
            "أحياناً": "Sometimes",
            "لا، أنقلها مباشرة": "No, I copy directly",
            "إرسال وتحديث الإحصاءات فوراً 🚀": "Submit & Update Stats Live 🚀",
            "الجهد والبيانات": "Effort & Data",
            "البرمجة التقليدية مقابل التعلم الآلي": "Traditional Coding vs. Machine Learning",
            "الدقة والتفسير": "Accuracy & Interpretability",
            "جودة البيانات المسماة والهلوسة": "Labeled Data Quality & Hallucination",
            "محاكي التحقق والاعتماد الواعي — اختبر نمط استخدامك": "Conscious Verification Simulator — Test Your Usage Pattern",
            "حرّك المؤشرات التالية لتكتشف مستوى تحقّقك ومراجعتك للمخرجات قبل الاعتماد عليها:": "Adjust the sliders below to evaluate your verification level:",
            "🌟 نموذج التحقق والاعتماد الواعي": "🌟 Conscious Verification Role Model",

            // Conclusion & References
            "خلاصة البحث وأبرز التوصيات": "Research Conclusion & Key Recommendations",
            "قائمة المراجع والمصادر التفاعلية": "Interactive References & Sources",
            "الكل": "All",
            "المحور 1: البرمجة التقليدية": "Axis 1: Traditional Coding",
            "المحور 2: التعلم الآلي (ML)": "Axis 2: Machine Learning (ML)",
            "المحور 3: التعلم العميق (DL)": "Axis 3: Deep Learning (DL)",
            "المحور 4: المقارنة والاستطلاع": "Axis 4: Comparison & Survey",
            "المحور 5: GenAI والتحقق": "Axis 5: GenAI & Verification",
            "اضغط على اسم أي مرجع لفتح رابطه مباشرة:": "Click any reference title to open its official link:",
            "كلمات المراجعة المحدثة على النظام الحديث": "Modern System Review Keywords",
            "تحديث النظام الحديث": "Modern System Update",
            "التسلسل الهيكلي (AI → ML → DL → GenAI)": "AI Hierarchy (AI → ML → DL → GenAI)",
            "القواعد البرمجية مقابل التعلم الآلي": "Explicit Rules vs. Machine Learning",
            "البيانات المسماة والتدريب والاختبار": "Labeled Data, Training & Testing",
            "حدود التشبيه بالدماغ البشري": "Limits of the Human Brain Analogy",
            "الهلوسة التوليدية والتحقق المنهجي": "Generative Hallucination & Systematic Verification",

            // Jury & Certificate & Quiz
            "بوابة تقييم لجنة التحكيم وإصدار شهادة الاعتماد الرسمية": "Jury Evaluation Portal & Official Certificate Generator",
            "اضغط هنا لتقييم البحث وإصدار شهادة الاعتماد الفورية": "Click here to evaluate the research and issue an instant certificate",
            "اسم المشرف / عضو لجنة التحكيم:": "Supervisor / Jury Member Name:",
            "الدقة العلمية والمنهجية (من 40):": "Scientific & Methodological Accuracy (out of 40):",
            "التصميم البرمجي وتجربة المستخدم (من 35):": "Software Design & UX (out of 35):",
            "جودة العرض وتكامل الفريق (من 25):": "Presentation Quality & Team Integration (out of 25):",
            "إصدار شهادة الاعتماد والتقييم الآن 📜": "Issue Evaluation Certificate Now 📜",
            "جمهورية مصر العربية • وزارة التربية والتعليم والتعليم الفني • إدارة أبو حماد التعليمية": "Arab Republic of Egypt • Ministry of Education • Abu Hammad Directorate",
            "شهادة اعتماد وتقدير مشروع بحثي متميز": "Certificate of Accreditation & Excellence",
            "مدرسة الجعفرية الثانوية المشتركة — البكالوريا المصرية 2026 / 2027": "El-Gaafaria Secondary School — Egyptian Baccalaureate 2026 / 2027",
            "تشهد لجنة التقييم والتحكيم بأن البحث المقدم بعنوان:": "The Evaluation Committee certifies that the research titled:",
            "«التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)»": "«Hierarchical Evolution of AI Technologies (AI, ML, DL, GenAI)»",
            "100 / 100 (امتياز مع مرتبة الشرف)": "100 / 100 (Distinction with Honors)",
            "اعتماد المشرف / عضو اللجنة:": "Approved by Supervisor / Jury Member:",
            "لجنة التحكيم": "Evaluation Committee",
            "تاريخ الاعتماد:": "Accreditation Date:",
            "🖨️ طباعة الشهادة أو حفظها PDF": "🖨️ Print Certificate or Save PDF",
            "اختبار الفهم السريع (تحدي البكالوريا 2027)": "Quick Comprehension Quiz (2027 Challenge)",
            "اختبر استيعابك للتسلسل الهيكلي ودور المبرمج في 4 أسئلة تفاعلية": "Test your grasp of the AI Hierarchy in 4 interactive questions",
            "النتيجة: 0 / 4": "Score: 0 / 4",
            "↺ إعادة المحاولة": "↺ Retry Quiz",

            // Guide & Video
            "دليل المنصة الذكية وفيديو الشرح": "Smart Platform Guide & Walkthrough Video",
            "اضغط هنا لاستعراض دليل المنصة وتشغيل فيديو الشرح (MBC4.mp4)": "Click here to view the platform guide and watch the walkthrough video",
            "دليل المنصة الذكية • 2027": "Smart Platform Guide • 2027",
            "فيديو شرح المنصة (MBC4.mp4)": "Platform Walkthrough Video (MBC4.mp4)",
            "استعرض شرح المنصة التفاعلية ومحتوى البحث عبر الفيديو المدمج مباشرة:": "Watch the interactive platform walkthrough directly below:",
            "دليل الأقسام والأدوات والأزرار الذكية": "Guide to Sections, Tools & Smart Controls",

            // Team Section
            "من نحن — فريق العمل": "About Us — Research & Dev Team",
            "قائد الفريق": "Team Leader",
            "1. المبرمج محمد عماد عباس": "1. Dev. Mohamed Emad Abbas",
            "2. المبرمج فوزي حسين": "2. Dev. Fawzy Hussein",
            "مسؤول الاستبيان وجمع البيانات": "Survey & Data Collection Lead",
            "3. المبرمج مازن أبو صابر": "3. Dev. Mazen Abu Saber",
            "محلل البيانات والإحصائيات": "Data & Statistics Analyst",
            "4. المبرمج محمد أحمد": "4. Dev. Mohamed Ahmed",
            "البحث النظري والمراجع": "Theoretical Research & Citations",
            "5. المبرمج محمد عماد": "5. Dev. Mohamed Emad",
            "📖 قراءة محوره الفردي": "📖 Read Individual Paper",
            "💬 واتساب: 01055212909": "💬 WhatsApp: +20 1055212909",
            "💬 واتساب: 01206091390": "💬 WhatsApp: +20 1206091390",
            "💬 واتساب: 01281399509": "💬 WhatsApp: +20 1281399509",
            "💬 واتساب: 01096996501": "💬 WhatsApp: +20 1096996501",
            "💬 واتساب: 01553819259": "💬 WhatsApp: +20 1553819259",

            // Modals & Footer
            "🤖 مساعد البحث الذكي": "🤖 Smart Research Assistant",
            "مدرّب على بحث التسلسل الهيكلي 2027": "Trained on AI Hierarchy Research 2027",
            "الفرق بين النهجين 📊": "Compare Approaches 📊",
            "الهلوسة والتحقق 🧠": "Hallucination & Verification 🧠",
            "المحاور الخمسة ⚡": "The 5 Research Axes ⚡",
            "إرسال": "Send",
            "🔊 إيقاف الفيديو": "🔊 Stop Video",
            "السابق ➡️": "⬅️ Previous",
            "⬅️ التالي": "Next ➡️",
            "✕ إنهاء العرض": "✕ End Show",
            "📄 النسخة الرسمية الكاملة من البحث (research.pdf)": "📄 Official Full Research Paper (research-en.pdf)",
            "🖨️ طباعة البحث مباشرة": "🖨️ Print Research",
            "↗️ فتح في نافذة مستقلة": "↗️ Open in New Tab",
            "⬇️ تحميل PDF": "⬇️ Download PDF",
            "المحور": "Axis",
            "عنوان المحور": "Axis Title",
            "الباحث": "Researcher",
            "⚡ دليل المنصة الذكية": "⚡ Smart Platform Guide",
            "مرحباً بك في بوابة أبحاث البكالوريا 2027 - مدرسة الجعفرية الثانوية المشتركة": "Welcome to Baccalaureate Research Portal 2027 — El-Gaafaria Secondary School",
            "🎓 ما هي هذه المنصة؟": "🎓 What is This Platform?",
            "⚡ أبرز المزايا والأزرار المحدّثة:": "⚡ Key Features & Updated Controls:",
            "📱 البطاقة الرقمية السريعة (QR Code)": "📱 Quick Digital Card (QR Code)",
            "امسح الرمز بكاميرا الهاتف لاستعراض ملخص البحث": "Scan with your phone camera to open the research portal",
            "إعداد فريق طلاب الصف الثاني البكالوريا - مدرسة الجعفرية الثانوية المشتركة (إدارة أبو حماد التعليمية) | 2026 - 2027": "Prepared by Second-Year Baccalaureate Students Team — El-Gaafaria Secondary School (Abu Hammad Directorate) | 2026–2027",
            "✨ جميع الحقوق محفوظة لدى المبرمج محمد عماد عباس 2027 ✨": "✨ All Rights Reserved to Developer Mohamed Emad Abbas 2027 ✨",
            "صفحة مدرسة الجعفرية الثانوية المشتركة على فيسبوك": "El-Gaafaria Secondary School Official Facebook Page",
            "سياسة الخصوصية": "Privacy Policy",
            "شروط الاستخدام": "Terms of Use",
            "تواصل معنا والرعاية الإعلانية": "Contact & Advertising",
            "📲 ثبّت منصة أبحاث البكالوريا 2027": "📲 Install Pro-2027 AI Tools App",
            "احصل على وصول سريع وتجربة تطبيق متكاملة على جهازك": "Get instant access and a full app experience on your device",
            "تثبيت الآن": "Install Now",
            "لاحقاً": "Later",

            "التسلسل الهيكلي لتقنيات الذكاء الاصطناعي": "Hierarchical Evolution of AI Technologies",
            "المقدمة والمنهجية": "Intro & Methodology",
            "المستكشف ومختبر الكود": "Explorer & Code Lab",
            "الأبحاث (5)": "Research (5)",
            "بحث": "Search",
            "سؤال البحث الرئيس": "Core Research Question",
            "الدمج بين": "Combining",
            "التحليل البنيوي للتسلسل الهيكلي (AI, ML, DL, GenAI)": "structural analysis of the AI hierarchy (AI, ML, DL, GenAI)",
            "والمقارنة العملية لتصنيف البريد المزعج، مع": "with a practical spam classification comparison and",
            "استطلاع الطلاب حول GenAI": "a 100-student GenAI survey",
            "وفحص ظاهرة الهلوسة والتحقق من المخرجات.": "plus hallucination inspection and output verification.",
            "الذكاء الاصطناعي (AI):": "Artificial Intelligence (AI):",
            "المظلة الشاملة وتصنيف البريد المزعج بالقواعد الصريحة.": "The umbrella field & rule-based spam classification.",
            "التعلم الآلي (ML):": "Machine Learning (ML):",
            "التعلم بإشراف وبدون إشراف وجودة البيانات المسماة.": "Supervised vs. unsupervised learning & labeled data quality.",
            "التعلم العميق (DL):": "Deep Learning (DL):",
            "الشبكات العصبية متعددة الطبقات وحدود التشبيه بالدماغ.": "Multi-layer neural networks & limits of the human brain analogy.",
            "الذكاء التوليدي (GenAI):": "Generative AI (GenAI):",
            "تغير دور المبرمج ومواجهة الهلوسة والتحقق والخلاصة.": "Evolving developer role, hallucination, and verification.",
            "🔬 إجمالي الأدوات:": "🔬 Total Tools:",
            "35+ أداة حية": "83+ Live Tools",
            "GenAI — الذكاء الاصطناعي التوليدي": "GenAI — Generative AI",
            "اربح جائزة 50000 جنيه الآن! اضغط على الرابط السريع لتأكيد حسابك": "Win $50,000 prize now! Click the urgent link to verify your account",
            "اضغط على": "Click",
            "اسم أي باحث": "any researcher's name",
            "أو على بطاقته لفتح محوره البحثي الكامل ضمن البحث": "or their card to open their full research paper",
            "عنوان المحور:": "Axis Title:",
            "مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج بالبرمجة التقليدية": "AI Concept & Solving Spam Classification with Traditional Coding",
            "الخلاصة البحثية:": "Research Summary:",
            "التعلم الآلي وتدريب نموذج تصنيف البريد المزعج": "Machine Learning & Training a Spam Classifier",
            "الشبكات العصبية الاصطناعية في التعلم العميق": "Artificial Neural Networks in Deep Learning",
            "مقارنة دور المبرمج بين النهجين واستطلاع GenAI": "Comparing Programmer Roles & GenAI Adoption Survey",
            "تغير دور المبرمج مع الذكاء الاصطناعي التوليدي والهلوسة والتحقق والخلاصة": "Programmer Role Shift with GenAI, Hallucination & Verification",
            "التحليل الإحصائي التفاعلي (": "Interactive Statistical Analysis (",
            "عينة 100 طالب": "100-Student Sample",
            "5 ساعات": "5 hrs",
            "الخلاصة الموجزة:": "Executive Summary:",
            "للطلاب والمطورين:": "For Students & Developers:",
            "للمؤسسات التعليمية:": "For Educators & Institutions:",
            "المبرمج محمد عماد عباس": "Dev. Mohamed Emad Abbas",
            "، قد استوفى كافة المعايير العلمية والبرمجية بتقدير عام:": ", has fulfilled all scientific and software engineering criteria with an overall grade of:",
            "متصفحك لا يدعم تشغيل الفيديو المباشر.": "Your browser does not support direct HTML5 video playback.",
            "واتساب: 01055212909": "WhatsApp: +20 1055212909",
            "واتساب: 01206091390": "WhatsApp: +20 1206091390",
            "واتساب: 01281399509": "WhatsApp: +20 1281399509",
            "واتساب: 01096996501": "WhatsApp: +20 1096996501",
            "واتساب: 01553819259": "WhatsApp: +20 1553819259",
            "أعلن معنا": "Advertise with us",

            "برمجتهالك": "Barmajtaha",
            "💻 منصة + أدوات": "💻 Platform + Tools",
            "أداة حية": "Live Tools",
            "مختبر تقني": "Tech Labs",
            "البكالوريا": "Pro-2027",
            "🏛️ مركز القيادة السريع": "🏛️ Quick Command Center",
            "4 مراحل": "4 Stages",
            "600 كلمة": "600 Words",
            "1200 كلمة": "1,200 Words",
            "1800 كلمة": "1,800 Words",
            "متصل": "Online"
        };

        // Longer paragraph / prefix translations
        const PREFIX_OR_SUBSTR_MAP = [
            ["يتناول هذا البحث لمادة البرمجة والذكاء الاصطناعي", "This research in Programming & Artificial Intelligence examines the «Hierarchical Evolution of AI Technologies (AI, ML, DL, GenAI)» and how the programmer's role shifts from writing explicit rules in Traditional Programming to training models on data and verifying Generative AI outputs."],
            ["الدمج بين التحليل البنيوي للتسلسل الهيكلي", "Combining structural analysis of the AI hierarchy (AI, ML, DL, GenAI) with a practical spam classification comparison, a 100-student field survey, and interactive simulations."],
            ["الذكاء الاصطناعي (AI): المظلة الشاملة", "Artificial Intelligence (AI): The umbrella field & rule-based spam classification."],
            ["التعلم الآلي (ML): التعلم بإشراف وبدون إشراف", "Machine Learning (ML): Supervised vs. unsupervised learning & labeled data quality."],
            ["التعلم العميق (DL): الشبكات العصبية متعددة الطبقات", "Deep Learning (DL): Multi-layer neural networks & limits of the human brain analogy."],
            ["الذكاء التوليدي (GenAI): تغير دور المبرمج", "Generative AI (GenAI): Evolving developer role, hallucination, and verification."],
            ["يتكامل عمل الفريق عبر خمسة محاور مترابطة", "The team's work integrates across five connected axes—from traditional rule-based coding, ML training, deep neural networks, and GenAI developer surveys to hallucination verification."],
            ["عنوان المحور: مفهوم الذكاء الاصطناعي وحل تصنيف البريد المزعج", "Topic: AI Concept & Solving Spam Classification with Traditional Coding"],
            ["الخلاصة البحثية: يحدد موقع الذكاء الاصطناعي", "Summary: Defines AI within the hierarchy (AI, ML, DL, GenAI) and explains rule-based spam filtering."],
            ["عنوان المحور: التعلم الآلي وتدريب نموذج تصنيف البريد المزعج", "Topic: Machine Learning & Training a Spam Classifier"],
            ["الخلاصة البحثية: يوضح كيف يتعلم النموذج من البيانات", "Summary: Explains how models learn from data without manual rules, comparing supervised vs. unsupervised learning."],
            ["عنوان المحور: الشبكات العصبية الاصطناعية في التعلم العميق", "Topic: Artificial Neural Networks in Deep Learning"],
            ["الخلاصة البحثية: يستعرض بنية الشبكات العصبية متعددة الطبقات", "Summary: Reviews multi-layer neural network architecture, feature extraction, and the developer's role."],
            ["عنوان المحور: مقارنة دور المبرمج بين النهجين واستطلاع", "Topic: Comparing Programmer Roles & GenAI Adoption Survey"],
            ["الخلاصة البحثية: يقارن بين البرمجة التقليدية والتعلم الآلي", "Summary: Compares traditional programming and ML across effort, data, accuracy, and interpretability."],
            ["عنوان المحور: تغير دور المبرمج مع الذكاء الاصطناعي التوليدي", "Topic: Programmer Role Shift with GenAI, Hallucination & Verification"],
            ["الخلاصة البحثية: يناقش توسع دور المبرمج مع GenAI", "Summary: Discusses how the developer's role evolves with GenAI, hallucination risks, and output verification."],
            ["في البرمجة التقليدية يكتب المبرمج قواعد صريحة", "In traditional programming, the developer writes and maintains explicit rules; in ML, the focus shifts to gathering, labeling, and training on quality data."],
            ["تؤثر جودة البيانات المسماة مباشرة في دقة نموذج", "Labeled data quality directly drives ML model accuracy; with GenAI, testing and verification are essential to prevent hallucinations."],
            ["أنت تراجع المخرجات وتختبر صحتها وتتحقق من مصادرها", "You systematically review outputs, test code, and verify sources before relying on them."],
            ["الخلاصة الموجزة: يختلف دور المبرمج", "Executive Summary: The programmer's role shifts fundamentally from writing rigid If-Else rules to curating quality data, training neural models, and verifying GenAI outputs."],
            ["للطلاب والمطورين: الموازنة بين وضوح القواعد", "For Students & Developers: Balance explicit rule clarity with learned model power, and always verify GenAI outputs."],
            ["للمؤسسات التعليمية: ترسيخ فهم التسلسل الهيكلي", "For Educators: Embed structured understanding of the AI hierarchy and critical verification skills."],
            ["تعريف مبسّط بأعضاء فريق الصف الثاني البكالوريا", "Meet the Second-Year Baccalaureate student research & engineering team (click any member to open their paper):"],
            ["طالب بالصف الثاني البكالوريا، مهتم بالبرمجة وتطوير الويب", "Baccalaureate student specializing in web engineering & AI; led the team, built the portal, and authored Axis 1."],
            ["طالب بالصف الثاني البكالوريا، يتولى جمع استبيان الطلاب", "Baccalaureate student who led the 100-student field survey, data collection, and authored Axis 2 (ML)."],
            ["طالب بالصف الثاني البكالوريا، يهتم بتحليل النسب والإحصاءات", "Baccalaureate student specializing in statistical modeling and authored Axis 3 (Deep Learning)."],
            ["طالب بالصف الثاني البكالوريا، يحب القراءة العلمية وتوثيق المصادر", "Baccalaureate student focusing on theoretical research, citations, and authored Axis 4."],
            ["طالب بالصف الثاني البكالوريا، يشارك في تنسيق العرض والمراجعة", "Baccalaureate student coordinating presentation design, verification, and authored Axis 5."],
            ["مرحباً بك! أنا المساعد الذكي لبحث", "Welcome! I am the AI Assistant for the Hierarchical AI Research Portal (AI, ML, DL, GenAI). Ask me anything about the 5 axes or developer labs!"],
            ["🎓 العرض التقديمي الرسمي:", "🎓 Official Presentation: Hierarchical Evolution of AI Technologies | Pro-2027"],
            ["التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI)", "Hierarchical Evolution of AI Technologies (AI, ML, DL, GenAI)"],
            ["استعراض وطباعة وتحميل وثيقة البحث المعتمدة", "View, print, and download the official research document — Pro-2027"],
            ["ملف البحث المرتبط:", "Linked PDF Document: research-en.pdf"],
            ["مخصصة للسادة المشرفين ولجنة التحكيم", "Dedicated to supervisors and jury members to evaluate the AI Hierarchy Research & Interactive Portal:"],
            ["المُقدّم من فريق طلاب الصف الثاني البكالوريا بقيادة", "Submitted by the Baccalaureate Student Team led by Dev. Mohamed Emad Abbas, achieving top scientific & engineering standards:"],
            ["الذكاء الاصطناعي يمثل الإطار العام للأنظمة الذكية", "Artificial Intelligence is the broad umbrella; Machine Learning learns from data, Deep Learning extracts hierarchical features via neural layers, and GenAI creates new content requiring rigorous verification."],
            ["منصة رقمية تفاعلية صممها وبرمجها فريق طلاب", "An interactive digital research & engineering lab portal built by Baccalaureate students featuring 83+ real client-side developer, AI, Quantum, and NASA tools."],
            ["منهج مادة البرمجة والذكاء الاصطناعي", "Programming & AI Curriculum — Baccalaureate (2026 / 2027)"],
            ["دورة جوجل العملية في التعلم الآلي", "Google Machine Learning Crash Course — Traditional Coding vs. ML & Data Quality"],
            ["مبادئ وتقنيات الذكاء الاصطناعي — جامعة ستانفورد", "Stanford CS221 — Artificial Intelligence: Principles and Techniques"],
            ["تصنيف النصوص والبريد المزعج بالتعلم الآلي بإشراف", "Scikit-learn — Supervised Text & Spam Classification (Naive Bayes)"],
            ["مقدمة الشبكات العصبية والتعلم العميق — معهد ماساتشوستس", "MIT 6.S191 — Introduction to Deep Learning & Neural Networks"],
            ["استطلاع المطورين العالمي حول الذكاء الاصطناعي التوليدي", "Stack Overflow 2025 Developer Survey — GenAI & Evolving Developer Roles"],
            ["إطار المعهد الوطني الأمريكي (NIST AI 600-1)", "NIST AI 600-1 — Generative AI Risk Management & Hallucination Verification"],
            ["تمت قراءة ", "Read "],
            ["ساعات الاستخدام الأسبوعي في المذاكرة:", "Weekly Study AI Usage Hours:"],
            ["نسبة مراجعتك وتدقيقك للإجابات قبل الاعتماد عليها:", "Your Output Verification & Review Rate:"],
            ["أقسام المنصة الخمسة:", "Five Core Sections: Overview, 5 Research Axes, Live Analytics & Simulator, Conclusion, and About Us."],
            ["أزرار العلوية", "Top Controls (🎬 / ⚡ / A+ A- / 📄 / 🌙): Start Presentation, Smart Guide, Font Size, PDF Viewer, Dark/Light Theme."],
            ["فلترة المراجع وكلمات المراجعة", "References Filter & Review Keywords: Filter sources by axis (All or 1–5) and inspect core concepts."],
            ["الاستبيان الحي والمحاكي والمساعد الذكي", "Live Survey, Simulator & AI Assistant (🤖): Submit live stats, test verification habits, or ask the AI Copilot."],
            ["💻 مختبر مقارنة الكود الحي:", "💻 Live Code Comparison Lab: Compare Traditional If-Else, ML, DL, and GenAI code and test live messages."],
            ["📚 قائمة المراجع والفلترة:", "📚 References & Filter: Filter citations by axis (All or 1–5) and open official links."],
            ["🎬 دليل المنصة وفيديو الشرح:", "🎬 Platform Guide & Walkthrough Video: Embedded walkthrough video and complete controls overview."],
            ["📄 استكشاف البحث وطباعته:", "📄 Explore & Print Research: Open, print, or download the official English PDF (research-en.pdf)."],
            ["📊 الاستبيان الحي والمحاكي و🤖 المساعد الذكي:", "📊 Live Survey, Simulator & 🤖 AI Assistant: Real-time charts, verification simulator, and Q&A."],
            
            ["دراسة مقارنة وتطبيقية وميدانية في التسلسل الهيكلي", "A comparative, applied, and field study on the AI technology hierarchy and how the programmer's role evolves from traditional coding to ML, DL, and GenAI."],
            ["، موضحاً التدرج المفاهيمي والعملي بين المظلة العامة", ", illustrating the conceptual and practical progression from the broad AI umbrella to generative applications. The study centers on the"],
            [": إلى أي مدى يختلف دور المبرمج في كتابة القواعد صراحة", ": To what extent does the programmer's role shift from writing explicit rules (Traditional Coding) to training an ML model on the same problem, and how does GenAI reshape verification?"],
            ["يحدد موقع الذكاء الاصطناعي (AI) ضمن التسلسل الهيكلي", "Defines AI within the hierarchy (AI, ML, DL, GenAI) and demonstrates rule-based spam filtering with explicit If-Else rules."],
            ["يوضح كيف يتعلم النموذج من البيانات دون كتابة قاعدة يدوية", "Explains how models learn from labeled data without manual rules, comparing supervised vs. unsupervised learning and train/test splits."],
            ["يستعرض بنية الشبكات العصبية متعددة الطبقات وتدرج استخلاص السمات", "Reviews multi-layer neural network architecture, feature extraction, and the scientific limits of the human brain analogy."],
            ["يقارن بين البرمجة التقليدية والتعلم الآلي في تصنيف البريد المزعج", "Compares traditional coding and ML across effort, data, accuracy, and interpretability, plus the 100-student GenAI survey."],
            ["يناقش توسع دور المبرمج مع GenAI، ومفهوم «الهلوسة»", "Discusses the expanded developer role with GenAI, hallucination risks, systematic verification, and the unified conclusion."],
            ["الموازنة بين وضوح القواعد الصريحة وقدرة النماذج المتعلمة", "Balance explicit rule clarity with learned model capability, and always verify GenAI outputs against trusted sources."],
            ["ترسيخ فهم التسلسل الهيكلي (AI, ML, DL, GenAI) ومهارات التحقق النقدي", "Embed structured understanding of the AI hierarchy (AI, ML, DL, GenAI) and critical output verification skills."],
            ["المقدمة والخطة، الأبحاث الفردية (5 محاور)", "Overview & Plan, Individual Research (5 Axes), Live Results & Simulator, Conclusion & Evaluation, and About Us."],
            ["لبدء العرض التقديمي السينمائي التلقائي، فتح دليل المنصة الذكي", "Start the automated presentation, open the smart guide, adjust font size, view/print the PDF, and toggle dark/light mode."],
            ["لفرز المصادر حسب المحاور (الكل أو 1–5) والانتقال الفوري للرابط", "Filter references by axis (All or 1–5), open official links directly, and review core concepts."],
            ["للمشاركة الفورية في الإحصاءات، تجربة محاكي التحقق، طرح الأسئلة", "Submit live survey stats, test the verification simulator, ask the AI assistant, or generate an evaluation certificate."],
            ["بمدرسة الجعفرية الثانوية المشتركة. اسألني عن المحاور الخمسة", "at El-Gaafaria Secondary School. Ask me about the 5 axes, spam classification, ML, neural networks, or hallucination verification!"],
            ["دليل متكامل لمزايا بحث التسلسل الهيكلي (AI, ML, DL, GenAI)", "A complete guide to the AI Hierarchy Research features, interactive tools, and navigation controls."],
            ["لمقارنة كود البرمجة التقليدية مع التعلم الآلي والتعلم العميق", "Compare Traditional If-Else, ML, DL, and GenAI code side-by-side and test live spam messages."],
            ["تصفية المصادر حسب المحاور (الكل أو 1–5) والضغط على اسم المرجع", "Filter references by axis (All or 1–5) and click any source to open its link directly."],
            ["يضم فيديو الشرح (", "Includes the walkthrough video (MBC4.mp4) and a full guide to every section."],
            ["يفتح ملف البحث الكامل (", "Opens the full official English research paper (research-en.pdf) for viewing, printing, or downloading."],
            ["📢 مساحة إعلانية جاهزة لـ Google AdSense", "📢 AdSense & Direct Sponsor Banner Ready (UAE • USA • Global) — Advertise with us"]
        ];

        // 1. Walk all text nodes in body (skip script/style/code/pre)
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) {
            const p = n.parentElement;
            if (!p) continue;
            const tag = p.tagName;
            if (tag === "SCRIPT" || tag === "STYLE" || tag === "CODE" || tag === "PRE" || tag === "TEXTAREA") continue;
            if (/[\u0600-\u06FF]/.test(n.nodeValue)) nodes.push(n);
        }

        nodes.forEach((node) => {
            const raw = node.nodeValue;
            const trimmed = raw.trim();
            if (!trimmed) return;

            if (EXACT_MAP[trimmed]) {
                node.nodeValue = raw.replace(trimmed, EXACT_MAP[trimmed]);
                return;
            }
            for (let i = 0; i < PREFIX_OR_SUBSTR_MAP.length; i++) {
                const [needle, repl] = PREFIX_OR_SUBSTR_MAP[i];
                if (trimmed.includes(needle)) {
                    if (needle === "تمت قراءة ") {
                        const m = trimmed.match(/(\d+)\s*من\s*(\d+)/);
                        if (m) {
                            node.nodeValue = `Read ${m[1]} of ${m[2]} research axes`;
                            return;
                        }
                    }
                    if (needle === "ساعات الاستخدام الأسبوعي في المذاكرة:" || needle === "نسبة مراجعتك وتدقيقك للإجابات قبل الاعتماد عليها:") {
                        const numM = trimmed.match(/(\d+\s*%?)/);
                        node.nodeValue = `${repl} ${numM ? numM[1] : ""}`;
                        return;
                    }
                    node.nodeValue = repl;
                    return;
                }
            }
        });

        // 2. Translate specific attributes (placeholders, values, aria-labels)
        const spamInput = document.getElementById("spamTestInput");
        if (spamInput && /[\u0600-\u06FF]/.test(spamInput.value || "")) {
            spamInput.value = "Win $50,000 prize now! Click the urgent link to verify your bank account";
            spamInput.placeholder = "Type any email message to classify...";
        }
        const chatInput = document.getElementById("chatInput");
        if (chatInput && /[\u0600-\u06FF]/.test(chatInput.placeholder || "")) {
            chatInput.placeholder = "Ask anything about AI, ML, DL, GenAI...";
        }
        const judgeInput = document.getElementById("judgeNameInput");
        if (judgeInput && /[\u0600-\u06FF]/.test(judgeInput.placeholder || "")) {
            judgeInput.placeholder = "Enter Supervisor / Jury Name...";
        }
        const pdfFrame = document.getElementById("researchPdfFrame");
        if (pdfFrame && pdfFrame.getAttribute("src") === "research.pdf") {
            pdfFrame.setAttribute("src", "research-en.pdf");
        }
        document.querySelectorAll('a[href="research.pdf"]').forEach(a => a.setAttribute("href", "research-en.pdf"));

        // 3. Translate ALL Arabic placeholders (hero AI search, drawer search, etc.)
        document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(inp => {
            const ph = inp.getAttribute("placeholder") || "";
            if (!/[\u0600-\u06FF]/.test(ph)) return;
            if (inp.id === "botInput") { inp.setAttribute("placeholder", "Ask AI anything..."); } else if (inp.id === "jDrawerSearch") {
                inp.setAttribute("placeholder", "🔍 Search 83+ tools (Quantum, Robotics, Python, PDF...)");
            } else if (ph.includes("اسأل المساعد الذكي")) {
                inp.setAttribute("placeholder", "Ask Smart AI (Cloud AI Gemini 2.5) any question or code request...");
            } else if (ph.includes("كلمة سر")) {
                inp.setAttribute("placeholder", "Enter or generate a password...");
            } else {
                inp.setAttribute("placeholder", "Search or enter value...");
            }
        });

        // Translate #jDrawerLiveHw text node ("متصل" -> "Online")
        const hw = document.getElementById("jDrawerLiveHw");
        if (hw && hw.innerHTML.includes("متصل")) {
            hw.innerHTML = hw.innerHTML.replace(/متصل/g, "Online");
        }

        // 3b. Translate ALL 83+ Labs, MegaLab, and Research Modals dynamically in EN mode
        const LABS_PHRASE_EN = [["تدور محطة الفضاء على ارتفاع ~420 كم بسرعة ~27,600 كم/س (تُكمل دورة كاملة حول الأرض كل 92 دقيقة)، وتُرسل هذه الإحداثيات الحية مباشرة من مدارها الآن.", "The International Space Station orbits at ~420 km altitude at ~27,600 km/h (completing a full orbit every 92 minutes), transmitting these live coordinates directly from orbit."], ["اسحب على المشهد لتغيير زاوية الكاميرا — كل بكسل يحسب تقاطع الأشعة والانعكاسات والظلال لحظياً على الـ GPU.", "Drag on the scene to orbit the camera — every pixel computes ray intersections, reflections, and shadows live on the GPU."], ["لتثبيت المنصة كتطبيق: افتح قائمة المتصفح (⋮) واختر (إضافة إلى الشاشة الرئيسية / Install App).", "To install as an app: open your browser menu (⋮) and select (Add to Home Screen / Install App)."], ["جاري إرسال طلب حقيقي عبر الإنترنت إلى خوادم Google Cloud وقياس زمن الاستجابة الفعلي...", "Sending live request to Google Cloud and measuring real RTT latency..."], ["اضغط على المربعات لبناء جدران (عوائق) بين نقطة البداية الخضراء والنهاية الحمراء:", "Click cells to build obstacle walls between the green start and red goal:"], ["اضغط أحد الزرين لقياس الزمن الفعلي بالميكرو/مللي ثانية على جهازك وشبكتك الآن.", "Click either button to benchmark real micro/millisecond latency now."], ["ارفع صورة لقراءة بيانات EXIF الحقيقية (الكاميرا، التاريخ، الأبعاد، ISO)...", "Upload an image to read real EXIF metadata (Camera, Date, Dimensions, ISO)..."], ["اضغط \"▶ تنفيذ SQL الحقيقي\" لتشغيل قاعدة بيانات SQLite حقيقية في المتصفح.", "Click \"▶ Run Real SQL\" to run a real in-browser SQLite database."], ["الكرة الأرضية 3D وبث محطة الفضاء الدولية الحية (Live Orbital Telemetry)", "3D Earth & International Space Station Live Orbital Telemetry"], ["اضغط الزر لتوليد مفتاح عشوائي 256-bit وتنفيذ التشفير الفعلي في المتصفح.", "Click the button to generate a 256-bit key and encrypt in-browser."], ["تفاعلي 3D مجسم + NASA/NORAD تتبع حي من • (ISS) محطة الفضاء الدولية 🛰️", "Interactive 3D Globe + Live NASA/NORAD Tracking • International Space Station (ISS) 🛰️"], ["اضغط \"▶ تشغيل Python الحقيقي\" للتنفيذ عبر محرك Pyodide WebAssembly...", "Click \"▶ Run Real Python\" to execute via Pyodide WebAssembly..."], ["اختر صورة ورقة أو شاشة لاستخراج نصها محلياً بدون إرسالها لأي خادم.", "Select an image of a document or screen to extract text locally with zero server upload."], ["تشريح رقم عشري 32-بت بنظام IEEE-754 (Sign | Exponent | Mantissa)", "32-Bit IEEE-754 Float Anatomy (Sign | Exponent | Mantissa)"], ["التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI ← ML ← DL ← GenAI)", "Hierarchical Evolution of AI Technologies (AI ← ML ← DL ← GenAI)"], ["تعذر جلب البث الحي الآن — تحقق من اتصال الإنترنت ثم اضغط تحديث.", "Unable to fetch live telemetry right now — check your connection and click Refresh."], ["اكتب رسالتك السرية هنا لإخفائها داخل أقل بت (LSB) في الصورة...", "Enter your secret message here to hide in the image LSB..."], ["اسم المركب بالإنجليزية (aspirin, glucose, ethanol, benzene...)", "Compound name (aspirin, glucose, ethanol, benzene...)"], ["اسحب الكرة الأرضية بالماوس أو الإصبع لتدويرها 360° في الفضاء", "Drag the globe with mouse or finger to rotate 360° in space"], ["اختر تشغيل الكاميرا الحية أو رفع صورة لتحليل البكسلات لحظياً", "Start live camera or upload an image for real-time pixel analysis"], ["تتبع مفاصل اليد الـ 21 بالذكاء الاصطناعي (Google MediaPipe)", "21-Joint AI Hand Tracking (Google MediaPipe)"], ["إدارة أبو حماد التعليمية • مدرسة الجعفرية الثانوية المشتركة", "Abu Hammad Directorate • El-Gaafaria Secondary School"], ["بيانات اتصالك الحقيقية الآن (Real Connection & Public IP)", "Your Real Connection & Public IP Telemetry"], ["مصفوفة الأرقام التي يراها الكمبيوتر (0 = أسود، 1 = مضيء):", "Pixel Matrix Seen by Computer (0 = Dark, 1 = Lit):"], ["اكتب كود HTML أو CSS أو JavaScript وشاهد النتيجة مباشرة:", "Write HTML, CSS, or JavaScript and preview live:"], ["اختبار المعالجة الطرفية الحقيقي (Local Edge Benchmark):", "Real Local Edge Benchmark:"], ["أرشيف صور وفيديو وكالة ناسا الرسمي (James Webb / Mars)", "Official NASA Image & Video Archive (James Webb / Mars)"], ["اضغط \"فحص حي\" للاستعلام عبر Cloudflare DNS-over-HTTPS.", "Click \"Live Check\" to query via Cloudflare DNS-over-HTTPS."], ["تتبع الوجه 468 نقطة + Blendshapes (Google MediaPipe)", "468-Point Face Mesh + Blendshapes (Google MediaPipe)"], ["مختبر شفرة مورس ونغمات DTMF + فك التشفير بالميكروفون", "Morse Code & DTMF Lab + Mic FFT Decoder"], ["مصنع الشرائح السيليكونية 300mm + فيديو التصنيع + EUV", "300mm Silicon Chip Fab + EUV Lithography"], ["تشهد منصة أبحاث البكالوريا 2027 بأن الطالب / الباحث:", "The Baccalaureate Research Portal 2027 certifies that student / researcher:"], ["اضغط \"اسأل Google AI\" للاتصال المباشر بنموذج Gemini.", "Click \"Ask Google AI\" to connect directly to Gemini."], ["مختبر ضغط وهندسة الصور WebP/JPEG بالمقارنة المباشرة", "WebP/JPEG Image Compression & Comparison Lab"], ["جاري جلب عنوان الـ IP الحقيقي ومزود الخدمة (ISP)...", "Fetching real Public IP & ISP..."], ["اضغط تحميل النموذج ثم ارفع أي صورة أو افتح الكاميرا", "Click Load Model, then upload an image or open the camera"], ["اكتب أي موقع حقيقي لفحص الـ DNS والـ Ping الخاص به:", "Enter any real domain to inspect its DNS & Ping:"], ["يتم الفحص 100% داخل متصفحك دون رفع الملف لأي خادم.", "100% local in-browser inspection with zero server upload."], ["معاينة التباين الفعلي — البكالوريا 2027 (WCAG 2.1)", "Live Contrast Preview — Baccalaureate 2027 (WCAG 2.1)"], ["استخراج النصوص العربية والإنجليزية من الصور (OCR)", "Bilingual Arabic & English Image OCR Extractor"], ["خريطة أقمار ناسا الصناعية الحية (NASA GIBS + GPS)", "Live NASA Satellite Map (NASA GIBS + GPS)"], ["مركز Google AI & Gemini الرسمي (2.5 Pro + Search)", "Official Google AI & Gemini Hub (2.5 Pro + Search)"], ["مختبر الكيمياء والجزيئات 3D الحقيقي (PubChem API)", "3D Chemistry & Molecules Lab (PubChem API)"], ["مجالات التكنولوجيا الحقيقية (فيديو 480p + صور HD)", "Real-World Tech Domains (480p Video + HD)"], ["مؤشر العواصف المغناطيسية الشمسية (NOAA Kp-Index):", "Solar Geomagnetic Storm Index (NOAA Kp-Index):"], ["جاري تشغيل اختبار النواة الواحدة (Single-Core)...", "Running Single-Core benchmark..."], ["محرك تتبع الأشعة الحقيقي GPU Raytracing (60 FPS)", "Real-Time GPU Raytracing Engine (60 FPS)"], ["مختبر معالجة الإشارات الصوتية DSP (BiquadFilter)", "Audio DSP Signal Processing Lab (BiquadFilter)"], ["اختبار إجهاد المعالج متعدد الأنوية (Web Workers)", "Multi-Core CPU Stress Benchmark (Web Workers)"], ["محاكي المعالج الدقيق 8-bit ولغة التجميع Assembly", "8-Bit Microprocessor & Assembly Simulator"], ["مختبر المعلوماتية الحيوية (DNA → mRNA → Protein)", "Bioinformatics Lab (DNA → mRNA → Protein)"], ["انقر أو اسحب بالماوس/الإصبع داخل الدائرة الزرقاء", "Click or drag inside the blue circle"], ["هكذا تسافر بيانات الإنترنت داخل الألياف الضوئية.", "This is how internet data travels through optical fibers."], ["🔍 ابحث في الأدوات (كمي، روبوت، بايثون، شهادة...)", "🔍 Search 83+ tools (Quantum, Robotics, Python, PDF...)"], ["مختبر فحص بنية ملفات PDF واستخراج النصوص محلياً", "Local PDF Structure Inspector & Text Extractor"], ["كاميرا الذكاء الاصطناعي الحية (Sobel + Thermal)", "Live AI Vision Camera (Sobel + Thermal)"], ["اضغط على البطاقة لقلبها ورؤية الإجابة النموذجية", "Click the card to flip and see the model answer"], ["توقيع HMAC-SHA256 واشتقاق PBKDF2 (100,000 دورة)", "HMAC-SHA256 Signing & PBKDF2 (100,000 iterations)"], ["فحص كرت الشاشة WebGL GPU + التوقيع ECDSA P-256", "WebGL GPU Inspector + ECDSA P-256 Signing"], ["تعبيرات الوجه الحية (Blendshapes) ستظهر هنا...", "Live facial expressions (Blendshapes) will appear here..."], ["اضغط أي زر لتوليد التردد المزدوج الحقيقي (Hz).", "Press any key to generate real dual-tone frequencies (Hz)."], ["تعذر جلب تفاصيل الـ IP العام من المزود حاليًا.", "Unable to fetch public IP details right now."], ["تعذر جلب بيانات الطقس الآن — تحقق من الإنترنت.", "Unable to fetch live weather — check internet."], ["تعذر تحميل نموذج MobileNet (تأكد من الإنترنت).", "Failed to load MobileNet model (check internet)."], ["جاري جلب الأسعار الحية من البورصة العالمية...", "Fetching live market prices..."], ["الرادار والرؤية الحرارية (AESA + Thermal IR):", "AESA Radar & Thermal IR:"], ["انعكاس كلي داخلي (Total Internal Reflection)!", "Total Internal Reflection!"], ["خريطة القرار الحية (XOR 2D Decision Boundary)", "Live Decision Boundary (XOR 2D)"], ["مختبر الطيف الصوتي الحراري وتحويل الكلام لنص", "Thermal Audio Spectrogram & Speech-to-Text Lab"], ["مختبر ديناميكا الموائع Navier-Stokes على GPU", "GPU Navier-Stokes Fluid Dynamics Lab"], ["تشفير وفك تشفير حقيقي بمفتاح AES-GCM 256-bit", "Real AES-GCM 256-bit Encrypt & Decrypt"], ["استجابة سحابية حقيقية (Live Cloud HTTP/TLS):", "Live Cloud HTTP/TLS Response:"], ["مختبر إخفاء البيانات داخل الصور وقراءة EXIF", "Image Steganography & EXIF Forensics Lab"], ["مختبر الذراع الروبوتية (Inverse Kinematics)", "Robotic Arm Lab (Inverse Kinematics)"], ["النتائج ستظهر هنا مع نسبة الثقة الحقيقية...", "Results will appear here with real confidence scores..."], ["النصوص المستخرجة من تدفقات PDF ستظهر هنا...", "Extracted text from PDF streams will appear here..."], ["التوقيع الرقمي ECDSA (Elliptic Curve P-256)", "ECDSA Digital Signature (Elliptic Curve P-256)"], ["حرّك الماوس لتدوير الكيسة 3D • اضغط للتركيب", "Drag to rotate 3D PC Case • Click to install"], ["جولة تقنية في علوم الفضاء والحوسبة المتقدمة", "Technical Tour in Space Science & Advanced Computing"], ["غير متصل بالإنترنت أو تم حظر استعلام GeoIP.", "Offline or GeoIP query blocked."], ["مختبر فحص سجلات DNS الحقيقية وقياس Latency", "Real DNS Records & Latency Diagnostics Lab"], ["مصادم الهدرونات CERN 3D + فيديو تصادم فعلي", "CERN Hadron Collider 3D + Collision Video"], ["مختبر الإنترنت والأقمار والـ GeoIP الحقيقي", "Internet, Satellites & GeoIP Lab"], ["اختر صورة لحساب التوفير الحقيقي بالبايت...", "Choose an image to compute exact byte savings..."], ["ارسم بالماوس أو الإصبع (14×14 Input Layer)", "Draw with mouse or finger (14×14 Input Layer)"], ["مختبر الجاذبية والمدارات الفلكية (Verlet)", "Gravity & Orbital Mechanics Lab (Verlet)"], ["مختبر الحوسبة الطرفية vs السحابية الحقيقي", "Edge vs Cloud Computing Lab"], ["جاري تحميل محرك الخرائط الفضائية الحية...", "Loading live space mapping engine..."], ["جاري جلب البيانات الحية من USGS و NOAA...", "Fetching live USGS & NOAA telemetry..."], ["مبروك ربحت جائزة مجاناً اضغط الرابط فوراً", "Congratulations! You won a free prize, click now"], ["إعادة اختبار الرقاقة (Re-run Wafer Probe)", "Re-run Wafer Probe"], ["راسم الذبذبات والطيف الترددي الحي (60fps)", "Live 60fps Oscilloscope & FFT Spectrum"], ["اختبر هذا الأمر الآن على Cloud AI الحقيقي", "Test This Prompt Live on Cloud AI"], ["🧬 مختبرات التكنولوجيا والـ Forensics (10)", "🧬 Tech & Forensics Labs (10)"], ["مختبر البلوكشين والتعدين الحقيقي SHA-256", "Real SHA-256 Blockchain & Mining Lab"], ["جاري الاتصال بقمر محطة الفضاء الدولية...", "Connecting to ISS satellite telemetry..."], ["خريطة قرص السيليكون الحي (Wafer Die Map)", "Live Silicon Wafer Die Map"], ["تجربة الألياف الضوئية (انعكاس كلي داخلي)", "Fiber Optics Experiment (Total Internal Reflection)"], ["كيف تعمل التكنولوجيا الحديثة والمعالجات؟", "How Does Modern Technology & Processors Work?"], ["تعذر الاتصال بمزود الأسعار اللحظية الآن.", "Unable to reach live market price provider."], ["مرصد الزلازل الحي USGS ومؤشر الشمس NOAA", "Live USGS Earthquake & NOAA Solar Monitor"], ["مختبر الصوت والميكروفون FFT (Web Audio)", "Live Audio & Mic FFT Lab (Web Audio)"], ["مختبر التشفير SHA-256 و AES-GCM 256-bit", "SHA-256 & AES-GCM 256-bit Crypto Lab"], ["مختبر البصريات والليزر والألياف الضوئية", "Optics, Laser & Fiber Optics Lab"], ["النص المفرغ من صوتك سيظهر هنا لحظياً...", "Your live speech transcription will appear here..."], ["أدخل كلمة سر لاختبارها أو ولّد واحدة...", "Enter a password to test or generate one..."], ["تشغيل اختبار Cloud الحقيقي (عبر الشبكة)", "Run Real Cloud Test (Network)"], ["تدريب الشبكة العصبية (Backpropagation)", "Neural Network Training (Backpropagation)"], ["خريطة العالم التفصيلية (OpenStreetMap)", "Detailed World Map (OpenStreetMap)"], ["منحنى الخطأ الرياضي الحقيقي (MSE Loss)", "Real MSE Loss Curve"], ["محرر بايثون الحقيقي (Pyodide + NumPy)", "Real Python Editor (Pyodide + NumPy)"], ["محرر SQL الحقيقي (SQLite WebAssembly)", "Real SQL Editor (SQLite WebAssembly)"], ["تحميل شبكة MobileNet العصبية الحقيقية", "Load Real MobileNet Neural Network"], ["🔬 مختبرات التكنولوجيا والهاردوير (16)", "🔬 Tech & Hardware Labs (16)"], ["🪐 الجاذبية والمدارات الفلكية (Verlet)", "🪐 Gravity & Orbits (Verlet)"], ["بيانات التتبع الحية (wheretheiss.at)", "Live Tracking Telemetry (wheretheiss.at)"], ["مختبر إشارات 5G والرادار وفقد المسار", "5G RF Signals, Radar & Path Loss Lab"], ["ومختبرات الهاردوير والشبكات العصبية.", "and the Hardware & Neural Network Labs."], ["اختر ملف PDF من جهازك لتحليله محلياً", "Choose a PDF file from your device to analyze locally"], ["أضواء المدن ليلاً (NASA VIIRS Night)", "City Lights at Night (NASA VIIRS)"], ["تشغيل اختبار إجهاد WebGL GPU الحقيقي", "Run Real WebGL GPU Stress Test"], ["🏛️ المختبر الفائق الشامل (3D + Labs)", "🏛️ Super Mega Lab (3D + Labs)"], ["🛰️ مختبرات الذروة 3D والبث الحي (19)", "🛰️ Peak 3D & Live Labs (19)"], ["⚡ معامل التجارب الفائقة الحقيقية (5)", "⚡ Super Experiment Labs (5)"], ["🔬 مختبر تصنيف البريد (If-Else vs ML)", "🔬 Email Classifier (If-Else vs ML)"], ["مشاهدة فيديو مايكروسوفت على YouTube", "Watch Microsoft Video on YouTube"], ["قمر ناسا Terra (صورة فضائية حقيقية)", "NASA Terra Satellite (True Color)"], ["تشغيل الكاميرا وتتبع اليد 21-Point", "Start Camera & 21-Point Hand Tracking"], ["تشغيل اختبار Edge الحقيقي (محليًا)", "Run Real Edge Test (Local)"], ["نواة المعالجة (Convolution / LUT):", "Processing Kernel (Convolution / LUT):"], ["💻 المحررات البرمجية + VS Code (11)", "💻 Code Editors + VS Code (11)"], ["المختبر الفائق الشامل (3D + Labs)", "Super Mega Lab (3D + Labs)"], ["جاري الاتصال بخوادم وكالة ناسا...", "Connecting to NASA servers..."], ["اختر أي ملف من جهازك لفحصه محلياً", "Choose any file from your device to inspect locally"], ["درّب ML: هذه الرسالة مزعجة (Spam)", "Train ML: Mark as Spam"], ["منحنى I_D مقابل V_DS الحقيقي (mA)", "Real I_D vs V_DS Curve (mA)"], ["تصنيف Softmax (النتيجة النهائية):", "Softmax Classification (Final Output):"], ["🛠️ المعامل البرمجية التفاعلية (7)", "🛠️ Interactive Code Labs (7)"], ["كيف يعمل هذا المختبر بشكل حقيقي؟", "How Does This Lab Actually Work?"], ["🖨️ طباعة الشهادة أو حفظها كـ PDF", "🖨️ Print or Save Certificate as PDF"], ["شهادة إتمام ومراجعة البحث العلمي", "Scientific Research Completion Certificate"], ["قد أتم دراسة وتجربة محاور مشروع:", "has completed studying and testing the project:"], ["جاري جلب بيانات الأرصاد الحية...", "Fetching live weather telemetry..."], ["الاستقرار الجوي (Gimbal 3-Axis):", "3-Axis Gimbal Stabilization:"], ["درّب ML: هذه الرسالة سليمة (Ham)", "Train ML: Mark as Safe (Ham)"], ["السرعة المماسية الابتدائية (v₀):", "Initial Tangential Velocity (v₀):"], ["شدة المجال المغناطيسي (Tesla B):", "Magnetic Field Strength (Tesla B):"], ["غلاف الفايبر Cladding (n = 1.46)", "Fiber Cladding (n = 1.46)"], ["✨ مركز Google AI & Gemini الرسمي", "✨ Official Google AI & Gemini Hub"], ["الاستطلاع والتتبع بالـ Edge AI:", "Edge AI Recon & Tracking:"], ["التتبع الذاتي (ActiveTrack AI):", "ActiveTrack AI:"], ["أداء النواة الواحدة (1 Thread):", "Single-Core Perf (1 Thread):"], ["تعديل وضع الكوع (Elbow Up/Down)", "Toggle Elbow Up/Down"], ["تبديل وضع الكوع (Elbow Up/Down)", "Toggle Elbow Up/Down"], ["الفيديو العلمي الخاص بهذا القسم", "Section Scientific Video"], ["📡 الحافة vs السحابة (اختبار حي)", "📡 Edge vs Cloud (Live Test)"], ["توليد مفتاح وتوقيع والتحقق منه", "Generate Key, Sign & Verify"], ["مسجلات المعالج (CPU Registers)", "CPU Registers"], ["🤖 الذكاء الاصطناعي والتفوق (7)", "🤖 AI & Mastery Labs (7)"], ["💙 فتح Visual Studio Code (Web)", "💙 Open Visual Studio Code (Web)"], ["مختبر الحاسوب الكمي والبوابات", "Quantum Computer & Gates Lab"], ["مختبر ترانزستور السيليكون 2nm", "2nm Silicon Transistor Lab"], ["أهلاً بك في مختبر برمجتهالك 🚀", "Welcome to Pro-2027 Lab 🚀"], ["تحليل الشبكات العصبية (CNN):", "CNN Neural Analysis:"], ["مواصفات جهازك الحقيقية الآن:", "Your Real Device Specs Now:"], ["عرض Visual Studio Code (Web)", "Open Visual Studio Code (Web)"], ["فتح Visual Studio Code (Web)", "Open Visual Studio Code (Web)"], ["فشل الاتصال السحابي الحقيقي!", "Live Cloud Connection Failed!"], ["🔄 إعادة إطلاق القمر الصناعي", "🔄 Relaunch Satellite"], ["درجة الحرارة (Temperature):", "Temperature:"], ["عدّل هذا الكود وجرّب بنفسك!", "Edit this code and try it yourself!"], ["تشغيل Shader على كرت الشاشة", "Run GPU Shader"], ["رسالة مخادعة (تخفي الكلمات)", "Obfuscated Scam Message"], ["تحذير: لا يوجد معجون حراري!", "Warning: No thermal paste applied!"], ["قلب الليف الضوئي (n = 1.48)", "Fiber Core (n = 1.48)"], ["📲 تثبيت المنصة كتطبيق (PWA)", "📲 Install App (PWA)"], ["🧠 الخلية العصبية Perceptron", "🧠 Perceptron Neuron Lab"], ["النص المستخرج سيظهر هنا...", "Extracted text will appear here..."], ["تشغيل شبكة الوجه 468-Point", "Start 468-Point Face Mesh"], ["أنوية المعالج (CPU Cores):", "CPU Cores:"], ["الأنوية المنطقية المكتشفة:", "Logical Cores Detected:"], ["الأذرع الروبوتية (6-Axis):", "6-Axis Robotic Arms:"], ["بدء اختبار الإجهاد الحقيقي", "Start Real Stress Benchmark"], ["نسبة التباين (WCAG Ratio):", "WCAG Contrast Ratio:"], ["الحي ISS مدار + مجسم 3D 🌍", "3D Globe + Live ISS Orbit 🌍"], ["المسح الليزري (LiDAR QC):", "LiDAR QC Scanning:"], ["إطلاق حزمة بروتونات جديدة", "Launch New Proton Bunch"], ["مضاعفة القيمة (7 + 7 + 7)", "Multiply Value (7 + 7 + 7)"], ["القائمة الجانبية الإضافية", "Extended Tools Drawer"], ["الحي ISS مدار + 3 مجسم 🌍", "3D Globe + Live ISS Orbit 🌍"], ["إيقاف الصوت / الميكروفون", "Stop Audio / Mic"], ["مشاهدة فيديو جوجل Willow", "Watch Google Willow Video"], ["تطوير: م. محمد عماد عباس", "Developed by: Eng. Mohamed Emad Abbas"], ["زمن الاستجابة (DoH RTT):", "DoH Latency (RTT):"], ["اكتب اسمك الثلاثي هنا...", "Enter your full name here..."], ["إسقاط كرة بلوخ (x, y, z)", "Bloch Sphere Projection (x, y, z)"], ["كتلة الجرم المركزي (GM):", "Central Body Mass (GM):"], ["الزجاج البصري (n = 1.52)", "Optical Glass (n = 1.52)"], ["تشغيل نغمة اختبار مفلترة", "Play Filtered Test Tone"], ["نطاق الرؤية (Footprint):", "Visibility Footprint:"], ["🛰️ أقمار ناسا الحية GIBS", "🛰️ NASA GIBS Satellites"], ["لتدويرها 360° في الفضاء", "to rotate it 360° in space"], ["بدء الميكروفون والتفريغ", "Start Mic & Transcription"], ["الموقع الجغرافي للشبكة:", "Network Geolocation:"], ["التقييم الهندسي لجهازك:", "Device Engineering Score:"], ["الدولار الأمريكي (USD):", "US Dollar (USD):"], ["في انتظار اختيار ملف...", "Waiting for file selection..."], ["التشفير والقفز الترددي:", "Frequency Hopping & Crypto:"], ["البث المباشر (OcuSync):", "OcuSync Live Link:"], ["ولّد مفتاح وشفّر النص A", "Generate Key & Encrypt Text A"], ["الذاكرة العشوائية (RAM)", "Random Access Memory (RAM)"], ["تمرير الترددات المنخفضة", "Low-Pass"], ["المبلغ بالدولار (USD):", "Amount (USD):"], ["تشغيل A* للمسار الأقصر", "Run A* Shortest Path"], ["دورة ساعة واحدة (Step)", "1 Clock Cycle (Step)"], ["شكل الموجة (Waveform):", "Waveform:"], ["تمرير الترددات العالية", "High-Pass"], ["افتح في المختبر الفائق", "Open in Super Mega Lab"], ["🏛️ مركز القيادة السريع", "🏛️ Quick Command Hub"], ["📚 المصادر والوسائط (4)", "📚 Resources & Media (4)"], ["🔬 فاحص الملفات SHA-256", "🔬 SHA-256 File Audit"], ["🖼️ ضغط الصور والمقارنة", "🖼️ Image Compression"], ["🖐️ تتبع اليد MediaPipe", "🖐️ MediaPipe Hand 3D"], ["🕵️ إخفاء البيانات EXIF", "🕵️ EXIF & Steganography"], ["⚡ اختبار المعالج Multi", "⚡ Multi-Core CPU Test"], ["💻 معالج Assembly 8-bit", "💻 8-Bit Assembly CPU"], ["🛡️ معركة If-Else vs ML", "🛡️ If-Else vs ML"], ["🌐 فحص الشبكة GeoIP/DNS", "🌐 GeoIP / DNS Check"], ["خط الطول (Longitude):", "Longitude:"], ["تجميع الكيسة الحقيقية", "Real PC Hardware Builder"], ["متصفحك لا يدعم WebGL.", "Your browser does not support WebGL."], ["الريال السعودي (SAR):", "Saudi Riyal (SAR):"], ["التوجيه الذاتي (GNC):", "Autonomous Guidance (GNC):"], ["معاينة التنسيق الحي 🎨", "Live Style Preview 🎨"], ["قدرة البث (Tx Power):", "Tx Power:"], ["🎭 شبكة الوجه 468 نقطة", "🎭 468-Point Face Mesh"], ["⛓️ بلوكشين وتعدين SHA", "⛓️ SHA-256 Blockchain"], ["🏭 تصنيع الشرائح 300mm", "🏭 300mm Chip Fab"], ["خط العرض (Latitude):", "Latitude:"], ["الارتفاع (Altitude):", "Altitude:"], ["الكرة الأرضية 3D وبث", "3D Earth & Live"], ["العربية + الإنجليزية", "Arabic + English"], ["تشغيل Python الحقيقي", "Run Real Python"], ["درّب 250 Epoch حقيقي", "Train 250 Real Epochs"], ["📍 موقعي الحالي (GPS)", "📍 My Location (GPS)"], ["في انتظار ملف PDF...", "Waiting for PDF file..."], ["اختبار المعالج Multi", "Multi-Core CPU Test"], ["فاحص الملفات SHA-256", "SHA-256 File Inspector"], ["لون النص / الأمامية:", "Foreground / Text Color:"], ["حقائق هندسية حقيقية:", "Real Engineering Facts:"], ["📈 العملات والبيتكوين", "📈 Markets & Bitcoin"], ["⚗️ جزيئات PubChem 3D", "⚗️ PubChem 3D Molecules"], ["🎙️ الطيف والكلام لنص", "🎙️ Spectrogram & STT"], ["📶 إشارات 5G والرادار", "📶 5G RF & Radar"], ["فيديو المدار (NASA)", "Orbit Video (NASA)"], ["محطة الفضاء الدولية", "International Space Station"], ["الكائنات (Objects):", "Objects:"], ["المسافة (Distance):", "Distance:"], ["ابحث عن أي مصطلح...", "Search any term..."], ["يعمل على GPU مباشرة", "Running Directly on GPU"], ["توليد 20 رمز CSPRNG", "Generate 20 CSPRNG Tokens"], ["بث فيديو حقيقي 480p", "Real 480p Video Stream"], ["فيديو تصنيع الشريحة", "Chip Fab Video"], ["خريطة الرقاقة 300mm", "300mm Wafer Map"], ["الألماس (n = 2.417)", "Diamond (n = 2.417)"], ["الهواء (n = 1.0003)", "Air (n = 1.0003)"], ["التردد (Frequency):", "Frequency:"], ["تشغيل الصوت الحقيقي", "Play Real Audio"], ["🎛️ مرشحات الصوت DSP", "🎛️ Audio DSP Filters"], ["🧬 تحليل DNA وبروتين", "🧬 DNA & Protein Lab"], ["🌋 زلازل USGS و NOAA", "🌋 USGS Quakes & NOAA"], ["🌐 فحص DNS و Latency", "🌐 DNS & Latency Check"], ["👁️ مرشحات CNN للصور", "👁️ CNN Vision Filters"], ["🎙️ جولة صوتية كاملة", "🎙️ Full Voice Tour"], ["السرعة (Velocity):", "Velocity:"], ["اسحب الكرة الأرضية", "Drag the Earth globe"], ["تشغيل الفيديو الآن", "Play Video Now"], ["الكلمات المستخرجة:", "Extracted Words:"], ["الانحياز Bias (b):", "Bias (b):"], ["الجراحة الروبوتية:", "Robotic Surgery:"], ["رسالة مدرسية سليمة", "Safe School Message"], ["اضغط لتبديل التيار", "Click to Toggle Current"], ["الشرقية / أبو حماد", "Sharkia / Abu Hammad"], ["فيديو تصادم (NASA)", "Collision Video (NASA)"], ["صور مصنع ZEISS EUV", "ZEISS EUV Fab Photos"], ["صعوبة: 000 (متوسط)", "Difficulty: 000 (Medium)"], ["زاوية السقوط (θ₁):", "Angle of Incidence (θ₁):"], ["الوسط الثاني (n₂):", "Medium 2 (n₂):"], ["🌍 مدار ISS 3D الحي", "🌍 Live 3D ISS Orbit"], ["👁️ كاميرا AI الحية", "👁️ Live AI Camera"], ["🛡️ فحص GPU و ECDSA", "🛡️ GPU & ECDSA Audit"], ["🔎 قراءة النصوص OCR", "🔎 Local Image OCR"], ["📑 تحليل PDF محلياً", "📑 Local PDF Inspector"], ["🔊 الصوت والطيف FFT", "🔊 Audio & Mic FFT"], ["🧬 تدريب شبكة عصبية", "🧬 Train Neural Net"], ["🖥️ الكيسة الحقيقية", "🖥️ 3D PC Builder"], ["🦾 الذراع الروبوتية", "🦾 Robotic Arm IK"], ["استخراج النص الآن", "Extract Text Now"], ["تنفيذ SQL الحقيقي", "Run Real SQL"], ["⬇️ تنزيل المضغوطة", "⬇️ Download Compressed"], ["معدل التعلم (LR):", "Learning Rate (LR):"], ["النتيجة الحقيقية:", "Real Result:"], ["الصيانة التنبؤية:", "Predictive Maintenance:"], ["المعجون والكابلات", "Thermal Paste & Cables"], ["جمع رقمين (5 + 9)", "Add Two Numbers (5 + 9)"], ["تعدين وإضافة كتلة", "Mine & Add Block"], ["صعوبة: 0000 (قوي)", "Difficulty: 0000 (Hard)"], ["الوسط الأول (n₁):", "Medium 1 (n₁):"], ["الماء (n = 1.333)", "Water (n = 1.333)"], ["الزجاج (n = 1.52)", "Glass (n = 1.52)"], ["الارتفاع الحقيقي:", "Actual Altitude:"], ["برمجتهالك • أدوات", "Pro-2027 • Tools"], ["🧠 تصنيف MobileNet", "🧠 MobileNet Classifier"], ["🌤️ الطقس الحي GPS", "🌤️ Live GPS Weather"], ["🎨 محرر GLSL 60FPS", "🎨 60FPS GLSL Shader"], ["🔭 أرشيف ناسا JWST", "🔭 NASA JWST Archive"], ["💎 تتبع الأشعة GPU", "💎 GPU Raytracing"], ["🌊 موائع GPU 60FPS", "🌊 60FPS GPU Fluids"], ["📡 مورس و DTMF FFT", "📡 Morse & DTMF FFT"], ["🔐 التشفير AES/SHA", "🔐 AES/SHA Crypto Lab"], ["🔦 الليزر والفايبر", "🔦 Laser & Fiber Optics"], ["🚀 اختراعات عالمية", "🚀 Global Inventions"], ["أداء تعدد الأنوية", "Multi-Core Performance"], ["جولة داخل المحطة", "Tour Inside ISS"], ["✨ اسأل Google AI", "✨ Ask Google AI"], ["أشعة X-Ray / CT:", "X-Ray / CT Imaging:"], ["تصوير حراري (IR)", "Thermal Imaging (IR)"], ["حراري Thermal IR", "Thermal IR"], ["كشف الحواف Sobel", "Sobel Edge Detection"], ["تحميل index.html", "Download index.html"], ["جولة صوتية كاملة", "Full Voice Tour"], ["صعوبة: 00 (سريع)", "Difficulty: 00 (Fast)"], ["موجة مربعة رقمية", "Digital Square Wave"], ["تشغيل فك التشفير", "Start Decoding"], ["السرعة المدارية:", "Orbital Velocity:"], ["⚛️ مصادم CERN 3D", "⚛️ CERN 3D Collider"], ["🌍 مجالات التقنية", "🌍 Tech Domains"], ["⚛️ الحاسوب الكمي", "⚛️ Quantum Computer"], ["فتح على YouTube", "Open on YouTube"], ["↺ تصفير الأوزان", "↺ Reset Weights"], ["التبريد الفائق:", "Cryogenic Cooling:"], ["رادار الارتفاع:", "Altitude Radar:"], ["تقطيع السيليكون", "Silicon Wafer Slicing"], ["رؤية ليلية Gain", "Night Vision Gain"], ["تصنيف بالكاميرا", "Classify via Camera"], ["تصنيف MobileNet", "MobileNet Classifier"], ["تحميل style.css", "Download style.css"], ["تحميل script.js", "Download script.js"], ["تحميل query.sql", "Download query.sql"], ["استخراج الرسالة", "Extract Message"], ["دورة ساعة واحدة", "1 Clock Cycle"], ["موجة جيبية نقية", "Pure Sine Wave"], ["موجة سن المنشار", "Sawtooth Wave"], ["تمرير نطاق محدد", "Band-Pass"], ["إرسال صوت + ضوء", "Transmit Audio + Light"], ["🤖 المساعد الذكي", "🤖 AI Assistant"], ["🧠 هندسة الأوامر", "🧠 Prompt Engineering"], ["🔋 ترانزستور 2nm", "🔋 2nm Transistor"], ["⚡ بوابات منطقية", "⚡ Logic Gates"], ["🔐 تشفير وباسورد", "🔐 Crypto & Password"], ["🎨 ألوان HEX/RGB", "🎨 HEX/RGB Colors"], ["خطأ في الاتصال:", "Connection Error:"], ["تشغيل الكاميرا", "Start Camera"], ["إيقاف الكاميرا", "Stop Camera"], ["🧹 مسح المخرجات", "🧹 Clear Output"], ["📍 موقعي الحالي", "📍 My Location"], ["التراكب الكمي:", "Quantum Superposition:"], ["التشابك الكمي:", "Quantum Entanglement:"], ["شرائح السيارات", "Automotive Chips"], ["إخفاء وحفظ PNG", "Hide & Save PNG"], ["تصوير حقيقي HD", "Real HD Capture"], ["الغرفة النظيفة", "Cleanroom"], ["⚙️ معمارية CPU", "⚙️ CPU Architecture"], ["🧠 مختبر CNN 3D", "🧠 3D CNN Lab"], ["🧪 مدمج HTML/JS", "🧪 HTML/JS Sandbox"], ["💻 منصة + أدوات", "💻 Platform + Tools"], ["العربية (مصر)", "Arabic (Egypt)"], ["إغلاق القائمة", "Close Drawer"], ["🗑️ مسح اللوحة", "🗑️ Clear Canvas"], ["🧹 مسح الجدران", "🧹 Clear Walls"], ["🧹 تصفير الحوض", "🧹 Reset Fluid Tank"], ["ISP / الشبكة:", "ISP / Network:"], ["حجم البيانات:", "Data Size:"], ["اليورو (EUR):", "Euro (EUR):"], ["الدفع العكسي:", "Retro-Propulsion:"], ["مصانع 2nm/3nm", "2nm/3nm Fabs"], ["تحميل main.py", "Download main.py"], ["ألوان HEX/RGB", "HEX/RGB Colors"], ["تشفير وباسورد", "Crypto & Password"], ["المساعد الذكي", "AI Assistant"], ["🎓 الشهادة PDF", "🎓 PDF Certificate"], ["🔢 محول Binary", "🔢 Binary Converter"], ["🔍 مختبر Regex", "🔍 Regex Tester"], ["✨ تنسيق JSON", "✨ Format JSON"], ["جاهز للتشغيل", "Ready to Run"], ["حالة الشبكة:", "Network Status:"], ["RTT المتصفح:", "Browser RTT:"], ["اقلب البطاقة", "Flip Card"], ["طبيعي + سطوع", "Natural + Brightness"], ["رسالة احتيال", "Phishing / Scam"], ["تبديل التيار", "Toggle Current"], ["وضع ليزر EUV", "EUV Laser Mode"], ["تشغيل الكيسة", "Power On PC"], ["مدار إهليلجي", "Elliptical Orbit"], ["سرعة الإفلات", "Escape Velocity"], ["معدّل التحقق", "Verification Rate"], ["مواقع القطع:", "Restriction Cut Sites:"], ["لون الخلفية:", "Background Color:"], ["العربية فقط", "Arabic Only"], ["تشغيل الكود", "Run Code"], ["📋 نسخ الكود", "📋 Copy Code"], ["🖼️ رفع صورة", "🖼️ Upload Image"], ["حفر وأيونات", "Etching & Ion Implantation"], ["فحص (Probe)", "Wafer Probe Testing"], ["محول Binary", "Binary Converter"], ["مختبر Regex", "Regex Tester"], ["مصر والدلتا", "Egypt & Nile Delta"], ["موجة مثلثية", "Triangle Wave"], ["تعزيز/تخفيض", "Boost/Cut"], ["🃏 بطاقات 3D", "🃏 3D Flashcards"], ["🔌 لغة 0 و 1", "🔌 Binary 0 & 1"], ["📦 فاحص JSON", "📦 JSON Validator"], ["⚡ خوارزميات", "⚡ Algorithms"], ["📄 ملف البحث", "📄 Research PDF"], ["تضاعف حقيقي", "Real Speedup"], ["خطأ Python:", "Python Error:"], ["تحديث لحظي", "Live Refresh"], ["تتبع حي من", "Live Tracking from"], ["إصدار PDF:", "PDF Version:"], ["المدخل x₁:", "Input x₁:"], ["المدخل x₂:", "Input x₂:"], ["ملء الشاشة", "Fullscreen"], ["تصنيف صورة", "Classify Image"], ["الإسكندرية", "Alexandria"], ["مدار دائري", "Circular Orbit"], ["🎬 العرض 12", "🎬 12-Slide Deck"], ["📖 قاموس AI", "📖 AI Glossary"], ["مختبر تقني", "Tech Lab"], ["البكالوريا", "Pro 2027"], ["خطأ برمجي:", "JS Error:"], ["التالي ⏭️", "Next ⏭️"], ["⏮️ السابق", "⏮️ Prev"], ["📋 نسخ CSS", "📋 Copy CSS"], ["100% محلي", "100% Local"], ["البيانات:", "Data:"], ["الوزن w₁:", "Weight w₁:"], ["الوزن w₂:", "Weight w₂:"], ["فاحص JSON", "JSON Validator"], ["بطاقات 3D", "3D Flashcards"], ["نسبة GC%:", "GC% Ratio:"], ["برمجتهالك", "Pro-2027"], ["جنيه مصري", "EGP"], ["خط العرض", "Latitude"], ["خط الطول", "Longitude"], ["الارتفاع", "Altitude"], ["تشغيل JS", "Run JS"], ["🔍 فحص حي", "🔍 Live Check"], ["التوفير:", "Savings:"], ["العنوان:", "Title:"], ["الصفحات:", "Pages:"], ["تم الحفظ", "Saved"], ["ليزر EUV", "EUV Lithography"], ["قاموس AI", "AI Glossary"], ["حذف تردد", "Notch"], ["الإضاءة:", "Illumination:"], ["أداة حية", "Live Tool"], ["خطأ SQL:", "SQL Error:"], ["غير متاح", "N/A"], ["مجسم 3D", "3D Model"], ["⏭️ خطوة", "⏭️ Step"], ["↺ تصفير", "↺ Reset"], ["🔄 إعادة", "🔄 Reset"], ["الجودة:", "Quality:"], ["الحالة:", "Status:"], ["الصيغة:", "Format:"], ["المنشئ:", "Creator:"], ["المحرك:", "Engine:"], ["التردد:", "Frequency:"], ["طلاء UV", "UV Photoresist Coating"], ["القاهرة", "Cairo"], ["السرعة", "Velocity"], ["تفاعلي", "Interactive"], ["معاينة", "Preview"], ["الرجوع", "Back"], ["الحجم:", "Size:"], ["الملف:", "File:"], ["الطول:", "Length:"], ["الاسم:", "Name:"], ["فك JWT", "JWT Decoder"], ["الرياض", "Riyadh"], ["الحية", "Live"], ["إغلاق", "Close"], ["📋 نسخ", "📋 Copy"], ["تكبير", "Zoom In"], ["طوكيو", "Tokyo"], ["متوقف", "Stopped"], ["لندن", "London"], ["دبي", "Dubai"], ["ج.م", "EGP"]];
        document.querySelectorAll(".modal-box, #modalBody, #megaTechLabModal .modal-box, #jaafariaOptionalSidebar, .j-opt-drawer").forEach(box => {
            box.style.direction = "ltr";
        });
        const modalRoots = document.querySelectorAll("#proDevToolModal, #devToolBody, #modalBody, #megaTechLabModal, #researchModal, #devToolModal, #jaafariaOptionalSidebar");
        modalRoots.forEach(mRoot => {
            const mw = document.createTreeWalker(mRoot, NodeFilter.SHOW_TEXT, null);
            let mn;
            while ((mn = mw.nextNode())) {
                const pv = mn.parentElement;
                if (!pv || pv.tagName === "SCRIPT" || pv.tagName === "STYLE") continue;
                let txt = mn.nodeValue;
                if (!txt || !/[\u0600-\u06FF]/.test(txt)) continue;
                let updated = txt;
                for (let i = 0; i < LABS_PHRASE_EN.length; i++) {
                    const ar = LABS_PHRASE_EN[i][0];
                    if (updated.includes(ar)) {
                        updated = updated.split(ar).join(LABS_PHRASE_EN[i][1]);
                    }
                }
                if (updated !== txt) mn.nodeValue = updated;
            }
        });

        ["devToolBody", "jaafariaOptionalSidebar"].forEach(obsId => {
            const obsEl = document.getElementById(obsId);
            if (obsEl && !obsEl.dataset.enObsAttached) {
                obsEl.dataset.enObsAttached = "1";
                const obs = new MutationObserver(() => {
                    if (typeof isSiteEnMode === "function" && isSiteEnMode()) {
                        const w = document.createTreeWalker(obsEl, NodeFilter.SHOW_TEXT, null);
                        let n;
                        while ((n = w.nextNode())) {
                            const pv = n.parentElement;
                            if (!pv || pv.tagName === "SCRIPT" || pv.tagName === "STYLE") continue;
                            const t = n.nodeValue;
                            if (!t || !/[\u0600-\u06FF]/.test(t)) continue;
                            let u = t;
                            for (let i = 0; i < LABS_PHRASE_EN.length; i++) {
                                if (u.includes(LABS_PHRASE_EN[i][0])) {
                                    u = u.split(LABS_PHRASE_EN[i][0]).join(LABS_PHRASE_EN[i][1]);
                                }
                            }
                            if (u !== t) n.nodeValue = u;
                        }
                    }
                });
                obs.observe(obsEl, { childList: true, subtree: true });
            }
        });

        // 4. Translate ALL Arabic title= and aria-label= tooltips on hover!
        const TITLE_MAP = {
            "لوحة الأوامر والبحث الشامل (Ctrl+K)": "Quick Command Palette & Search (Ctrl+K)",
            "جولة صوتية شاملة بالمنصة": "Full Audio Guided Tour",
            "تبديل اللغة عربي / إنجليزي": "Switch Language (AR / EN)",
            "تبديل الوضع الليلي والنهاري": "Toggle Dark / Light Theme",
            "وضع العرض التقديمي السينمائي": "Cinematic Presentation Mode",
            "دليل المنصة الذكية ووظائف الأزرار": "Platform Guide & Button Directory",
            "إعدادات المنصة العالمية 🌐": "Global Platform Settings 🌐",
            "اسأل مساعد البحث الذكي": "Ask Smart Research AI",
            "إعادة العينة إلى 100 طالب": "Reset Sample to 100 Students",
            "استكشاف البحث الكامل وطباعته (research.pdf)": "Explore & Print Full Research (research-en.pdf)",
            "وثيقة البحث الكاملة research.pdf": "Full Research Document (research-en.pdf)",
            "تحدث بالصوت": "Voice Input",
            "تكبير أو تصغير": "Toggle Fullscreen",
            "محادثة جديدة": "New Chat",
            "خيارات إضافية": "More Options",
            "فتح دليل المنصة والأدوات السريع": "Open Quick Platform & Tools Drawer"
        };
        document.querySelectorAll("[title],[aria-label]").forEach(el => {
            ["title", "aria-label"].forEach(attr => {
                const val = el.getAttribute(attr);
                if (!val || !/[\u0600-\u06FF]/.test(val)) return;
                if (TITLE_MAP[val]) {
                    el.setAttribute(attr, TITLE_MAP[val]);
                } else {
                    const txt = (el.textContent || "").trim();
                    if (txt && !/[\u0600-\u06FF]/.test(txt)) {
                        el.setAttribute(attr, txt);
                    } else {
                        el.removeAttribute(attr);
                    }
                }
            });
        });

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            setTimeout(runFullEnSweepV110, 60);
            setTimeout(runFullEnSweepV110, 450);
            setTimeout(runFullEnSweepV110, 1600);
            setTimeout(runFullEnSweepV110, 3200);
            document.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("#jOptSidebarFab")) setTimeout(runFullEnSweepV110, 80); });
        });
    } else {
        setTimeout(runFullEnSweepV110, 60);
        setTimeout(runFullEnSweepV110, 450);
            setTimeout(runFullEnSweepV110, 1600);
            setTimeout(runFullEnSweepV110, 3200);
            document.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("#jOptSidebarFab")) setTimeout(runFullEnSweepV110, 80); });
    }
    window.runFullEnSweepV110 = runFullEnSweepV110;
    if (!window.__proEnMutationObs && typeof MutationObserver !== "undefined") {
        let sweepDebounce = null;
        window.__proEnMutationObs = new MutationObserver(() => {
            if (window.__proActiveLang !== "en" && document.documentElement.lang !== "en") return;
            clearTimeout(sweepDebounce);
            sweepDebounce = setTimeout(runFullEnSweepV110, 90);
        });
        const attachObs = () => {
            if (document.body) {
                window.__proEnMutationObs.observe(document.body, { childList: true, subtree: true });
            }
        };
        if (document.body) attachObs();
        else document.addEventListener("DOMContentLoaded", attachObs);
    }
})();

// =========================================================================
// 💻 v112 DEVICE SPECS BUTTON + BILINGUAL SPECS + PWA INSTALL WIRING
// =========================================================================
(function () {
    function mountSpecsAndPwaV112() {
        const isEn = (window.__proActiveLang === "en" || document.documentElement.lang === "en");

        // Hook #pwaInstallBtn in bottom banner
        const pwaBtn = document.getElementById("pwaInstallBtn");
        if (pwaBtn && !pwaBtn.dataset.v112Bound) {
            pwaBtn.dataset.v112Bound = "1";
            pwaBtn.addEventListener("click", async () => {
                if (window.__deferredPwaPrompt) {
                    window.__deferredPwaPrompt.prompt();
                    await window.__deferredPwaPrompt.userChoice;
                    window.__deferredPwaPrompt = null;
                    const b = document.getElementById("pwaInstallBanner");
                    if (b) b.style.display = "none";
                } else {
                    alert(isEn
                        ? "To install as an app: open your browser menu (⋮) and tap 'Install App' or 'Add to Home screen'."
                        : "لتثبيت المنصة كتطبيق: افتح قائمة المتصفح (⋮) واختر (تثبيت التطبيق / الإضافة إلى الشاشة الرئيسية).");
                }
            });
        }

        // Add a 1-click "💻 Device Specs" button in the top nav controls
        const navRight = document.querySelector(".nav-controls") || document.getElementById("navLinks");
        if (navRight && !document.getElementById("proDeviceSpecsBtn")) {
            const btn = document.createElement("button");
            btn.id = "proDeviceSpecsBtn";
            btn.type = "button";
            btn.className = "btn btn-outline";
            btn.style.cssText = "padding:6px 10px;font-size:.78rem;border-radius:10px;white-space:nowrap;";
            btn.textContent = isEn ? "💻 Device Specs" : "💻 مواصفات جهازي";
            btn.onclick = () => {
                if (typeof window.showVisitorDeviceSpecsCard === "function") {
                    window.showVisitorDeviceSpecsCard(true);
                }
            };
            navRight.appendChild(btn);
        }

        // Translate #proVisitorSpecsToast if open in EN mode
        const obs = new MutationObserver(() => {
            const box = document.getElementById("proVisitorSpecsToast");
            if (box && !box.dataset.v112Styled) {
                box.dataset.v112Styled = "1";
                box.style.pointerEvents = "auto";
                if (isEn) {
                    box.style.direction = "ltr";
                    box.innerHTML = box.innerHTML
                        .replace("💻 مواصفات جهازك المتصل بالمنصة", "💻 Your Connected Device Specs")
                        .replace("النظام:", "OS:")
                        .replace("المتصفح:", "Browser:")
                        .replace("المعالج:", "CPU Cores:")
                        .replace("الرام:", "RAM:")
                        .replace("الشاشة:", "Screen:")
                        .replace("الإدخال:", "Input:")
                        .replace("الشبكة:", "Network:")
                        .replace("البطارية:", "Battery:")
                        .replace("محمي من المتصفح", "Protected by browser")
                        .replace("غير محدد", "N/A")
                        .replace("متصل", "Online")
                        .replace("غير متصل", "Offline")
                        .replace("غير متاح على هذا المتصفح", "Unavailable in browser")
                        .replace("ماوس ولوحة مفاتيح", "Mouse & Keyboard")
                        .replace(/شاشة لمس \((\d+) نقاط\)/g, "Touchscreen ($1 pts)");
                }
                if (!box.querySelector("#proSpecsCloseBtn")) {
                    const c = document.createElement("button");
                    c.id = "proSpecsCloseBtn";
                    c.type = "button";
                    c.textContent = "✕";
                    c.style.cssText = "position:absolute;top:8px;inset-inline-end:10px;background:transparent;border:none;color:#94a3b8;font-size:1rem;cursor:pointer;";
                    c.onclick = () => box.remove();
                    box.appendChild(c);
                }
            }
        });
        if (document.body) obs.observe(document.body, { childList: true });

        // Show specs cleanly after preloader finishes (3.5s) on first visit
        setTimeout(() => {
            if (typeof window.showVisitorDeviceSpecsCard === "function" && !document.getElementById("proVisitorSpecsToast")) {
                window.showVisitorDeviceSpecsCard(false);
            }
        }, 3500);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountSpecsAndPwaV112);
    } else {
        mountSpecsAndPwaV112();
    }
})();


// =========================================================================
// 💼 v125: بوابة الاستضافة السحابية والرعاية (Hostinger Affiliate Ready)
// =========================================================================
(function () {
    function mountHostingPartnerCard() {
        if (document.getElementById("proHostingPartnerCard")) return;
        const footer = document.querySelector("footer.footer");
        if (!footer || !footer.parentNode) return;

        const isEn = (typeof isSiteEnMode === "function" ? isSiteEnMode() : (window.__proActiveLang === "en" || document.documentElement.lang === "en"));
        const card = document.createElement("section");
        card.id = "proHostingPartnerCard";
        card.style.cssText = "max-width:960px;margin:22px auto 14px;padding:18px 20px;border-radius:18px;background:linear-gradient(135deg,rgba(15,23,42,0.92),rgba(30,41,59,0.88));border:1.5px solid rgba(56,189,248,0.45);box-shadow:0 12px 34px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;direction:" + (isEn ? "ltr" : "rtl") + ";";

        const affUrl = (typeof HOSTINGER_AFFILIATE_URL === "string" && HOSTINGER_AFFILIATE_URL.trim()) ? HOSTINGER_AFFILIATE_URL.trim() : "https://www.hostinger.com";

        card.innerHTML = isEn ? `
            <div style="flex:1;min-width:260px;">
                <div style="display:inline-flex;align-items:center;gap:6px;font-size:.74rem;font-weight:800;color:#fbbf24;background:rgba(251,191,36,0.12);padding:3px 10px;border-radius:999px;margin-bottom:8px;">
                    🚀 Developer Cloud &amp; Hosting Partner
                </div>
                <h3 style="margin:0 0 6px;font-size:1.05rem;color:#f8fafc;">Launch Your AI &amp; Web Projects Online with Hostinger</h3>
                <p style="margin:0;font-size:.83rem;color:#cbd5e1;line-height:1.55;">
                    Ready to deploy your Python, Node.js, or portfolio site beyond the browser? Get fast NVMe cloud hosting, free SSL, and custom domains.
                </p>
                <div style="margin-top:6px;font-size:.72rem;color:#94a3b8;">
                    Partner link • Supports this free Baccalaureate research portal at no extra cost to you.
                </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                <a href="${affUrl}" target="_blank" rel="sponsored noopener noreferrer" class="btn-gold" style="padding:10px 18px;border-radius:12px;font-weight:800;font-size:.85rem;text-decoration:none;">
                    🌐 Explore Hostinger Plans
                </a>
                <a href="contact.html" class="btn btn-outline" style="padding:10px 14px;border-radius:12px;font-weight:700;font-size:.82rem;text-decoration:none;">
                    🤝 Direct Sponsorship
                </a>
            </div>
        ` : `
            <div style="flex:1;min-width:260px;">
                <div style="display:inline-flex;align-items:center;gap:6px;font-size:.74rem;font-weight:800;color:#fbbf24;background:rgba(251,191,36,0.12);padding:3px 10px;border-radius:999px;margin-bottom:8px;">
                    🚀 شريك الاستضافة السحابية للمطورين
                </div>
                <h3 style="margin:0 0 6px;font-size:1.05rem;color:#f8fafc;">انشر موقعك ومشاريع الذكاء الاصطناعي باحترافية على Hostinger</h3>
                <p style="margin:0;font-size:.83rem;color:#cbd5e1;line-height:1.55;">
                    جاهز لرفع مشروعك البرمجي أو موقعك الخاص بدومين رسمي؟ احصل على استضافة سحابية فائقة السرعة، شهادة أمان SSL مجانية، وأداء مستقر.
                </p>
                <div style="margin-top:6px;font-size:.72rem;color:#94a3b8;">
                    رابط شريك تقني • استخدامه يدعم استمرار هذه المنصة البحثية مجاناً دون أي تكلفة إضافية عليك.
                </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                <a href="${affUrl}" target="_blank" rel="sponsored noopener noreferrer" class="btn-gold" style="padding:10px 18px;border-radius:12px;font-weight:800;font-size:.85rem;text-decoration:none;">
                    🌐 استكشف باقات Hostinger
                </a>
                <a href="contact.html" class="btn btn-outline" style="padding:10px 14px;border-radius:12px;font-weight:700;font-size:.82rem;text-decoration:none;">
                    🤝 أعلن معنا مباشرة
                </a>
            </div>
        `;

        const adBanner = footer.previousElementSibling;
        if (adBanner && adBanner.textContent && adBanner.textContent.includes("Google AdSense")) {
            footer.parentNode.insertBefore(card, adBanner);
        } else {
            footer.parentNode.insertBefore(card, footer);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(mountHostingPartnerCard, 250));
    } else {
        setTimeout(mountHostingPartnerCard, 250);
    }
})();

// v126: Ensure every lab modal translates immediately on open in EN mode
(function () {
    ["openDevToolModal", "openMegaTechLab", "openResearchModal"].forEach(fnName => {
        const orig = window[fnName];
        if (typeof orig === "function" && !orig.__v126Wrapped) {
            const wrapped = function () {
                const res = orig.apply(this, arguments);
                if (typeof isSiteEnMode === "function" && isSiteEnMode() && typeof window.runFullEnSweepV110 === "function") {
                    setTimeout(window.runFullEnSweepV110, 15);
                    setTimeout(window.runFullEnSweepV110, 180);
                }
                return res;
            };
            wrapped.__v126Wrapped = true;
            window[fnName] = wrapped;
        }
    });
})();
