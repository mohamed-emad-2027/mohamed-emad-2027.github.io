// =========================================================================
// 🚀 محرك الذكاء الاصطناعي العالمي الفائق - منصة أبحاث البكالوريا 2027
// المشروع الثالث: التسلسل الهيكلي لتقنيات الذكاء الاصطناعي (AI, ML, DL, GenAI) | تطوير: المبرمج محمد عماد عباس
// =========================================================================
const API_PANEL_PASSCODE = "Mohmmed@2030#.";
const AI_PROXY_URL = ""; // ضع رابط Cloudflare Worker هنا لتشغيل OpenAI بأمان بدون كشف المفتاح
const USER_OPENAI_KEY_STORAGE = "custom_openai_key_2027";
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
const streamData = {
    all: { m1: '40%', l1: 'حل الواجبات والتمارين', m2: '35%', l2: 'شرح الدروس والمفاهيم', m3: '25%', l3: 'التلخيص (15%) والترجمة (10%)' },
    science: { m1: '68%', l1: 'البرمجة والمعالجة الرياضية والفيزياء', m2: '68%', l2: 'يرون الخطر في الأخطاء المنطقية والهلوسة', m3: '22%', l3: 'يلاحظون صعوبة تتبع الخطوات في النماذج العميقة' },
    arts: { m1: '72%', l1: 'تلخيص النصوص التاريخية والفلسفية والترجمة', m2: '72%', l2: 'يرون القيد في غياب الحس الإبداعي والسياق', m3: '100%', l3: 'التركيز على البلاغة والتعبير والتناسق المعنوي' }
};

