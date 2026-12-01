    const SUPABASE_URL = 'https://rjockckvjrfupjihfsqg.supabase.co';
    const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqb2NrY2t2anJmdXBqaWhmc3FnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwMDk1OTEsImV4cCI6MjEwODU4NTU5MX0.VdgFUU9cNDcWLcLxrnLukAYEEGE-Ds9rDacKmgoMTIw';
    
    // تهيئة آمنة لـ Supabase بحيث لا يتوقف التطبيق أبداً إذا ضعف الإنترنت أو تأخر تحميل المكتبة في APK
    let supabaseClient = null;
    try {
        if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
            supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        }
    } catch (e) {
        console.warn('Supabase init warning:', e);
    }

    function getSupabase() {
        if (!supabaseClient && typeof window.supabase !== 'undefined' && window.supabase.createClient) {
            try {
                supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
            } catch (e) {}
        }
        return supabaseClient;
    }

    const subjectNamesDictionary = {
        'quran_tafsir': 'التفسير',
        'quran_ulum': 'علوم القرآن',
        'quran_tajweed': 'التجويد',
        'islamic_iman': 'الإيمان والعقيدة',
        'islamic_hadith': 'الحديث الشريف',
        'islamic_fiqh': 'الفقه الإسلامي',
        'islamic_seerah': 'السيرة النبوية',
        'arabic_nahw': 'النحو والصرف',
        'arabic_qiraa': 'القراءة',
        'arabic_nusus': 'النصوص',
        'arabic_balagha': 'البلاغة',
        'arabic_adab': 'الأدب',
        'english_lessons': 'الدروس (Lessons)',
        'english_grammar': 'القواعد (Grammar)',
        'physics': 'الفيزياء',
        'chemistry': 'الكيمياء',
        'biology': 'الأحياء',
        'math': 'الرياضيات'
    };

    const mainSections = [
        { key: 'quran_main', name: 'القرآن الكريم', icon: '<img src="https://i.postimg.cc/TPKQbTrt/f265e6b2420d61d082c2643d7fca96e1.jpg" alt="القرآن الكريم" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'تفسير، علوم، تجويد', isParent: true, children: [
            { key: 'quran_tafsir', name: 'التفسير', icon: '<img src="https://i.postimg.cc/TPKQbTrt/f265e6b2420d61d082c2643d7fca96e1.jpg" alt="التفسير" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'تفسير الآيات' },
            { key: 'quran_ulum', name: 'علوم القرآن', icon: '<img src="https://i.postimg.cc/TPKQbTrt/f265e6b2420d61d082c2643d7fca96e1.jpg" alt="علوم القرآن" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'مصطلحات ومعارف' },
            { key: 'quran_tajweed', name: 'التجويد', icon: '<img src="https://i.postimg.cc/TPKQbTrt/f265e6b2420d61d082c2643d7fca96e1.jpg" alt="التجويد" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'أحكام التلاوة' }
        ]},
        { key: 'islamic_main', name: 'التربية الإسلامية', icon: '<img src="https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg" alt="التربية الإسلامية" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'إيمان، حديث، فقه، سيرة', isParent: true, children: [
            { key: 'islamic_iman', name: 'الإيمان والعقيدة', icon: '<img src="https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg" alt="الإيمان والعقيدة" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'أصول العقيدة' },
            { key: 'islamic_hadith', name: 'الحديث الشريف', icon: '<img src="https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg" alt="الحديث الشريف" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'السنة النبوية' },
            { key: 'islamic_fiqh', name: 'الفقه الإسلامي', icon: '<img src="https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg" alt="الفقه الإسلامي" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'الأحكام والتشريع' },
            { key: 'islamic_seerah', name: 'السيرة النبوية', icon: '<img src="https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg" alt="السيرة النبوية" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'دروس السيرة العطرة' }
        ]},
        { key: 'arabic_main', name: 'اللغة العربية', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="اللغة العربية" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'نحو، قراءة، بلاغة، أدب', isParent: true, children: [
            { key: 'arabic_nahw', name: 'النحو والصرف', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="النحو والصرف" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'قواعد اللغة العربية' },
            { key: 'arabic_qiraa', name: 'القراءة', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="القراءة" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'المطالعة وفهم المقروء' },
            { key: 'arabic_nusus', name: 'النصوص', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="النصوص" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'النصوص الأدبية والشعرية' },
            { key: 'arabic_balagha', name: 'البلاغة', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="البلاغة" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'علم البيان والبديع' },
            { key: 'arabic_adab', name: 'الأدب', icon: '<img src="https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg" alt="الأدب" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'تاريخ الأدب والنصوص' }
        ]},
        { key: 'english_main', name: 'اللغة الإنجليزية', icon: '<img src="https://i.postimg.cc/pr5t1NbS/5ea003ebe8e2db2dc34ebd3557b6f090.jpg" alt="اللغة الإنجليزية" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'دروس وجرامر', isParent: true, children: [
            { key: 'english_lessons', name: 'الدروس', icon: '<img src="https://i.postimg.cc/pr5t1NbS/5ea003ebe8e2db2dc34ebd3557b6f090.jpg" alt="الدروس" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'Lessons & Readers' },
            { key: 'english_grammar', name: 'القواعد', icon: '<img src="https://i.postimg.cc/pr5t1NbS/5ea003ebe8e2db2dc34ebd3557b6f090.jpg" alt="القواعد" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'Grammar & Exercises' }
        ]},
        { key: 'physics', name: 'الفيزياء', icon: '<img src="https://i.postimg.cc/mkYmrV7q/b2bc31862de337cb1e8f3861954036ff.jpg" alt="الفيزياء" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'المنهج اليمني', isParent: false },
        { key: 'chemistry', name: 'الكيمياء', icon: '<img src="https://i.postimg.cc/D0XtPqLX/2e35bb8fb0e287eed17553d8779b8185.jpg" alt="الكيمياء" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'المنهج اليمني', isParent: false },
        { key: 'biology', name: 'الأحياء', icon: '<img src="https://i.postimg.cc/449MMQHS/d2a4c08aa953db9d20ac3928218ac4c1.jpg" alt="الأحياء" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'علم الأحياء', isParent: false },
        { key: 'math', name: 'الرياضيات', icon: '<img src="https://i.postimg.cc/NjkLxXxf/e0631baf569f1381a4f8eb814f74083c.jpg" alt="الرياضيات" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">', desc: 'جبر وهندسة', isParent: false }
    ];

    let currentUser = { name: '', school: '', province: '', type: 'student' };
    let currentFullQuestionsList = [];
    let currentQuestionsList = [];
    let currentQuestionIndex = 0;
    let userCorrectAnswersCount = 0;
    let currentQuizDetailsLog = [];
    let questionTimerInterval = null;
    let timeLeft = 480;
    let quizStartTime = 0;
    let quizTotalTimeSpent = 0;
    let pendingSubjectKey = '';
    let pendingSubjectName = '';

    // متغيرات مؤقت المذاكرة (Pomodoro)
    let pomodoroInterval = null;
    let pomodoroTimeLeft = 25 * 60;
    let pomodoroInitialMinutes = 25;

    document.addEventListener('DOMContentLoaded', function() {
        renderMainSubjectsGrid();
        loadSavedCustomBackground();
        checkExistingStudentSession();
        checkInAppNotification();
        checkIncomingChallengeLink();
        loadSavedCustomAppLink();
        updateDailyStreak();
        renderTodoList();
    });

    // 1. نظام سلسلة الحماس اليومي (Streak)
    function updateDailyStreak() {
        try {
            const todayStr = new Date().toISOString().split('T')[0];
            let streakData = JSON.parse(localStorage.getItem('imtiyazi_streak_data') || '{"count": 1, "lastDate": ""}');
            if (streakData.lastDate !== todayStr) {
                const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
                if (streakData.lastDate === yesterday) {
                    streakData.count += 1;
                } else {
                    streakData.count = 1;
                }
                streakData.lastDate = todayStr;
                localStorage.setItem('imtiyazi_streak_data', JSON.stringify(streakData));
            }
            const badge = document.getElementById('userStreakBadge');
            if (badge) badge.innerText = `🔥 ${streakData.count} يوم`;
            const dBadge = document.getElementById('drawerStreakBadge');
            if (dBadge) dBadge.innerText = `🔥 ${streakData.count} يوم حماس`;
        } catch (e) {}
    }

    // 2. التحدي اليومي السريع
    async function startDailyQuickChallenge() {
        const sb = getSupabase();
        if (!sb) {
            alert('يرجى التأكد من اتصالك بالإنترنت لبدء التحدي اليومي.');
            return;
        }
        const { data, error } = await sb.from('questions_pro').select('*').limit(60);
        if (error || !data || data.length === 0) {
            alert('عذراً، لم يتم إضافة أسئلة كافية في السحابة لبدء التحدي اليومي.');
            return;
        }
        pendingSubjectKey = 'daily_challenge';
        pendingSubjectName = 'التحدي اليومي السريع 🌟';
        currentFullQuestionsList = data;
        window.customQuizTimeLeft = 60;
        startQuizWithCount(5);
    }

    // 3. حقيبة الأسئلة المحفوظة ومراجعة الأخطاء
    function getSavedQuestionsList() {
        try { return JSON.parse(localStorage.getItem('imtiyazi_saved_questions') || '[]'); } catch(e) { return []; }
    }

    function getMistakeQuestionsList() {
        try { return JSON.parse(localStorage.getItem('imtiyazi_mistake_questions') || '[]'); } catch(e) { return []; }
    }

    function toggleSaveCurrentQuestion() {
        const q = currentQuestionsList[currentQuestionIndex];
        if (!q) return;
        let saved = getSavedQuestionsList();
        const existsIdx = saved.findIndex(item => item.text === q.text);
        const btn = document.getElementById('bookmarkQuestionBtn');
        if (existsIdx > -1) {
            saved.splice(existsIdx, 1);
            if (btn) btn.innerText = '🔖 حفظ السؤال للمراجعة';
        } else {
            saved.push(q);
            if (btn) btn.innerText = '✅ تم حفظ السؤال في حقيبتك';
        }
        localStorage.setItem('imtiyazi_saved_questions', JSON.stringify(saved));
    }

    function recordMistakeQuestion(qObj) {
        if (!qObj) return;
        let mistakes = getMistakeQuestionsList();
        if (!mistakes.some(item => item.text === qObj.text)) {
            mistakes.unshift(qObj);
            if (mistakes.length > 50) mistakes.pop();
            localStorage.setItem('imtiyazi_mistake_questions', JSON.stringify(mistakes));
        }
    }

    function openSavedAndMistakesScreen() {
        switchScreen('savedMistakesScreen');
        renderBagLists();
    }

    function switchBagTab(tab) {
        document.getElementById('mistakesTabArea').style.display = tab === 'mistakes' ? 'block' : 'none';
        document.getElementById('savedTabArea').style.display = tab === 'saved' ? 'block' : 'none';
        renderBagLists();
    }

    function renderBagLists() {
        const mistakes = getMistakeQuestionsList();
        const saved = getSavedQuestionsList();
        document.getElementById('mistakesCountBadge').innerText = mistakes.length;
        document.getElementById('savedCountBadge').innerText = saved.length;

        const mContainer = document.getElementById('mistakesListContainer');
        if (mistakes.length === 0) {
            mContainer.innerHTML = '<p style="text-align:center; color:#777; padding:15px;">لا توجد أخطاء مسجلة! أداؤك ممتاز 🌟</p>';
        } else {
            mContainer.innerHTML = mistakes.map((q, idx) => `
                <div style="background:rgba(88,12,47,0.04); padding:10px; border-radius:10px; margin-bottom:8px; border:1px solid var(--card-border);">
                    <div style="font-weight:800; color:#580c2f; margin-bottom:4px;">س: ${q.text}</div>
                    <div style="font-size:12.5px; color:#15803d; font-weight:700;">✅ الإجابة الصحيحة: ${q.options[q.correct]}</div>
                    <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:3px 8px; margin-top:6px;" onclick="removeMistakeItem(${idx})">إزالة من القائمة ✕</button>
                </div>
            `).join('');
        }

        const sContainer = document.getElementById('savedQuestionsListContainer');
        if (saved.length === 0) {
            sContainer.innerHTML = '<p style="text-align:center; color:#777; padding:15px;">لم تقم بحفظ أي أسئلة بعد. يمكنك الضغط على 🔖 أثناء الاختبار لحفظ أي سؤال مهم!</p>';
        } else {
            sContainer.innerHTML = saved.map((q, idx) => `
                <div style="background:rgba(3,105,161,0.05); padding:10px; border-radius:10px; margin-bottom:8px; border:1px solid var(--card-border);">
                    <div style="font-weight:800; color:#0369a1; margin-bottom:4px;">س: ${q.text}</div>
                    <div style="font-size:12.5px; color:#15803d; font-weight:700;">✅ الإجابة الصحيحة: ${q.options[q.correct]}</div>
                    <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:3px 8px; margin-top:6px;" onclick="removeSavedItem(${idx})">إلغاء الحفظ ✕</button>
                </div>
            `).join('');
        }
    }

    function removeMistakeItem(idx) {
        let mistakes = getMistakeQuestionsList();
        mistakes.splice(idx, 1);
        localStorage.setItem('imtiyazi_mistake_questions', JSON.stringify(mistakes));
        renderBagLists();
    }

    function removeSavedItem(idx) {
        let saved = getSavedQuestionsList();
        saved.splice(idx, 1);
        localStorage.setItem('imtiyazi_saved_questions', JSON.stringify(saved));
        renderBagLists();
    }

    function practiceMistakesNow() {
        const mistakes = getMistakeQuestionsList();
        if (mistakes.length === 0) { alert('لا توجد أخطاء مسجلة لاختبارها!'); return; }
        pendingSubjectKey = 'mistakes_review';
        pendingSubjectName = 'مراجعة أخطائي السابقة';
        currentFullQuestionsList = mistakes;
        startQuizWithCount('all');
    }

    function practiceSavedQuestionsNow() {
        const saved = getSavedQuestionsList();
        if (saved.length === 0) { alert('لا توجد أسئلة محفوظة لاختبارها!'); return; }
        pendingSubjectKey = 'saved_review';
        pendingSubjectName = 'مراجعة الأسئلة المحفوظة';
        currentFullQuestionsList = saved;
        startQuizWithCount('all');
    }

    // 4. مؤقت المذاكرة (Pomodoro) ومهام اليوم
    function openPomodoroScreen() {
        switchScreen('pomodoroScreen');
        renderTodoList();
    }

    function setPomodoroMode(mins, statusText) {
        clearInterval(pomodoroInterval);
        pomodoroInterval = null;
        pomodoroInitialMinutes = mins;
        pomodoroTimeLeft = mins * 60;
        document.getElementById('pomodoroStatusText').innerText = statusText;
        updatePomodoroDisplay();
    }

    function updatePomodoroDisplay() {
        const mins = Math.floor(pomodoroTimeLeft / 60);
        const secs = pomodoroTimeLeft % 60;
        const disp = document.getElementById('pomodoroDisplay');
        if (disp) disp.innerText = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function startPomodoroTimer() {
        if (pomodoroInterval) return;
        pomodoroInterval = setInterval(() => {
            if (pomodoroTimeLeft > 0) {
                pomodoroTimeLeft--;
                updatePomodoroDisplay();
            } else {
                clearInterval(pomodoroInterval);
                pomodoroInterval = null;
                alert('🔔 انتهى وقت الجلسة بنجاح! أحسنت التركيز والمثابرة يا بطل/ة 🌟');
            }
        }, 1000);
    }

    function pausePomodoroTimer() {
        clearInterval(pomodoroInterval);
        pomodoroInterval = null;
    }

    function resetPomodoroTimer() {
        clearInterval(pomodoroInterval);
        pomodoroInterval = null;
        pomodoroTimeLeft = pomodoroInitialMinutes * 60;
        updatePomodoroDisplay();
    }

    function getTodoList() {
        try { return JSON.parse(localStorage.getItem('imtiyazi_todos') || '[]'); } catch(e) { return []; }
    }

    function addTodoItem() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        if (!text) return;
        let todos = getTodoList();
        todos.push({ text: text, done: false });
        localStorage.setItem('imtiyazi_todos', JSON.stringify(todos));
        input.value = '';
        renderTodoList();
    }

    function toggleTodoDone(idx) {
        let todos = getTodoList();
        if (todos[idx]) {
            todos[idx].done = !todos[idx].done;
            localStorage.setItem('imtiyazi_todos', JSON.stringify(todos));
            renderTodoList();
        }
    }

    function deleteTodoItem(idx) {
        let todos = getTodoList();
        todos.splice(idx, 1);
        localStorage.setItem('imtiyazi_todos', JSON.stringify(todos));
        renderTodoList();
    }

    function renderTodoList() {
        const container = document.getElementById('todoListContainer');
        if (!container) return;
        const todos = getTodoList();
        if (todos.length === 0) {
            container.innerHTML = '<div style="text-align:center; color:#777; font-size:13px; padding:10px;">لا توجد مهام مضافة حالياً. رتب جدول مذاكرتك الآن! ✨</div>';
            return;
        }
        container.innerHTML = todos.map((item, idx) => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 12px; background:rgba(88,12,47,0.03); border:1px solid var(--card-border); border-radius:10px; margin-bottom:6px;">
                <span onclick="toggleTodoDone(${idx})" style="cursor:pointer; font-size:13.5px; font-weight:700; flex:1; ${item.done ? 'text-decoration:line-through; color:#888;' : ''}">
                    ${item.done ? '✅' : '⬜'} ${item.text}
                </span>
                <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:3px 8px;" onclick="deleteTodoItem(${idx})">حذف</button>
            </div>
        `).join('');
    }

    function saveCustomAppLink() {
        const link = document.getElementById('adminCustomAppLink').value.trim();
        localStorage.setItem('imtiyazi_custom_app_link', link);
        alert('تم حفظ رابط التطبيق بنجاح! سيظهر الآن في رسائل المشاركة والتحدي 🔗');
    }

    function loadSavedCustomAppLink() {
        const saved = localStorage.getItem('imtiyazi_custom_app_link');
        if (saved && document.getElementById('adminCustomAppLink')) {
            document.getElementById('adminCustomAppLink').value = saved;
        }
    }

    function getActiveAppShareUrl() {
        const savedCustom = localStorage.getItem('imtiyazi_custom_app_link');
        if (savedCustom && savedCustom.startsWith('http')) {
            return savedCustom;
        }
        if (window.location.protocol.startsWith('http') && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1')) {
            return window.location.origin + window.location.pathname;
        }
        return '';
    }

    function checkIncomingChallengeLink() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.get('challenge') === 'true') {
                const chalKey = urlParams.get('subjectKey') || 'physics';
                const chalSubject = subjectNamesDictionary[chalKey] || urlParams.get('subject') || 'الفيزياء';
                const chalCount = parseInt(urlParams.get('count')) || 10;
                const challengerName = urlParams.get('challenger') || 'زميلك';
                const timePerQ = parseInt(urlParams.get('time')) || 60;
                const peersCount = parseInt(urlParams.get('peers')) || 1;

                setTimeout(() => {
                    alert(`🔥 وصلتك دعوة تحدي مباشر في مادة (${chalSubject}) من الطالب/ة: ${challengerName}!\nعدد الزملاء المستهدفين: ${peersCount} | عدد الأسئلة: ${chalCount} | الوقت لكل سؤال: ${timePerQ} ثانية\nاضغط موافق لبدء التحدي فوراً 💪`);
                    openSubjectViewForChallenge(chalKey, chalSubject, chalCount, timePerQ);
                }, 900);
            }
        } catch (e) {}
    }

    function enterChallengeByCode() {
        const rawCode = document.getElementById('quickChallengeCodeInput').value.trim();
        if (!rawCode) {
            alert('يرجى لصق كود التحدي الذي أرسله زميلك في الواتساب أولاً!');
            return;
        }
        const match = rawCode.match(/([a-z_]+):(\d+):(\d+):(\d+)/i) || rawCode.match(/([a-z_]+):(\d+):(\d+)/i);
        if (!match) {
            alert('كود التحدي غير صحيح! تأكد من نسخ الكود بشكل سليم مثل (physics:1:10:60)');
            return;
        }
        let subjectKey, count, timeSec;
        if (match.length >= 5) {
            subjectKey = match[1];
            count = parseInt(match[3]) || 10;
            timeSec = parseInt(match[4]) || 60;
        } else {
            subjectKey = match[1];
            count = parseInt(match[2]) || 10;
            timeSec = parseInt(match[3]) || 60;
        }
        const subjectName = subjectNamesDictionary[subjectKey] || 'تحدي خاص';

        document.getElementById('quickChallengeCodeInput').value = '';
        openSubjectViewForChallenge(subjectKey, subjectName, count, timeSec);
    }

    async function openSubjectViewForChallenge(subjectKey, subjectName, count, timeSec) {
        const sb = getSupabase();
        if (!sb) { alert('تأكد من الاتصال بالإنترنت.'); return; }
        const { data, error } = await sb.from('questions_pro').select('*').eq('subject', subjectKey);

        if (error || !data || data.length === 0) {
            alert(`عذراً، لم يتم إضافة أسئلة بعد في قسم (${subjectName}) داخل السحابة.`);
            return;
        }

        pendingSubjectKey = subjectKey;
        pendingSubjectName = `تحدي: ${subjectName}`;
        currentFullQuestionsList = data;
        
        document.getElementById('quizScreenTitle').innerText = `⚔️ تحدي: ${subjectName}`;
        switchScreen('quizScreen');

        let uniqueMap = new Map();
        currentFullQuestionsList.forEach(q => uniqueMap.set(q.text, q));
        let uniqueList = Array.from(uniqueMap.values());
        uniqueList.sort(() => 0.5 - Math.random());

        currentQuestionsList = uniqueList.slice(0, count);
        currentQuestionIndex = 0;
        userCorrectAnswersCount = 0;
        currentQuizDetailsLog = [];
        
        window.customQuizTimeLeft = parseInt(timeSec) || 60;

        quizStartTime = Date.now();
        renderCurrentQuestion();
    }

    function openChallengeSetupScreen() {
        switchScreen('challengeSetupScreen');
    }

    function startChallengeLocallyNow() {
        const valParts = document.getElementById('challengeSubjectSelect').value.split('|');
        const subjectKey = valParts[0];
        const subjectName = valParts[1] || subjectNamesDictionary[subjectKey];
        const count = parseInt(document.getElementById('challengeCountSelect').value) || 10;
        const timeSec = parseInt(document.getElementById('challengeTimeSelect').value) || 60;

        openSubjectViewForChallenge(subjectKey, subjectName, count, timeSec);
    }

    function sendWhatsAppChallengeInvite() {
        const valParts = document.getElementById('challengeSubjectSelect').value.split('|');
        const subjectKey = valParts[0];
        const subjectName = valParts[1] || subjectNamesDictionary[subjectKey];
        const peersCount = document.getElementById('challengePeersCountSelect').value;
        const count = document.getElementById('challengeCountSelect').value;
        const timeSec = document.getElementById('challengeTimeSelect').value;
        const studentName = currentUser.name || 'زميلك';

        const challengeCode = `${subjectKey}:${peersCount}:${count}:${timeSec}`;
        const activeUrl = getActiveAppShareUrl();

        let linkSection = '';
        if (activeUrl) {
            const fullChallengeUrl = `${activeUrl}${activeUrl.includes('?') ? '&' : '?'}challenge=true&subjectKey=${encodeURIComponent(subjectKey)}&peers=${peersCount}&count=${count}&time=${timeSec}&challenger=${encodeURIComponent(studentName)}`;
            linkSection = `\n🔗 *رابط دخول التحدي المباشر:*\n${fullChallengeUrl}\n`;
        }

        const message = `🔥 *تحدي مباشر في تطبيق امتيازي للتعليم!* 🔥\n\nيتحداك الطالب/ة *${studentName}* (مطلوب مواجهة ${peersCount} من الزملاء) في اختبار مادة *${subjectName}* 📚💪\n• عدد الأسئلة: ${count} أسئلة\n• الوقت لكل سؤال: ${timeSec} ثانية\n${linkSection}\n🎯 *كود التحدي السريع داخل التطبيق:*\n*${challengeCode}*\n_(انسخ هذا الكود والصقه في خانة كود التحدي بالصفحة الرئيسية في تطبيق امتيازي لتبدأ نفس الاختبار فوراً!)_ 🚀`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://api.whatsapp.com/send?text=${encodedMessage}`, '_blank');

        setTimeout(() => {
            openSubjectViewForChallenge(subjectKey, subjectName, parseInt(count), parseInt(timeSec));
        }, 600);
    }

    function shareAppViaWhatsApp() {
        const activeUrl = getActiveAppShareUrl();
        const text = activeUrl 
            ? `🌟 حمل تطبيق *امتيازي* التعليمي لطلاب المنهج اليمني وابدأ باختبار مستواك ومنافسة زملائك!\n${activeUrl}`
            : `🌟 جرب تطبيق *امتيازي* التعليمي لطلاب المنهج اليمني - اختبارات تفاعلية، مساعد ذكي، وتحديات مباشرة بين الطلاب! 📚🚀`;
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    }

    function shareAppViaTelegram() {
        const activeUrl = getActiveAppShareUrl();
        const text = `🌟 تطبيق امتيازي التعليمي لطلاب المنهج اليمني 📚🚀`;
        window.open(`https://t.me/share/url?url=${encodeURIComponent(activeUrl || 'https://t.me/')}&text=${encodeURIComponent(text)}`, '_blank');
    }

    // 5. شاشة الإحصائيات ونظام الأوسمة التحفيزية
    async function openStudentStatsScreen() {
        switchScreen('studentStatsScreen');
        const container = document.getElementById('statsSummaryContainer');
        const badgesArea = document.getElementById('badgesContainer');
        container.innerHTML = 'جاري تحليل بياناتك واختباراتك السابقة من السحابة... 🔄';
        badgesArea.innerHTML = '';

        try {
            const sb = getSupabase();
            const { data, error } = sb ? await sb
                .from('leaderboard_pro')
                .select('*')
                .eq('student_name', currentUser.name) : { data: [], error: null };

            const streakData = JSON.parse(localStorage.getItem('imtiyazi_streak_data') || '{"count": 1}');
            let totalQuizzes = data ? data.length : 0;
            let totalScoreSum = 0;
            let totalQuestionsSum = 0;
            let bestSubject = totalQuizzes > 0 ? data[0].subject_name : 'لا يوجد بعد';
            let maxPercentage = 0;
            let hasPerfectQuiz = false;

            if (data && data.length > 0) {
                data.forEach(item => {
                    totalScoreSum += item.score;
                    totalQuestionsSum += item.total;
                    let percentage = (item.score / item.total) * 100;
                    if (percentage === 100) hasPerfectQuiz = true;
                    if (percentage > maxPercentage) {
                        maxPercentage = percentage;
                        bestSubject = item.subject_name;
                    }
                });
            }

            let overallAvg = totalQuestionsSum > 0 ? Math.round((totalScoreSum / totalQuestionsSum) * 100) : 0;

            if (totalQuizzes === 0) {
                container.innerHTML = `أهلاً بك يا ${currentUser.name}! لم تقم بإجراء أي اختبارات مسجلة بعد. ابدأ الآن باختبار موادك لتظهر إحصائياتك وأوسمتك هنا بدقة! 📊✨`;
            } else {
                container.innerHTML = `
                    📌 اسم الطالب: <b>${currentUser.name}</b><br>
                    🔥 سلسلة الحماس اليومي: <b>${streakData.count} أيام متتالية</b><br>
                    📚 عدد الاختبارات المنجزة: <b>${totalQuizzes} اختبارات</b><br>
                    ⭐ معدل الأداء العام: <b>${overallAvg}%</b><br>
                    🏆 أفضل مادة تفوقت فيها: <b style="color:#16a34a;">${bestSubject} (${Math.round(maxPercentage)}%)</b><br><br>
                    أداء رائع ومذهل! استمر في التميز ضمن المنهج اليمني. 🌟
                `;
            }

            // توليد الأوسمة التحفيزية
            const allBadges = [
                { icon: '🚀', title: 'بداية مجتهد', desc: 'إتمام أول اختبار', unlocked: totalQuizzes >= 1 },
                { icon: '🎯', title: 'القناص المحترف', desc: 'درجة كاملة 100% في اختبار', unlocked: hasPerfectQuiz },
                { icon: '🔥', title: 'شعلة النشاط', desc: 'إنجاز 5 اختبارات أو أكثر', unlocked: totalQuizzes >= 5 },
                { icon: '👑', title: 'أسطورة امتيازي', desc: 'إنجاز 15 اختباراً بمعدل عالٍ', unlocked: totalQuizzes >= 15 && overallAvg >= 80 }
            ];

            badgesArea.innerHTML = allBadges.map(b => `
                <div class="badge-item ${b.unlocked ? 'unlocked' : 'locked'}">
                    <div style="font-size:26px; margin-bottom:4px;">${b.icon}</div>
                    <div style="font-size:13px; font-weight:900;">${b.title}</div>
                    <div style="font-size:11px; opacity:0.8;">${b.desc}</div>
                    <div style="font-size:10.5px; margin-top:4px; font-weight:800; color:${b.unlocked ? '#16a34a' : '#999'};">${b.unlocked ? '✅ مكتسب' : '🔒 مغلق'}</div>
                </div>
            `).join('');

        } catch (err) {
            container.innerHTML = 'عذراً، حدث خطأ أثناء جلب إحصائياتك من السحابة.';
        }
    }

    function checkExistingStudentSession() {
        const savedUser = localStorage.getItem('imtiyazi_pro_session');
        if (savedUser) {
            try {
                currentUser = JSON.parse(savedUser);
                updateHeaderUserInfo();
                if (currentUser.type === 'admin') {
                    document.getElementById('adminBadgeBtn').style.display = 'inline-block';
                    loadAdminData();
                } else {
                    document.getElementById('adminBadgeBtn').style.display = 'none';
                    logStudentLoginToCloud();
                }
                switchScreen('mainScreen');
            } catch (e) { console.log(e); }
        }
    }

    function logoutCurrentUser() {
        localStorage.removeItem('imtiyazi_pro_session');
        currentUser = { name: '', school: '', province: '', type: 'student' };
        document.getElementById('accessCodeInput').value = '';
        switchScreen('authScreen');
    }

    async function logStudentLoginToCloud() {
        if (!currentUser.name) return;
        try {
            const sb = getSupabase();
            if (sb) {
                await sb.from('student_logs').insert([{
                    student_name: currentUser.name, school: currentUser.school, province: currentUser.province,
                    action_type: 'login', details: 'تسجيل دخول للتطبيق'
                }]);
            }
        } catch (e) { console.log(e); }
    }

    async function checkInAppNotification() {
        try {
            const sb = getSupabase();
            if (!sb) return;
            const { data } = await sb.from('app_notifications').select('*').order('id', { ascending: false }).limit(1);
            const area = document.getElementById('dynamicNotificationArea');
            if (data && data.length > 0 && data[0].active) {
                area.innerHTML = `
                    <div class="in-app-notification-box">
                        <span>📢 ${data[0].message}</span>
                        <button type="button" onclick="this.parentElement.style.display='none'" style="background:transparent; border:none; color:#fff; font-weight:900; cursor:pointer; font-size:15px;">✕</button>
                    </div>
                `;
            } else {
                area.innerHTML = '';
            }
        } catch (e) { console.log(e); }
    }

    function renderMainSubjectsGrid() {
        const grid = document.getElementById('subjectsGridContainer');
        if (!grid) return;
        grid.innerHTML = '';
        mainSections.forEach(sec => {
            if (sec.isParent) {
                grid.innerHTML += `
                    <div class="subject-card" onclick="openSubCategoryMenu('${sec.key}', '${sec.name}')">
                        <div class="subject-icon-box">${sec.icon}</div>
                        <div class="subject-info">
                            <h3>${sec.name}</h3>
                            <p>${sec.desc}</p>
                        </div>
                    </div>
                `;
            } else {
                grid.innerHTML += `
                    <div class="subject-card" onclick="openSubjectView('${sec.key}', '${sec.name}')">
                        <div class="subject-icon-box">${sec.icon}</div>
                        <div class="subject-info">
                            <h3>${sec.name}</h3>
                            <p>${sec.desc}</p>
                        </div>
                    </div>
                `;
            }
        });
    }

    function openSubCategoryMenu(parentKey, parentName) {
        document.getElementById('subCategoryHeaderTitle').innerText = parentName;
        const parentObj = mainSections.find(s => s.key === parentKey);
        const grid = document.getElementById('subCategoryGridContainer');
        grid.innerHTML = '';
        parentObj.children.forEach(child => {
            grid.innerHTML += `
                <div class="subject-card" onclick="openSubjectView('${child.key}', '${child.name}')">
                    <div class="subject-icon-box">${child.icon}</div>
                    <div class="subject-info">
                        <h3>${child.name}</h3>
                        <p>${child.desc}</p>
                    </div>
                </div>
            `;
        });
        switchScreen('subCategoryScreen');
    }

    function switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(screenId);
        if (target) target.classList.add('active');
        if (screenId === 'mainScreen') {
            checkInAppNotification();
            updateDailyStreak();
        }
    }

    function openAIChatScreen() {
        switchScreen('aiChatScreen');
    }

    function handleCustomBackgroundUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(e) {
            const imageUrl = e.target.result;
            document.documentElement.style.setProperty('--custom-bg-image', `url(${imageUrl})`);
            localStorage.setItem('imtiyazi_pro_bg', imageUrl);
            alert('تم تعيين الخلفية بنجاح! ✨');
        };
        reader.readAsDataURL(file);
    }

    function loadSavedCustomBackground() {
        const savedBg = localStorage.getItem('imtiyazi_pro_bg');
        if (savedBg) document.documentElement.style.setProperty('--custom-bg-image', `url(${savedBg})`);
    }

    function resetCustomBackground() {
        document.documentElement.style.setProperty('--custom-bg-image', 'none');
        localStorage.removeItem('imtiyazi_pro_bg');
        alert('تمت إزالة الخلفية.');
    }

    // دالة تسجيل الدخول الفورية والسريعة مع تأثير بصري فوري واستجابة خاطفة
    async function verifyAppCode() {
        const nameEl = document.getElementById('loginStudentName');
        const schoolEl = document.getElementById('loginSchoolName');
        const provinceEl = document.getElementById('loginProvince');
        const codeEl = document.getElementById('accessCodeInput');
        const btnEl = document.getElementById('loginSubmitBtn');

        const name = nameEl ? nameEl.value.trim() : '';
        const school = schoolEl ? schoolEl.value.trim() : '';
        const province = provinceEl ? provinceEl.value.trim() : 'إب';
        const rawCode = codeEl ? codeEl.value.trim() : '';
        const cleanCodeLower = rawCode.toLowerCase();

        if (!name || !school || !rawCode) {
            showAuthError('يرجى ملء جميع الحقول وكود التفعيل!');
            return;
        }

        if (btnEl) {
            btnEl.innerText = 'جاري التحقق الفوري... ⚡';
            btnEl.disabled = true;
        }

        // تحقق سريع وفوري لمحفظة الأدمن
        if (cleanCodeLower === 'saharfahed002' || cleanCodeLower === 'soso') {
            currentUser = { name, school, province, code: rawCode, type: 'admin' };
            try { localStorage.setItem('imtiyazi_pro_session', JSON.stringify(currentUser)); } catch(e){}
            updateHeaderUserInfo();
            const adminBtn = document.getElementById('adminBadgeBtn');
            if (adminBtn) adminBtn.style.display = 'inline-block';
            if (btnEl) { btnEl.innerText = 'دخول للتطبيق 🚀'; btnEl.disabled = false; }
            switchScreen('mainScreen');
            loadAdminData();
            return;
        }

        try {
            const sb = getSupabase();
            if (!sb) {
                if (btnEl) { btnEl.innerText = 'دخول للتطبيق 🚀'; btnEl.disabled = false; }
                showAuthError('تعذر الاتصال بالسحابة! تأكد من اتصالك بالإنترنت.');
                return;
            }

            const { data, error } = await sb.from('activation_codes_pro').select('*').eq('code', rawCode);
            
            if (btnEl) {
                btnEl.innerText = 'دخول للتطبيق 🚀';
                btnEl.disabled = false;
            }

            if (error || !data || data.length === 0) {
                showAuthError('كود التفعيل غير صالح أو غير موجود في السحابة!');
                return;
            }

            currentUser = { name, school, province, code: rawCode, type: 'student' };
            try { localStorage.setItem('imtiyazi_pro_session', JSON.stringify(currentUser)); } catch(e){}
            updateHeaderUserInfo();
            const adminBtn = document.getElementById('adminBadgeBtn');
            if (adminBtn) adminBtn.style.display = 'none';
            switchScreen('mainScreen');
            logStudentLoginToCloud();
        } catch (err) {
            if (btnEl) { btnEl.innerText = 'دخول للتطبيق 🚀'; btnEl.disabled = false; }
            showAuthError('حدث خطأ غير متوقع، حاول مرة أخرى.');
        }
    }

    function showAuthError(msg) {
        const err = document.getElementById('authError');
        if (!err) { alert(msg); return; }
        err.innerText = msg;
        err.style.display = 'block';
        setTimeout(() => err.style.display = 'none', 4000);
    }

    function updateHeaderUserInfo() {
        const nameDisp = document.getElementById('headerDisplayName');
        const subDisp = document.getElementById('headerDisplaySub');
        if (nameDisp) nameDisp.innerText = currentUser.name;
        if (subDisp) subDisp.innerText = `${currentUser.school} - ${currentUser.province}`;
        const dName = document.getElementById('drawerStudentName');
        const dSub = document.getElementById('drawerStudentSub');
        if (dName) dName.innerText = currentUser.name || 'طالب امتيازي';
        if (dSub) dSub.innerText = `${currentUser.school || 'المدرسة'} - ${currentUser.province || 'إب'}`;
        const dAdmin = document.getElementById('drawerAdminBtn');
        if (dAdmin) dAdmin.style.display = currentUser.type === 'admin' ? 'flex' : 'none';
    }

    function goBackToMain() {
        clearInterval(questionTimerInterval);
        window.customQuizTimeLeft = null;
        switchScreen('mainScreen');
    }

    function openAdminPanel() {
        switchScreen('adminScreen');
        loadAdminData();
        loadSavedCustomAppLink();
    }

    function openSettingsModal() {
        document.getElementById('editStudentName').value = currentUser.name;
        document.getElementById('editSchoolName').value = currentUser.school;
        document.getElementById('editProvinceName').value = currentUser.province;
        switchScreen('settingsScreen');
    }

    function saveUserSettingsUpdate() {
        currentUser.name = document.getElementById('editStudentName').value.trim() || currentUser.name;
        currentUser.school = document.getElementById('editSchoolName').value.trim() || currentUser.school;
        currentUser.province = document.getElementById('editProvinceName').value.trim() || currentUser.province;
        localStorage.setItem('imtiyazi_pro_session', JSON.stringify(currentUser));
        updateHeaderUserInfo();
        alert('تم تحديث البيانات بنجاح! ✨');
        switchScreen('mainScreen');
    }

    function toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        body.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
    }

    function changeAppFont(fontVal) {
        document.documentElement.style.setProperty('--app-font', fontVal);
    }

    function openShareModal() { document.getElementById('shareModal').style.display = 'flex'; }
    function closeShareModal() { document.getElementById('shareModal').style.display = 'none'; }

    function loadAdminData() {
        adminLoadActivationCodes();
        adminLoadStudentLogsAndResults();
    }

    async function adminAddActivationCode() {
        const codeText = document.getElementById('adminCodeText').value.trim();
        const days = document.getElementById('adminCodeDays').value.trim();
        if (!codeText) { alert('يرجى ادخال الكود!'); return; }
        const sb = getSupabase();
        if (!sb) { alert('لا يوجد اتصال بالسحابة'); return; }
        const { error } = await sb.from('activation_codes_pro').insert([{ code: codeText, duration_days: parseInt(days) || 30 }]);
        if (error) alert('خطأ: ' + error.message);
        else { alert('تم إضافة الكود بنجاح! 🔑'); document.getElementById('adminCodeText').value = ''; adminLoadActivationCodes(); }
    }

    async function adminLoadActivationCodes() {
        const area = document.getElementById('adminCodesListArea');
        if (!area) return;
        area.innerHTML = 'جاري التحميل...';
        const sb = getSupabase();
        if (!sb) { area.innerHTML = 'تعذر الاتصال بالسحابة.'; return; }
        const { data, error } = await sb.from('activation_codes_pro').select('*').order('id', { ascending: false });
        if (error || !data || data.length === 0) { area.innerHTML = 'لا توجد أكواد.'; return; }
        let html = '';
        data.forEach(item => {
            html += `
                <div style="background:rgba(88,12,47,0.03); padding:7px 10px; border-radius:8px; margin-bottom:5px; display:flex; justify-content:space-between; align-items:center; border:1px solid var(--card-border); font-size:13px;">
                    <span>🔑 <b>${item.code}</b> (${item.duration_days} يوم)</span>
                    <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:3px 8px;" onclick="adminDeleteCode(${item.id})">حذف</button>
                </div>
            `;
        });
        area.innerHTML = html;
    }

    async function adminDeleteCode(id) {
        if (!confirm('هل أنت متأكد من الحذف؟')) return;
        const sb = getSupabase();
        if (sb) await sb.from('activation_codes_pro').delete().eq('id', id);
        adminLoadActivationCodes();
    }

    async function adminSendGlobalNotification() {
        const msg = document.getElementById('adminNotificationText').value.trim();
        if (!msg) { alert('أدخل نص الإشعار!'); return; }
        const sb = getSupabase();
        if (!sb) return;
        await sb.from('app_notifications').delete().neq('id', 0);
        const { error } = await sb.from('app_notifications').insert([{ message: msg, active: true }]);
        if (error) alert('خطأ: ' + error.message);
        else alert('تم إرسال الإشعار لجميع المستخدمين بنجاح! 📢');
    }

    async function adminClearGlobalNotification() {
        const sb = getSupabase();
        if (sb) await sb.from('app_notifications').delete().neq('id', 0);
        alert('تم إيقاف وحذف الإشعار.');
    }

    function toggleQuestionTypeInputs(qType) {
        if (qType === 'mcq') {
            document.getElementById('mcqOptionsContainer').style.display = 'block';
            document.getElementById('tfOptionsContainer').style.display = 'none';
        } else {
            document.getElementById('mcqOptionsContainer').style.display = 'none';
            document.getElementById('tfOptionsContainer').style.display = 'block';
        }
    }

    async function adminAddQuestion() {
        const subject = document.getElementById('adminQSubject').value;
        const qType = document.getElementById('adminQType').value;
        const text = document.getElementById('adminQText').value.trim();

        if (!text) { alert('يرجى كتابة نص السؤال!'); return; }

        let optionsArray = [];
        let correctIndex = 0;

        if (qType === 'mcq') {
            const o0 = document.getElementById('adminQOpt0').value.trim();
            const o1 = document.getElementById('adminQOpt1').value.trim();
            const o2 = document.getElementById('adminQOpt2').value.trim();
            const o3 = document.getElementById('adminQOpt3').value.trim();
            if (!o0 || !o1) { alert('أدخل الخيارين الأول والثاني على الأقل!'); return; }
            optionsArray = [o0, o1];
            if (o2) optionsArray.push(o2);
            if (o3) optionsArray.push(o3);
            correctIndex = parseInt(document.getElementById('adminQCorrectMCQ').value);
        } else {
            optionsArray = ["صح (True)", "خطأ (False)"];
            correctIndex = parseInt(document.getElementById('adminQCorrectTF').value);
        }

        const sb = getSupabase();
        if (!sb) { alert('لا يوجد اتصال بالسحابة'); return; }
        const { error } = await sb.from('questions_pro').insert([{
            subject: subject, text: text, options: optionsArray, correct: correctIndex
        }]);

        if (error) alert('خطأ في الاتصال بقاعدة البيانات: ' + error.message);
        else { alert('تم إضافة السؤال بنجاح وظهوره لجميع المستخدمين فوراً! 🌟'); document.getElementById('adminQText').value = ''; }
    }

    async function adminLoadQuestionsToDelete() {
        const area = document.getElementById('adminDeleteQuestionsArea');
        area.innerHTML = 'جاري التحميل...';
        const sb = getSupabase();
        if (!sb) { area.innerHTML = 'لا يوجد اتصال بالسحابة.'; return; }
        const { data, error } = await sb.from('questions_pro').select('*').order('id', { ascending: false }).limit(40);
        if (error || !data || data.length === 0) { area.innerHTML = 'لا توجد أسئلة.'; return; }
        let html = '';
        data.forEach(q => {
            const subAr = subjectNamesDictionary[q.subject] || q.subject;
            html += `
                <div style="background:rgba(88,12,47,0.03); padding:7px 9px; border-radius:8px; margin-bottom:4px; font-size:12.5px; display:flex; justify-content:space-between; align-items:center; border:1px solid var(--card-border);">
                    <span style="max-width:230px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><b>[${subAr}]</b> ${q.text}</span>
                    <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:3px 7px;" onclick="adminDeleteQuestion(${q.id})">حذف</button>
                </div>
            `;
        });
        area.innerHTML = html;
    }

    async function adminDeleteQuestion(id) {
        if (!confirm('حذف السؤال؟')) return;
        const sb = getSupabase();
        if (sb) await sb.from('questions_pro').delete().eq('id', id);
        adminLoadQuestionsToDelete();
    }

    async function adminLoadStudentLogsAndResults() {
        const area = document.getElementById('adminStudentLogsArea');
        if (!area) return;
        area.innerHTML = 'جاري جلب السجلات والتقارير... 🔄';
        const sb = getSupabase();
        if (!sb) { area.innerHTML = 'تعذر الاتصال بالسحابة.'; return; }
        
        const logsRes = await sb.from('student_logs').select('*').order('id', { ascending: false }).limit(30);
        const resultsRes = await sb.from('leaderboard_pro').select('*').order('id', { ascending: false }).limit(30);

        let html = '<b style="color:#580c2f; font-size:13.5px;">📌 سجلات دخول الطلاب (النشطون):</b><br>';
        if (logsRes.data && logsRes.data.length > 0) {
            logsRes.data.forEach(l => {
                html += `<div style="font-size:12.5px; border-bottom:1px solid rgba(88,12,47,0.05); padding:4px 0;"><b>${l.student_name}</b> (${l.school} - ${l.province}) | دخل التطبيق</div>`;
            });
        } else {
            html += 'لا توجد سجلات دخول بعد.<br>';
        }

        html += '<br><b style="color:#580c2f; font-size:13.5px;">📊 تقارير نتائج اختبارات الطلاب (مع إمكانية الحذف من لوحة الشرف):</b><br>';
        if (resultsRes.data && resultsRes.data.length > 0) {
            resultsRes.data.forEach(r => {
                let detailsObj = [];
                try { detailsObj = JSON.parse(r.quiz_details || '[]'); } catch(e){}
                
                let detailsHtml = '<div style="font-size:11.5px; color:#777; margin-top:4px; background:rgba(88,12,47,0.03); padding:6px; border-radius:6px;">';
                if (detailsObj.length > 0) {
                    detailsObj.forEach((d, i) => {
                        let mark = d.isCorrect ? '✅ صح' : (d.isSkipped ? '⏭️ لم يؤخذ بعد' : '❌ خطأ');
                        detailsHtml += `<div>س${i+1}: ${d.qText} (${mark})</div>`;
                    });
                } else {
                    detailsHtml += 'لا توجد تفاصيل مفصلة متاحة.';
                }
                detailsHtml += '</div>';

                html += `
                    <div style="background:rgba(88,12,47,0.03); padding:9px; border-radius:8px; margin-bottom:6px; border:1px solid var(--card-border); display:flex; justify-content:space-between; align-items:flex-start;">
                        <div style="flex:1;">
                            <div><b>${r.student_name}</b> (${r.school})</div>
                            <div>المادة: <b style="color:#580c2f;">${r.subject_name}</b> | النتيجة: <b>${r.score}/${r.total}</b></div>
                            ${detailsHtml}
                        </div>
                        <button type="button" class="brand-badge" style="background:#dc2626; font-size:11px; padding:4px 8px; margin-right:6px;" onclick="adminDeleteLeaderboardRecord(${r.id})">حذف 🗑️</button>
                    </div>
                `;
            });
        } else {
            html += 'لا توجد نتائج اختبارات مسجلة حتى الآن.';
        }

        area.innerHTML = html;
    }

    async function adminDeleteLeaderboardRecord(id) {
        if (!confirm('هل أنت متأكد من حذف هذا السجل من لوحة الشرف والسحابة؟')) return;
        const sb = getSupabase();
        if (!sb) return;
        const { error } = await sb.from('leaderboard_pro').delete().eq('id', id);
        if (error) alert('خطأ أثناء الحذف: ' + error.message);
        else {
            alert('تم الحذف بنجاح! 🗑️');
            adminLoadStudentLogsAndResults();
        }
    }

    function openSubjectView(subjectKey, subjectName) {
        pendingSubjectKey = subjectKey;
        pendingSubjectName = subjectName;
        window.customQuizTimeLeft = null;
        fetchQuestionsForQuiz(subjectKey, subjectName);
    }

    async function fetchQuestionsForQuiz(subjectKey, subjectName) {
        const sb = getSupabase();
        if (!sb) { alert('تأكد من الاتصال بالإنترنت.'); return; }
        const { data, error } = await sb.from('questions_pro').select('*').eq('subject', subjectKey);

        if (error || !data || data.length === 0) {
            document.getElementById('quizScreenTitle').innerText = subjectName;
            switchScreen('quizScreen');
            document.getElementById('activeQuizCardArea').innerHTML = `
                <div style="text-align:center; padding:30px;">
                    <span style="font-size:38px; display:block; margin-bottom:10px;">📚</span>
                    <p style="font-weight:800; font-size:14.5px;">لا توجد أسئلة مضافة بعد في قسم (${subjectName})!</p>
                </div>
            `;
            return;
        }

        currentFullQuestionsList = data;
        document.getElementById('countModalSubjectTitle').innerText = subjectName;
        switchScreen('questionCountScreen');
    }

    function startQuizWithCount(count) {
        document.getElementById('quizScreenTitle').innerText = pendingSubjectName;
        switchScreen('quizScreen');

        let uniqueMap = new Map();
        currentFullQuestionsList.forEach(q => uniqueMap.set(q.text, q));
        let uniqueList = Array.from(uniqueMap.values());
        uniqueList.sort(() => 0.5 - Math.random());

        if (count === 'all' || count >= uniqueList.length) currentQuestionsList = uniqueList;
        else currentQuestionsList = uniqueList.slice(0, count);

        currentQuestionIndex = 0;
        userCorrectAnswersCount = 0;
        currentQuizDetailsLog = [];
        quizStartTime = Date.now();
        renderCurrentQuestion();
    }

    function renderCurrentQuestion() {
        clearInterval(questionTimerInterval);
        const area = document.getElementById('activeQuizCardArea');
        
        if (currentQuestionIndex >= currentQuestionsList.length) {
            finishQuizAndSaveScore();
            return;
        }

        document.getElementById('qCounterBadge').innerText = `${currentQuestionIndex + 1} / ${currentQuestionsList.length}`;
        const q = currentQuestionsList[currentQuestionIndex];

        const isSaved = getSavedQuestionsList().some(item => item.text === q.text);

        let optionsHtml = '';
        q.options.forEach((optText, optIdx) => {
            optionsHtml += `<button type="button" class="option-choice-btn" onclick="verifyAnswerChoice(${optIdx}, ${q.correct})">${optText}</button>`;
        });

        optionsHtml += `<button type="button" class="btn-skip-custom" onclick="skipQuestionNotTakenYet()">⏭️ لم يؤخذ بعد (تخطي مؤقت)</button>`;
        optionsHtml += `<button type="button" id="bookmarkQuestionBtn" class="btn-bookmark-custom" onclick="toggleSaveCurrentQuestion()">${isSaved ? '✅ تم حفظ السؤال في حقيبتك' : '🔖 حفظ السؤال للمراجعة'}</button>`;

        if (!window.customQuizTimeLeft) timeLeft = 480;
        else timeLeft = window.customQuizTimeLeft;

        let initMins = Math.floor(timeLeft / 60);
        let initSecs = timeLeft % 60;

        area.innerHTML = `
            <div class="quiz-top-info">
                <span class="q-badge">السؤال رقم ${currentQuestionIndex + 1}</span>
                <span class="timer-badge" id="questionTimerDisplay">⏱️ ${initMins}:${initSecs < 10 ? '0' : ''}${initSecs} دقيقة</span>
            </div>
            <div class="question-title-text">${q.text}</div>
            <div style="flex:1;">${optionsHtml}</div>
        `;

        startQuestionTimer();
    }

    function startQuestionTimer() {
        const display = document.getElementById('questionTimerDisplay');
        questionTimerInterval = setInterval(() => {
            timeLeft--;
            let mins = Math.floor(timeLeft / 60);
            let secs = timeLeft % 60;
            if (display) display.innerText = `⏱️ ${mins}:${secs < 10 ? '0' : ''}${secs} دقيقة`;
            if (timeLeft <= 0) { clearInterval(questionTimerInterval); autoSkipQuestion(); }
        }, 1000);
    }

    function autoSkipQuestion() {
        const q = currentQuestionsList[currentQuestionIndex];
        recordMistakeQuestion(q);
        currentQuizDetailsLog.push({ qText: q.text, isCorrect: false });
        currentQuestionIndex++;
        renderCurrentQuestion();
    }

    function skipQuestionNotTakenYet() {
        clearInterval(questionTimerInterval);
        const q = currentQuestionsList[currentQuestionIndex];
        currentQuizDetailsLog.push({ qText: q.text, isCorrect: false, isSkipped: true });
        currentQuestionIndex++;
        renderCurrentQuestion();
    }

    function verifyAnswerChoice(chosenIndex, correctIndex) {
        clearInterval(questionTimerInterval);
        const allBtns = document.querySelectorAll('.option-choice-btn');
        allBtns.forEach(b => b.style.pointerEvents = 'none');

        const q = currentQuestionsList[currentQuestionIndex];
        let isCorrect = (chosenIndex === correctIndex);

        if (isCorrect) {
            allBtns[chosenIndex].classList.add('correct');
            userCorrectAnswersCount++;
            
        } else {
            allBtns[chosenIndex].classList.add('wrong');
            if (allBtns[correctIndex]) allBtns[correctIndex].classList.add('correct');
            recordMistakeQuestion(q);
        }

        currentQuizDetailsLog.push({ qText: q.text, isCorrect: isCorrect });

        setTimeout(() => { currentQuestionIndex++; renderCurrentQuestion(); }, 1200);
    }

    // 6. إنهاء الاختبار وعرض الشهادة الرقمية
    async function finishQuizAndSaveScore() {
        window.customQuizTimeLeft = null;
        switchScreen('resultScreen');
        const scoreText = `${userCorrectAnswersCount}/${currentQuestionsList.length}`;
        document.getElementById('finalScoreCircle').innerText = scoreText;
        const wrongCount = currentQuestionsList.length - userCorrectAnswersCount;
        quizTotalTimeSpent = Math.floor((Date.now() - quizStartTime) / 1000);

        
        if (typeof renderCertificateImageWithStudentName === 'function') { renderCertificateImageWithStudentName(currentUser.name); }
        
        
        
        

        try {
            const sb = getSupabase();
            if (sb) {
                await sb.from('leaderboard_pro').insert([{
                    student_name: currentUser.name, school: currentUser.school, province: currentUser.province,
                    subject_name: pendingSubjectName,
                    score: userCorrectAnswersCount, wrong_count: wrongCount, total: currentQuestionsList.length,
                    time_spent: quizTotalTimeSpent,
                    quiz_details: JSON.stringify(currentQuizDetailsLog)
                }]);
                document.getElementById('resultSubMsg').innerText = 'تم حفظ نتيجتك التفصيلية في لوحة الشرف والسحابة بنجاح! 🚀';
            }
        } catch (e) {
            document.getElementById('resultSubMsg').innerText = 'تم إنهاء الاختبار بنجاح.';
        }
    }

    function shareCertificateViaWhatsApp() {
        const scoreText = `${userCorrectAnswersCount}/${currentQuestionsList.length}`;
        const activeUrl = getActiveAppShareUrl();
        const msg = `🎓 *شهادة إنجاز وتفوق من تطبيق امتيازي* 🎓\n\nأتم الطالب/ة: *${currentUser.name}*\nمن مدرسة: *${currentUser.school}*\nاختبار مادة: *${pendingSubjectName}*\nوحصل على نتيجة: *${scoreText}* 🌟💪\n\n✨ تطبيق امتيازي للمنهج اليمني${activeUrl ? '\n' + activeUrl : ''}`;
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
    }

    async function showLeaderboard() {
        switchScreen('leaderboardScreen');
        const area = document.getElementById('leaderboardListArea');
        area.innerHTML = '<p style="text-align:center;">جاري جلب لوحة الشرف... 🏆</p>';

        const sb = getSupabase();
        if (!sb) { area.innerHTML = '<p style="text-align:center;">تأكد من اتصالك بالإنترنت.</p>'; return; }
        const { data, error } = await sb.from('leaderboard_pro').select('*').order('score', { ascending: false }).order('time_spent', { ascending: true }).limit(10);

        if (error || !data || data.length === 0) {
            area.innerHTML = '<p style="text-align:center;">لا توجد سجلات في لوحة شرف المتفوقين حتى الآن.</p>';
            return;
        }

        let html = '';
        data.forEach((item, idx) => {
            let timeSec = item.time_spent || 0;
            let mins = Math.floor(timeSec / 60);
            let secs = timeSec % 60;
            html += `
                <div class="leaderboard-item">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="rank-badge">${idx + 1}</div>
                        <div>
                            <div><b>${item.student_name}</b> (${item.subject_name})</div>
                            <div style="font-size:11.5px; color:#777;">${item.school} - الزمن: ${mins}:${secs < 10 ? '0' : ''}${secs}</div>
                        </div>
                    </div>
                    <div style="text-align:left; font-size:13px;">
                        <span style="color:#580c2f;">النقاط: ${item.score}/${item.total}</span>
                    </div>
                </div>
            `;
        });
        area.innerHTML = html;
    }

    async function handleSmartQuestionSearch() {
        const inputField = document.getElementById("user-input");
        const chatBox = document.getElementById("chat-box");
        const query = inputField.value.trim().toLowerCase();

        if (!query) return;

        chatBox.innerHTML += `<div class="chat-message user-msg"><strong>أنت:</strong> ${query}</div>`;
        inputField.value = "";

        const loadingId = "loading-" + Date.now();
        chatBox.innerHTML += `<div id="${loadingId}" class="chat-message ai-msg"><strong>امتيازي:</strong> جاري البحث عن الإجابة في بنك الأسئلة... 🔍</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;

        try {
            const sb = getSupabase();
            const { data: questions, error } = sb ? await sb.from('questions_pro').select('*') : { data: [], error: true };
            
            setTimeout(() => {
                const loadEl = document.getElementById(loadingId);
                if (loadEl) loadEl.remove();

                if (error || !questions || questions.length === 0) {
                    chatBox.innerHTML += `<div class="chat-message ai-msg"><strong>امتيازي:</strong> عذراً، لم يتم إضافة سؤال كهذا داخل التطبيق.</div>`;
                    chatBox.scrollTop = chatBox.scrollHeight;
                    return;
                }

                let matchedQuestion = questions.find(q => q.text.toLowerCase().includes(query) || query.split(' ').some(word => word.length > 2 && q.text.toLowerCase().includes(word)));

                if (matchedQuestion) {
                    let optionsListHtml = '<ul style="margin-right: 18px; margin-top: 6px;">';
                    matchedQuestion.options.forEach((opt, idx) => {
                        let isTheCorrect = idx === matchedQuestion.correct ? ' ✅ (الإجابة الصحيحة)' : '';
                        optionsListHtml += `<li>${opt}${isTheCorrect}</li>`;
                    });
                    optionsListHtml += '</ul>';

                    chatBox.innerHTML += `
                        <div class="chat-message ai-msg">
                            <strong>امتيازي:</strong> وجدت هذا السؤال في بنك الأسئلة:<br>
                            <b>📌 ${matchedQuestion.text}</b><br>
                            الخيارات:<br>${optionsListHtml}
                        </div>
                    `;
                } else {
                    chatBox.innerHTML += `<div class="chat-message ai-msg"><strong>امتيازي:</strong> عذراً، لم يتم إضافة سؤال كهذا داخل التطبيق.</div>`;
                }
                chatBox.scrollTop = chatBox.scrollHeight;
            }, 800);

        } catch (err) {
            const loadEl = document.getElementById(loadingId);
            if (loadEl) loadEl.remove();
            chatBox.innerHTML += `<div class="chat-message ai-msg"><strong>امتيازي:</strong> عذراً، لم يتم إضافة سؤال كهذا داخل التطبيق.</div>`;
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    }

    // ربط صريح لجميع الدوال بـ window لضمان استجابة الأزرار في جميع متصفحات الهواتف وتطبيقات الأندرويد WebView
    window.verifyAppCode = verifyAppCode;
    window.openSettingsModal = openSettingsModal;
    window.toggleTheme = toggleTheme;
    window.enterChallengeByCode = enterChallengeByCode;
    window.startDailyQuickChallenge = startDailyQuickChallenge;
    window.openAdminPanel = openAdminPanel;
    window.openAIChatScreen = openAIChatScreen;
    window.openChallengeSetupScreen = openChallengeSetupScreen;
    window.openStudentStatsScreen = openStudentStatsScreen;
    window.openSavedAndMistakesScreen = openSavedAndMistakesScreen;
    window.openPomodoroScreen = openPomodoroScreen;
    window.showLeaderboard = showLeaderboard;
    window.openShareModal = openShareModal;
    window.closeShareModal = closeShareModal;
    window.goBackToMain = goBackToMain;
    window.switchBagTab = switchBagTab;
    window.practiceMistakesNow = practiceMistakesNow;
    window.practiceSavedQuestionsNow = practiceSavedQuestionsNow;
    window.removeMistakeItem = removeMistakeItem;
    window.removeSavedItem = removeSavedItem;
    window.startPomodoroTimer = startPomodoroTimer;
    window.pausePomodoroTimer = pausePomodoroTimer;
    window.resetPomodoroTimer = resetPomodoroTimer;
    window.setPomodoroMode = setPomodoroMode;
    window.addTodoItem = addTodoItem;
    window.toggleTodoDone = toggleTodoDone;
    window.deleteTodoItem = deleteTodoItem;
    window.sendWhatsAppChallengeInvite = sendWhatsAppChallengeInvite;
    window.startChallengeLocallyNow = startChallengeLocallyNow;
    window.handleSmartQuestionSearch = handleSmartQuestionSearch;
    window.openSubCategoryMenu = openSubCategoryMenu;
    window.openSubjectView = openSubjectView;
    window.startQuizWithCount = startQuizWithCount;
    window.verifyAnswerChoice = verifyAnswerChoice;
    window.skipQuestionNotTakenYet = skipQuestionNotTakenYet;
    window.toggleSaveCurrentQuestion = toggleSaveCurrentQuestion;
    window.saveCustomAppLink = saveCustomAppLink;
    window.adminSendGlobalNotification = adminSendGlobalNotification;
    window.adminClearGlobalNotification = adminClearGlobalNotification;
    window.adminAddActivationCode = adminAddActivationCode;
    window.adminDeleteCode = adminDeleteCode;
    window.toggleQuestionTypeInputs = toggleQuestionTypeInputs;
    window.adminAddQuestion = adminAddQuestion;
    window.adminLoadQuestionsToDelete = adminLoadQuestionsToDelete;
    window.adminDeleteQuestion = adminDeleteQuestion;
    window.adminLoadStudentLogsAndResults = adminLoadStudentLogsAndResults;
    window.adminDeleteLeaderboardRecord = adminDeleteLeaderboardRecord;
    window.saveUserSettingsUpdate = saveUserSettingsUpdate;
    window.handleCustomBackgroundUpload = handleCustomBackgroundUpload;
    window.resetCustomBackground = resetCustomBackground;
    window.changeAppFont = changeAppFont;
    window.logoutCurrentUser = logoutCurrentUser;
    window.shareCertificateViaWhatsApp = shareCertificateViaWhatsApp;
    window.shareAppViaWhatsApp = shareAppViaWhatsApp;
    window.shareAppViaTelegram = shareAppViaTelegram;


    function openSideMenu() {
        const drawer = document.getElementById('sideMenuDrawer');
        const overlay = document.getElementById('sidebarOverlay');
        if (drawer) drawer.classList.add('open');
        if (overlay) overlay.classList.add('active');
    }

    function closeSideMenu() {
        const drawer = document.getElementById('sideMenuDrawer');
        const overlay = document.getElementById('sidebarOverlay');
        if (drawer) drawer.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }

window.openSideMenu = openSideMenu;
window.closeSideMenu = closeSideMenu;


    const duasContentDictionary = {
        'before_study': {
            title: '📖 دعاء قبل المذاكرة وبدء التحصيل',
            text: '• اللهم إني أسألك فهم النبيين، وحفظ المرسلين والملائكة المقربين، اللهم اجعل لساني عامراً بذكرك، وقلبي بخشيتك، وسري بطاعتك، إنك على كل شيء قدير، وحسبي الله ونعم الوكيل.\n\n• اللهم لا سهلاً إلا ما جعلته سهلاً، وأنت تجعل الحزن إذا شئت سهلاً.'
        },
        'after_study': {
            title: '🧠 دعاء بعد الانتهاء من المذاكرة',
            text: '• اللهم إني استودعتك ما قرأت وما حفظت وما فهمت، فرده لي عند حاجتي إليه، إنك على كل شيء قدير، وحسبي الله ونعم الوكيل.\n\n• سبحان الله والحمد لله ولا إله إلا الله والله أكبر، ولا حول ولا قوة إلا بالله العلي العظيم.'
        },
        'before_exam': {
            title: '✍️ دعاء قبل دخول الامتحان',
            text: '• رب أدخلني مدخل صدق وأخرجني مخرج صدق واجعل لي من لدُنك سلطاناً نصيراً.\n\n• رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي، يَفْقَهُوا قَوْلِي.\n\n• لا إله إلا أنت سبحانك إني كنت من الظالمين، يا حي يا قيوم برحمتك أستغيث.'
        },
        'after_exam': {
            title: '🌟 دعاء بعد الانتهاء من الامتحان',
            text: '• الحمد لله الذي هدانا لهذا وما كنا لنهتدي لولا أن هدانا الله.\n\n• اللهم إن كنت قد أحسنت فمن توفيقك، وإن كنت أخطأت فمن نفسي والشيطان، اللهم أسألك التوفيق والنجاح والسداد لي ولجميع زملائي.'
        }
    };

    function openDuasScreen() {
        switchScreen('duasScreen');
        switchDuasTab('before_study');
    }

    function switchDuasTab(catKey) {
        const dua = duasContentDictionary[catKey];
        if (!dua) return;
        const container = document.getElementById('duaCardContainer');
        if (!container) return;
        
        container.innerHTML = `
            <h3 style="color:#580c2f; margin-bottom:12px; font-size:16px; font-weight:900;">${dua.title}</h3>
            <div style="font-size:14.5px; font-weight:700; color:var(--text-color); white-space:pre-line; line-height:2.1; margin-bottom:14px;">${dua.text}</div>
            <button type="button" class="btn-primary-custom" style="background:#580c2f; padding:10px; font-size:13.5px;" onclick="copyDuaText('${catKey}')">📋 نسخ الدعاء</button>
        `;
    }

    function copyDuaText(catKey) {
        const dua = duasContentDictionary[catKey];
        if (!dua) return;
        const cleanText = `${dua.title}\n\n${dua.text.replace(/\\n/g, '\n')}`;
        navigator.clipboard.writeText(cleanText).then(() => {
            alert('📋 تم نسخ الدعاء بنجاح!');
        }).catch(() => {
            alert('عذراً، لم يتم النسخ، يمكنك تظليله ونسخه يدوياً.');
        });
    }

    window.openDuasScreen = openDuasScreen;
    window.switchDuasTab = switchDuasTab;
    window.copyDuaText = copyDuaText;


    function openStudentComplaintsScreen() {
        switchScreen('studentComplaintsScreen');
        loadStudentComplaintsHistory();
    }

    async function submitStudentComplaint() {
        const type = document.getElementById('complaintTypeSelect').value;
        const text = document.getElementById('studentComplaintText').value.trim();
        if (!text) {
            alert('يرجى كتابة نص الشكوى أو الاقتراح أولاً!');
            return;
        }
        const sb = getSupabase();
        if (!sb) {
            alert('تعذر الاتصال بالسحابة.');
            return;
        }

        const { error } = await sb.from('student_complaints').insert([{
            student_name: currentUser.name || 'طالب مجهول',
            school: currentUser.school || 'المدرسة',
            province: currentUser.province || 'إب',
            complaint_type: type,
            complaint_text: text,
            admin_reply: '',
            status: 'قيد المراجعة'
        }]);

        if (error) {
            alert('خطأ أثناء الإرسال: ' + error.message);
        } else {
            alert('تم إرسال رسالتك إلى لوحة تحكم الأدمن بنجاح! 🚀');
            document.getElementById('studentComplaintText').value = '';
            loadStudentComplaintsHistory();
        }
    }

    async function loadStudentComplaintsHistory() {
        const area = document.getElementById('studentComplaintsHistoryArea');
        if (!area) return;
        area.innerHTML = 'جاري جلب رسائلك وردود الأدمن... 🔄';
        const sb = getSupabase();
        if (!sb) { area.innerHTML = 'تعذر الاتصال بالسحابة.'; return; }

        const { data, error } = await sb.from('student_complaints').select('*').eq('student_name', currentUser.name).order('id', { ascending: false });

        if (error || !data || data.length === 0) {
            area.innerHTML = '<p style="text-align:center; color:#777; padding:12px;">لم تقم بإرسال أي شكاوى أو اقتراحات بعد.</p>';
            return;
        }

        let html = '';
        data.forEach(item => {
            let replyBox = item.admin_reply 
                ? `<div style="background:rgba(22,163,74,0.08); border-right:3px solid #16a34a; padding:6px 10px; margin-top:6px; border-radius:6px; font-size:12.5px; color:#15803d;"><b>رد الأدمن:</b> ${item.admin_reply}</div>` 
                : `<div style="font-size:11.5px; color:#d97706; margin-top:4px;">⏳ قيد المراجعة من قبل الأدمن...</div>`;
            
            html += `
                <div style="background:rgba(88,12,47,0.03); border:1px solid var(--card-border); border-radius:10px; padding:10px; margin-bottom:8px;">
                    <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#580c2f; margin-bottom:4px;">
                        <span>📌 ${item.complaint_type}</span>
                        <span>${item.status}</span>
                    </div>
                    <div style="font-weight:700; color:var(--text-color); margin-bottom:6px;">${item.complaint_text}</div>
                    ${replyBox}
                </div>
            `;
        });
        area.innerHTML = html;
    }

    async function adminLoadStudentComplaints() {
        const area = document.getElementById('adminComplaintsListArea');
        if (!area) return;
        area.innerHTML = 'جاري جلب رسائل الطلاب... 🔄';
        const sb = getSupabase();
        if (!sb) { area.innerHTML = 'تعذر الاتصال بالسحابة.'; return; }

        const { data, error } = await sb.from('student_complaints').select('*').order('id', { ascending: false }).limit(35);

        if (error || !data || data.length === 0) {
            area.innerHTML = 'لا توجد شكاوى أو اقتراحات مسجلة حتى الآن.';
            return;
        }

        let html = '';
        data.forEach(item => {
            let replyId = 'adminReplyInput_' + item.id;
            html += `
                <div style="background:rgba(88,12,47,0.03); padding:10px; border-radius:10px; margin-bottom:8px; border:1px solid var(--card-border);">
                    <div style="display:flex; justify-content:space-between; font-weight:800; color:#580c2f; font-size:13px; margin-bottom:2px;">
                        <span>👤 ${item.student_name} (${item.school})</span>
                        <span style="font-size:11px; background:rgba(217,119,6,0.15); color:#d97706; padding:2px 6px; border-radius:6px;">${item.complaint_type}</span>
                    </div>
                    <div style="font-weight:700; color:var(--text-color); margin-bottom:6px; font-size:13.5px;">${item.complaint_text}</div>
                    
                    <div style="display:flex; gap:6px; margin-top:6px;">
                        <input type="text" id="${replyId}" placeholder="اكتب رد الأدمن للطالب هنا..." value="${item.admin_reply || ''}" style="flex:1; padding:7px 10px; border-radius:8px; border:1px solid var(--card-border); background:var(--light-bg); color:var(--text-color); font-size:12.5px; font-weight:700; outline:none;">
                        <button type="button" class="brand-badge" style="background:#16a34a; font-size:12px; padding:6px 12px;" onclick="adminSendComplaintReply(${item.id})">إرسال الرد 💬</button>
                        <button type="button" class="brand-badge" style="background:#dc2626; font-size:12px; padding:6px 10px;" onclick="adminDeleteComplaint(${item.id})">حذف ✕</button>
                    </div>
                </div>
            `;
        });
        area.innerHTML = html;
    }

    async function adminSendComplaintReply(id) {
        const input = document.getElementById('adminReplyInput_' + id);
        if (!input) return;
        const replyText = input.value.trim();
        const sb = getSupabase();
        if (!sb) return;

        const { error } = await sb.from('student_complaints').update({
            admin_reply: replyText,
            status: 'تم الرد ✅'
        }).eq('id', id);

        if (error) {
            alert('خطأ أثناء حفظ الرد: ' + error.message);
        } else {
            alert('تم إرسال وحفظ الرد بنجاح! 💬');
            adminLoadStudentComplaints();
        }
    }

    async function adminDeleteComplaint(id) {
        if (!confirm('حذف هذه الرسالة؟')) return;
        const sb = getSupabase();
        if (sb) await sb.from('student_complaints').delete().eq('id', id);
        adminLoadStudentComplaints();
    }

    window.openStudentComplaintsScreen = openStudentComplaintsScreen;
    window.submitStudentComplaint = submitStudentComplaint;
    window.loadStudentComplaintsHistory = loadStudentComplaintsHistory;
    window.adminLoadStudentComplaints = adminLoadStudentComplaints;
    window.adminSendComplaintReply = adminSendComplaintReply;
    window.adminDeleteComplaint = adminDeleteComplaint;


    function openDailyGoalScreen() {
        switchScreen('dailyGoalScreen');
        updateDailyGoalUI();
    }

    function addXPPoints(amount) {
        try {
            let xp = parseInt(localStorage.getItem('imtiyazi_user_xp') || '0');
            xp += amount;
            localStorage.setItem('imtiyazi_user_xp', xp);
        } catch(e) {}
    }

    function updateDailyGoalUI() {
        try {
            let xp = parseInt(localStorage.getItem('imtiyazi_user_xp') || '0');
            const xpDisp = document.getElementById('xpPointsDisplay');
            const rankDisp = document.getElementById('userRankLevelDisplay');
            const bar = document.getElementById('dailyGoalProgressBar');
            const statusText = document.getElementById('dailyGoalTextStatus');

            if (xpDisp) xpDisp.innerText = `${xp} XP`;

            let rankTitle = '🌱 مبتدئ مجتهد';
            let maxGoal = 20;
            let currentProgress = Math.min(xp % maxGoal, maxGoal);

            if (xp > 300) {
                rankTitle = '👑 أسطورة امتيازي';
            } else if (xp > 150) {
                rankTitle = '⭐ عبقري المنهج';
            } else if (xp > 50) {
                rankTitle = '🔥 مجتهد نشط';
            }

            if (rankDisp) rankDisp.innerText = `اللقب الحالي: ${rankTitle}`;
            
            let percent = Math.min(Math.round((xp / 300) * 100), 100);
            if (bar) bar.style.width = `${percent}%`;
            if (statusText) statusText.innerText = `مجموع نقاطك التراكمية: ${xp} نقطة XP (الهدف التالي: المستوى الأبطال)`;
        } catch(e) {}
    }

    window.openDailyGoalScreen = openDailyGoalScreen;
    window.addXPPoints = addXPPoints;
    window.updateDailyGoalUI = updateDailyGoalUI;


    function openAboutAppScreen() {
        switchScreen('aboutAppScreen');
    }
    window.openAboutAppScreen = openAboutAppScreen;


    
const CERTIFICATE_TEMPLATE_DATA_URL = "data:image/jpeg;base64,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";
    const CERTIFICATE_TEMPLATE_FALLBACK_URL = "data:image/jpeg;base64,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";

    function renderCertificateImageWithStudentName(studentName) {
        const cleanName = (studentName && studentName.trim()) ? studentName.trim() : 'طالب متفوق';
        const canvas = document.getElementById('certificateCanvas');
        const imgOut = document.getElementById('generatedCertificateImg');
        if (!imgOut) return;

        // عرض الشهادة البرغندية مباشرة بدون عبارة (الطالب/ة :)
        imgOut.src = CERTIFICATE_TEMPLATE_DATA_URL;

        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const bgImg = new Image();
        bgImg.onload = function() {
            const w = bgImg.naturalWidth || 1000;
            const h = bgImg.naturalHeight || 707;
            canvas.width = w;
            canvas.height = h;
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(bgImg, 0, 0, w, h);

            // كتابة اسم المتسابق مباشرة في موضع العبارة المحذوفة أسفل (تتقدم إدارة تطبيق امتيازي...)
            const xPos = w * 0.5;
            const yPos = h * 0.402;

            ctx.save();
            ctx.direction = 'rtl';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 36px "Amiri", "El Messiri", "Cairo", sans-serif';
            ctx.fillStyle = '#580c2f';
            ctx.fillText(cleanName, xPos, yPos);
            ctx.restore();

            try {
                const finalDataUrl = canvas.toDataURL('image/png');
                if (finalDataUrl && finalDataUrl.length > 100) {
                    imgOut.src = finalDataUrl;
                }
            } catch (e) {
                console.warn('Canvas export warning:', e);
            }
        };
        bgImg.onerror = function() {
            imgOut.src = CERTIFICATE_TEMPLATE_DATA_URL;
        };
        bgImg.src = CERTIFICATE_TEMPLATE_DATA_URL;
    }

    function downloadGeneratedCertificateImage() {
        const imgOut = document.getElementById('generatedCertificateImg');
        const canvas = document.getElementById('certificateCanvas');
        let downloadHref = (imgOut && imgOut.src) ? imgOut.src : CERTIFICATE_TEMPLATE_DATA_URL;

        try {
            if (canvas && canvas.width > 0) {
                const dataUrl = canvas.toDataURL('image/png');
                if (dataUrl && dataUrl.length > 100) {
                    downloadHref = dataUrl;
                }
            }
        } catch (e) {}

        const safeName = (currentUser && currentUser.name) ? currentUser.name.trim().replace(/\s+/g, '_') : 'student';
        const fileName = `شهادة_امتيازي_${safeName}.png`;

        try {
            const link = document.createElement('a');
            link.href = downloadHref;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (e) {}

        if (navigator.share && navigator.canShare) {
            fetch(downloadHref)
                .then(res => res.blob())
                .then(blob => {
                    const file = new File([blob], fileName, { type: 'image/png' });
                    if (navigator.canShare({ files: [file] })) {
                        navigator.share({ files: [file], title: 'شهادة شكر وتقدير - امتيازي' }).catch(() => {});
                    }
                })
                .catch(() => {});
        }
    }

    window.renderCertificateImageWithStudentName = renderCertificateImageWithStudentName;
    window.downloadGeneratedCertificateImage = downloadGeneratedCertificateImage;
