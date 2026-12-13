/* لوحة إدارة منصة الفائز
   ------------------------------------------------------------------
   ملاحظات مهمة قبل التعديل:
   1) مفيش أي سر في الملف ده. إعدادات Firebase هنا هي نفس الإعدادات العامة
      اللي في صفحة المنصة (apiKey و databaseURL بطبيعتها عامة).
   2) الأمان مش في الواجهة: القواعد على السيرفر هي اللي بتحدد مين يقرأ ويكتب.
      فحص الأدمن هنا زيادة تأمين وتجربة استخدام، مش الحاجز الحقيقي.
   3) مفيش أي بيانات إدارية بتتقرأ قبل تسجيل الدخول: اللوحة مش بتعمل أي قراءة
      غير بعد ما Firebase Auth يرجّع حساب أدمن معتمد.
*/
(function () {
  'use strict';

  /* ==================== 1) إعدادات Firebase (نفس إعدادات الموقع) ==================== */
  var FIREBASE = {
    apiKey: 'AIzaSyBWD9NM21xiqb_PyIcIID-IPPeE_fli0EM',
    authDomain: 'apdowebsite-99ed7.firebaseapp.com',
    databaseURL: 'https://apdowebsite-99ed7-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'apdowebsite-99ed7'
  };

  /* حساب الأدمن الوحيد. نفس الإيميل مكتوب في قواعد قاعدة البيانات على السيرفر،
     فأي حساب تاني مش هيقدر يقرأ أو يكتب نودز الإدارة حتى لو عدّل الملف ده. */
  var ADMIN_EMAILS = ['apdowebsite@gmail.com'];

  /* مؤقت للتشخيص فقط: true يعني اللوحة بتعرض سبب رفض الدخول بالتفصيل.
     بعد ما نعرف سبب المشكلة، رجّعها false وهترجع الرسالة العامة
     «خطأ في البريد أو كلمة المرور» زي الأصل. */
  var DEBUG_AUTH_ERRORS = true;

  function authErrorText(code) {
    switch (code) {
      case 'auth/invalid-email': return 'الإيميل مش صحيح الشكل';
      case 'auth/user-not-found': return 'مفيش حساب بالإيميل ده';
      case 'auth/wrong-password': return 'الباسورد غلط';
      case 'auth/invalid-credential': return 'الإيميل أو الباسورد غلط';
      case 'auth/too-many-requests': return 'محاولات كتير، استنى شوية';
      case 'auth/network-request-failed': return 'مشكلة في النت';
      case 'auth/operation-not-allowed': return 'تسجيل الدخول بالإيميل والباسورد مش مفعّل في Firebase';
      case 'auth/user-disabled': return 'الحساب ده موقوف في Firebase';
      default: return code ? ('خطأ في الدخول (' + code + ')') : 'خطأ في البريد أو كلمة المرور';
    }
  }

  var AUTH = { user: null, token: null, ready: false };

  function isAdminEmail(email) {
    var e = String(email || '').trim().toLowerCase();
    return ADMIN_EMAILS.indexOf(e) > -1;
  }

  /* ==================== 2) أدوات مساعدة ==================== */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function intlPhone(raw) {
    var p = String(raw || '').replace(/[^\d+]/g, '');
    if (!p) return '';
    if (p.indexOf('+') === 0) return p.slice(1);
    if (p.indexOf('00') === 0) return p.slice(2);
    if (p.indexOf('0') === 0) return '20' + p.slice(1);
    if (p.length >= 10) return p;
    return '';
  }
  /* التاريخ بيتعرض بتوقيت القاهرة (Africa/Cairo) مهما كان توقيت الجهاز،
     عشان التاريخ يبقى مطابق لليوزر وميتأثرش بإعداد غلط في الموبايل. */
  function fmtDay(ms) {
    if (!ms) return '';
    try {
      return new Date(Number(ms)).toLocaleDateString('ar-EG', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Cairo'
      });
    } catch (e) {
      try { return new Date(Number(ms)).toLocaleDateString('ar-EG'); } catch (e2) { return ''; }
    }
  }
  function fmtDate(ms) {
    if (!ms) return '—';
    try { return new Date(ms).toLocaleDateString('ar-EG'); } catch (e) { return '—'; }
  }
  var toastTimer = null;
  function toast(msg) {
    var t = el('toast');
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.style.display = 'none'; }, 3200);
  }
  function showNotice(text, kind) {
    var n = el('notice');
    n.className = 'banner ' + (kind || 'info');
    n.innerHTML = text;
    n.classList.remove('hidden');
  }
  function hideNotice() { el('notice').classList.add('hidden'); }

  /* ==================== 3) طبقة البيانات ==================== */
  var db = {
    url: function (path) {
      var u = FIREBASE.databaseURL + path + '.json';
      if (AUTH.token) u += '?auth=' + encodeURIComponent(AUTH.token);
      return u;
    },
    get: function (path) {
      return fetch(db.url(path), { cache: 'no-store' }).then(function (r) {
        if (r.status === 401 || r.status === 403) throw new Error('PERMISSION');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
    },
    put: function (path, value) {
      return fetch(db.url(path), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      }).then(function (r) {
        if (r.status === 401 || r.status === 403) throw new Error('PERMISSION');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return true;
      });
    },
    del: function (path) {
      return fetch(db.url(path), { method: 'DELETE' }).then(function (r) {
        if (r.status === 401 || r.status === 403) throw new Error('PERMISSION');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return true;
      });
    }
  };
  function permMsg(what) {
    return 'مفيش صلاحية ' + what + '. القواعد على السيرفر لازم تكون متفعلة من Firebase Console → Realtime Database → Rules.';
  }

  /* ==================== 4) الحالة ==================== */
  var STATE = {
    students: [],
    selected: null,
    unitOverrides: {},
    chapterOverrides: {},
    deletedChapters: {},
    deletedUnits: {},
    bank: { subject: 'prog', unit: '1', items: [] },
    vip: { subject: 'prog', items: [] },
    draft: null,
    modalSave: null
  };

  var UNITS_BY_SUBJECT = { prog: [1, 2, 3, 4], fin: [1, 2, 3, 4, 5, 6] };
  var SUBJECT_NAME = { prog: 'البرمجة', fin: 'الثقافة المالية' };

  /* ==================== 5) تسجيل الدخول ==================== */
  function login() {
    var email = el('adminEmail').value.trim().toLowerCase();
    var pass = el('adminPassword').value;
    var msg = el('loginMsg');
    msg.textContent = '';
    if (!email || !pass) { msg.textContent = 'اكتب الإيميل وكلمة السر.'; return; }
    if (typeof firebase === 'undefined') { msg.textContent = 'تعذر تحميل خدمة الدخول. راجع اتصال الإنترنت وجرب تاني.'; return; }
    el('loginBtn').disabled = true;
    firebase.auth().signInWithEmailAndPassword(email, pass).then(function () {
      el('loginBtn').disabled = false;
    }).catch(function (err) {
      el('loginBtn').disabled = false;
      /* مؤقت للتشخيص: مش بنمسح الباسورد بعد الخطأ عشان المستخدم يشوف اللي كتبه.
         بعد التشخيص نرجّع السطر ده: el('adminPassword').value = ''; */
      var code = (err && err.code) ? String(err.code) : '';
      if (DEBUG_AUTH_ERRORS) {
        /* مؤقت للتشخيص: بنوضّح سبب الرفض ونعرض الكود الخام. */
        msg.innerHTML = esc(authErrorText(code)) +
          '<br><span style="font-size:0.76rem; color:var(--muted); direction:ltr; display:inline-block;">code: ' + esc(code || 'unknown') + '</span>';
      } else {
        /* الرسالة العامة الأصلية */
        msg.textContent = 'خطأ في البريد أو كلمة المرور';
      }
    });
  }

  function logout() {
    if (typeof firebase === 'undefined') { location.reload(); return; }
    firebase.auth().signOut().then(function () { location.reload(); }).catch(function () { location.reload(); });
  }

  function startAuth() {
    el('loginBtn').addEventListener('click', login);
    el('togglePass').addEventListener('click', function () {
      var p = el('adminPassword');
      var show = p.type === 'password';
      p.type = show ? 'text' : 'password';
      this.innerHTML = '<i class="fa-solid fa-eye' + (show ? '-slash' : '') + '"></i>';
      this.setAttribute('aria-label', show ? 'إخفاء كلمة السر' : 'إظهار كلمة السر');
      this.setAttribute('title', show ? 'إخفاء كلمة السر' : 'إظهار كلمة السر');
      try { p.focus(); } catch (e) {}
    });
    el('adminPassword').addEventListener('keydown', function (e) { if (e.key === 'Enter') login(); });
    el('adminEmail').addEventListener('keydown', function (e) { if (e.key === 'Enter') el('adminPassword').focus(); });
    if (typeof firebase === 'undefined') {
      el('loginMsg').textContent = 'تعذر تحميل خدمة الدخول. راجع اتصال الإنترنت.';
      return;
    }
    firebase.initializeApp(FIREBASE);
    firebase.auth().onAuthStateChanged(function (user) {
      AUTH.user = user || null;
      AUTH.token = null;
      if (!user) {
        el('loginScreen').classList.remove('hidden');
        el('app').classList.add('hidden');
        return;
      }
      if (!isAdminEmail(user.email)) {
        el('loginScreen').classList.remove('hidden');
        el('app').classList.add('hidden');
        el('loginMsg').textContent = 'الحساب ده مش حساب إدارة.';
        firebase.auth().signOut();
        return;
      }
      user.getIdToken().then(function (t) {
        AUTH.token = t;
        el('loginScreen').classList.add('hidden');
        el('app').classList.remove('hidden');
        el('whoLbl').textContent = user.email;
        el('connLbl').textContent = 'متصل بـ Firebase — ' + FIREBASE.projectId;
        bootDashboard();
      }).catch(function () {
        el('loginMsg').textContent = 'تعذر بدء الجلسة. جرب تدخل تاني.';
      });
    });
  }

  /* ==================== 6) الطلبة ==================== */
  function loadStudents() {
    hideNotice();
    return Promise.all([
      db.get('/users'),
      db.get('/vip').catch(function (e) { if (e.message === 'PERMISSION') throw e; return {}; })
    ]).then(function (res) {
      var data = res[0] || {};
      var vip = res[1] || {};
      STATE.students = Object.keys(data).map(function (uid) {
        var s = data[uid] || {};
        s.uid = uid;
        s.isVip = vip[uid] === true;
        return s;
      }).sort(function (a, b) { return String(a.name || '').localeCompare(String(b.name || ''), 'ar'); });
      renderStats();
      renderStudents();
    }).catch(function (e) {
      if (e.message === 'PERMISSION') {
        showNotice('<strong>مفيش صلاحية قراءة.</strong><br>' + permMsg('قراءة بيانات الطلبة'), 'err');
      } else {
        showNotice('حصل خطأ في القراءة: ' + esc(e.message), 'err');
      }
    });
  }

  function renderStats() {
    var total = STATE.students.length;
    var vip = STATE.students.filter(function (s) { return s.isVip === true; }).length;
    var attempts = 0;
    STATE.students.forEach(function (s) { attempts += (s.scores || []).length; });
    el('stats').innerHTML =
      '<div class="stat"><div><b>' + total + '</b><span>طالب مسجل</span></div><i class="fa-solid fa-users" style="color:var(--brass);font-size:1.2rem;"></i></div>' +
      '<div class="stat"><div><b>' + vip + '</b><span>حساب VIP</span></div><i class="fa-solid fa-crown" style="color:var(--brass);font-size:1.2rem;"></i></div>' +
      '<div class="stat"><div><b>' + attempts + '</b><span>محاولة اختبار</span></div><i class="fa-solid fa-chart-simple" style="color:var(--emerald);font-size:1.2rem;"></i></div>' +
      '<div class="stat"><div><b>' + (total - vip) + '</b><span>حساب مجاني</span></div><i class="fa-solid fa-user" style="color:var(--muted);font-size:1.2rem;"></i></div>';
  }

  function matches(student, q) {
    if (!q) return true;
    var hay = [student.name, student.email, student.parentPhone, student.studentClass].join(' ').toLowerCase();
    return hay.indexOf(q.toLowerCase()) > -1;
  }

  function renderStudents() {
    var q = el('search').value.trim();
    var vf = el('vipFilter').value;
    var list = STATE.students.filter(function (s) {
      if (vf === 'vip' && s.isVip !== true) return false;
      if (vf === 'free' && s.isVip === true) return false;
      return matches(s, q);
    });
    var body = el('studentsBody');
    body.innerHTML = list.map(function (s) {
      return '<tr>' +
        '<td><strong>' + esc(s.name || 'بدون اسم') + '</strong>' +
          '<div class="muted">' + esc(s.studentClass || '') + '</div>' +
          '<div class="muted m-only">' + esc(s.email || '—') + (s.parentPhone ? (' • ' + esc(s.parentPhone)) : '') + '</div>' +
          '<div class="m-only" style="margin-top:4px;"><span class="badge ' + (s.isVip ? 'vip' : 'free') + '">' + (s.isVip ? 'VIP' : 'مجاني') + '</span></div></td>' +
        '<td><div>' + esc(s.email || '—') + '</div><div class="muted">' + esc(s.parentPhone || 'بدون رقم ولي أمر') + '</div></td>' +
        '<td class="muted">' + fmtDate(s.createdAt) + '</td>' +
        '<td><span class="badge ' + (s.isVip ? 'vip' : 'free') + '">' + (s.isVip ? 'VIP' : 'مجاني') + '</span></td>' +
        '<td style="white-space:nowrap;">' +
          '<button class="small ' + (s.isVip ? 'danger' : 'ok') + '" data-vip="' + esc(s.uid) + '">' + (s.isVip ? 'إلغاء VIP' : 'تفعيل VIP') + '</button> ' +
          '<button class="small ghost" data-open="' + esc(s.uid) + '">التفاصيل</button>' +
        '</td>' +
      '</tr>';
    }).join('');
    if (!list.length) {
      body.innerHTML = '<tr><td colspan="5" class="muted">مفيش طلبة مطابقة.</td></tr>';
    }
    el('listInfo').innerText = (q || vf !== 'all')
      ? ('نتيجة الفلترة: ' + list.length + ' من ' + STATE.students.length + ' طالب')
      : ('إجمالي ' + STATE.students.length + ' طالب');
  }

  function openDetail(uid) {
    var s = STATE.students.filter(function (x) { return x.uid === uid; })[0];
    if (!s) return;
    STATE.selected = s;
    el('detail').classList.remove('hidden');
    el('detailName').innerText = s.name || 'بدون اسم';
    el('detailMeta').innerText = [s.email, s.parentPhone, s.studentClass].filter(Boolean).join(' • ');
    el('guardianPhone').value = s.parentPhone || '';
    el('phoneMsg').innerText = '';
    var scores = (s.scores || []).slice().reverse();
    el('detailScores').innerHTML = scores.length ? scores.map(function (x) {
      return '<div class="score-row"><span>' + esc(x.quizName || 'اختبار') + '</span><span>' +
        esc(x.score) + ' / ' + esc(x.total) + ' — <strong>' + esc(x.percent) + '%</strong> <span class="muted">' + esc(x.date || '') + '</span></span></div>';
    }).join('') : '<p class="muted">لسه مفيش نتائج مسجلة.</p>';
    el('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleVip(uid) {
    var s = STATE.students.filter(function (x) { return x.uid === uid; })[0];
    if (!s) return;
    var next = !(s.isVip === true);
    db.put('/vip/' + uid, next).then(function () {
      s.isVip = next;
      renderStats();
      renderStudents();
      if (STATE.selected && STATE.selected.uid === uid) openDetail(uid);
      toast('تم ' + (next ? 'تفعيل' : 'إلغاء') + ' VIP لـ ' + (s.name || 'الطالب'));
    }).catch(function (e) {
      showNotice(e.message === 'PERMISSION' ? permMsg('كتابة على فلاج VIP') : 'تعذر الحفظ: ' + esc(e.message), 'err');
    });
  }

  function saveGuardianPhone() {
    var s = STATE.selected;
    if (!s) return;
    var v = el('guardianPhone').value.trim();
    db.put('/users/' + s.uid + '/parentPhone', v).then(function () {
      s.parentPhone = v;
      el('detailMeta').innerText = [s.email, s.parentPhone, s.studentClass].filter(Boolean).join(' • ');
      el('phoneMsg').innerText = 'تم حفظ رقم ولي الأمر.';
      renderStudents();
    }).catch(function (e) {
      el('phoneMsg').innerText = e.message === 'PERMISSION' ? permMsg('كتابة على بيانات الطالب') : ('تعذر الحفظ: ' + e.message);
    });
  }

  function guardianMessage(student) {
    var lines = [];
    lines.push('السلام عليكم ورحمة الله،');
    lines.push('بنبلغكم بنتيجة ' + (student.name || 'الطالب') + ' على منصة الفائز التعليمية:');
    var scores = (student.scores || []).slice(-6);
    if (!scores.length) {
      lines.push('لسه ما سجّلش أي اختبار على المنصة لحد دلوقتي.');
    } else {
      scores.forEach(function (s) {
        var subject = String(s.quizName || '').split('—')[0].trim() || 'اختبار';
        lines.push('• ' + subject + ': ' + s.score + ' من ' + s.total + ' (' + s.percent + '%) — ' + (s.date || ''));
      });
    }
    lines.push('شكرًا لتعاونكم، وأي استفسار تحت أمركم.');
    return lines.join('\n');
  }

  function resetStudentPassword() {
    var s = STATE.selected;
    if (!s) return;
    if (!s.email) { el('phoneMsg').innerText = 'الطالب ده مالوش إيميل محفوظ.'; return; }
    if (!confirm('هنبعت لينك إعادة تعيين كلمة السر على ' + s.email + '. تحب نكمل؟')) return;
    if (typeof firebase === 'undefined') { el('phoneMsg').innerText = 'تعذر تحميل خدمة الدخول.'; return; }
    el('phoneMsg').innerText = 'جاري الإرسال...';
    firebase.auth().sendPasswordResetEmail(s.email).then(function () {
      el('phoneMsg').innerText = 'اتبعت لينك إعادة التعيين على ' + s.email + '.';
      toast('اتبعت لينك إعادة التعيين');
    }).catch(function (e) {
      var code = (e && e.code) ? e.code : '';
      el('phoneMsg').innerText = 'تعذر الإرسال' + (code ? ' (' + code + ')' : '') + '.';
    });
  }

  function deleteStudentData() {
    var s = STATE.selected;
    if (!s) return;
    var typed = window.prompt('هتمسح بيانات الطالب من قاعدة البيانات: /users/' + s.uid + ' و /vip/' + s.uid + '\n' +
      'حساب الدخول نفسه هيفضل موجود في Firebase (لو عايز تمسحه كمان، ده من Firebase Console).\n\n' +
      'للتأكيد اكتب اسم الطالب زي ما هو: ' + (s.name || ''));
    if (typed === null) return;
    if (String(typed).trim() !== String(s.name || '').trim()) {
      toast('الاسم مش مطابق — مفيش حاجة اتمسحت');
      return;
    }
    Promise.all([
      db.del('/users/' + s.uid).catch(function (e) { if (e.message === 'PERMISSION') throw e; }),
      db.del('/vip/' + s.uid).catch(function (e) { if (e.message === 'PERMISSION') throw e; })
    ]).then(function () {
      el('detail').classList.add('hidden');
      STATE.selected = null;
      toast('اتمسحت بيانات الطالب');
      return loadStudents();
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('حذف بيانات الطالب') : ('تعذر الحذف: ' + e.message));
    });
  }

  function openWhatsApp() {
    var s = STATE.selected;
    if (!s) return;
    var phone = intlPhone(s.parentPhone);
    if (!phone) {
      el('phoneMsg').innerText = 'مفيش رقم ولي أمر محفوظ للطالب ده. اكتب الرقم واحفظه الأول.';
      return;
    }
    window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(guardianMessage(s)), '_blank');
    el('phoneMsg').innerText = 'اتفتح واتساب على رقم ' + phone + '.';
  }

  /* ==================== 7) المحتوى (التاريخ) ==================== */
  var HISTORY_PATH = '/content/history';

  function staticUnits() {
    try { return (window.STUDY_DATA && window.STUDY_DATA.units) ? window.STUDY_DATA.units.slice() : []; }
    catch (e) { return []; }
  }
  function staticChapters() {
    try { return (window.STUDY_DATA && window.STUDY_DATA.chapters) ? window.STUDY_DATA.chapters.slice() : []; }
    catch (e) { return []; }
  }
  function staticChapterIds() {
    var m = {};
    staticChapters().forEach(function (c) { m[c.id] = true; });
    return m;
  }

  function loadContent() {
    return Promise.all([
      db.get(HISTORY_PATH + '/units').catch(swallowPerm),
      db.get(HISTORY_PATH + '/chapters').catch(swallowPerm),
      db.get(HISTORY_PATH + '/deleted').catch(swallowPerm),
      db.get(HISTORY_PATH + '/deletedUnits').catch(swallowPerm)
    ]).then(function (res) {
      STATE.unitOverrides = res[0] || {};
      STATE.chapterOverrides = res[1] || {};
      STATE.deletedChapters = res[2] || {};
      STATE.deletedUnits = res[3] || {};
      renderUnits();
      renderLessons();
    });
  }
  function swallowPerm(e) { if (e.message === 'PERMISSION') return null; throw e; }

  function mergedUnits() {
    var out = [];
    var seen = {};
    staticUnits().forEach(function (u) {
      var id = String(u.id);
      if (STATE.deletedUnits[id]) return;
      var o = STATE.unitOverrides[id] || {};
      out.push({ id: id, title: o.title || u.title, order: (o.order != null ? o.order : u.id), isNew: false });
      seen[id] = true;
    });
    Object.keys(STATE.unitOverrides).forEach(function (id) {
      if (seen[id] || STATE.deletedUnits[id]) return;
      var o = STATE.unitOverrides[id] || {};
      out.push({ id: id, title: o.title || ('وحدة ' + id), order: (o.order != null ? o.order : 999), isNew: true });
    });
    out.sort(function (a, b) { return Number(a.order) - Number(b.order); });
    return out;
  }

  function mergedChapters() {
    var base = staticChapters();
    var byId = {};
    var out = [];
    base.forEach(function (c) {
      if (STATE.deletedChapters[c.id]) return;
      var o = STATE.chapterOverrides[c.id];
      var c2 = o ? Object.assign({}, c, o) : c;
      c2.isNew = false;
      byId[c.id] = c2;
      out.push(c2);
    });
    Object.keys(STATE.chapterOverrides).forEach(function (id) {
      if (byId[id] || STATE.deletedChapters[id]) return;
      var o = STATE.chapterOverrides[id] || {};
      var c3 = Object.assign({ id: id, unit: o.unit || 1, unitTitle: o.unitTitle || '', title: o.title || 'درس جديد', pages: o.pages || '', summary: o.summary || [], terms: o.terms || [], mcq: o.mcq || [], short: o.short || [] }, o);
      c3.isNew = true;
      out.push(c3);
    });
    return out;
  }

  function renderUnits() {
    var units = mergedUnits();
    var chapters = mergedChapters();
    el('unitsList').innerHTML = units.length ? units.map(function (u) {
      var count = chapters.filter(function (c) { return String(c.unit) === String(u.id); }).length;
      return '<div class="item"><div class="item-head">' +
        '<div><strong>الوحدة ' + esc(u.id) + ': ' + esc(u.title) + '</strong>' +
        '<div class="muted">' + count + ' درس' + (u.isNew ? ' • وحدة مضافة من اللوحة' : '') + '</div></div>' +
        '<div class="chips">' +
          '<button class="small ghost" data-edit-unit="' + esc(u.id) + '">تعديل</button>' +
          '<button class="small danger" data-del-unit="' + esc(u.id) + '">حذف</button>' +
        '</div></div></div>';
    }).join('') : '<p class="muted">مفيش وحدات.</p>';

    var sel = el('lessonUnitFilter');
    var cur = sel.value;
    sel.innerHTML = '<option value="all">كل الوحدات</option>' + units.map(function (u) {
      return '<option value="' + esc(u.id) + '">الوحدة ' + esc(u.id) + ': ' + esc(u.title) + '</option>';
    }).join('');
    if (cur) sel.value = cur;
  }

  function renderLessons() {
    var units = mergedUnits();
    var filter = el('lessonUnitFilter').value || 'all';
    var list = mergedChapters().filter(function (c) {
      return filter === 'all' || String(c.unit) === String(filter);
    });
    list.sort(function (a, b) {
      if (String(a.unit) !== String(b.unit)) return Number(a.unit) - Number(b.unit);
      return String(a.id).localeCompare(String(b.id), 'en', { numeric: true });
    });
    el('lessonsList').innerHTML = list.length ? list.map(function (c) {
      var badges = '';
      if (c.isNew) badges += '<span class="badge new">مضاف</span> ';
      else if (STATE.chapterOverrides[c.id]) badges += '<span class="badge vip">معدّل</span> ';
      if (c.hidden) badges += '<span class="badge hidden-b">مخفي</span>';
      return '<div class="item"><div class="item-head">' +
        '<div><strong>' + esc(c.title) + '</strong>' +
        '<div class="muted">' + esc(c.id) + ' • الوحدة ' + esc(c.unit) + ' • ' + esc(c.pages || 'بدون صفحات') +
        ' • ' + ((c.mcq || []).length) + ' سؤال اختيار • ' + ((c.short || []).length) + ' سؤال مقالي</div></div>' +
        '<div class="chips">' + badges +
          '<button class="small ghost" data-edit-lesson="' + esc(c.id) + '">تعديل</button>' +
          '<button class="small ghost" data-hide-lesson="' + esc(c.id) + '">' + (c.hidden ? 'إظهار' : 'إخفاء') + '</button>' +
          '<button class="small danger" data-del-lesson="' + esc(c.id) + '">حذف</button>' +
        '</div></div></div>';
    }).join('') : '<p class="muted">مفيش دروس في الفلتر ده.</p>';
  }

  function findChapter(id) {
    return mergedChapters().filter(function (c) { return c.id === id; })[0] || null;
  }

  /* ---------- محرر الدرس ---------- */
  function openLessonEditor(chapter, isNew) {
    var draft = JSON.parse(JSON.stringify(chapter || {}));
    draft.mcq = draft.mcq || [];
    draft.short = draft.short || [];
    draft.terms = draft.terms || [];
    draft.summary = draft.summary || [];
    STATE.draft = draft;
    el('modalTitle').innerText = isNew ? 'درس جديد' : ('تعديل: ' + (draft.title || ''));
    el('modalBody').innerHTML = lessonFormHtml(draft, isNew);
    STATE.modalSave = function () { return saveLesson(draft, isNew); };
    el('modalWrap').classList.add('open');
  }

  function lessonFormHtml(d, isNew) {
    var units = mergedUnits();
    var unitOpts = units.map(function (u) {
      return '<option value="' + esc(u.id) + '"' + (String(u.id) === String(d.unit) ? ' selected' : '') + '>الوحدة ' + esc(u.id) + ': ' + esc(u.title) + '</option>';
    }).join('');
    return '' +
      '<div class="row" style="gap:12px;">' +
        '<div style="flex:1 1 240px;"><label class="fld">كود الدرس</label>' +
          '<input type="text" id="f_id" value="' + esc(d.id || '') + '" ' + (isNew ? '' : 'readonly') + ' placeholder="مثال u1l1" style="width:100%;"></div>' +
        '<div style="flex:1 1 240px;"><label class="fld">الوحدة</label>' +
          '<select id="f_unit" style="width:100%;">' + unitOpts + '</select></div>' +
      '</div>' +
      '<div style="margin-top:10px;"><label class="fld">عنوان الدرس</label>' +
        '<input type="text" id="f_title" value="' + esc(d.title || '') + '" style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">صفحات الكتاب</label>' +
        '<input type="text" id="f_pages" value="' + esc(d.pages || '') + '" placeholder="مثال 4-36" style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">الملخص (فقرة في كل سطر)</label>' +
        '<textarea id="f_summary" style="width:100%;">' + esc((d.summary || []).join('\n')) + '</textarea></div>' +
      '<div style="margin-top:10px;"><label class="fld">المصطلحات (كل سطر: المصطلح | التعريف)</label>' +
        '<textarea id="f_terms" style="width:100%;">' + esc((d.terms || []).map(function (t) { return (t.term || '') + ' | ' + (t.def || ''); }).join('\n')) + '</textarea></div>' +
      '<h4 style="margin:16px 0 8px; color:var(--brass);">أسئلة الاختيار من متعدد</h4>' +
      '<div id="mcqBox">' + (d.mcq || []).map(mcqBlockHtml).join('') + '</div>' +
      '<button class="small ghost" id="addMcqBtn" type="button"><i class="fa-solid fa-plus"></i> سؤال اختيار</button>' +
      '<h4 style="margin:16px 0 8px; color:var(--brass);">الأسئلة المقالية</h4>' +
      '<div id="shortBox">' + (d.short || []).map(shortBlockHtml).join('') + '</div>' +
      '<button class="small ghost" id="addShortBtn" type="button"><i class="fa-solid fa-plus"></i> سؤال مقالي</button>';
  }

  function mcqBlockHtml(q) {
    q = q || { options: ['', '', '', ''], answer: 0 };
    var opts = (q.options || ['', '', '', '']).slice(0, 4);
    while (opts.length < 4) opts.push('');
    var rname = 'mcq-' + Math.random().toString(36).slice(2, 9);
    return '<div class="qblock mcq-block">' +
      '<div class="row" style="justify-content:space-between;"><span class="muted">سؤال اختيار</span>' +
        '<button class="small danger" type="button" data-rm-mcq="1">حذف</button></div>' +
      '<input type="text" class="mcq-q" placeholder="نص السؤال" value="' + esc(q.q || q.question || '') + '" style="width:100%; margin:8px 0;">' +
      opts.map(function (o, i) {
        return '<div class="opt-row"><input type="radio" name="' + rname + '" class="mcq-ans" value="' + i + '"' + ((q.answer === i) ? ' checked' : '') + '>' +
          '<input type="text" class="mcq-opt" placeholder="الاختيار ' + (i + 1) + '" value="' + esc(o) + '"></div>';
      }).join('') +
      '<input type="text" class="mcq-exp" placeholder="التعليل (يظهر للطالب بعد الإجابة)" value="' + esc(q.explanation || '') + '" style="width:100%; margin-top:8px;">' +
    '</div>';
  }

  function shortBlockHtml(s) {
    s = s || {};
    return '<div class="qblock short-block">' +
      '<div class="row" style="justify-content:space-between;"><span class="muted">سؤال مقالي</span>' +
        '<button class="small danger" type="button" data-rm-short="1">حذف</button></div>' +
      '<input type="text" class="short-q" placeholder="نص السؤال" value="' + esc(s.q || '') + '" style="width:100%; margin:8px 0;">' +
      '<textarea class="short-model" placeholder="الإجابة النموذجية" style="width:100%;">' + esc(s.model || '') + '</textarea>' +
    '</div>';
  }

  function collectLessonForm() {
    var d = STATE.draft;
    var units = mergedUnits();
    var unitId = el('f_unit').value;
    var unitTitle = (units.filter(function (u) { return String(u.id) === String(unitId); })[0] || {}).title || '';
    var out = {
      id: (d.id || el('f_id').value.trim()),
      unit: isNaN(Number(unitId)) ? unitId : Number(unitId),
      unitTitle: unitTitle,
      title: el('f_title').value.trim(),
      pages: el('f_pages').value.trim(),
      summary: el('f_summary').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean),
      terms: el('f_terms').value.split('\n').map(function (line) {
        var i = line.indexOf('|');
        if (i < 0) return null;
        return { term: line.slice(0, i).trim(), def: line.slice(i + 1).trim() };
      }).filter(Boolean),
      mcq: [],
      short: []
    };
    Array.prototype.forEach.call(document.querySelectorAll('#mcqBox .mcq-block'), function (b) {
      var q = b.querySelector('.mcq-q').value.trim();
      if (!q) return;
      var opts = Array.prototype.map.call(b.querySelectorAll('.mcq-opt'), function (i) { return i.value.trim(); });
      var ans = 0;
      var checked = b.querySelector('.mcq-ans:checked');
      if (checked) ans = Number(checked.value);
      out.mcq.push({ q: q, options: opts, answer: ans, explanation: b.querySelector('.mcq-exp').value.trim() });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#shortBox .short-block'), function (b) {
      var q = b.querySelector('.short-q').value.trim();
      if (!q) return;
      out.short.push({ q: q, model: b.querySelector('.short-model').value.trim() });
    });
    if (d.hidden) out.hidden = true;
    return out;
  }

  function saveLesson(draft, isNew) {
    var obj = collectLessonForm();
    if (!obj.id) { toast('اكتب كود الدرس'); return Promise.reject(new Error('id')); }
    if (!obj.title) { toast('اكتب عنوان الدرس'); return Promise.reject(new Error('title')); }
    return db.put(HISTORY_PATH + '/chapters/' + obj.id, obj).then(function () {
      return db.del(HISTORY_PATH + '/deleted/' + obj.id).catch(function () {});
    }).then(function () {
      closeModal();
      toast(isNew ? 'اتضاف الدرس' : 'اتحفظ الدرس');
      return loadContent();
    }).catch(function (e) {
      if (e.message === 'PERMISSION') toast(permMsg('كتابة على المحتوى'));
      else if (e.message !== 'id' && e.message !== 'title') toast('تعذر الحفظ: ' + e.message);
      throw e;
    });
  }

  function deleteLesson(id) {
    var isStatic = !!staticChapterIds()[id];
    if (!confirm('تحذف الدرس ده من الموقع؟')) return;
    var chain = isStatic
      ? db.put(HISTORY_PATH + '/deleted/' + id, true).then(function () { return db.del(HISTORY_PATH + '/chapters/' + id).catch(function () {}); })
      : db.del(HISTORY_PATH + '/chapters/' + id).then(function () { return db.del(HISTORY_PATH + '/deleted/' + id).catch(function () {}); });
    chain.then(function () {
      toast('اتحذف الدرس');
      return loadContent();
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('حذف درس') : ('تعذر الحذف: ' + e.message));
    });
  }

  function toggleHidden(id) {
    var c = findChapter(id);
    if (!c) return;
    var obj = {
      unit: c.unit, unitTitle: c.unitTitle, title: c.title, pages: c.pages,
      summary: c.summary || [], terms: c.terms || [], mcq: c.mcq || [], short: c.short || [],
      hidden: !c.hidden
    };
    db.put(HISTORY_PATH + '/chapters/' + id, obj).then(function () {
      toast(c.hidden ? 'الدرس بقى ظاهر' : 'الدرس بقى مخفي');
      return loadContent();
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('تعديل درس') : ('تعذر الحفظ: ' + e.message));
    });
  }

  function openUnitEditor(unit) {
    var isNew = !unit;
    unit = unit || { id: '', title: '', order: '' };
    el('modalTitle').innerText = isNew ? 'وحدة جديدة' : ('تعديل الوحدة ' + unit.id);
    el('modalBody').innerHTML =
      '<div><label class="fld">كود الوحدة (رقم)</label><input type="text" id="u_id" value="' + esc(unit.id) + '" ' + (isNew ? '' : 'readonly') + ' style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">عنوان الوحدة</label><input type="text" id="u_title" value="' + esc(unit.title) + '" style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">الترتيب</label><input type="number" id="u_order" value="' + esc(unit.order) + '" style="width:100%;"></div>';
    STATE.modalSave = function () {
      var id = el('u_id').value.trim();
      var title = el('u_title').value.trim();
      var order = Number(el('u_order').value || id);
      if (!id || !title) { toast('اكتب كود الوحدة وعنوانها'); return Promise.reject(new Error('form')); }
      return db.put(HISTORY_PATH + '/units/' + id, { title: title, order: order }).then(function () {
        return db.del(HISTORY_PATH + '/deletedUnits/' + id).catch(function () {});
      }).then(function () {
        closeModal();
        toast(isNew ? 'اتضافت الوحدة' : 'اتحفظت الوحدة');
        return loadContent();
      }).catch(function (e) {
        toast(e.message === 'PERMISSION' ? permMsg('كتابة على الوحدات') : ('تعذر الحفظ: ' + e.message));
        throw e;
      });
    };
    el('modalWrap').classList.add('open');
  }

  function deleteUnit(id) {
    if (!confirm('تحذف الوحدة ' + id + '؟ دروسها هتفضل موجودة بس مش هتظهر.')) return;
    db.put(HISTORY_PATH + '/deletedUnits/' + id, true).then(function () {
      return db.del(HISTORY_PATH + '/units/' + id).catch(function () {});
    }).then(function () {
      toast('اتحذفت الوحدة');
      return loadContent();
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('حذف وحدة') : ('تعذر الحذف: ' + e.message));
    });
  }

  function nextLessonId(unitId) {
    var ids = mergedChapters().filter(function (c) { return String(c.unit) === String(unitId); }).map(function (c) { return c.id; });
    var max = 0;
    ids.forEach(function (id) {
      var m = /^u\d+l(\d+)$/.exec(id);
      if (m) max = Math.max(max, Number(m[1]));
    });
    return 'u' + unitId + 'l' + (max + 1);
  }

  /* ==================== 8) بنك الأسئلة ==================== */
  function renderUnitOptions() {
    var subject = el('bankSubject').value;
    var units = UNITS_BY_SUBJECT[subject] || [1];
    var cur = el('bankUnit').value;
    el('bankUnit').innerHTML = units.map(function (u) {
      return '<option value="' + u + '">الوحدة ' + u + '</option>';
    }).join('');
    if (cur && units.indexOf(Number(cur)) > -1) el('bankUnit').value = cur;
  }

  function loadBank() {
    var subject = el('bankSubject').value;
    var unit = el('bankUnit').value || '1';
    STATE.bank.subject = subject;
    STATE.bank.unit = unit;
    return db.get('/bank/' + subject + '/' + unit).then(function (data) {
      STATE.bank.items = data || {};
      renderBank();
    }).catch(function (e) {
      if (e.message === 'PERMISSION') { showNotice(permMsg('قراءة بنك الأسئلة'), 'err'); return; }
      showNotice('تعذر تحميل بنك الأسئلة: ' + esc(e.message), 'err');
    });
  }

  function renderBank() {
    var items = STATE.bank.items || {};
    var ids = Object.keys(items);
    el('bankInfo').innerText = SUBJECT_NAME[STATE.bank.subject] + ' — الوحدة ' + STATE.bank.unit + ': ' + ids.length + ' سؤال مضاف من اللوحة';
    el('bankList').innerHTML = ids.length ? ids.map(function (id) {
      var q = items[id] || {};
      return '<div class="item"><div class="item-head">' +
        '<div><strong>' + esc(q.question || '') + '</strong>' +
        '<div class="muted">' + (q.options || []).map(function (o, i) {
          return (i === q.answer ? '✔ ' : '') + esc(o);
        }).join(' • ') + '</div>' +
        (q.explanation ? '<div class="muted">التعليل: ' + esc(q.explanation) + '</div>' : '') +
        '<div class="muted">' + (fmtDay(q.createdAt) ? ('أُضيف: ' + esc(fmtDay(q.createdAt))) : 'تاريخ الإضافة غير مسجّل') + '</div></div>' +
        '<div class="chips">' +
          '<button class="small ghost" data-edit-q="' + esc(id) + '">تعديل</button>' +
          '<button class="small danger" data-del-q="' + esc(id) + '">حذف</button>' +
        '</div></div></div>';
    }).join('') : '<p class="muted">مفيش أسئلة مضافة للوحدة دي. الأسئلة الأصلية في الموقع شغالة زي ما هي.</p>';
  }

  function loadVip() {
    var subject = el('bankSubject').value;
    STATE.vip.subject = subject;
    return db.get('/vipQuestions/' + subject).then(function (data) {
      STATE.vip.items = Array.isArray(data) ? data : [];
      renderVip();
    }).catch(function (e) {
      if (e.message === 'PERMISSION') { showNotice(permMsg('قراءة بنك VIP'), 'err'); return; }
      showNotice('تعذر تحميل بنك VIP: ' + esc(e.message), 'err');
    });
  }

  function renderVip() {
    var items = STATE.vip.items || [];
    el('vipList').innerHTML = items.length ? items.map(function (q, i) {
      var when = fmtDay(q.createdAt);
      return '<div class="item"><div class="item-head">' +
        '<div><strong>' + esc(q.question || '') + '</strong>' +
        '<div class="muted">' + (q.options || []).map(function (o, k) { return (k === q.answer ? '✔ ' : '') + esc(o); }).join(' • ') + '</div>' +
        '<div class="muted">' + (when ? ('أُضيف: ' + esc(when)) : 'تاريخ الإضافة غير مسجّل') + '</div></div>' +
        '<div class="chips">' +
          '<button class="small ghost" data-edit-vip="' + i + '">تعديل</button>' +
          '<button class="small danger" data-del-vip="' + i + '">حذف</button>' +
        '</div></div></div>';
    }).join('') : '<p class="muted">بنك VIP فاضي.</p>';
  }

  function questionFormHtml(q) {
    q = q || {};
    var opts = (q.options || ['', '', '', '']).slice(0, 4);
    while (opts.length < 4) opts.push('');
    return '<div><label class="fld">نص السؤال</label><textarea id="q_text" style="width:100%;">' + esc(q.question || '') + '</textarea></div>' +
      '<div style="margin-top:10px;"><label class="fld">الاختيارات (حدد الصح)</label>' +
      opts.map(function (o, i) {
        return '<div class="opt-row"><input type="radio" name="qans" value="' + i + '"' + ((q.answer === i) ? ' checked' : '') + ' style="flex:0 0 auto;width:18px;height:18px;accent-color:var(--brass);">' +
          '<input type="text" class="q_opt" placeholder="الاختيار ' + (i + 1) + '" value="' + esc(o) + '"></div>';
      }).join('') + '</div>' +
      '<div style="margin-top:10px;"><label class="fld">التعليل</label><input type="text" id="q_exp" value="' + esc(q.explanation || '') + '" style="width:100%;"></div>';
  }

  function collectQuestion() {
    var text = el('q_text').value.trim();
    var opts = Array.prototype.map.call(document.querySelectorAll('#modalBody .q_opt'), function (i) { return i.value.trim(); });
    var checked = document.querySelector('#modalBody input[name="qans"]:checked');
    return {
      question: text,
      options: opts,
      answer: checked ? Number(checked.value) : 0,
      explanation: el('q_exp').value.trim()
    };
  }

  function openQuestionEditor(q, onSave) {
    el('modalTitle').innerText = q ? 'تعديل سؤال' : 'سؤال جديد';
    el('modalBody').innerHTML = questionFormHtml(q);
    STATE.modalSave = function () {
      var obj = collectQuestion();
      if (!obj.question) { toast('اكتب نص السؤال'); return Promise.reject(new Error('q')); }
      if (obj.options.filter(Boolean).length < 2) { toast('اكتب اختيارين على الأقل'); return Promise.reject(new Error('o')); }
      return Promise.resolve(onSave(obj)).then(function () {
        closeModal();
        toast('اتحفظ السؤال');
      }).catch(function (e) {
        toast(e.message === 'PERMISSION' ? permMsg('كتابة على بنك الأسئلة') : ('تعذر الحفظ: ' + e.message));
        throw e;
      });
    };
    el('modalWrap').classList.add('open');
  }

  function saveBankQuestion(qid, obj) {
    obj.createdAt = obj.createdAt || Date.now();
    return db.put('/bank/' + STATE.bank.subject + '/' + STATE.bank.unit + '/' + qid, obj).then(loadBank);
  }

  function deleteBankQuestion(qid) {
    if (!confirm('تحذف السؤال ده؟')) return;
    db.del('/bank/' + STATE.bank.subject + '/' + STATE.bank.unit + '/' + qid).then(function () {
      toast('اتحذف السؤال');
      return loadBank();
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('حذف سؤال') : ('تعذر الحذف: ' + e.message));
    });
  }

  function saveVipList(list) {
    return db.put('/vipQuestions/' + STATE.vip.subject, list).then(loadVip);
  }

  /* ==================== 9) الإعدادات والتشخيص ==================== */
  function loadSettings() {
    return db.get('/settings/announcement').then(function (a) {
      el('annText').value = (a && a.text) || '';
      el('annActive').checked = !!(a && a.active);
    }).catch(function (e) {
      if (e.message === 'PERMISSION') showNotice(permMsg('قراءة الإعدادات'), 'err');
    });
  }

  function saveAnnouncement() {
    var payload = {
      text: el('annText').value.trim(),
      active: el('annActive').checked,
      updatedAt: Date.now()
    };
    db.put('/settings/announcement', payload).then(function () {
      toast('اتحفظ الإعلان');
    }).catch(function (e) {
      toast(e.message === 'PERMISSION' ? permMsg('كتابة على الإعدادات') : ('تعذر الحفظ: ' + e.message));
    });
  }

  function runDiagnostics() {
    var box = el('diagBox');
    box.innerHTML = '<p class="muted">جاري الفحص...</p>';
    var checks = [
      { path: '/users', label: 'قراءة الطلبة' },
      { path: '/vip', label: 'قراءة فلاج VIP' },
      { path: '/vipQuestions', label: 'قراءة بنك VIP' },
      { path: '/content/history', label: 'قراءة المحتوى' },
      { path: '/bank', label: 'قراءة بنك الأسئلة' },
      { path: '/settings/announcement', label: 'قراءة الإعدادات' }
    ];
    var rows = [];
    var chain = Promise.resolve();
    checks.forEach(function (c) {
      chain = chain.then(function () {
        return db.get(c.path).then(function () {
          rows.push([c.label, true]);
        }).catch(function () {
          rows.push([c.label, false]);
        });
      });
    });
    chain.then(function () {
      /* اختبار كتابة حقيقي على نود الإعدادات ثم مسحه */
      return db.put('/settings/__diag', true).then(function () {
        return db.del('/settings/__diag').then(function () { rows.push(['كتابة على الإعدادات', true]); });
      }).catch(function () { rows.push(['كتابة على الإعدادات', false]); });
    }).then(function () {
      box.innerHTML = '<div class="kv">' + rows.map(function (r) {
        return '<span>' + esc(r[0]) + '</span><span>' + (r[1]
          ? '<span class="badge new">مسموح</span>'
          : '<span class="badge hidden-b">مرفوض</span>') + '</span>';
      }).join('') + '</div>' +
      (rows.some(function (r) { return !r[1]; })
        ? '<p class="muted" style="margin-bottom:0;">أي بند مرفوض معناه إن القواعد اللي في Firebase Console لسه مش متطابقة مع القواعد المطلوبة.</p>'
        : '<p class="muted" style="margin-bottom:0;">كل الصلاحيات مظبوطة.</p>');
    });
  }

  function renderConnInfo() {
    el('connInfo').innerHTML =
      '<span>الإيميل</span><span>' + esc(AUTH.user ? AUTH.user.email : '') + '</span>' +
      '<span>UID</span><span><code class="inline">' + esc(AUTH.user ? AUTH.user.uid : '') + '</code></span>' +
      '<span>المشروع</span><span><code class="inline">' + esc(FIREBASE.projectId) + '</code></span>' +
      '<span>قاعدة البيانات</span><span><code class="inline">' + esc(FIREBASE.databaseURL) + '</code></span>';
  }

  /* ==================== 9ب) كتالوج المواد ==================== */
  var CAT = '/content/catalog';

  function loadCatalog() {
    return db.get(CAT).then(function (data) {
      STATE.catalog = data || {};
      renderCatSelectors();
      renderCatLessons();
    }).catch(function (e) {
      if (e.message === 'PERMISSION') showNotice(permMsg('قراءة كتالوج المواد'), 'err');
    });
  }

  function catSubjects() {
    var subs = (STATE.catalog && STATE.catalog.subjects) || {};
    return Object.keys(subs).map(function (sid) {
      return { id: sid, name: (subs[sid] || {}).name || sid, order: (subs[sid] || {}).order || 99 };
    }).sort(function (a, b) { return Number(a.order) - Number(b.order); });
  }
  function catUnits(sid) {
    var units = ((STATE.catalog || {}).units || {})[sid] || {};
    return Object.keys(units).map(function (uid) {
      return { id: uid, title: (units[uid] || {}).title || uid, order: (units[uid] || {}).order || 99 };
    }).sort(function (a, b) { return Number(a.order) - Number(b.order); });
  }
  function catLessons(sid, uid) {
    var ls = (((STATE.catalog || {}).lessons || {})[sid] || {})[uid] || {};
    return Object.keys(ls).map(function (lid) { return Object.assign({ id: lid }, ls[lid]); })
      .sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); });
  }

  function renderCatSelectors() {
    var subs = catSubjects();
    var sel = el('catSubject');
    var cur = sel.value;
    sel.innerHTML = subs.length ? subs.map(function (x) {
      return '<option value="' + esc(x.id) + '">' + esc(x.name) + '</option>';
    }).join('') : '<option value="">مفيش مواد</option>';
    if (cur && subs.some(function (x) { return x.id === cur; })) sel.value = cur;
    var units = catUnits(sel.value);
    var us = el('catUnit');
    var curU = us.value;
    us.innerHTML = units.length ? units.map(function (x) {
      return '<option value="' + esc(x.id) + '">' + esc(x.title) + '</option>';
    }).join('') : '<option value="">مفيش وحدات</option>';
    if (curU && units.some(function (x) { return x.id === curU; })) us.value = curU;
  }

  function renderCatLessons() {
    var sid = el('catSubject').value, uid = el('catUnit').value;
    var box = el('catLessons');
    if (!sid || !uid) { box.innerHTML = '<p class="muted">اختار مادة ووحدة، أو اضغط «استيراد من الموقع» الأول.</p>'; return; }
    var list = catLessons(sid, uid);
    box.innerHTML = list.length ? list.map(function (L) {
      var vid = STATE.videos && STATE.videos[L.id];
      return '<div class="item"><div class="item-head">' +
        '<div><strong>' + esc(L.title || L.id) + '</strong>' +
        '<div class="muted">' + esc(L.id) + ' • HTML ' + ((L.html || '').length) + ' حرف' +
        (vid && vid.url ? ' • <span class="badge vip">فيديو VIP</span>' : '') +
        (L.hidden ? ' • <span class="badge hidden-b">مخفي</span>' : '') + '</div></div>' +
        '<div class="chips">' +
          '<button class="small ghost" data-edit-cat="' + esc(L.id) + '">تعديل</button>' +
          '<button class="small danger" data-del-cat="' + esc(L.id) + '">حذف</button>' +
        '</div></div></div>';
    }).join('') : '<p class="muted">مفيش دروس في الوحدة دي.</p>';
  }

  function loadVideos() {
    return db.get('/vipVideos').then(function (v) { STATE.videos = v || {}; }).catch(function () { STATE.videos = {}; });
  }

  function openSubjectEditor() {
    el('modalTitle').innerText = 'مادة جديدة';
    el('modalBody').innerHTML =
      '<div><label class="fld">اسم المادة</label><input type="text" id="s_name" placeholder="مثال: الكيمياء" style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">كود المادة (حروف إنجليزي، للاستخدام الداخلي)</label><input type="text" id="s_id" placeholder="chem" style="width:100%;direction:ltr;"></div>';
    STATE.modalSave = function () {
      var name = el('s_name').value.trim();
      var id = (el('s_id').value.trim() || name.replace(/[^A-Za-z0-9]/g, '') || ('s' + Date.now().toString(36))).toLowerCase();
      if (!name) { toast('اكتب اسم المادة'); return Promise.reject(new Error('name')); }
      var order = catSubjects().length + 1;
      return db.put(CAT + '/subjects/' + id, { name: name, order: order }).then(function () {
        closeModal(); toast('اتضافت المادة'); return loadCatalog();
      }).catch(function (e) { toast(e.message === 'PERMISSION' ? permMsg('كتابة على الكتالوج') : ('تعذر الحفظ: ' + e.message)); throw e; });
    };
    el('modalWrap').classList.add('open');
  }

  function openCatUnitEditor() {
    var sid = el('catSubject').value;
    if (!sid) { toast('اختار مادة الأول'); return; }
    el('modalTitle').innerText = 'وحدة جديدة';
    el('modalBody').innerHTML = '<div><label class="fld">عنوان الوحدة</label><input type="text" id="cu_title" style="width:100%;"></div>';
    STATE.modalSave = function () {
      var title = el('cu_title').value.trim();
      if (!title) { toast('اكتب عنوان الوحدة'); return Promise.reject(new Error('t')); }
      var id = 'u' + (catUnits(sid).length + 1);
      return db.put(CAT + '/units/' + sid + '/' + id, { title: title, order: catUnits(sid).length + 1 }).then(function () {
        closeModal(); toast('اتضافت الوحدة'); return loadCatalog();
      }).catch(function (e) { toast(e.message === 'PERMISSION' ? permMsg('كتابة على الكتالوج') : ('تعذر الحفظ: ' + e.message)); throw e; });
    };
    el('modalWrap').classList.add('open');
  }

  function openCatLessonEditor(lesson) {
    var sid = el('catSubject').value, uid = el('catUnit').value;
    if (!sid || !uid) { toast('اختار مادة ووحدة الأول'); return; }
    var isNew = !lesson;
    var L = lesson || { title: '', html: '' };
    var vid = (STATE.videos || {})[L.id] || {};
    el('modalTitle').innerText = isNew ? 'درس جديد' : ('تعديل: ' + (L.title || L.id));
    el('modalBody').innerHTML =
      '<div><label class="fld">عنوان الدرس</label><input type="text" id="cl_title" value="' + esc(L.title || '') + '" style="width:100%;"></div>' +
      '<div style="margin-top:10px;"><label class="fld">محتوى الدرس (HTML زي ما هو)</label>' +
        '<textarea id="cl_html" style="width:100%;min-height:220px;direction:ltr;font-family:monospace;font-size:0.8rem;">' + esc(L.html || '') + '</textarea></div>' +
      '<div style="margin-top:10px;"><label class="fld">فيديو الدرس (VIP بس — سيب المكان فاضي لو مفيش)</label>' +
        '<input type="text" id="cl_video" value="' + esc(vid.url || '') + '" placeholder="https://www.youtube.com/embed/... أو https://.../lesson.mp4" style="width:100%;direction:ltr;">' +
        '<select id="cl_vtype" style="width:100%;margin-top:8px;">' +
          '<option value="embed"' + ((vid.type || 'embed') === 'embed' ? ' selected' : '') + '>يوتيوب / لينك تضمين (iframe)</option>' +
          '<option value="file"' + (vid.type === 'file' ? ' selected' : '') + '>ملف فيديو مباشر (mp4)</option>' +
        '</select></div>';
    STATE.modalSave = function () {
      var title = el('cl_title').value.trim();
      var html = el('cl_html').value;
      var vurl = el('cl_video').value.trim();
      var vtype = el('cl_vtype').value;
      if (!title) { toast('اكتب عنوان الدرس'); return Promise.reject(new Error('t')); }
      var lid = isNew ? ('l' + Date.now().toString(36)) : L.id;
      var sel = L.sel || null;
      var order = isNew ? (catLessons(sid, uid).length + 1) : (L.order || 0);
      var rec = { title: title, html: html, order: order };
      if (sel) rec.sel = sel;
      if (L.hidden) rec.hidden = true;
      return db.put(CAT + '/lessons/' + sid + '/' + uid + '/' + lid, rec).then(function () {
        if (vurl) return db.put('/vipVideos/' + lid, { url: vurl, type: vtype, updatedAt: Date.now() });
        return db.del('/vipVideos/' + lid).catch(function () {});
      }).then(function () {
        closeModal(); toast('اتحفظ الدرس'); return loadCatalog().then(loadVideos).then(renderCatLessons);
      }).catch(function (e) { toast(e.message === 'PERMISSION' ? permMsg('كتابة على الكتالوج') : ('تعذر الحفظ: ' + e.message)); throw e; });
    };
    el('modalWrap').classList.add('open');
  }

  function deleteCatLesson(lid) {
    var sid = el('catSubject').value, uid = el('catUnit').value;
    if (!confirm('تحذف الدرس ده من الكتالوج؟ (المحتوى الأصلي في الصفحة هيفضل زي ما هو)')) return;
    db.del(CAT + '/lessons/' + sid + '/' + uid + '/' + lid).then(function () {
      return db.del('/vipVideos/' + lid).catch(function () {});
    }).then(function () { toast('اتحذف'); return loadCatalog().then(loadVideos).then(renderCatLessons); })
      .catch(function (e) { toast(e.message === 'PERMISSION' ? permMsg('حذف درس') : ('تعذر الحذف: ' + e.message)); });
  }

  /* ---- الاستيراد من صفحات الموقع الحالية ---- */
  function importFromSite() {
    if (!confirm('هنقرا محتوى صفحات البرمجة والمالية من الموقع ونحفظه في قاعدة البيانات زي ما هو بالحرف.\nمفيش أي تغيير في الصفحات نفسها. نكمل؟')) return;
    var url = location.href.replace(/admin\.html.*$/, 'index.html');
    var frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;';
    frame.src = url;
    document.body.appendChild(frame);
    toast('جاري قراءة الصفحات...');
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var doc = null;
      try { doc = frame.contentDocument; } catch (e) {}
      var ready = doc && doc.getElementById('unit-content-1') && doc.getElementById('fcontent-6');
      if (!ready && tries < 40) return;
      clearInterval(timer);
      try {
        if (!ready) throw new Error('الصفحة ما فتحتش');
        var prog = {}, fin = {}, unitsProg = {}, unitsFin = {};
        Array.prototype.forEach.call(doc.querySelectorAll('.unit-card[id^="ucard-"]'), function (card) {
          var n = card.id.replace('ucard-', '');
          var box = doc.getElementById('unit-content-' + n);
          if (!box) return;
          var h = card.querySelector('h4');
          unitsProg['u' + n] = { title: (h ? h.textContent : ('الدرس ' + n)).trim(), order: Number(n) };
          var pkey = 'u' + n;
          var prec = { title: (h ? h.textContent : ('الدرس ' + n)).trim(), html: box.innerHTML, sel: { container: '#unit-content-' + n }, order: Number(n) };
          var pwrap = {};
          pwrap[pkey] = prec;
          prog[pkey] = pwrap;
        });
        [1, 2, 3, 4, 5, 6].forEach(function (n) {
          var box = doc.getElementById('fcontent-' + n);
          if (!box) return;
          var card = doc.getElementById('fcard-' + n);
          var sub = card ? card.querySelector('p') : null;
          unitsFin['u' + n] = { title: sub ? sub.textContent.trim() : ('الوحدة ' + n), order: n };
          var items = box.querySelectorAll('.lesson-item');
          fin['u' + n] = {};
          Array.prototype.forEach.call(items, function (it, i) {
            var h5 = it.querySelector('h5');
            fin['u' + n]['l' + n + '-' + i] = {
              title: (h5 ? h5.textContent : ('درس ' + (i + 1))).trim(),
              html: it.outerHTML,
              sel: { container: '#fcontent-' + n, idx: i },
              order: i
            };
          });
        });
        var jobs = [];
        jobs.push(db.put(CAT + '/subjects/prog', { name: 'البرمجة', order: 1 }));
        jobs.push(db.put(CAT + '/subjects/fin', { name: 'الثقافة المالية', order: 2 }));
        Object.keys(unitsProg).forEach(function (u) { jobs.push(db.put(CAT + '/units/prog/' + u, unitsProg[u])); });
        Object.keys(unitsFin).forEach(function (u) { jobs.push(db.put(CAT + '/units/fin/' + u, unitsFin[u])); });
        Object.keys(prog).forEach(function (u) { jobs.push(db.put(CAT + '/lessons/prog/' + u, prog[u])); });
        Object.keys(fin).forEach(function (u) { jobs.push(db.put(CAT + '/lessons/fin/' + u, fin[u])); });
        return Promise.all(jobs).then(function () {
          var nProg = Object.keys(prog).length;
          var nFin = Object.keys(fin).reduce(function (a, u) { return a + Object.keys(fin[u]).length; }, 0);
          toast('اتنقل ' + nProg + ' درس برمجة و' + nFin + ' درس مالية');
          return loadCatalog().then(loadVideos).then(renderCatLessons);
        });
      } catch (e) {
        toast('الاستيراد فشل: ' + e.message);
      } finally {
        frame.remove();
      }
    }, 400);
  }

  /* ==================== 10) النوافذ ==================== */
  function closeModal() {
    el('modalWrap').classList.remove('open');
    STATE.modalSave = null;
  }

  /* ==================== 11) التشغيل ==================== */
  function switchTab(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.pane'), function (p) {
      p.classList.toggle('active', p.id === 'pane-' + name);
    });
  }

  function bind() {
    el('logoutBtn').addEventListener('click', logout);
    el('refreshBtn').addEventListener('click', function () {
      loadStudents();
      loadContent();
      loadBank();
      loadVip();
      loadSettings();
      toast('اتحدّثت البيانات');
    });

    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.addEventListener('click', function () { switchTab(t.getAttribute('data-tab')); });
    });

    el('search').addEventListener('input', renderStudents);
    el('vipFilter').addEventListener('change', renderStudents);
    el('closeDetail').addEventListener('click', function () { el('detail').classList.add('hidden'); });
    el('savePhoneBtn').addEventListener('click', saveGuardianPhone);
    el('resetPassBtn').addEventListener('click', resetStudentPassword);
    el('deleteStudentBtn').addEventListener('click', deleteStudentData);
    el('waBtn').addEventListener('click', openWhatsApp);
    el('studentsBody').addEventListener('click', function (ev) {
      var vipBtn = ev.target.closest('[data-vip]');
      if (vipBtn) { toggleVip(vipBtn.getAttribute('data-vip')); return; }
      var openBtn = ev.target.closest('[data-open]');
      if (openBtn) openDetail(openBtn.getAttribute('data-open'));
    });

    /* المحتوى */
    el('addUnitBtn').addEventListener('click', function () { openUnitEditor(null); });
    el('unitsList').addEventListener('click', function (ev) {
      var e1 = ev.target.closest('[data-edit-unit]');
      if (e1) {
        var id = e1.getAttribute('data-edit-unit');
        var u = mergedUnits().filter(function (x) { return String(x.id) === String(id); })[0];
        openUnitEditor(u);
        return;
      }
      var d1 = ev.target.closest('[data-del-unit]');
      if (d1) deleteUnit(d1.getAttribute('data-del-unit'));
    });
    el('lessonUnitFilter').addEventListener('change', renderLessons);
    el('addLessonBtn').addEventListener('click', function () {
      var unitId = el('lessonUnitFilter').value;
      if (!unitId || unitId === 'all') {
        var units = mergedUnits();
        unitId = units.length ? units[0].id : '1';
      }
      var unit = mergedUnits().filter(function (x) { return String(x.id) === String(unitId); })[0] || {};
      openLessonEditor({
        id: nextLessonId(unitId), unit: unitId, unitTitle: unit.title || '',
        title: '', pages: '', summary: [], terms: [], mcq: [], short: []
      }, true);
    });
    el('lessonsList').addEventListener('click', function (ev) {
      var e1 = ev.target.closest('[data-edit-lesson]');
      if (e1) { var c = findChapter(e1.getAttribute('data-edit-lesson')); if (c) openLessonEditor(c, false); return; }
      var h1 = ev.target.closest('[data-hide-lesson]');
      if (h1) { toggleHidden(h1.getAttribute('data-hide-lesson')); return; }
      var d1 = ev.target.closest('[data-del-lesson]');
      if (d1) deleteLesson(d1.getAttribute('data-del-lesson'));
    });

    /* بنك الأسئلة */
    el('bankSubject').addEventListener('change', function () {
      renderUnitOptions();
      loadBank();
      loadVip();
    });
    el('bankUnit').addEventListener('change', loadBank);
    el('addQBtn').addEventListener('click', function () {
      openQuestionEditor(null, function (obj) {
        return saveBankQuestion('q' + Date.now().toString(36), obj);
      });
    });
    el('bankList').addEventListener('click', function (ev) {
      var e1 = ev.target.closest('[data-edit-q]');
      if (e1) {
        var qid = e1.getAttribute('data-edit-q');
        openQuestionEditor(STATE.bank.items[qid], function (obj) {
          obj.createdAt = (STATE.bank.items[qid] || {}).createdAt || Date.now();
          return saveBankQuestion(qid, obj);
        });
        return;
      }
      var d1 = ev.target.closest('[data-del-q]');
      if (d1) deleteBankQuestion(d1.getAttribute('data-del-q'));
    });
    el('addVipBtn').addEventListener('click', function () {
      openQuestionEditor(null, function (obj) {
        var list = (STATE.vip.items || []).slice();
        obj.createdAt = Date.now();
        list.push(obj);
        return saveVipList(list);
      });
    });
    el('vipList').addEventListener('click', function (ev) {
      var e1 = ev.target.closest('[data-edit-vip]');
      if (e1) {
        var idx = Number(e1.getAttribute('data-edit-vip'));
        openQuestionEditor(STATE.vip.items[idx], function (obj) {
          var list = STATE.vip.items.slice();
          var prev = STATE.vip.items[idx] || {};
          if (prev.createdAt) obj.createdAt = prev.createdAt;
          list[idx] = obj;
          return saveVipList(list);
        });
        return;
      }
      var d1 = ev.target.closest('[data-del-vip]');
      if (d1) {
        var i = Number(d1.getAttribute('data-del-vip'));
        if (!confirm('تحذف السؤال ده من بنك VIP؟')) return;
        var list = STATE.vip.items.slice();
        list.splice(i, 1);
        saveVipList(list).then(function () { toast('اتحذف السؤال'); }).catch(function (e) {
          toast(e.message === 'PERMISSION' ? permMsg('حذف سؤال VIP') : ('تعذر الحذف: ' + e.message));
        });
      }
    });

    /* الكتالوج */
    el('addSubjectBtn').addEventListener('click', openSubjectEditor);
    el('addCatUnitBtn').addEventListener('click', openCatUnitEditor);
    el('addCatLessonBtn').addEventListener('click', function () { openCatLessonEditor(null); });
    el('importBtn').addEventListener('click', importFromSite);
    el('catSubject').addEventListener('change', function () { renderCatSelectors(); renderCatLessons(); });
    el('catUnit').addEventListener('change', renderCatLessons);
    el('catLessons').addEventListener('click', function (ev) {
      var e1 = ev.target.closest('[data-edit-cat]');
      if (e1) {
        var lid = e1.getAttribute('data-edit-cat');
        var sid = el('catSubject').value, uid = el('catUnit').value;
        var L = catLessons(sid, uid).filter(function (x) { return x.id === lid; })[0];
        if (L) openCatLessonEditor(L);
        return;
      }
      var d1 = ev.target.closest('[data-del-cat]');
      if (d1) deleteCatLesson(d1.getAttribute('data-del-cat'));
    });

    /* الإعدادات */
    el('saveAnnBtn').addEventListener('click', saveAnnouncement);
    el('diagBtn').addEventListener('click', runDiagnostics);

    /* النافذة */
    el('modalClose').addEventListener('click', closeModal);
    el('modalCancel').addEventListener('click', closeModal);
    el('modalWrap').addEventListener('click', function (ev) { if (ev.target === el('modalWrap')) closeModal(); });
    el('modalSave').addEventListener('click', function () {
      if (!STATE.modalSave) return;
      try {
        var p = STATE.modalSave();
        if (p && p.catch) p.catch(function () {});
      } catch (e) { /* الخطأ بيظهر في التوست */ }
    });
    el('modalBody').addEventListener('click', function (ev) {
      if (ev.target.closest('#addMcqBtn')) {
        el('mcqBox').insertAdjacentHTML('beforeend', mcqBlockHtml(null));
        return;
      }
      if (ev.target.closest('#addShortBtn')) {
        el('shortBox').insertAdjacentHTML('beforeend', shortBlockHtml(null));
        return;
      }
      var rm = ev.target.closest('[data-rm-mcq]');
      if (rm) { rm.closest('.mcq-block').remove(); return; }
      var rs = ev.target.closest('[data-rm-short]');
      if (rs) { rs.closest('.short-block').remove(); }
    });
  }

  function bootDashboard() {
    bind();
    renderUnitOptions();
    renderConnInfo();
    loadStudents();
    loadContent();
    loadCatalog().then(loadVideos).then(renderCatLessons);
    loadBank();
    loadVip();
    loadSettings();
    runDiagnostics();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startAuth);
  else startAuth();
})();
