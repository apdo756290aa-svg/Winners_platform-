/* لوحة إدارة منصة الفائز
   ------------------------------------------------------------------
   ملاحظات مهمة قبل التعديل:
   1) مفيش أي سر في الملف ده. الإعدادات تحت هي نفس الإعدادات العامة اللي
      في صفحة المنصة (apiKey و databaseURL بطبيعتها عامة).
   2) خطوة تسجيل الدخول معزولة بالكامل في الكائن AUTH تحت (سطر واحد للتغيير).
      لما يشاء صاحب المنصة يضيف/يشيل الدخول، التعديل بيبقى في AUTH بس.
   3) الصلاحيات مش بتتحدد من الكود، بل من قواعد قاعدة البيانات. لو القواعد
      مش سامحة، اللوحة بتقول السبب بوضوح بدل ما تفضل فاضية.
*/
(function () {
  'use strict';

  /* ==================== 1) إعدادات Firebase (عامة) ==================== */
  var FIREBASE = {
    apiKey: 'AIzaSyBWD9NM21xiqb_PyIcIID-IPPeE_fli0EM',
    authDomain: 'apdowebsite-99ed7.firebaseapp.com',
    databaseURL: 'https://apdowebsite-99ed7-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'apdowebsite-99ed7'
  };

  /* ==================== 2) بوابة الدخول (معزولة) ====================
     mode: 'none'     => اللوحة مفتوحة من غير دخول (الوضع الحالي بطلب صاحب المنصة).
     mode: 'password' => دخول بإيميل وباسورد حساب أدمن من Firebase Authentication.
     للتحويل لاحقًا: غيّر mode لـ 'password' فقط. باقي اللوحة مش بتتغير. */
  var AUTH = {
    mode: 'none',
    currentUser: null,
    token: null,
    onChange: null,
    init: function (onChange) {
      this.onChange = onChange || function () {};
      if (this.mode !== 'password') { this.currentUser = null; this.token = null; this.onChange(null); return; }
      if (typeof firebase === 'undefined') { this.onChange(null); return; }
      firebase.initializeApp(FIREBASE);
      var self = this;
      firebase.auth().onAuthStateChanged(function (user) {
        self.currentUser = user || null;
        if (!user) { self.token = null; self.onChange(null); return; }
        user.getIdToken().then(function (t) { self.token = t; self.onChange(user); });
      });
    },
    signIn: function (email, password) {
      if (this.mode !== 'password') return Promise.resolve();
      return firebase.auth().signInWithEmailAndPassword(email, password);
    },
    signOut: function () {
      if (this.mode === 'password' && typeof firebase !== 'undefined') return firebase.auth().signOut();
      return Promise.resolve();
    }
  };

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
    }
  };

  /* ==================== 4) نص رسالة ولي الأمر (مكان واحد للتعديل) ==================== */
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

  /* ==================== 5) أدوات مساعدة ==================== */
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
    if (p.indexOf('0') === 0) return '20' + p.slice(1);      // مصر
    if (p.length >= 10) return p;
    return '';
  }
  function fmtDate(ms) {
    if (!ms) return '—';
    try { return new Date(ms).toLocaleDateString('ar-EG'); } catch (e) { return '—'; }
  }

  var STATE = { students: [], selected: null };

  /* ==================== 6) الرسم ==================== */
  function showNotice(text, kind) {
    var n = el('notice');
    n.className = 'banner ' + (kind || 'info');
    n.innerHTML = text;
    n.classList.remove('hidden');
  }
  function hideNotice() { el('notice').classList.add('hidden'); }

  function renderStats() {
    var total = STATE.students.length;
    var vip = STATE.students.filter(function (s) { return s.isVip === true; }).length;
    var attempts = 0;
    STATE.students.forEach(function (s) { attempts += (s.scores || []).length; });
    el('stats').innerHTML =
      '<div class="stat"><b>' + total + '</b><span>طالب مسجل</span></div>' +
      '<div class="stat"><b>' + vip + '</b><span>حساب VIP</span></div>' +
      '<div class="stat"><b>' + attempts + '</b><span>محاولة اختبار</span></div>';
  }

  function matches(student, q) {
    if (!q) return true;
    var hay = [student.name, student.email, student.parentPhone, student.studentClass].join(' ').toLowerCase();
    return hay.indexOf(q.toLowerCase()) > -1;
  }

  function renderList() {
    var q = el('search').value.trim();
    var list = STATE.students.filter(function (s) { return matches(s, q); });
    var body = el('studentsBody');
    body.innerHTML = list.map(function (s) {
      return '<tr>' +
        '<td><strong>' + esc(s.name || 'بدون اسم') + '</strong><div class="muted">' + esc(s.studentClass || '') + '</div></td>' +
        '<td><div>' + esc(s.email || '—') + '</div><div class="muted">' + esc(s.parentPhone || 'بدون رقم ولي أمر') + '</div></td>' +
        '<td class="muted">' + fmtDate(s.createdAt) + '</td>' +
        '<td><span class="badge ' + (s.isVip ? 'vip' : 'free') + '">' + (s.isVip ? 'VIP' : 'مجاني') + '</span></td>' +
        '<td style="white-space:nowrap;">' +
          '<button class="' + (s.isVip ? 'danger' : 'ok') + '" data-vip="' + esc(s.uid) + '">' + (s.isVip ? 'إلغاء VIP' : 'تفعيل VIP') + '</button> ' +
          '<button class="ghost" data-open="' + esc(s.uid) + '">التفاصيل</button>' +
        '</td>' +
      '</tr>';
    }).join('');
    el('listInfo').innerText = q ? ('نتيجة البحث: ' + list.length + ' طالب') : ('إجمالي ' + STATE.students.length + ' طالب');
    if (!list.length) {
      el('studentsBody').innerHTML = '<tr><td colspan="5" class="muted">مفيش طلبة مطابقة.</td></tr>';
    }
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

  /* ==================== 7) الإجراءات ==================== */
  function loadStudents() {
    hideNotice();
    return Promise.all([db.get('/users'), db.get('/vip').catch(function () { return {}; })]).then(function (res) {
      var data = res[0] || {};
      var vip = res[1] || {};
      STATE.students = Object.keys(data).map(function (uid) {
        var s = data[uid] || {};
        s.uid = uid;
        s.isVip = vip[uid] === true;
        return s;
      }).sort(function (a, b) { return String(a.name || '').localeCompare(String(b.name || ''), 'ar'); });
      renderStats();
      renderList();
      el('app').classList.remove('hidden');
    }).catch(function (e) {
      el('app').classList.add('hidden');
      if (e.message === 'PERMISSION') {
        showNotice('<strong>مفيش صلاحية قراءة.</strong><br>قواعد قاعدة البيانات بتمنع قراءة كل الطلبة من غير حساب أدمن. ' +
          'الحل: إما تشغّل وضع الدخول في اللوحة (AUTH.mode = password) وتضيف سطر الأدمن في القواعد، ' +
          'أو تسمح بقراءة users للعامة — وده بيكشف بيانات كل الطلبة لأي حد، فمش منصوح بيه.', 'err');
      } else {
        showNotice('حصل خطأ في القراءة: ' + esc(e.message), 'err');
      }
    });
  }

  function toggleVip(uid) {
    var s = STATE.students.filter(function (x) { return x.uid === uid; })[0];
    if (!s) return;
    var next = !(s.isVip === true);
    db.put('/vip/' + uid, next).then(function () {
      s.isVip = next;
      renderStats();
      renderList();
      if (STATE.selected && STATE.selected.uid === uid) openDetail(uid);
      showNotice('تم ' + (next ? 'تفعيل' : 'إلغاء') + ' VIP لـ ' + esc(s.name || 'الطالب') + '.', 'ok');
    }).catch(function (e) {
      showNotice(e.message === 'PERMISSION'
        ? 'مفيش صلاحية كتابة على vip/{uid}. القواعد لازم تسمح للأدمن بالكتابة على العقدة vip.'
        : 'تعذر الحفظ: ' + esc(e.message), 'err');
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
      renderList();
    }).catch(function (e) {
      el('phoneMsg').innerText = e.message === 'PERMISSION'
        ? 'مفيش صلاحية كتابة على parentPhone في القواعد.'
        : 'تعذر الحفظ: ' + e.message;
    });
  }

  function openWhatsApp() {
    var s = STATE.selected;
    if (!s) return;
    var phone = intlPhone(s.parentPhone);
    if (!phone) {
      el('phoneMsg').innerText = 'مفيش رقم ولي أمر محفوظ لهذا الطالب. اكتب الرقم واحفظه الأول.';
      return;
    }
    var text = guardianMessage(s);
    window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
    el('phoneMsg').innerText = 'اتفتح واتساب على رقم ' + phone + '.';
  }

  /* ==================== 8) التشغيل ==================== */
  function boot() {
    el('search').addEventListener('input', renderList);
    el('refreshBtn').addEventListener('click', loadStudents);
    el('closeDetail').addEventListener('click', function () { el('detail').classList.add('hidden'); });
    el('savePhoneBtn').addEventListener('click', saveGuardianPhone);
    el('waBtn').addEventListener('click', openWhatsApp);
    el('studentsBody').addEventListener('click', function (ev) {
      var vipBtn = ev.target.closest('[data-vip]');
      if (vipBtn) { toggleVip(vipBtn.getAttribute('data-vip')); return; }
      var openBtn = ev.target.closest('[data-open]');
      if (openBtn) openDetail(openBtn.getAttribute('data-open'));
    });

    if (AUTH.mode === 'password') {
      el('authBox').classList.remove('hidden');
      el('loginBtn').addEventListener('click', function () {
        el('authMsg').innerText = 'جاري الدخول...';
        AUTH.signIn(el('adminEmail').value.trim(), el('adminPassword').value.trim())
          .then(function () { el('authMsg').innerText = ''; })
          .catch(function (e) { el('authMsg').innerText = 'تعذر الدخول: ' + e.message; });
      });
    }

    AUTH.init(function (user) {
      if (AUTH.mode === 'password') {
        el('authBox').classList.toggle('hidden', !!user);
        if (!user) { el('app').classList.add('hidden'); return; }
      }
      loadStudents();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