function switchStream(type, btn) {
    document.querySelectorAll('.stream-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const d = streamData[type];
    if (!d) return;
    document.getElementById('sMetric1').textContent = d.m1;
    document.getElementById('sLabel1').textContent = d.l1;
    document.getElementById('sMetric2').textContent = d.m2;
    document.getElementById('sLabel2').textContent = d.l2;
    document.getElementById('sMetric3').textContent = d.m3;
    document.getElementById('sLabel3').textContent = d.l3;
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
    const badge = document.getElementById('liveSampleBadge');
    if (badge) badge.textContent = 'عينة ' + surveyState.total + ' طالب';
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

    const canvas1 = document.getElementById('usageChart');
    const canvas2 = document.getElementById('reviewChart');
    if (!canvas1 || !canvas2) return;

    usageChart = new Chart(canvas1.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['حل الواجبات مباشرة', 'شرح الدروس الصعبة', 'تلخيص النصوص', 'الترجمة وتعلم اللغات'],
            datasets: [{
                data: surveyState.purposeCounts,
                backgroundColor: ['#0f2942', '#0284c7', '#d4af37', '#10b981'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Cairo' } } } }
        }
    });

    reviewChart = new Chart(canvas2.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['تدقيق كامل (25%)', 'مراجعة أحياناً (45%)', 'نقل مباشر بدون تدقيق (30%)'],
            datasets: [{
                label: 'عدد الطلاب',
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
                x: { ticks: { color: textColor, font: { family: 'Cairo' } } }
            },
            plugins: { legend: { display: false } }
        }
    });

    const canvas3 = document.getElementById('radarChart');
    if (canvas3) {
        radarChart = new Chart(canvas3.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['التعامل مع الأنماط المعقدة', 'الاعتماد على البيانات', 'مرونة التحديث', 'قابلية التفسير'],
                datasets: [
                    {
                        label: 'البرمجة التقليدية',
                        data: [30, 15, 25, 95],
                        borderColor: '#d4af37',
                        backgroundColor: 'rgba(212, 175, 55, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: 'التعلم الآلي (ML)',
                        data: [75, 75, 70, 65],
                        borderColor: '#0284c7',
                        backgroundColor: 'rgba(2, 132, 199, 0.18)',
                        borderWidth: 2
                    },
                    {
                        label: 'التعلم العميق (DL)',
                        data: [92, 95, 80, 30],
                        borderColor: '#38e8ff',
                        backgroundColor: 'rgba(56, 232, 255, 0.16)',
                        borderWidth: 2
                    },
                    {
                        label: 'التوليدي (GenAI)',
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
                    legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Cairo' } } }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: { display: false },
                        pointLabels: { color: textColor, font: { family: 'Cairo', size: 12, weight: '700' } },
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
        toolbar.innerHTML = `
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
        settingsDrawer.innerHTML = `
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
            <input type="password" id="proApiKeyInput" placeholder="الصق مفتاح Gemini (AIza) أو Groq (gsk_) أو OpenAI (sk-)">
            <button type="button" onclick="saveProApiKey()">حفظ وتفعيل</button>
            <button type="button" onclick="testOpenAiApiKey()" style="background:#0ea5e9;" title="فحص اتصال المفتاح بسيرفر Gemini أو OpenAI أو البروكسي">🔍 فحص</button>
            <button type="button" onclick="lockApiPanel()" title="قفل الـ API">🔒</button>
        `;
        chatWin.insertBefore(apiPanel, messagesBox);

        if (!loadChatHistoryFromStorage()) {
            const existingWelcome = messagesBox.querySelector('.bot-msg');
            if (existingWelcome && !existingWelcome.closest('.pro-msg-row')) {
                const { row, bubble } = createBotMessageRow();
                bubble.innerHTML = existingWelcome.innerHTML +
                    '<div class="pro-welcome-chips">' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'قارن بين AI و ML و DL و GenAI في جدول مبسط\')">📊 مقارنة AI و ML و DL</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'اختبرني بسؤال اختيار من متعدد في منهج البكالوريا 2027\')">🎯 اختبرني بسؤال</button>' +
                    '<button type="button" class="pro-chip" onclick="askBot(\'لخص المحاور الخمسة لبحث مدرسة الجعفرية الثانوية\')">📝 ملخص البحث</button>' +
                    '</div>';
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

function toggleProSettingsDrawer() {
    const d = document.getElementById('proSettingsDrawer');
    if (d) d.classList.toggle('open');
}

function toggleChatFullscreen() {
    const win = document.getElementById('aiChatWindow');
    if (!win) return;
    win.classList.toggle('pro-fullscreen');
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

    const enteredPass = prompt('أدخل كلمة السر أولاً لفتح إعدادات API:');
    if (enteredPass === null) return;

    if (enteredPass !== API_PANEL_PASSCODE) {
        appendSystemNotice('⛔ كلمة السر غير صحيحة! لا يُسمح بفتح إعدادات API لغير المالك.');
        return;
    }

    panel.classList.add('open');
    const inp = document.getElementById('proApiKeyInput');
    if (inp) {
        try { inp.value = localStorage.getItem(USER_OPENAI_KEY_STORAGE) || ''; } catch (_) {}
    }
}

function lockApiPanel() {
    const panel = document.getElementById('proApiPanel');
    if (panel) panel.classList.remove('open');
    appendSystemNotice('🔒 تم قفل لوحة API بنجاح.');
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
    const keyToTest = typed || saved;

    if (!keyToTest && !AI_PROXY_URL) {
        appendSystemNotice('⚠️ الصق مفتاح Gemini (AIza...) أو OpenAI (sk-...) للفحص، أو أضف رابط Cloudflare Worker في AI_PROXY_URL.');
        return;
    }

    const isGeminiKey = keyToTest.startsWith('AIza');
    appendSystemNotice(
        !keyToTest
            ? '🔍 جاري فحص الاتصال عبر Cloudflare Worker...'
            : (isGeminiKey ? '🔍 جاري فحص الاتصال بسيرفر Google Gemini...' : '🔍 جاري فحص الاتصال بسيرفر OpenAI...')
    );

    try {
        let res;
        if (keyToTest && isGeminiKey) {
            res = await fetchWithTimeout(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-goog-api-key': keyToTest
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: 'قل مرحباً بكلمتين فقط' }] }],
                        generationConfig: { maxOutputTokens: 20, thinkingConfig: { thinkingBudget: 0 } }
                    })
                },
                8000
            );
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
            appendSystemNotice('⛔ خطأ 400: صيغة المفتاح غير صحيحة (مفتاح Gemini يبدأ بـ AIza ومفتاح OpenAI يبدأ بـ sk-).');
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
        bubble.innerHTML = 'مرحباً بك! اسألني أي سؤال في البحث أو البرمجة أو أي مجال آخر، نصياً أو صوتياً أو بإرفاق صورة 🖼️.' +
            '<div class="pro-welcome-chips">' +
            '<button type="button" class="pro-chip" onclick="askBot(\'قارن بين AI و ML و DL و GenAI في جدول مبسط\')">📊 مقارنة AI و ML و DL</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'اختبرني بسؤال اختيار من متعدد في منهج البكالوريا 2027\')">🎯 اختبرني بسؤال</button>' +
            '<button type="button" class="pro-chip" onclick="askBot(\'لخص المحاور الخمسة لبحث مدرسة الجعفرية الثانوية\')">📝 ملخص البحث</button>' +
            '</div>';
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

    actionsBar.appendChild(speakBtn);
    actionsBar.appendChild(copyBtn);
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
        generationConfig: { temperature: 0.65, maxOutputTokens: 2048, thinkingConfig: { thinkingBudget: 0 } }
    };
    if (systemParts.length) out.systemInstruction = { parts: systemParts };
    return out;
}

async function sendOpenAiRequest(modelName, apiKey, payload, stream, signal) {
    const isGeminiKey = Boolean(apiKey && apiKey.startsWith('AIza'));
    if (isGeminiKey) {
        const action = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
        const gModel = modelName.startsWith('gemini-') ? modelName : 'gemini-2.5-flash';
        const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(gModel) + ':' + action;
        return await fetch(url, {
            method: 'POST',
            signal,
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
            },
            body: JSON.stringify(buildDirectGeminiPayload(payload.messages))
        });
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
        max_tokens: 2048,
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
        max_tokens: 2048,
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
            2500
        );
        if (!res.ok) return;
        const d = await res.json();
        if (d?.AbstractText) {
            snippets.push(`- [DuckDuckGo](${d.AbstractURL || 'https://duckduckgo.com'}): ${d.AbstractText}`);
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
                    max_tokens: 1500
                })
            },
            imageAttachment ? 14000 : 10000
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
            imageAttachment ? 14000 : 10000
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
            10000
        );
        if (!res.ok) throw new Error('Poll Root HTTP ' + res.status);
        const raw = await res.text();
        const cleaned = cleanAIOutput(raw);
        if (!cleaned) throw new Error('Poll Root empty');
        return { text: cleaned, source: label };
    };

    const fetchPollinationsGet = async (modelId, label) => {
        const shortSys = 'أجب بالعربية بوضوح وإيجاز مفيد كمساعد بحثي ذكي.';
        const url = 'https://text.pollinations.ai/' +
            encodeURIComponent(question) +
            '?model=' + encodeURIComponent(modelId) +
            '&system=' + encodeURIComponent(shortSys) +
            '&seed=' + randSeed;
        const res = await fetchWithTimeout(url, { method: 'GET', signal }, 10000);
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

    try {
        return await Promise.any([
            fetchPollinationsPost('openai', '🌐 Live Cloud AI (OpenAI)'),
            fetchPollinationsPost('openai-large', '🌐 Live Cloud AI (Pro)'),
            fetchPollinationsPost('mistral', '🌐 Live Cloud AI (Mistral)'),
            fetchPollinationsGet('openai', '⚡ OpenAI Live (مباشر)'),
            fetchPollinationsRootPost('openai', '⚡ OpenAI Cloud (مباشر)'),
            fetchLlm7Ai('gpt-4o-mini', '⚡ GPT-4o Mini (مباشر)'),
            fetchHackClubAi()
        ]);
    } catch (_) {
        const webCtx = await fetchLiveWebContext(question, signal).catch(() => '');
        if (webCtx) {
            return {
                text: '### 🌐 نتائج حية من الإنترنت\n' + webCtx.replace(/^\n+/, ''),
                source: '🌐 Live Web Search'
            };
        }
        return await fetchDuckDuckGoInstant();
    }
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
        : '<span style="opacity:0.8;">⚡ جاري الاتصال بأسرع سيرفر عالمي...</span>';
    box.appendChild(botRow);
    box.scrollTop = box.scrollHeight;

    const qNorm = effectiveQuestion.toLowerCase();
    const isInstantLocal = !imageAttachment && (
        qNorm.includes('رقم') ||
        qNorm.includes('واتس') ||
        qNorm.includes('تليفون') ||
        qNorm.includes('موبايل') ||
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
    const hasOpenAiAccess = Boolean(customSavedKey || AI_PROXY_URL);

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
    }, imageAttachment ? 15000 : 10000);

    let liveReply = null;
    let sourceName = '🧠 AI Pro Engine';

    // 1) Try OpenAI Models (Direct Key or Cloudflare Worker Proxy - supports Text & External Images!)
    if (hasOpenAiAccess) {
        const streamTextEl = document.createElement('div');

        for (const om of OPENAI_MODELS) {
            try {
                let startedStreaming = false;
                const fullStreamed = await streamOpenAiLive(
                    om.id,
                    customSavedKey,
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

    // 2) Keyless Automatic OpenAI Cloud Engine (works out-of-the-box for BOTH text & images with zero keys!)
    if (!liveReply && activeAiAbortController) {
        try {
            const cloudController = new AbortController();
            const cloudTimer = setTimeout(() => cloudController.abort(), imageAttachment ? 18000 : 16000);
            let raced = null;
            try {
                raced = await queryGlobalCloudRace(
                    systemPrompt,
                    effectiveQuestion,
                    priorHistoryMessages,
                    imageAttachment,
                    cloudController.signal
                );
            } catch (_) {
                if (activeAiAbortController && !cloudController.signal.aborted) {
                    raced = await queryGlobalCloudRace(
                        systemPrompt,
                        effectiveQuestion,
                        priorHistoryMessages,
                        imageAttachment,
                        cloudController.signal
                    );
                }
            }
            clearTimeout(cloudTimer);
            if (raced && raced.text) {
                liveReply = raced.text;
                sourceName = raced.source;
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
const PRESENTATION_PDF_URL = 'ai-hierarchy-presentation.pdf';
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
    const loadingTask = pdfjsLib.getDocument(PRESENTATION_PDF_URL);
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
            '<iframe src="' + PRESENTATION_PDF_URL + '#page=' + currentSlide + '&toolbar=0&navpanes=0" style="width:100%;height:100%;min-height:72vh;border:none;border-radius:14px;background:#fff;" title="العرض التقديمي"></iframe>' +
            '</div>';
    } finally {
        isRenderingSlide = false;
    }
}

function openPresentation() {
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

    const summaryPdfUrl = 'https://mohamed-emad-2027.github.io/pro-2027/Summary.pdf';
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
        let modal = document.getElementById("proDevToolModal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "proDevToolModal";
            modal.className = "modal-overlay";
            modal.innerHTML = `
                <div class="modal-box" style="max-width:760px;">
                    <div style="display:flex;gap:6px;align-items:center;position:absolute;top:14px;left:14px;">
                        <button type="button" class="modal-close" style="position:static;" onclick="document.querySelector('#proDevToolModal .modal-box').classList.toggle('pro-ide-full')" title="ملء الشاشة" aria-label="تكبير">⛶</button>
                        <button type="button" class="modal-close" style="position:static;" onclick="document.getElementById('proDevToolModal').classList.remove('open')" aria-label="إغلاق">✕</button>
                    </div>
                    <span class="axis-tag" id="devToolTag">💻 أداة برمجية</span>
                    <h2 id="devToolTitle">أداة المبرمج</h2>
                    <div class="modal-body" id="devToolBody" style="margin-top:12px;"></div>
                </div>
            `;
            modal.addEventListener("click", (ev) => {
                if (ev.target === modal) modal.classList.remove("open");
            });
            document.body.appendChild(modal);
        }

        const tag = document.getElementById("devToolTag");
        const title = document.getElementById("devToolTitle");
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
            tag.textContent = "🐍 محرر Python 3 الحقيقي";
            title.textContent = "محرر وتشغيل Python 3 مباشرة داخل المتصفح";
            body.innerHTML = `
                <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline" id="pyExBasic" style="font-size:0.76rem;padding:5px 10px;">📌 أساسيات بايثون</button>
                    <button type="button" class="btn btn-outline" id="pyExSpam" style="font-size:0.76rem;padding:5px 10px;">🤖 تصنيف البريد ML</button>
                </div>
                <textarea id="devPyCode" dir="ltr" rows="9" spellcheck="false" style="width:100%;font-family:'Fira Code',Consolas,monospace;font-size:0.86rem;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border-color);background:#0f172a;color:#7dd3fc;"># محرر بايثون 3 حقيقي — مدرسة الجعفرية 2027
levels = ["AI", "Machine Learning", "Deep Learning", "Generative AI"]
for idx, item in enumerate(levels, 1):
    print(f"{idx}. {item}")

scores = [92, 88, 95, 97]
print("المتوسط الحسابي:", sum(scores) / len(scores))</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnRunPy">▶ تشغيل Python</button>
                    <button type="button" class="btn btn-outline" id="btnCopyPy">📋 نسخ</button>
                    <button type="button" class="btn btn-outline" id="btnDlPy">⬇️ تحميل main.py</button>
                </div>
                <pre id="devPyOut" dir="ltr" style="background:#020617;color:#e2e8f0;padding:12px;border-radius:12px;min-height:120px;max-height:220px;overflow:auto;font-family:monospace;font-size:0.82rem;border:1px solid #1e293b;">🐍 اضغط "▶ تشغيل Python" لتشغيل الكود عبر محرك Pyodide (CPython 3)...</pre>
            `;
            const pyOut = document.getElementById("devPyOut");
            const pyEd = mountProCodeEditor("devPyCode", "python");
            document.getElementById("pyExBasic").onclick = () => {
                pyEd.setValue(`# أساسيات بايثون
for n in range(1, 6):
    print(f"العدد {n} مربعه = {n ** 2}")`);
            };
            document.getElementById("pyExSpam").onclick = () => {
                pyEd.setValue(`# محاكاة تصنيف البريد المزعج (Spam Filter)
samples = [
    ("اربح مليون جنيه اضغط الآن", "Spam"),
    ("موعد تسليم بحث البكالوريا غداً", "Ham")
]
spam_keywords = {"اربح", "جائزة", "مليون", "اضغط"}
for msg, actual in samples:
    pred = "Spam" if any(k in msg for k in spam_keywords) else "Ham"
    print(f"الرسالة: {msg} -> التوقع: {pred} (الفعلي: {actual})")`);
            };
            document.getElementById("btnCopyPy").onclick = () => {
                navigator.clipboard?.writeText(pyEd.getValue());
                showProToast("✅ تم نسخ كود Python");
            };
            document.getElementById("btnDlPy").onclick = () => downloadDevFile("main.py", pyEd.getValue());
            document.getElementById("btnRunPy").onclick = async () => {
                pyOut.style.color = "#38bdf8";
                pyOut.textContent = "⏳ جاري تجهيز محرك Python 3 في المتصفح (أول مرة فقط)...";
                try {
                    if (!window.__proPyodideInstance) {
                        if (typeof window.loadPyodide !== "function") {
                            await new Promise((resolve, reject) => {
                                const sc = document.createElement("script");
                                sc.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
                                sc.onload = resolve;
                                sc.onerror = () => reject(new Error("تعذر تحميل محرك بايثون من الإنترنت"));
                                document.head.appendChild(sc);
                            });
                        }
                        window.__proPyodideInstance = await window.loadPyodide({
                            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
                        });
                    }
                    const py = window.__proPyodideInstance;
                    let captured = "";
                    py.setStdout({ batched: (s) => { captured += s + "\n"; } });
                    py.setStderr({ batched: (s) => { captured += "⚠️ " + s + "\n"; } });
                    await py.runPythonAsync(pyEd.getValue());
                    pyOut.style.color = "#34d399";
                    pyOut.textContent = captured.trim() || "✅ تم تنفيذ كود Python بنجاح (بدون مخرجات طباعة).";
                } catch (err) {
                    pyOut.style.color = "#f87171";
                    pyOut.textContent = "❌ خطأ Python:\n" + (err?.message || err);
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
            tag.textContent = "📦 أداة البيانات";
            title.textContent = "منسق وفاحص أكواد JSON";
            body.innerHTML = `
                <textarea id="devJsonInput" dir="ltr" rows="6" placeholder='{"project":"AI 2027","axes":5,"status":"active"}' style="width:100%;font-family:monospace;font-size:0.86rem;padding:10px;border-radius:12px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-main);">{"project":"AI Hierarchy 2027","school":"El-Gaafaria","axes":["AI","ML","DL","GenAI"],"ready":true}</textarea>
                <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" id="btnFmtJson">✨ تنسيق وفحص</button>
                    <button type="button" class="btn btn-outline" id="btnMinJson">🗜️ ضغط (Minify)</button>
                </div>
                <pre id="devJsonOut" dir="ltr" style="background:#0f172a;color:#38bdf8;padding:12px;border-radius:12px;overflow:auto;max-height:220px;font-size:0.84rem;"></pre>
            `;
            document.getElementById("btnFmtJson").onclick = () => {
                const out = document.getElementById("devJsonOut");
                try {
                    const obj = JSON.parse(document.getElementById("devJsonInput").value);
                    out.style.color = "#34d399";
                    out.textContent = JSON.stringify(obj, null, 2);
                } catch (e) {
                    out.style.color = "#f87171";
                    out.textContent = "❌ خطأ في صيغة JSON:\n" + e.message;
                }
            };
            document.getElementById("btnMinJson").onclick = () => {
                const out = document.getElementById("devJsonOut");
                try {
                    const obj = JSON.parse(document.getElementById("devJsonInput").value);
                    out.style.color = "#38bdf8";
                    out.textContent = JSON.stringify(obj);
                } catch (e) {
                    out.style.color = "#f87171";
                    out.textContent = "❌ خطأ في صيغة JSON:\n" + e.message;
                }
            };
        } else if (toolType === "security") {
            tag.textContent = "🔐 أداة الأمان والتشفير";
            title.textContent = "مولّد كلمات السر القوية + التشفير (SHA-256 / Base64)";
            body.innerHTML = `
                <div style="padding:12px;border-radius:12px;background:var(--bg-subcard);border:1px solid var(--border-color);margin-bottom:12px;">
                    <strong>🔑 توليد كلمة سر عشوائية آمنة:</strong>
                    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
                        <input type="text" id="devGenPassOut" readonly dir="ltr" style="flex:1;min-width:180px;padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-card);color:var(--text-main);font-family:monospace;">
                        <button type="button" class="btn btn-primary" id="btnGenPass">⚡ توليد</button>
                        <button type="button" class="btn btn-outline" onclick="navigator.clipboard?.writeText(document.getElementById('devGenPassOut').value); showProToast('✅ تم نسخ كلمة السر')">📋 نسخ</button>
                    </div>
                </div>
                <div style="padding:12px;border-radius:12px;background:var(--bg-subcard);border:1px solid var(--border-color);">
                    <strong>🧬 تشفير نص (Base64 & SHA-256):</strong>
                    <input type="text" id="devHashInput" placeholder="اكتب أي نص لتشفيره..." style="width:100%;margin-top:8px;padding:8px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-card);color:var(--text-main);">
                    <div id="devHashOut" dir="ltr" style="margin-top:8px;font-family:monospace;font-size:0.78rem;word-break:break-all;color:var(--primary);"></div>
                </div>
            `;
            const genPass = () => {
                const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
                let p = "";
                for (let i = 0; i < 16; i++) p += chars[Math.floor(Math.random() * chars.length)];
                document.getElementById("devGenPassOut").value = p;
            };
            document.getElementById("btnGenPass").onclick = genPass;
            genPass();
            document.getElementById("devHashInput").addEventListener("input", async (ev) => {
                const val = ev.target.value;
                const out = document.getElementById("devHashOut");
                if (!val) { out.textContent = ""; return; }
                const b64 = btoa(unescape(encodeURIComponent(val)));
                let sha = "";
                if (window.crypto?.subtle) {
                    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(val));
                    sha = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
                }
                out.innerHTML = "<b>Base64:</b> " + b64 + (sha ? "<br><b>SHA-256:</b> " + sha : "");
            });
        } else if (toolType === "colors") {
            tag.textContent = "🎨 أداة التصميم";
            title.textContent = "منتقي الألوان البرمجي (HEX / RGB)";
            body.innerHTML = `
                <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:12px;background:var(--bg-subcard);border-radius:14px;border:1px solid var(--border-color);">
                    <input type="color" id="devColorPicker" value="#2563eb" style="width:76px;height:76px;border:none;border-radius:12px;cursor:pointer;background:none;">
                    <div style="flex:1;min-width:180px;">
                        <div style="font-weight:800;margin-bottom:6px;">كود اللون للمبرمجين:</div>
                        <div id="devColorCodes" dir="ltr" style="font-family:monospace;font-size:0.9rem;line-height:1.8;"></div>
                        <button type="button" class="btn btn-primary" style="margin-top:8px;" onclick="navigator.clipboard?.writeText(document.getElementById('devColorPicker').value); showProToast('✅ تم نسخ كود HEX')">📋 نسخ كود HEX</button>
                    </div>
                </div>
            `;
            const updateColor = () => {
                const hex = document.getElementById("devColorPicker").value;
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                document.getElementById("devColorCodes").innerHTML =
                    `HEX: <b>${hex.toUpperCase()}</b><br>RGB: <b>rgb(${r}, ${g}, ${b})</b><br>CSS: <b>color: ${hex};</b>`;
            };
            document.getElementById("devColorPicker").addEventListener("input", updateColor);
            updateColor();
        } else if (toolType === "pcBuilder") {
            tag.textContent = "🖥️ محطة 3D الحقيقية • كابلات + معجون حراري + UEFI BIOS";
            title.textContent = "ورشة تجميع الكمبيوتر 3D (لف الكيسة 360° + وصل الكابلات + BIOS)";
            body.innerHTML = `
                <style>
                    .pc-ws-grid { display: grid; grid-template-columns: 1.45fr 1fr; gap: 12px; align-items: start; }
                    @media (max-width: 780px) { .pc-ws-grid { grid-template-columns: 1fr; } }
                    .pc-led-row { display: flex; gap: 8px; flex-wrap: wrap; padding: 7px 10px; background: #020617; border-radius: 10px; border: 1px solid #1e293b; font-size: .72rem; font-family: monospace; color: #94a3b8; margin-top: 6px; }
                    .pc-led-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-left: 4px; background: #334155; }
                    .pc-led-dot.ok { background: #10b981; box-shadow: 0 0 8px #10b981; }
                    .pc-led-dot.err { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
                    .pc-tab-bar { display: flex; gap: 5px; margin-bottom: 8px; }
                    .pc-tab-bar button { flex: 1; padding: 6px; font-size: .74rem; }
                </style>
                <div class="pc-ws-grid">
                    <div>
                        <div style="position:relative;width:100%;height:345px;border-radius:16px;overflow:hidden;border:2px solid #334155;background:radial-gradient(circle at center,#0f172a,#020617);">
                            <canvas id="pc3dCanvas" style="width:100%;height:100%;display:block;cursor:grab;"></canvas>
                            <div style="position:absolute;top:8px;right:8px;background:rgba(2,6,23,0.78);color:#38bdf8;padding:4px 9px;border-radius:8px;font-size:.7rem;font-weight:800;pointer-events:none;">🖱️ اسحب لتدوير الكيسة 360°</div>
                            <div style="position:absolute;top:8px;left:8px;display:flex;gap:4px;">
                                <button type="button" id="pcCamReset" style="padding:4px 8px;border-radius:7px;border:1px solid #475569;background:rgba(15,23,42,0.85);color:#fff;font-size:.7rem;cursor:pointer;">↺ زاوية</button>
                                <button type="button" id="pcCamZoomIn" style="padding:4px 8px;border-radius:7px;border:1px solid #475569;background:rgba(15,23,42,0.85);color:#fff;font-size:.7rem;cursor:pointer;">+</button>
                                <button type="button" id="pcCamZoomOut" style="padding:4px 8px;border-radius:7px;border:1px solid #475569;background:rgba(15,23,42,0.85);color:#fff;font-size:.7rem;cursor:pointer;">-</button>
                            </div>
                            <div style="position:absolute;bottom:10px;right:10px;display:flex;gap:6px;z-index:5;">
                                <button type="button" id="pcBiosOpenBtn" style="padding:7px 11px;border-radius:999px;border:1.5px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-family:inherit;font-size:.74rem;font-weight:800;cursor:pointer;display:none;">⚙️ شاشة BIOS</button>
                                <button type="button" id="pcStressBtn" style="padding:7px 11px;border-radius:999px;border:1.5px solid #f97316;background:#431407;color:#fdba74;font-family:inherit;font-size:.74rem;font-weight:800;cursor:pointer;display:none;">🔥 ضغط AI</button>
                                <button type="button" id="pcCasePowerBtn" style="padding:7px 14px;border-radius:999px;border:2px solid #fbbf24;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;font-family:inherit;font-size:.78rem;font-weight:900;cursor:pointer;">⏻ تشغيل الكيسة</button>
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
                        <div class="pc-tab-bar">
                            <button type="button" class="btn btn-primary" id="pcTabParts">🧩 القطع (5)</button>
                            <button type="button" class="btn btn-outline" id="pcTabCables">🔌 المعجون والكابلات</button>
                        </div>
                        <div id="pcPartsGrid" style="display:grid;gap:6px;margin-bottom:8px;"></div>
                        <div id="pcCablesGrid" style="display:none;gap:6px;margin-bottom:8px;"></div>
                        <div id="pcBiosPanel" style="display:none;padding:10px;border-radius:12px;background:#020617;color:#38bdf8;border:1.5px solid #38bdf8;font-family:monospace;font-size:.76rem;margin-bottom:8px;">
                            <div style="font-weight:900;color:#fbbf24;margin-bottom:6px;">═══ UEFI BIOS UTILITY v2.9 ═══</div>
                            <label style="display:flex;justify-content:space-between;margin-bottom:5px;"><span>⚡ تفعيل EXPO DDR5-6000:</span><input type="checkbox" id="biosExpo" checked></label>
                            <label style="display:flex;justify-content:space-between;margin-bottom:5px;"><span>🌀 وضع المراوح Turbo:</span><input type="checkbox" id="biosTurbo"></label>
                            <div id="biosStats" style="color:#34d399;margin-top:4px;"></div>
                        </div>
                        <div id="pcConsoleOut" style="padding:9px 10px;border-radius:12px;background:#020617;color:#38bdf8;font-family:monospace;font-size:.73rem;line-height:1.5;border:1px solid #334155;min-height:80px;"></div>
                    </div>
                </div>
            `;

            const playHwBeep = (freq, dur, count = 1) => {
                try {
                    const ctx = new (window.AudioContext || window.webkitAudioContext)();
                    for (let i = 0; i < count; i++) {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = "square";
                        osc.frequency.value = freq;
                        gain.gain.setValueAtTime(0.04, ctx.currentTime + i * (dur + 0.08));
                        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * (dur + 0.08) + dur);
                        osc.connect(gain); gain.connect(ctx.destination);
                        osc.start(ctx.currentTime + i * (dur + 0.08));
                        osc.stop(ctx.currentTime + i * (dur + 0.08) + dur);
                    }
                } catch (_) {}
            };

            const parts = [
                { id: "cpu", label: "معالج Ryzen 9 9950X", spec: "16-Core • 120W", img: "https://images.unsplash.com/photo-1760539165482-c0c83b052065?fm=jpg&q=60&w=400&auto=format&fit=crop" },
                { id: "ram", label: "رامات DDR5 RGB 32GB", spec: "6000MT/s", img: "https://elyamamastore.com/cdn/shop/files/Kingston-FURY-Beast-DDR5-RGB-16GB-32GB-5600-MT-s-Ultimate-Gaming-Memory-Elyamama-37568724959463.jpg?v=1764074349&width=460" },
                { id: "gpu", label: "كرت RTX 4090 AI", spec: "1321 TOPS", img: "https://www.nvidia.com/content/nvidiaGDC/us/en_US/geforce/graphics-cards/_jcr_content/root/responsivegrid/nv_container_1965276325/nv_teaser_copy_1362348342.coreimg.100.850.jpeg/1735901765888/geforce-rtx-40-series-new.jpeg" },
                { id: "ssd", label: "قرص NVMe Gen4 2TB", spec: "7400MB/s", img: "https://www.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/extreme-m2-nvme-pcie-ssd/gallery/extreme-m2-nvme-pcie-ssd-500gb.png.wdthumb.1280.1280.png" },
                { id: "psu", label: "باور MSI 850W Gold", spec: "ATX 3.0 Modular", img: "https://storage-asset.msi.com/global/picture/news/2026/psu/psu-20260720-1.jpg" }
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
            let meshes = {}, fans3d = [];

            // Setup 3D Three.js Scene inside PC Case Canvas
            const init3dCase = () => {
                const canvas = document.getElementById("pc3dCanvas");
                if (!canvas || !window.THREE) return;
                const THREE = window.THREE;
                const w = canvas.clientWidth || 480, h = canvas.clientHeight || 345;
                const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
                renderer.setSize(w, h, false);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
                let camTheta = 0.45, camPhi = 1.35, camDist = 7.4;
                const updateCam = () => {
                    camera.position.set(
                        camDist * Math.sin(camPhi) * Math.sin(camTheta),
                        camDist * Math.cos(camPhi),
                        camDist * Math.sin(camPhi) * Math.cos(camTheta)
                    );
                    camera.lookAt(0, 0, 0);
                };
                updateCam();

                scene.add(new THREE.AmbientLight(0xffffff, 0.65));
                const dirL = new THREE.DirectionalLight(0x38bdf8, 1.4);
                dirL.position.set(4, 6, 5);
                scene.add(dirL);
                const pLight = new THREE.PointLight(0xa855f7, 1.5, 12);
                pLight.position.set(0, 0.5, 1.5);
                scene.add(pLight);

                const caseGrp = new THREE.Group();
                scene.add(caseGrp);

                // Outer Metallic Frame + Glass
                const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.3 });
                const backPlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.8, 0.12), frameMat);
                backPlate.position.set(0, 0, -0.8);
                caseGrp.add(backPlate);
                const topPlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.8), frameMat);
                topPlate.position.set(0, 1.85, 0.05);
                caseGrp.add(topPlate);
                const botPlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.8), frameMat);
                botPlate.position.set(0, -1.85, 0.05);
                caseGrp.add(botPlate);
                const glass = new THREE.Mesh(
                    new THREE.BoxGeometry(3.18, 3.6, 0.04),
                    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.12, roughness: 0.08, metalness: 0.2 })
                );
                glass.position.set(0, 0, 0.94);
                caseGrp.add(glass);

                // Motherboard PCB
                const mobo = new THREE.Mesh(
                    new THREE.BoxGeometry(2.1, 2.5, 0.08),
                    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.5 })
                );
                mobo.position.set(-0.25, 0.35, -0.68);
                caseGrp.add(mobo);

                // 3 Front RGB Fans
                for (let i = 0; i < 3; i++) {
                    const fGrp = new THREE.Group();
                    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 10, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
                    ring.rotation.y = Math.PI / 2;
                    fGrp.add(ring);
                    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.12), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
                    const hub2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.56), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
                    fGrp.add(hub, hub2);
                    fGrp.position.set(1.48, 1.0 - i * 0.95, 0.05);
                    caseGrp.add(fGrp);
                    fans3d.push({ grp: fGrp, ring });
                }

                // Component 3D Meshes (initially hidden until installed)
                const cpuMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.12), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 }));
                cpuMesh.position.set(-0.35, 0.75, -0.58);
                cpuMesh.visible = false;
                caseGrp.add(cpuMesh);

                const pasteMesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5 }));
                pasteMesh.scale.set(1.5, 1.5, 0.3);
                pasteMesh.position.set(-0.35, 0.75, -0.50);
                pasteMesh.visible = false;
                caseGrp.add(pasteMesh);

                const ramMesh = new THREE.Group();
                for (let i = 0; i < 2; i++) {
                    const stick = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.28), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
                    const rgbBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.06), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
                    rgbBar.position.z = 0.16;
                    stick.add(rgbBar);
                    stick.position.set(0.18 + i * 0.14, 0.75, -0.48);
                    ramMesh.add(stick);
                }
                ramMesh.visible = false;
                caseGrp.add(ramMesh);

                const ssdMesh = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.06), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7 }));
                ssdMesh.position.set(-0.3, 0.2, -0.60);
                ssdMesh.visible = false;
                caseGrp.add(ssdMesh);

                const gpuMesh = new THREE.Group();
                const gpuBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.36, 0.72), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 }));
                const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.04), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
                gpuStrip.position.set(0, 0.15, 0.37);
                gpuMesh.add(gpuBody, gpuStrip);
                gpuMesh.position.set(-0.35, -0.25, -0.25);
                gpuMesh.visible = false;
                caseGrp.add(gpuMesh);

                const psuMesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 0.95), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6 }));
                psuMesh.position.set(-0.85, -1.42, -0.15);
                psuMesh.visible = false;
                caseGrp.add(psuMesh);

                // Curved 3D Cables (TubeGeometry)
                const mkCable = (pts, col) => {
                    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
                    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.035, 8, false), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 }));
                    m.visible = false;
                    caseGrp.add(m);
                    return m;
                };
                const c24Mesh = mkCable([[-0.4, -1.2, -0.1], [0.65, -0.5, -0.3], [0.62, 0.35, -0.58]], 0x38bdf8);
                const c8Mesh = mkCable([[-0.7, -1.1, -0.2], [-0.95, 0.2, -0.55], [-0.75, 1.35, -0.62]], 0xfbbf24);
                const cpcieMesh = mkCable([[-0.3, -1.2, 0.1], [0.1, -0.8, 0.25], [0.15, -0.25, 0.15]], 0xc084fc);

                meshes = { cpu: cpuMesh, paste: pasteMesh, ram: ramMesh, ssd: ssdMesh, gpu: gpuMesh, psu: psuMesh, c24: c24Mesh, c8: c8Mesh, cpcie: cpcieMesh };

                // Drag to rotate 360
                let dragging = false, lx = 0, ly = 0;
                canvas.onpointerdown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.style.cursor = "grabbing"; };
                window.addEventListener("pointerup", () => { dragging = false; canvas.style.cursor = "grab"; });
                canvas.onpointermove = (e) => {
                    if (!dragging) return;
                    camTheta -= (e.clientX - lx) * 0.01;
                    camPhi = Math.max(0.5, Math.min(2.3, camPhi - (e.clientY - ly) * 0.01));
                    lx = e.clientX; ly = e.clientY;
                    updateCam();
                };
                document.getElementById("pcCamReset").onclick = () => { camTheta = 0.45; camPhi = 1.35; camDist = 7.4; updateCam(); };
                document.getElementById("pcCamZoomIn").onclick = () => { camDist = Math.max(4.2, camDist - 0.8); updateCam(); };
                document.getElementById("pcCamZoomOut").onclick = () => { camDist = Math.min(11, camDist + 0.8); updateCam(); };

                let t = 0;
                const animate = () => {
                    if (!document.getElementById("pc3dCanvas")) return;
                    requestAnimationFrame(animate);
                    t += 0.04;
                    const turbo = document.getElementById("biosTurbo")?.checked;
                    const fanSpd = poweredOn ? (stressOn || turbo ? 0.42 : 0.18) : 0;
                    fans3d.forEach((f, idx) => {
                        f.grp.rotation.x += fanSpd;
                        f.ring.material.color.setHSL(poweredOn ? ((t * 0.08 + idx * 0.2) % 1) : 0.56, poweredOn ? 0.9 : 0.2, poweredOn ? 0.55 : 0.25);
                    });
                    pLight.intensity = poweredOn ? (1.6 + Math.sin(t) * 0.4) : 0.2;
                    renderer.render(scene, camera);
                };
                animate();
            };

            const renderCase = (msg) => {
                const count = Object.values(state).filter(Boolean).length;
                const cableCount = Object.values(phys).filter(Boolean).length;
                if ((count < 5 || !phys.c24 || !phys.c8 || !phys.cpcie) && poweredOn) {
                    poweredOn = false; stressOn = false;
                    playHwBeep(320, 0.14, 3);
                    msg = "⚠️ BEEP x3! تم فصل قطعة أو كابل طاقة أثناء التشغيل!";
                }
                Object.keys(state).forEach(k => { if (meshes[k]) meshes[k].visible = state[k]; });
                Object.keys(phys).forEach(k => { if (meshes[k]) meshes[k].visible = phys[k]; });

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
                    poweredOn = false; stressOn = false;
                    playHwBeep(250, 0.25, 2);
                    msg = "🔥 THERMAL SHUTDOWN (98°C)! المعالج سخن وفصل لأنك نسيت وضع المعجون الحراري (Thermal Paste)!";
                }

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
                else if (poweredOn) {
                    con.innerHTML = `<span style="color:#34d399;">[UEFI POST OK]</span> كل القطع والكابلات متصلة بنجاح!${!phys.paste ? '<br><span style="color:#fbbf24;">⚠️ تحذير: لا يوجد معجون حراري — الحرارة مرتفعة!</span>' : ''}`;
                } else {
                    con.innerHTML = `[3D WORKSTATION] القطع: ${count}/5 | الكابلات والمعجون: ${cableCount}/4`;
                }
            };

            document.getElementById("pcTabParts").onclick = () => {
                document.getElementById("pcPartsGrid").style.display = "grid";
                document.getElementById("pcCablesGrid").style.display = "none";
                document.getElementById("pcTabParts").className = "btn btn-primary";
                document.getElementById("pcTabCables").className = "btn btn-outline";
            };
            document.getElementById("pcTabCables").onclick = () => {
                document.getElementById("pcPartsGrid").style.display = "none";
                document.getElementById("pcCablesGrid").style.display = "grid";
                document.getElementById("pcTabCables").className = "btn btn-primary";
                document.getElementById("pcTabParts").className = "btn btn-outline";
            };
            document.getElementById("pcBiosOpenBtn").onclick = () => {
                biosOpen = !biosOpen;
                document.getElementById("pcBiosPanel").style.display = biosOpen ? "block" : "none";
            };
            document.getElementById("biosExpo").onchange = () => renderCase();
            document.getElementById("biosTurbo").onchange = () => renderCase();
            document.getElementById("pcCasePowerBtn").onclick = () => {
                if (!Object.values(state).every(Boolean)) {
                    playHwBeep(350, 0.14, 3);
                    renderCase(`<span style="color:#f87171;">[NO POST]</span> ركّب جميع القطع الـ 5 أولاً!`);
                } else if (!phys.c24 || !phys.c8 || !phys.cpcie) {
                    playHwBeep(350, 0.14, 3);
                    renderCase(`<span style="color:#f87171;">[NO POWER]</span> افتح تبويب "المعجون والكابلات" ووصل كابلات الطاقة (24-Pin / 8-Pin / PCIe)!`);
                } else {
                    poweredOn = !poweredOn;
                    if (!poweredOn) { stressOn = false; biosOpen = false; document.getElementById("pcBiosPanel").style.display = "none"; }
                    playHwBeep(poweredOn ? 920 : 400, 0.12, 1);
                    renderCase(poweredOn ? null : "[POWER OFF] تم إيقاف تشغيل الكيسة.");
                }
            };
            document.getElementById("pcStressBtn").onclick = () => { stressOn = !stressOn; renderCase(); };
            renderCase();
            if (window.THREE) init3dCase();
            else {
                const sc = document.createElement("script");
                sc.src = "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.min.js";
                sc.onload = init3dCase;
                document.head.appendChild(sc);
            }
        } else if (toolType === "chipFab") {
            tag.textContent = "🏭 غرفة نظافة أشباه الموصلات 3D • دخول جوه المعمل";
            title.textContent = "ادخل جوه معمل التصنيع الحقيقي (Cleanroom 3D + ماكينة EUV + فحص الشريحة)";
            body.innerHTML = `
                <div class="pc-ws-grid">
                    <div>
                        <div style="position:relative;background:#020617;border-radius:16px;border:2px solid #fbbf24;overflow:hidden;height:335px;">
                            <canvas id="fab3dCanvas" style="width:100%;height:100%;display:block;cursor:grab;"></canvas>
                            <div style="position:absolute;top:8px;right:8px;background:rgba(2,6,23,0.82);color:#fbbf24;padding:4px 8px;border-radius:8px;font-size:.7rem;font-weight:800;">🟡 Cleanroom Class-1 • اسحب 360°</div>
                            <div style="position:absolute;top:8px;left:8px;display:flex;gap:4px;">
                                <button type="button" id="fabCamRoom" style="padding:4px 8px;border-radius:7px;border:1px solid #fbbf24;background:rgba(15,23,42,0.9);color:#fde68a;font-size:.69rem;font-weight:800;cursor:pointer;">🚪 جوه المعمل</button>
                                <button type="button" id="fabCamWafer" style="padding:4px 8px;border-radius:7px;border:1px solid #38bdf8;background:rgba(15,23,42,0.9);color:#bae6fd;font-size:.69rem;font-weight:800;cursor:pointer;">🔬 زووم الويفر</button>
                            </div>
                            <div id="fabHudOverlay" style="position:absolute;bottom:8px;left:8px;right:8px;background:rgba(2,6,23,0.88);padding:7px 10px;border-radius:8px;font-family:monospace;font-size:.73rem;color:#38bdf8;font-weight:800;text-align:center;">مرحباً بك داخل غرفة النظافة! اضغط 1←5 لتشغيل الماكينات وتصنيع الشريحة</div>
                        </div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
                            <button type="button" class="btn btn-primary" id="fabStep1" style="flex:1;font-size:.71rem;padding:7px 4px;">1️⃣ صهر وتقطيع</button>
                            <button type="button" class="btn btn-outline" id="fabStep2" style="flex:1;font-size:.71rem;padding:7px 4px;">2️⃣ طلاء ضوئي</button>
                            <button type="button" class="btn btn-outline" id="fabStep3" style="flex:1;font-size:.71rem;padding:7px 4px;">3️⃣ ماكينة EUV</button>
                            <button type="button" class="btn btn-outline" id="fabStep4" style="flex:1;font-size:.71rem;padding:7px 4px;">4️⃣ بلازما ونحاس</button>
                            <button type="button" class="btn btn-outline" id="fabStep5" style="flex:1;font-size:.71rem;padding:7px 4px;">5️⃣ تغليف واختبار</button>
                        </div>
                    </div>
                    <div style="display:grid;gap:8px;">
                        <div style="display:flex;gap:8px;align-items:center;background:#0f172a;padding:8px;border-radius:12px;border:1px solid #334155;">
                            <img src="https://www.zeiss.com/content/dam/smt/inspiring-technology/high-na/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg/_jcr_content/renditions/original.image_file.1920.1080.47,24,2606,1463.file/cleanroom-dark-zeiss-smt-high-na-euv-lithography.jpg" alt="ZEISS EUV" style="width:74px;height:52px;object-fit:cover;border-radius:8px;flex-shrink:0;">
                            <div style="font-size:.74rem;color:#e2e8f0;line-height:1.4;">
                                <b style="color:#fbbf24;">الإضاءة الصفراء (Yellow Light):</b> تمنع تلف المادة الحساسة على الويفر قبل دخولها ماكينة الليزر <b>ZEISS EUV</b>!
                            </div>
                        </div>
                        <div style="background:#020617;border-radius:14px;border:1.5px solid #a855f7;padding:10px;color:#e2e8f0;">
                            <div style="font-size:.8rem;font-weight:800;color:#c084fc;margin-bottom:6px;">🔬 مجهر الشريحة الداخلي (Die Explorer)</div>
                            <div id="fabDieBlocks" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
                                <button type="button" data-blk="cpu" style="padding:7px;border-radius:8px;border:1px solid #3b82f6;background:#172554;color:#93c5fd;font-size:.72rem;font-weight:800;cursor:pointer;">🧠 16x CPU Cores</button>
                                <button type="button" data-blk="npu" style="padding:7px;border-radius:8px;border:1px solid #a855f7;background:#3b0764;color:#e9d5ff;font-size:.72rem;font-weight:800;cursor:pointer;">⚡ AI Tensor NPU</button>
                                <button type="button" data-blk="gpu" style="padding:7px;border-radius:8px;border:1px solid #10b981;background:#064e3b;color:#6ee7b7;font-size:.72rem;font-weight:800;cursor:pointer;">🎮 GPU Shaders</button>
                                <button type="button" data-blk="sram" style="padding:7px;border-radius:8px;border:1px solid #f59e0b;background:#451a03;color:#fde68a;font-size:.72rem;font-weight:800;cursor:pointer;">💾 L3 Cache SRAM</button>
                            </div>
                            <div id="fabBlockInfo" style="margin-top:8px;font-size:.75rem;color:#cbd5e1;line-height:1.5;min-height:44px;">اضغط على أي وحدة لاستكشاف عدد الترانزستورات ودورها.</div>
                        </div>
                        <div style="background:var(--bg-subcard);padding:8px 10px;border-radius:12px;border:1px solid var(--border-color);">
                            <label style="font-size:.78rem;font-weight:800;">🔬 دقة التصنيع: <span id="fabNmVal">2nm Angstrom</span>
                                <input type="range" id="fabNmSlider" min="0" max="3" step="1" value="3" style="width:100%;margin-top:4px;">
                            </label>
                            <div id="fabNmStats" style="font-size:.74rem;color:var(--primary);font-weight:700;"></div>
                        </div>
                    </div>
                </div>
            `;

            let fabStage = 0, waferMesh, gridWire, laserBeam, robotArm, plasmaGlow;
            const nodes = [
                { name: "14nm FinFET", density: "37M ترانزستور/مم² • 48 TOPS" },
                { name: "7nm DUV", density: "96M ترانزستور/مم² • 180 TOPS" },
                { name: "3nm GAAFET", density: "290M ترانزستور/مم² • 850 TOPS" },
                { name: "2nm Angstrom", density: "460M+ ترانزستور/مم² • 1500 AI TOPS" }
            ];

            const init3dCleanroom = () => {
                const canvas = document.getElementById("fab3dCanvas");
                if (!canvas || !window.THREE) return;
                const THREE = window.THREE;
                const w = canvas.clientWidth || 420, h = canvas.clientHeight || 335;
                const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
                renderer.setSize(w, h, false);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 100);
                let camTheta = 0.55, camPhi = 1.18, camDist = 6.2;
                const updateCam = () => {
                    camera.position.set(
                        camDist * Math.sin(camPhi) * Math.sin(camTheta),
                        camDist * Math.cos(camPhi) + 0.4,
                        camDist * Math.sin(camPhi) * Math.cos(camTheta)
                    );
                    camera.lookAt(0, 0.2, 0);
                };
                updateCam();

                // Cleanroom Ambient + Yellow Anti-UV Ceiling Lights
                scene.add(new THREE.AmbientLight(0xfef08a, 0.45));
                const l1 = new THREE.DirectionalLight(0x38bdf8, 1.4); l1.position.set(4, 6, 4); scene.add(l1);
                const lYellow = new THREE.PointLight(0xfbbf24, 1.5, 14); lYellow.position.set(-2.5, 3.2, -2); scene.add(lYellow);

                // Cleanroom Floor & Walls
                const floor = new THREE.Mesh(
                    new THREE.PlaneGeometry(14, 14),
                    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.4 })
                );
                floor.rotation.x = -Math.PI / 2;
                floor.position.y = -0.8;
                scene.add(floor);
                const floorGrid = new THREE.GridHelper(12, 16, 0x334155, 0x1e293b);
                floorGrid.position.y = -0.79;
                scene.add(floorGrid);

                // Pedestal & Chuck holding the Wafer
                const chuck = new THREE.Mesh(
                    new THREE.CylinderGeometry(1.4, 1.65, 0.85, 32),
                    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 })
                );
                chuck.position.y = -0.38;
                scene.add(chuck);

                // EUV Lithography Scanner Head Overhead
                const euvHead = new THREE.Mesh(
                    new THREE.BoxGeometry(2.2, 0.9, 1.8),
                    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.2 })
                );
                euvHead.position.set(0, 2.35, 0);
                scene.add(euvHead);
                const lensRing = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.45, 0.35, 0.3, 24),
                    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.6 })
                );
                lensRing.position.set(0, 1.8, 0);
                scene.add(lensRing);

                // Robotic Wafer Handling Arm
                robotArm = new THREE.Group();
                const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 }));
                const armBeam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 0.22), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7 }));
                armBeam.position.set(-0.7, 0.55, 0);
                robotArm.add(armBase, armBeam);
                robotArm.position.set(2.4, -0.2, 0);
                scene.add(robotArm);

                // Silicon Wafer + Die Grid
                const waferGrp = new THREE.Group();
                scene.add(waferGrp);
                waferMesh = new THREE.Mesh(
                    new THREE.CylinderGeometry(1.35, 1.35, 0.08, 64),
                    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.94, roughness: 0.12 })
                );
                waferMesh.position.y = 0.08;
                waferGrp.add(waferMesh);

                gridWire = new THREE.GridHelper(1.9, 12, 0x38bdf8, 0x10b981);
                gridWire.position.y = 0.125;
                gridWire.visible = false;
                waferGrp.add(gridWire);

                // EUV Laser Beam + Plasma Etching Cone
                laserBeam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.025, 0.025, 1.7, 12),
                    new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.9 })
                );
                laserBeam.position.set(0, 0.95, 0);
                laserBeam.visible = false;
                scene.add(laserBeam);

                plasmaGlow = new THREE.Mesh(
                    new THREE.CylinderGeometry(1.3, 0.6, 1.6, 24, 1, true),
                    new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
                );
                plasmaGlow.position.set(0, 0.9, 0);
                plasmaGlow.visible = false;
                scene.add(plasmaGlow);

                let drag = false, lx = 0, ly = 0;
                canvas.onpointerdown = (e) => { drag = true; lx = e.clientX; ly = e.clientY; canvas.style.cursor = "grabbing"; };
                window.addEventListener("pointerup", () => { drag = false; canvas.style.cursor = "grab"; });
                canvas.onpointermove = (e) => {
                    if (!drag) return;
                    camTheta -= (e.clientX - lx) * 0.01;
                    camPhi = Math.max(0.4, Math.min(1.45, camPhi - (e.clientY - ly) * 0.01));
                    lx = e.clientX; ly = e.clientY;
                    updateCam();
                };
                document.getElementById("fabCamRoom").onclick = () => { camTheta = 0.55; camPhi = 1.18; camDist = 6.2; updateCam(); };
                document.getElementById("fabCamWafer").onclick = () => { camTheta = 0.15; camPhi = 0.55; camDist = 3.2; updateCam(); };

                let t = 0;
                const loop = () => {
                    if (!document.getElementById("fab3dCanvas")) return;
                    requestAnimationFrame(loop);
                    t += 0.04;
                    if (fabStage === 2) waferGrp.rotation.y += 0.28;
                    else waferGrp.rotation.y += 0.008;
                    robotArm.rotation.y = Math.sin(t * 0.6) * 0.28;
                    if (fabStage === 3) {
                        laserBeam.visible = true;
                        laserBeam.position.x = Math.sin(t * 2.4) * 0.9;
                        laserBeam.position.z = Math.cos(t * 1.7) * 0.6;
                    } else laserBeam.visible = false;
                    plasmaGlow.visible = (fabStage === 4);
                    renderer.render(scene, camera);
                };
                loop();
            };

            const setFab = (s, msg) => {
                fabStage = s;
                document.getElementById("fabHudOverlay").textContent = msg;
                [1,2,3,4,5].forEach(i => { const b = document.getElementById("fabStep" + i); if (b) b.className = i === s ? "btn btn-primary" : "btn btn-outline"; });
                if (waferMesh) {
                    if (s === 1) waferMesh.material.color.setHex(0xcbd5e1);
                    else if (s === 2) waferMesh.material.color.setHex(0x2563eb);
                    else if (s === 3) { waferMesh.material.color.setHex(0x4f46e5); gridWire.visible = true; }
                    else if (s >= 4) { waferMesh.material.color.setHex(0x06b6d4); gridWire.visible = true; }
                }
            };
            document.getElementById("fabStep1").onclick = () => setFab(1, "1/5: الذراع الآلية وضعت الويفر المصقول على الحامل!");
            document.getElementById("fabStep2").onclick = () => setFab(2, "2/5: دوران 3000 RPM لطلاء المادة الضوئية تحت الإضاءة الصفراء!");
            document.getElementById("fabStep3").onclick = () => setFab(3, "3/5: ماكينة ZEISS EUV تسقط أشعة 13.5nm لطباعة الترانزستورات!");
            document.getElementById("fabStep4").onclick = () => setFab(4, "4/5: تشغيل بلازما الحفر وحقن الأيونات وبناء 80 طبقة نحاس!");
            document.getElementById("fabStep5").onclick = () => setFab(5, "5/5: ✅ الشريحة جاهزة ومختبرة — استكشف وحداتها في المجهر!");

            const blkDetails = {
                cpu: "🧠 <b>16x CPU Cores (28B Transistors):</b> تنفيذ التعليمات بتردد 5.7GHz.",
                npu: "⚡ <b>AI Tensor NPU (42B Transistors):</b> تسريع الشبكات العصبية والـ GenAI.",
                gpu: "🎮 <b>GPU Shaders (35B Transistors):</b> معالجة 3D والرسوميات المتوازية.",
                sram: "💾 <b>L3 Cache SRAM (128MB):</b> ذاكرة ملاصقة للمعالج بأقل زمن وصول."
            };
            document.querySelectorAll("#fabDieBlocks button").forEach(b => {
                b.onclick = () => { document.getElementById("fabBlockInfo").innerHTML = blkDetails[b.getAttribute("data-blk")]; };
            });
            const updateNm = () => {
                const idx = +document.getElementById("fabNmSlider").value;
                document.getElementById("fabNmVal").textContent = nodes[idx].name;
                document.getElementById("fabNmStats").textContent = "⚡ الكثافة: " + nodes[idx].density;
            };
            document.getElementById("fabNmSlider").oninput = updateNm;
            updateNm();

            if (window.THREE) init3dCleanroom();
            else {
                const sc = document.createElement("script");
                sc.src = "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.min.js";
                sc.onload = init3dCleanroom;
                document.head.appendChild(sc);
            }
        } else if (toolType === "edgeCloud") {
            tag.textContent = "📡 مختبر الحوسبة الطرفية (Edge Computing vs Cloud)";
            title.textContent = "محاكي الحوسبة الطرفية (Edge AI) مقابل السحابة";
            body.innerHTML = `
                <div style="display:flex;gap:10px;align-items:center;background:var(--bg-subcard);padding:8px 10px;border-radius:12px;border:1px solid var(--border-color);margin-bottom:10px;">
                    <img src="https://tps-elektronik.com/wp-content/uploads/2026/11/Data-Center-Server-Rack-Cabinet-for-Factory-Edge-Computing-1-1.jpg" alt="سيرفر الحوسبة الطرفية" style="width:76px;height:56px;object-fit:cover;border-radius:8px;flex-shrink:0;" onerror="this.style.display='none'">
                    <div style="font-size:.8rem;line-height:1.45;">
                        <strong>الحوسبة الطرفية (Edge Computing):</strong> تعني معالجة بيانات الذكاء الاصطناعي داخل الجهاز أو السيرفر القريب بدلاً من إرسالها لسحابة بعيدة لتقليل التأخير وحماية الخصوصية.
                    </div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                    <select id="ecMode" style="padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                        <option value="edge">⚡ معالجة طرفية (Edge NPU)</option>
                        <option value="cloud">☁️ معالجة سحابية (Cloud GPU)</option>
                    </select>
                    <select id="ecNet" style="padding:8px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-weight:700;">
                        <option value="online">🟢 الإنترنت متصل (5G)</option>
                        <option value="offline">🔴 الإنترنت مقطوع (Offline)</option>
                    </select>
                </div>
                <div style="background:#0f172a;border-radius:14px;padding:12px;border:1.5px solid #38bdf8;margin-bottom:10px;">
                    <svg viewBox="0 0 420 90" style="width:100%;height:auto;display:block;">
                        <line x1="75" y1="45" x2="210" y2="45" stroke="#334155" stroke-width="3" stroke-dasharray="5 4"/>
                        <line x1="210" y1="45" x2="345" y2="45" stroke="#334155" stroke-width="3" stroke-dasharray="5 4"/>
                        <circle id="ecPacket" cx="75" cy="45" r="7" fill="#10b981"/>
                        <rect x="20" y="20" width="60" height="50" rx="10" fill="#1e293b" stroke="#38bdf8"/>
                        <text x="50" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">📱 Edge</text>
                        <rect x="180" y="20" width="60" height="50" rx="10" fill="#1e293b" stroke="#fbbf24"/>
                        <text x="210" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">📡 5G</text>
                        <rect x="335" y="20" width="65" height="50" rx="10" fill="#1e293b" stroke="#a855f7"/>
                        <text x="367" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">☁️ Cloud</text>
                    </svg>
                </div>
                <button type="button" class="btn btn-primary" id="ecRunBtn" style="width:100%;margin-bottom:8px;">🚀 إرسال مهمة ذكاء اصطناعي الآن</button>
                <div id="ecOut" class="guide-item" style="font-size:.84rem;">اختر الوضع واضغط تشغيل لمقارنة زمن الاستجابة (Latency) والخصوصية.</div>
            `;
            document.getElementById("ecRunBtn").onclick = () => {
                const mode = document.getElementById("ecMode").value;
                const net = document.getElementById("ecNet").value;
                const pkt = document.getElementById("ecPacket");
                const out = document.getElementById("ecOut");
                if (mode === "edge") {
                    pkt.setAttribute("cx", "75");
                    pkt.setAttribute("fill", "#10b981");
                    out.innerHTML = `✅ <strong>نجحت المعالجة الطرفية (Edge AI)!</strong><br>• زمن الاستجابة: <b>3 ms</b> (فوري لفرملة السيارات والروبوتات)<br>• الخصوصية: <b>100% محلي</b> (لم تغادر البيانات جهازك)<br>• حالة الإنترنت: يعمل بكفاءة حتى مع انقطاع الشبكة!`;
                } else if (net === "offline") {
                    pkt.setAttribute("cx", "145");
                    pkt.setAttribute("fill", "#ef4444");
                    out.innerHTML = `❌ <strong>فشلت السحابة!</strong> الإنترنت مقطوع ولا يمكن الوصول لسيرفر Cloud GPU. هنا تظهر أهمية الحوسبة الطرفية (Edge).`;
                } else {
                    pkt.setAttribute("cx", "345");
                    pkt.setAttribute("fill", "#a855f7");
                    out.innerHTML = `☁️ <strong>تمت المعالجة السحابية (Cloud AI):</strong><br>• زمن الاستجابة: <b>120 ms</b> (رحلة ذهاب وعودة عبر الشبكة)<br>• الميزة: قدرة حوسبية ضخمة لتدريب النماذج العملاقة (LLMs).`;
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
            tag.textContent = "🔢 مختبر لغة الآلة والأنظمة العددية";
            title.textContent = "محول النظام الثنائي (Binary 8-Bit) والست عشري وASCII";
            body.innerHTML = `
                <p style="font-size:.86rem;color:var(--text-muted);margin-bottom:10px;">اضغط على أي بت (Bit) لتبديله بين 0 و 1 وشاهد كيف يفهم المعالج الأرقام والحروف:</p>
                <div id="binSwitches" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:12px;direction:ltr;"></div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                    <div class="guide-item"><strong>العشري (Decimal):</strong> <span id="binDecOut" style="font-size:1.1rem;color:var(--primary);font-weight:900;">65</span></div>
                    <div class="guide-item"><strong>الست عشري (Hex):</strong> <span id="binHexOut" style="font-size:1.1rem;color:#7c3aed;font-weight:900;">0x41</span></div>
                    <div class="guide-item"><strong>الثنائي (Binary):</strong> <span id="binStrOut" style="font-family:monospace;font-weight:800;">01000001</span></div>
                    <div class="guide-item"><strong>حرف ASCII:</strong> <span id="binAscOut" style="font-size:1.2rem;color:#059669;font-weight:900;">A</span></div>
                </div>
                <input type="number" id="binDecInput" min="0" max="255" value="65" placeholder="أدخل رقماً من 0 إلى 255" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);">
            `;
            let bits = [0, 1, 0, 0, 0, 0, 0, 1];
            const weights = [128, 64, 32, 16, 8, 4, 2, 1];
            const renderBits = () => {
                const wrap = document.getElementById("binSwitches");
                wrap.innerHTML = bits.map((b, i) => `
                    <button type="button" data-bi="${i}" style="padding:8px 2px;border-radius:10px;border:1.5px solid ${b ? '#10b981' : '#cbd5e1'};background:${b ? '#064e3b' : '#0f172a'};color:${b ? '#34d399' : '#94a3b8'};font-family:monospace;font-weight:900;cursor:pointer;">
                        <div style="font-size:1rem;">${b}</div>
                        <div style="font-size:.65rem;opacity:.8;">${weights[i]}</div>
                    </button>
                `).join("");
                wrap.querySelectorAll("button").forEach(btn => {
                    btn.onclick = () => {
                        const idx = +btn.getAttribute("data-bi");
                        bits[idx] = bits[idx] ? 0 : 1;
                        syncOut();
                    };
                });
            };
            const syncOut = () => {
                renderBits();
                const val = bits.reduce((acc, b, i) => acc + b * weights[i], 0);
                document.getElementById("binDecOut").textContent = val;
                document.getElementById("binHexOut").textContent = "0x" + val.toString(16).toUpperCase().padStart(2, "0");
                document.getElementById("binStrOut").textContent = bits.join("");
                document.getElementById("binAscOut").textContent = (val >= 32 && val <= 126) ? String.fromCharCode(val) : "تحكم (Non-print)";
                document.getElementById("binDecInput").value = val;
            };
            document.getElementById("binDecInput").oninput = (e) => {
                let v = Math.max(0, Math.min(255, parseInt(e.target.value || "0", 10) || 0));
                bits = weights.map(w => ((v & w) ? 1 : 0));
                syncOut();
            };
            syncOut();
        } else if (toolType === "regexLab") {
            tag.textContent = "🔍 مختبر التعبيرات النمطية";
            title.textContent = "اختبار أنماط Regex الحية (Live Regex Tester)";
            body.innerHTML = `
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                    <button type="button" class="btn btn-outline" id="rxEmail">📧 بريد إلكتروني</button>
                    <button type="button" class="btn btn-outline" id="rxPhone">📱 أرقام هواتف</button>
                    <button type="button" class="btn btn-outline" id="rxNum">🔢 أرقام فقط</button>
                </div>
                <input id="rxPattern" type="text" dir="ltr" value="[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border-color);background:#0f172a;color:#38bdf8;font-family:monospace;margin-bottom:8px;">
                <textarea id="rxText" rows="4" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);">تواصل معنا عبر info@jaafaria2027.edu.eg أو support@ai-lab.com — الهاتف: 01055212909</textarea>
                <div id="rxResult" style="margin-top:10px;padding:12px;border-radius:12px;background:var(--bg-subcard);border:1px solid var(--border-color);font-size:.88rem;line-height:1.7;"></div>
            `;
            const runRx = () => {
                const pat = document.getElementById("rxPattern").value;
                const txt = document.getElementById("rxText").value;
                const out = document.getElementById("rxResult");
                try {
                    const re = new RegExp(pat, "g");
                    const matches = txt.match(re) || [];
                    const safe = txt.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
                    const highlighted = pat ? safe.replace(new RegExp(pat, "g"), m => `<mark style="background:#fde047;color:#0f172a;padding:1px 4px;border-radius:4px;font-weight:800;">${m}</mark>`) : safe;
                    out.innerHTML = `<div style="margin-bottom:6px;font-weight:800;color:#059669;">✅ عدد التطابقات: ${matches.length}</div><div>${highlighted}</div>`;
                } catch (err) {
                    out.innerHTML = `<span style="color:#dc2626;font-weight:700;">⚠️ خطأ في النمط: ${err.message}</span>`;
                }
            };
            document.getElementById("rxPattern").oninput = runRx;
            document.getElementById("rxText").oninput = runRx;
            document.getElementById("rxEmail").onclick = () => { document.getElementById("rxPattern").value = "[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}"; runRx(); };
            document.getElementById("rxPhone").onclick = () => { document.getElementById("rxPattern").value = "01[0125][0-9]{8}"; runRx(); };
            document.getElementById("rxNum").onclick = () => { document.getElementById("rxPattern").value = "\\d+"; runRx(); };
            runRx();
        } else if (toolType === "algoLab") {
            tag.textContent = "⚡ ملعب الخوارزميات";
            title.textContent = "محاكي خوارزميات الترتيب البصري (Sorting Visualizer)";
            body.innerHTML = `
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                    <button type="button" class="btn btn-primary" id="algoBubble">🫧 ترتيب الفقاعة (Bubble Sort)</button>
                    <button type="button" class="btn btn-outline" id="algoSelect">🎯 ترتيب الاختيار (Selection)</button>
                    <button type="button" class="btn btn-outline" id="algoShuffle">🔀 خلط الأرقام</button>
                </div>
                <div id="algoBars" style="display:flex;align-items:flex-end;justify-content:center;gap:6px;height:170px;padding:12px;border-radius:14px;background:#0f172a;border:1.5px solid #334155;"></div>
                <div id="algoStatus" style="margin-top:8px;font-size:.85rem;font-weight:700;color:var(--primary);text-align:center;">اضغط على خوارزمية لبدء الترتيب البصري خطوة بخطوة</div>
            `;
            let arr = [45, 90, 22, 74, 15, 60, 88, 34, 52, 98, 28, 66];
            let sorting = false;
            const drawBars = (hiA = -1, hiB = -1, done = false) => {
                const box = document.getElementById("algoBars");
                if (!box) return;
                box.innerHTML = arr.map((v, i) => {
                    const bg = done ? "#10b981" : (i === hiA || i === hiB ? "#f59e0b" : "#38bdf8");
                    return `<div style="flex:1;height:${v}%;background:${bg};border-radius:6px 6px 0 0;display:flex;align-items:flex-end;justify-content:center;color:#0f172a;font-size:.68rem;font-weight:900;padding-bottom:2px;transition:height .15s;">${v}</div>`;
                }).join("");
            };
            const sleep = ms => new Promise(r => setTimeout(r, ms));
            document.getElementById("algoShuffle").onclick = () => {
                if (sorting) return;
                arr = Array.from({ length: 12 }, () => Math.floor(Math.random() * 85) + 12);
                document.getElementById("algoStatus").textContent = "تم توليد مصفوفة عشوائية جديدة!";
                drawBars();
            };
            document.getElementById("algoBubble").onclick = async () => {
                if (sorting) return;
                sorting = true;
                let ops = 0;
                for (let i = 0; i < arr.length; i++) {
                    for (let j = 0; j < arr.length - i - 1; j++) {
                        ops++;
                        drawBars(j, j + 1);
                        await sleep(90);
                        if (arr[j] > arr[j + 1]) {
                            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                            drawBars(j, j + 1);
                            await sleep(90);
                        }
                    }
                }
                drawBars(-1, -1, true);
                document.getElementById("algoStatus").textContent = `✅ اكتمل Bubble Sort في ${ops} مقارنة!`;
                sorting = false;
            };
            document.getElementById("algoSelect").onclick = async () => {
                if (sorting) return;
                sorting = true;
                let ops = 0;
                for (let i = 0; i < arr.length; i++) {
                    let minIdx = i;
                    for (let j = i + 1; j < arr.length; j++) {
                        ops++;
                        drawBars(minIdx, j);
                        await sleep(90);
                        if (arr[j] < arr[minIdx]) minIdx = j;
                    }
                    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                }
                drawBars(-1, -1, true);
                document.getElementById("algoStatus").textContent = `✅ اكتمل Selection Sort في ${ops} مقارنة!`;
                sorting = false;
            };
            drawBars();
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
            tag.textContent = "🌍 مركز التكنولوجيا الفائق • صور + آلية العمل + التصنيع + محاكاة";
            title.textContent = "موسوعة التكنولوجيا الحقيقية (كيف تعمل وكيف تُصنع؟)";
            body.innerHTML = `
                <div id="tdTabs" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;"></div>
                <div style="position:relative;width:100%;height:170px;border-radius:14px;overflow:hidden;border:1.5px solid #38bdf8;margin-bottom:10px;background:#020617;">
                    <img id="tdHeroImg" src="" alt="" style="width:100%;height:100%;object-fit:cover;display:block;">
                    <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(2,6,23,0.94), rgba(2,6,23,0.08));"></div>
                    <div id="tdHeroBadge" style="position:absolute;bottom:10px;right:12px;left:12px;color:#fff;font-weight:900;font-size:.96rem;"></div>
                </div>
                <div style="display:flex;gap:6px;margin-bottom:8px;" id="tdSubTabs">
                    <button type="button" class="btn btn-primary" data-sub="how" style="flex:1;padding:6px 4px;font-size:.76rem;">⚙️ كيف تعمل؟</button>
                    <button type="button" class="btn btn-outline" data-sub="mfg" style="flex:1;padding:6px 4px;font-size:.76rem;">🏭 كيف تُصنع؟</button>
                    <button type="button" class="btn btn-outline" data-sub="sim" style="flex:1;padding:6px 4px;font-size:.76rem;">⚡ محاكاة حية</button>
                </div>
                <div id="tdCard" style="padding:12px 14px;border-radius:14px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font-size:.83rem;line-height:1.68;margin-bottom:10px;"></div>
                <button type="button" class="btn btn-primary" id="tdAskAi" style="width:100%;">🤖 اسأل المساعد الذكي عن تفاصيل هذا المجال</button>
            `;
            const domains = [
                {
                    btn: "🛡️ الحربي", title: "🛡️ التكنولوجيا في المجال الحربي والدفاعي",
                    img: "https://www.flysight.it/wp-content/uploads/2023/09/UAV-surveillance.jpg",
                    how: [
                        "<b>1. الاستشعار والرادار (AESA):</b> ترسل مصفوفة هوائيات آلاف النبضات وتحلل الارتداد لتحديد سرعة واتجاه الهدف في مللي ثانية.",
                        "<b>2. الرؤية الحاسوبية (Edge AI):</b> تعالج الطائرة المسيرة الفيديو محلياً على شريحة NPU لتمييز المركبات والتضاريس دون الحاجة للإنترنت.",
                        "<b>3. التشفير والأمن السيبراني:</b> تتبادل الوحدات بياناتها بتشفير AES-256 وقنوات قفز ترددي لمنع الاختراق والتشويش."
                    ],
                    mfg: [
                        "<b>• الهيكل:</b> يُصنع من ألياف الكربون والتيتانيوم ليكون خفيفاً جداً ومخفياً عن موجات الرادار (Stealth).",
                        "<b>• العقل الإلكتروني:</b> شرائح سيليكون عسكرية تتحمل الحرارة الشديدة والتشويش الكهرومغناطيسي.",
                        "<b>• الكاميرات الحرارية:</b> عدسات جيرمانيوم تكشف الحرارة ليلاً من مسافات تتجاوز 20 كم."
                    ],
                    simLabel: "📡 تشغيل مسح رادار AI فوري",
                    simRun: () => {
                        const targets = Math.floor(Math.random() * 4) + 2;
                        const lat = (Math.random() * 2 + 1.2).toFixed(1);
                        return `🟢 <b>[RADAR + EDGE AI SCAN]</b><br>• تم رصد <b>${targets}</b> أهداف متحركة على مسافة 42 كم<br>• زمن التحليل والتصنيف بالـ NPU: <b>${lat} ms</b><br>• حالة التشفير: <b>AES-256 مؤمّن</b>`;
                    }
                },
                {
                    btn: "🎓 التعليمي", title: "🎓 التكنولوجيا والواقع الافتراضي في التعليم",
                    img: "https://imageio.forbes.com/specials-images/imageserve/661d9cc4bace4cf00025decf/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
                    how: [
                        "<b>1. الواقع الافتراضي (VR/AR):</b> شاشات Micro-OLED عالية التردد تعرض بيئة 3D تفاعلية مع تتبع حركة الرأس واليدين.",
                        "<b>2. المعلم الذكي (Adaptive AI):</b> يحلل إجابات الطالب ويكيف صعوبة الأسئلة والشرح حسب نقاط قوته وضعفه.",
                        "<b>3. المحاكاة الآمنة:</b> تشغيل تجارب كيميائية وهندسية فيزيائياً داخل المتصفح أو النظارة بدون أي مخاطر."
                    ],
                    mfg: [
                        "<b>• النظارات التعليمية:</b> عدسات Pancake رقيقة، مستشعرات جيروسكوب 6-DoF، ومعالج رسوميات مدمج.",
                        "<b>• السيرفرات التعليمية:</b> منصات ويب سحابية (Cloud + PWA) تعمل على أي هاتف أو تابلت مدرسي.",
                        "<b>• نماذج التقييم:</b> تدريب نماذج لغوية على المناهج الدراسية الموثقة لمنع الهلوسة."
                    ],
                    simLabel: "🧠 اختبار ضبط مستوى الطالب بالـ AI",
                    simRun: () => {
                        const score = Math.floor(Math.random() * 25) + 75;
                        return `🎓 <b>[AI TUTOR ENGINE]</b><br>• نسبة استيعاب الطالب الحالية: <b>${score}%</b><br>• التوصية التلقائية: <b>فتح معمل المحاكاة المتقدم + مراجعة سريعة</b>`;
                    }
                },
                {
                    btn: "🏭 الصناعي", title: "🏭 المصانع الذكية والروبوتات (Industry 4.0)",
                    img: "https://robodk.com/blog/wp-content/uploads/2023/07/iStock-867944730.jpg",
                    how: [
                        "<b>1. الأذرع الروبوتية (6-Axis):</b> تتحرك بمحركات Servo دقيقة متصلة بوحدة تحكم PLC وتكرر نفس الحركة بدقة 0.02 مم.",
                        "<b>2. الصيانة التنبؤية:</b> حساسات اهتزاز وحرارة ترسل البيانات لنموذج ML يتنبأ بالعطل قبل حدوثه بأيام.",
                        "<b>3. التوأم الرقمي:</b> نسخة 3D حية من المصنع لاختبار التعديلات قبل إيقاف خط الإنتاج."
                    ],
                    mfg: [
                        "<b>• المفاصل والمحركات:</b> سبائك ألمنيوم وفولاذ مقوّى مع تروس Harmonic Drive خالية من الاهتزاز.",
                        "<b>• الحساسات الصناعية:</b> أجهزة LiDAR وكاميرات فحص ليزري تكشف أي عيب تصنيع في 5 مللي ثانية.",
                        "<b>• الشبكة الصناعية:</b> اتصال 5G خاص داخل المصنع لضمان استجابة لحظية."
                    ],
                    simLabel: "⚙️ فحص خط الإنتاج بالصيانة التنبؤية",
                    simRun: () => {
                        const temp = (Math.random() * 14 + 42).toFixed(1);
                        const ok = parseFloat(temp) < 52;
                        return `🏭 <b>[PREDICTIVE AI SENSOR]</b><br>• حرارة المحرك #4: <b>${temp}°C</b> | الاهتزاز: <b>طبيعي</b><br>• القرار: <b>${ok ? '✅ الخط يعمل بكفاءة 99.4%' : '⚠️ تحذير مبكر: جدول صيانة خلال 48 ساعة'}</b>`;
                    }
                },
                {
                    btn: "🏥 الطبي", title: "🏥 الجراحة الروبوتية والذكاء الاصطناعي الطبي",
                    img: "https://news.cornell.edu/sites/default/files/styles/story_thumbnail_xlarge/public/2018-11/1102_robotic_surgery.jpg?itok=D-gQdi6m",
                    how: [
                        "<b>1. الجراحة الروبوتية:</b> يجلس الجراح أمام وحدة تحكم 3D مكبرة 10x، وتُترجم حركة يده إلى حركة مجهرية خالية من الرعشة.",
                        "<b>2. تشخيص الأشعة بالـ DL:</b> الشبكات العصبية الالتفافية (CNN) تفحص صور الأشعة المقطعية لاكتشاف الأورام بدقة عالية.",
                        "<b>3. اكتشاف الأدوية:</b> نماذج الذكاء الاصطناعي تحاكي ارتباط الجزيئات بالبروتينات لاختصار سنوات البحث."
                    ],
                    mfg: [
                        "<b>• الأذرع الجراحية:</b> تيتانيوم طبي مقاوم للتآكل والتعقيم مع كابلات ألياف بصرية وكاميرا 3D مزدوجة.",
                        "<b>• قواعد البيانات الطبية:</b> ملايين صور الأشعة المشفرة والمراجعة من أطباء متخصصين لتدريب النموذج.",
                        "<b>• معايير الأمان:</b> أنظمة طوارئ مزدوجة تمنع أي حركة مفاجئة أثناء العملية."
                    ],
                    simLabel: "🩺 محاكاة دقة الذراع الجراحية وفحص الأشعة",
                    simRun: () => {
                        return `🏥 <b>[SURGICAL AI ASSIST]</b><br>• تثبيت رعشة اليد: <b>نشط (دقة 0.1 مم)</b><br>• فحص الأشعة بالشبكة العصبية: <b>مكتمل في 0.4 ثانية</b>`;
                    }
                },
                {
                    btn: "🚀 الفضاء", title: "🚀 استكشاف الفضاء والصواريخ ذاتية الهبوط",
                    img: "https://cdn.mos.cms.futurecdn.net/s7d6tYjEiT2BPP7EvfnRDc.jpg",
                    how: [
                        "<b>1. التوجيه الذاتي (GNC):</b> حواسيب ثلاثية التكرار تحسب السرعة والرياح والارتفاع 100 مرة في الثانية.",
                        "<b>2. الدفع العكسي:</b> يُعاد إشعال المحرك وتتحرك الزعانف الشبكية (Grid Fins) لتوجيه الصاروخ لمنصة الهبوط.",
                        "<b>3. الطاقة النظيفة والزراعة:</b> أقمار الاستشعار تراقب رطوبة التربة والطقس لتوجيه شبكات الري والطاقة."
                    ],
                    mfg: [
                        "<b>• الخزانات:</b> سبائك ألمنيوم-ليثيوم وألياف كربون تتحمل ضغطاً وحرارة تتجاوز 3000°C.",
                        "<b>• المحركات:</b> تُطبع أجزاء غرف الاحتراق بتقنية الطباعة ثلاثية الأبعاد للمعادن (Inconel).",
                        "<b>• الحواسيب الفضائية:</b> معالجات محمية ضد الإشعاع الكوني (Radiation-Hardened)."
                    ],
                    simLabel: "🚀 محاكاة هبوط صاروخ ذاتياً (Auto-Land)",
                    simRun: () => {
                        return `🚀 <b>[FALCON GNC TELEMETRY]</b><br>• الارتفاع: <b>0.0 m</b> | السرعة الرأسية: <b>1.1 m/s</b><br>• النتيجة: <b>✅ هبوط مثالي على المنصة بدقة 0.3 متر!</b>`;
                    }
                },
                {
                    btn: "✨ المستحيل", title: "✨ الحوسبة الكمية وصنع المستحيل",
                    img: "https://postquantum.com/wp-content/uploads/2018/12/Superconducting-Quantum-Computer-scaled.jpg",
                    how: [
                        "<b>1. التراكب الكمي (Superposition):</b> عكس الـ Bit العادي (0 أو 1)، الـ Qubit يكون 0 و 1 معاً في نفس اللحظة.",
                        "<b>2. التشابك الكمي (Entanglement):</b> ربط الـ Qubits معاً لمعالجة ملايين الاحتمالات بالتوازي الفائق.",
                        "<b>3. واجهات الدماغ (BCI):</b> أقطاب دقيقة تقرأ الإشارات العصبية وتترجمها لأوامر رقمية بالذكاء الاصطناعي."
                    ],
                    mfg: [
                        "<b>• التبريد الفائق (Dilution Fridge):</b> ثريا من النحاس المطلي بالذهب تبرد المعالج الكمي لـ <b>-273.13°C</b> (أبرد من الفضاء!).",
                        "<b>• الشريحة الكمية:</b> مصنوعة من الألومنيوم فائق التوصيل أو النيوبيوم على رقاقة سيليكون نقية.",
                        "<b>• العزل التام:</b> دروع مغناطيسية تحمي الـ Qubits من أي اهتزاز أو إشارة خارجية."
                    ],
                    simLabel: "⚛️ حساب قوة الحوسبة الكمية (Qubit Power)",
                    simRun: () => {
                        const q = 50;
                        return `⚛️ <b>[QUANTUM PROCESSOR]</b><br>• عدد الكيوبتات: <b>${q} Qubits</b><br>• الحالات المتوازية (2⁵⁰): <b>1,125,899,906,842,624 حالة في لحظة واحدة!</b>`;
                    }
                }
            ];
            let activeIdx = 0;
            let subMode = "how";
            const renderDomain = () => {
                document.getElementById("tdTabs").innerHTML = domains.map((d, i) => `
                    <button type="button" data-di="${i}" style="padding:7px 4px;border-radius:10px;border:1.5px solid ${i === activeIdx ? '#38bdf8' : 'var(--border-color)'};background:${i === activeIdx ? 'rgba(56,189,248,0.18)' : 'var(--bg-subcard)'};color:var(--text-main);font-size:.75rem;font-weight:800;cursor:pointer;">${d.btn}</button>
                `).join("");
                const cur = domains[activeIdx];
                const imgEl = document.getElementById("tdHeroImg");
                imgEl.src = cur.img;
                imgEl.alt = cur.title;
                document.getElementById("tdHeroBadge").textContent = cur.title;

                document.querySelectorAll("#tdSubTabs button").forEach(b => {
                    const isAct = b.getAttribute("data-sub") === subMode;
                    b.className = isAct ? "btn btn-primary" : "btn btn-outline";
                });

                const card = document.getElementById("tdCard");
                if (subMode === "how") {
                    card.innerHTML = `<div style="color:#38bdf8;font-weight:800;margin-bottom:6px;">⚙️ آلية العمل والتشغيل:</div>` + cur.how.join("<br>");
                } else if (subMode === "mfg") {
                    card.innerHTML = `<div style="color:#fbbf24;font-weight:800;margin-bottom:6px;">🏭 المواد وخطوات التصنيع الحقيقية:</div>` + cur.mfg.join("<br>");
                } else {
                    card.innerHTML = `<button type="button" class="btn btn-primary" id="tdSimBtn" style="width:100%;margin-bottom:8px;">${cur.simLabel}</button><div id="tdSimOut" style="font-family:monospace;font-size:.8rem;color:#34d399;">اضغط لتشغيل المحاكاة الحية لهذا المجال...</div>`;
                    document.getElementById("tdSimBtn").onclick = () => {
                        document.getElementById("tdSimOut").innerHTML = cur.simRun();
                    };
                }

                document.querySelectorAll("#tdTabs button").forEach(b => {
                    b.onclick = () => { activeIdx = +b.getAttribute("data-di"); renderDomain(); };
                });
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
            tag.textContent = "👁️ مختبر الرؤية الحاسوبية (Computer Vision CNN)";
            title.textContent = "ارسم بيدك وشاهد الشبكة العصبية تتعرف على الرقم لحظياً";
            body.innerHTML = `
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                    <button type="button" class="btn btn-outline" id="cvPreset1">1️⃣ رقم 1</button>
                    <button type="button" class="btn btn-outline" id="cvPreset0">0️⃣ رقم 0</button>
                    <button type="button" class="btn btn-outline" id="cvPresetX">❌ حرف X</button>
                    <button type="button" class="btn btn-outline" id="cvClear">🗑️ مسح اللوحة</button>
                </div>
                <div style="display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;">
                    <div id="cvGrid" style="display:grid;grid-template-columns:repeat(7,28px);gap:3px;padding:8px;background:#020617;border-radius:12px;border:2px solid #38bdf8;direction:ltr;"></div>
                    <div style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:14px;border:1px solid #334155;">
                        <div style="font-size:.82rem;font-weight:800;color:#38bdf8;margin-bottom:8px;">📊 مخرجات طبقة Softmax (التوقع اللحظي):</div>
                        <div id="cvProbs" style="display:grid;gap:7px;font-size:.8rem;"></div>
                    </div>
                </div>
            `;
            let grid = Array(49).fill(0);
            const templates = {
                "1": [0,0,0,1,0,0,0, 0,0,1,1,0,0,0, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 0,1,1,1,1,1,0],
                "0": [0,1,1,1,1,1,0, 1,1,0,0,0,1,1, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 1,1,0,0,0,1,1, 0,1,1,1,1,1,0],
                "X": [1,0,0,0,0,0,1, 0,1,0,0,0,1,0, 0,0,1,0,1,0,0, 0,0,0,1,0,0,0, 0,0,1,0,1,0,0, 0,1,0,0,0,1,0, 1,0,0,0,0,0,1]
            };
            const simScore = (tpl) => {
                let match = 0;
                for (let i = 0; i < 49; i++) if (grid[i] === tpl[i]) match++;
                return Math.max(1, Math.round((match / 49) * 100));
            };
            const renderCv = () => {
                const box = document.getElementById("cvGrid");
                box.innerHTML = grid.map((v, i) => `
                    <div data-ci="${i}" style="width:28px;height:28px;border-radius:5px;cursor:pointer;background:${v ? '#38bdf8' : '#1e293b'};box-shadow:${v ? '0 0 8px #38bdf8' : 'none'};"></div>
                `).join("");
                box.querySelectorAll("[data-ci]").forEach(c => {
                    c.onclick = () => { const idx = +c.getAttribute("data-ci"); grid[idx] = grid[idx] ? 0 : 1; renderCv(); };
                });
                const s1 = simScore(templates["1"]), s0 = simScore(templates["0"]), sX = simScore(templates["X"]);
                const sum = s1 + s0 + sX;
                const rows = [
                    { name: "رقم 1 (Vertical Edge)", p: Math.round((s1 / sum) * 100), col: "#38bdf8" },
                    { name: "رقم 0 (Loop Contour)", p: Math.round((s0 / sum) * 100), col: "#10b981" },
                    { name: "حرف X (Diagonal Cross)", p: Math.round((sX / sum) * 100), col: "#a855f7" }
                ];
                document.getElementById("cvProbs").innerHTML = rows.map(r => `
                    <div>
                        <div style="display:flex;justify-content:space-between;"><span>${r.name}</span><b>${r.p}%</b></div>
                        <div style="height:8px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:2px;"><div style="width:${r.p}%;height:100%;background:${r.col};transition:width .2s;"></div></div>
                    </div>
                `).join("");
            };
            document.getElementById("cvPreset1").onclick = () => { grid = [...templates["1"]]; renderCv(); };
            document.getElementById("cvPreset0").onclick = () => { grid = [...templates["0"]]; renderCv(); };
            document.getElementById("cvPresetX").onclick = () => { grid = [...templates["X"]]; renderCv(); };
            document.getElementById("cvClear").onclick = () => { grid = Array(49).fill(0); renderCv(); };
            grid = [...templates["1"]];
            renderCv();
        } else if (toolType === "glossary") {
            tag.textContent = "📚 مزيد من المعلومات";
            title.textContent = "قاموس المصطلحات البرمجية والذكاء الاصطناعي";
            body.innerHTML = `
                <div style="display:grid;gap:10px;">
                    <div class="guide-item"><strong>🤖 AI (الذكاء الاصطناعي):</strong> المظلة الشاملة لبناء أنظمة تحاكي القدرات الذهنية البشرية في الاستدلال والتصنيف واتخاذ القرار.</div>
                    <div class="guide-item"><strong>📊 ML (التعلم الآلي):</strong> فرع من AI تتعلم فيه الخوارزميات الأنماط من البيانات المسماة دون برمجة كل قاعدة يدوياً.</div>
                    <div class="guide-item"><strong>🧠 DL (التعلم العميق):</strong> فرع من ML يعتمد على الشبكات العصبية متعددة الطبقات لاستخلاص السمات المعقدة تلقائياً.</div>
                    <div class="guide-item"><strong>✨ GenAI (الذكاء الاصطناعي التوليدي):</strong> نماذج قادرة على إنتاج نصوص وأكواد وصور جديدة مثل نماذج Gemini.</div>
                    <div class="guide-item"><strong>🔌 API (واجهة برمجة التطبيقات):</strong> جسر برمجي يربط موقعك بسيرفرات عالمية مثل Google Gemini لإرسال الأسئلة واستقبال الإجابات.</div>
                    <div class="guide-item"><strong>⚠️ Hallucination (الهلوسة):</strong> إنتاج النموذج لمعلومة غير دقيقة بثقة عالية، مما يتطلب مراجعة المبرمج وتحققاً مستمراً.</div>
                </div>
            `;
        }

        if (document.documentElement.lang === "en" && typeof window.translateAllPageNodes === "function") window.translateAllPageNodes("en");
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
                <div><strong>5</strong>محاور</div>
                <div><strong>7</strong>مراجع</div>
                <div><strong>2027</strong>البكالوريا</div>
            </div>

            <span class="j-opt-label">💻 المحررات البرمجية الكاملة</span>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jDevHtml">🌐 محرر HTML</button>
                <button type="button" class="j-opt-btn" id="jDevCss">🎨 محرر CSS</button>
                <button type="button" class="j-opt-btn" id="jDevJs">⚡ محرر JS</button>
                <button type="button" class="j-opt-btn" id="jDevPy">🐍 محرر Python</button>
            </div>
            <a class="j-opt-btn" href="https://vscode.dev/" target="_blank" rel="noopener noreferrer" style="text-decoration:none;border-color:#0284c7;">
                <span>💙 فتح Visual Studio Code (Web)</span><span>↗</span>
            </a>

            <span class="j-opt-label">🔬 مختبرات التكنولوجيا والهاردوير</span>
            <button type="button" class="j-opt-btn" id="jTechPc"><span>🖥️ الكيسة الحقيقية (تركيب وفك وتشغيل)</span><span>⚡</span></button>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jTechZeroOne">🔌 لغة 0 و 1</button>
                <button type="button" class="j-opt-btn" id="jTechDomains">🌍 مجالات التكنولوجيا</button>
            </div>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jTechFab">🏭 تصنيع الشرائح</button>
                <button type="button" class="j-opt-btn" id="jTechEdge">📡 الحوسبة الطرفية</button>
            </div>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jTechGates">⚡ بوابات منطقية</button>
                <button type="button" class="j-opt-btn" id="jTechInv">🚀 اختراعات</button>
                <button type="button" class="j-opt-btn" id="jTechNeural">🧠 خلية عصبية</button>
                <button type="button" class="j-opt-btn" id="jTechCpuArch">⚙️ معمارية المعالج</button>
                <button type="button" class="j-opt-btn" id="jTechVision">👁️ الرؤية الحاسوبية</button>
                <button type="button" class="j-opt-btn" id="jTechBinary">🔢 محول Binary</button>
            </div>

            <span class="j-opt-label">🛠️ المعامل البرمجية التفاعلية</span>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jDevSandbox">🧪 مدمج HTML/JS</button>
                <button type="button" class="j-opt-btn" id="jDevJson">📦 فاحص JSON</button>
                <button type="button" class="j-opt-btn" id="jDevSec">🔐 تشفير وباسورد</button>
                <button type="button" class="j-opt-btn" id="jDevColors">🎨 ألوان HEX/RGB</button>
                <button type="button" class="j-opt-btn" id="jDevRegex">🔍 مختبر Regex</button>
                <button type="button" class="j-opt-btn" id="jDevAlgo">⚡ خوارزميات</button>
            </div>
            <button type="button" class="j-opt-btn" id="jDevCodeLab"><span>🔬 مختبر تصنيف البريد (If-Else vs ML)</span><span>⚡</span></button>

            <span class="j-opt-label">🤖 المساعد والمحتوى</span>
            <button type="button" class="j-opt-btn" id="jOptAiChat"><span>🤖 فتح المساعد الذكي المتطور</span><span>←</span></button>
            <button type="button" class="j-opt-btn" id="jOptGlossary"><span>📖 قاموس مصطلحات AI والبرمجة</span><span>←</span></button>
            <button type="button" class="j-opt-btn" id="jOptGuide"><span>⚡ دليل المنصة وفيديو الشرح</span><span>←</span></button>
            <div class="j-opt-grid">
                <button type="button" class="j-opt-btn" id="jOptPdf">📄 ملف البحث</button>
                <button type="button" class="j-opt-btn" id="jOptPres">🎬 العرض 12</button>
            </div>

        `;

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

        drawer.querySelector("#jDevHtml").addEventListener("click", () => { closeDrawer(); openDevToolModal("htmlEditor"); });
        drawer.querySelector("#jDevCss").addEventListener("click", () => { closeDrawer(); openDevToolModal("cssEditor"); });
        drawer.querySelector("#jDevJs").addEventListener("click", () => { closeDrawer(); openDevToolModal("jsEditor"); });
        drawer.querySelector("#jDevPy").addEventListener("click", () => { closeDrawer(); openDevToolModal("pythonEditor"); });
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
        drawer.querySelector("#jTechBinary").addEventListener("click", () => { closeDrawer(); openDevToolModal("binaryLab"); });
        drawer.querySelector("#jDevSandbox").addEventListener("click", () => { closeDrawer(); openDevToolModal("sandbox"); });
        drawer.querySelector("#jDevJson").addEventListener("click", () => { closeDrawer(); openDevToolModal("json"); });
        drawer.querySelector("#jDevSec").addEventListener("click", () => { closeDrawer(); openDevToolModal("security"); });
        drawer.querySelector("#jDevColors").addEventListener("click", () => { closeDrawer(); openDevToolModal("colors"); });
        drawer.querySelector("#jDevRegex").addEventListener("click", () => { closeDrawer(); openDevToolModal("regexLab"); });
        drawer.querySelector("#jDevAlgo").addEventListener("click", () => { closeDrawer(); openDevToolModal("algoLab"); });
        drawer.querySelector("#jOptGlossary").addEventListener("click", () => { closeDrawer(); openDevToolModal("glossary"); });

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

        drawer.querySelector("#jOptGuide").addEventListener("click", () => {
            closeDrawer();
            if (typeof window.openGuideModal === "function") window.openGuideModal();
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

function showPwaInstallBanner() {
    try {
        if (sessionStorage.getItem(PWA_DISMISS_KEY) === '1') return;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return;
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.style.display = 'flex';
}

function dismissPwaBanner() {
    const banner = document.getElementById('pwaInstallBanner');
    if (banner) banner.style.display = 'none';
    try { sessionStorage.setItem(PWA_DISMISS_KEY, '1'); } catch (_) {}
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    setTimeout(showPwaInstallBanner, 3200);
});

window.addEventListener('load', () => {
    setTimeout(() => {
        const isMobileOrTouch = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
        if (deferredInstallPrompt || isMobileOrTouch) {
            showPwaInstallBanner();
        }
    }, 3600);
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    dismissPwaBanner();
    showProToast('✅ تم تثبيت منصة أبحاث البكالوريا كتطبيق بنجاح!');
});

async function installPwaApp() {
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
            showProToast('📲 جاري تثبيت التطبيق...');
            dismissPwaBanner();
        }
        deferredInstallPrompt = null;
        return;
    }
    dismissPwaBanner();
    showProToast('📲 من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق"');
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
        { title: 'محررات الأكواد (HTML / CSS / JS / Python)', desc: 'فتح محرر الأكواد الحقيقي Ace IDE', action: () => openDevToolModal('jsEditor') }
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
        gold: { accent: '#d4af37', soft: 'rgba(212, 175, 55, 0.14)', label: '🏆 الذهبي الأكاديمي' },
        cyan: { accent: '#0284c7', soft: 'rgba(2, 132, 199, 0.14)', label: '💎 الأزرق السيبراني' },
        emerald: { accent: '#10b981', soft: 'rgba(16, 185, 129, 0.14)', label: '🌿 الزمردي' },
        violet: { accent: '#8b5cf6', soft: 'rgba(139, 92, 246, 0.14)', label: '🔮 البنفسجي' }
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
        let modal = document.getElementById('proGlobalSettingsModal');
        const cur = loadGlobalSettings();
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'proGlobalSettingsModal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-box" style="max-width:680px;">
                    <button type="button" class="modal-close" onclick="document.getElementById('proGlobalSettingsModal').classList.remove('open')" aria-label="إغلاق">✕</button>
                    <span class="axis-tag">🌐 مركز التحكم العالمي • Super Settings</span>
                    <h2 style="margin-bottom:6px;">إعدادات المنصة الشاملة</h2>
                    <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px;">خصّص المظهر، الأداء ثلاثي الأبعاد، القراءة، والبيانات كما في كبرى المنصات العالمية.</p>
                    <div id="proGlobalSettingsBody" style="display:grid;gap:12px;"></div>
                </div>
            `;
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
            document.body.appendChild(modal);
        }

        const body = document.getElementById('proGlobalSettingsBody');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        body.innerHTML = `
            <div class="modal-paper-section">
                <strong>🔍 الوصول السريع وتكبير الشاشة</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('proGlobalSettingsModal').classList.remove('open'); openPlatformSearchModal();">🔍 بحث شامل في المنصة (Ctrl+K)</button>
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
                showProToast('✅ تم تغيير لون الهوية بنجاح');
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
            showProToast('↺ تمت استعادة الإعدادات الافتراضية');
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
