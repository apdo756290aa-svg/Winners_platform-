/* تشغيل اختبارات اللغة الإنجليزية — نفس نظام اختبارات الموقع (studyQuizPage + حفظ النتيجة) */
(function () {
  'use strict';

  function units() { return window.ENG_UNITS || {}; }
  function unitData(u) { return units()[u] || null; }
  function lessonData(u, l) { var U = unitData(u); return (U && U[l]) || null; }

  function bankFor(u, l) {
    var L = lessonData(u, l);
    return (L && L.questions) ? L.questions : [];
  }

  function allUnits() {
    return Object.keys(units()).map(Number).sort(function (a, b) { return a - b; });
  }

  function poolFor(key) {
    var out = [];
    var mL = /^eng:l(\d+):(\d+)$/.exec(key);
    var mU = /^eng:u(\d+)$/.exec(key);
    if (mL) {
      out = bankFor(Number(mL[1]), Number(mL[2])).slice();
    } else if (mU) {
      var u = Number(mU[1]);
      Object.keys(unitData(u) || {}).forEach(function (l) { out = out.concat(bankFor(u, Number(l))); });
    } else {
      allUnits().forEach(function (u) {
        Object.keys(unitData(u) || {}).forEach(function (l) { out = out.concat(bankFor(u, Number(l))); });
      });
    }
    return out.map(function (x) {
      return { q: x.q, options: x.options.slice(), answer: x.answer, explanation: x.explanation };
    });
  }

  window.engPoolSize = function (key) { return poolFor(key || 'eng:all').length; };

  window.startEngExam = function (key, label) {
    var qs = poolFor(key);
    if (!qs.length) { alert('مفيش أسئلة في النطاق ده لسه.'); return; }
    examCtx = { key: key, label: label };
    studyChapterId = null;
    studyAnswers = {};
    studyQuizQuestions = shuffleArray(JSON.parse(JSON.stringify(qs)));
    document.getElementById('studyQuizTitle').innerText = 'اختبار: ' + label;
    document.getElementById('studyQuizResult').style.display = 'none';
    document.getElementById('studyQuizResult').innerHTML = '';
    document.getElementById('studyQuizBackBtn').style.display = 'none';
    document.getElementById('studyQuizFinishBtn').style.display = 'block';
    var container = document.getElementById('studyQuizQuestions');
    var html = '';
    studyQuizQuestions.forEach(function (q, qIdx) {
      var opts = q.options.map(function (text, i) { return { text: text, originalIndex: i }; });
      opts = shuffleArray(opts);
      q.shuffledOptions = opts;
      q.shuffledAnswer = opts.findIndex(function (o) { return o.originalIndex === q.answer; });
      html += '<div class="q-card" id="sq-' + qIdx + '">' +
        '<div dir="ltr" style="direction: ltr; text-align: left; font-weight: bold; margin-bottom: 12px; font-size: 1.02rem; line-height: 1.7;">Q' + (qIdx + 1) + '. ' + q.q + '</div>' +
        '<div>' + opts.map(function (o, i) {
          return '<button class="opt-btn" dir="ltr" style="direction: ltr; text-align: left;" id="sqopt-' + qIdx + '-' + i + '" onclick="studySelect(' + qIdx + ',' + i + ')">' + o.text + '</button>';
        }).join('') + '</div>' +
        '<div class="explain-box" id="sqexp-' + qIdx + '"><strong>التعليل:</strong> ' + q.explanation + '</div>' +
        '</div>';
    });
    container.innerHTML = html;
    updateStudyProgress();
    switchPage('studyQuizPage');
  };

  window.startEngLessonQuiz = function (u, l) {
    var L = lessonData(u, l);
    if (!L) return;
    window.startEngExam('eng:l' + u + ':' + l, 'الإنجليزية — الوحدة ' + u + '، الدرس ' + l + ': ' + L.ar);
  };

  function scopeCard(key, title, subtitle, count, label) {
    return '<div class="unit-card" style="margin-bottom: 10px;">' +
      '<h4 style="margin-bottom: 6px;">' + title + '</h4>' +
      '<p style="font-size: 0.85rem; color: var(--text-sub); margin-bottom: 10px;">' + subtitle + ' — ' + count + ' سؤال</p>' +
      '<button class="btn-action" style="width: auto; padding: 8px 16px; font-size: 0.85rem;" onclick="startEngExam(\'' + key + '\', \'' + label + '\')">ابدأ الاختبار</button>' +
      '</div>';
  }

  window.openEngExam = function () {
    var subj = document.getElementById('examsSubjectStep');
    var scope = document.getElementById('examsScopeStep');
    var title = document.getElementById('examsScopeTitle');
    var list = document.getElementById('examsScopeList');
    if (!scope || !list) return;
    title.innerText = 'اللغة الإنجليزية — اختار النطاق';
    var html = scopeCard('eng:all', 'كل الوحدات المتاحة', 'الوحدات اللي فيها أسئلة لحد دلوقتي', window.engPoolSize('eng:all'), 'الإنجليزية — كل الوحدات');
    allUnits().forEach(function (u) {
      html += scopeCard('eng:u' + u, 'الوحدة ' + u, (unitData(u)[1] || {}).ar || '', window.engPoolSize('eng:u' + u), 'الإنجليزية — الوحدة ' + u);
    });
    html += '<h4 style="color: var(--text-sub); margin: 20px 0 10px; font-size: 0.9rem;">أو درس واحد</h4>';
    allUnits().forEach(function (u) {
      Object.keys(unitData(u)).map(Number).sort(function (a, b) { return a - b; }).forEach(function (l) {
        var L = unitData(u)[l];
        html += scopeCard('eng:l' + u + ':' + l, 'الوحدة ' + u + ' — الدرس ' + l + ': ' + L.ar, L.title, bankFor(u, l).length, 'الإنجليزية — الوحدة ' + u + '، الدرس ' + l);
      });
    });
    list.innerHTML = html;
    if (subj) subj.style.display = 'none';
    scope.style.display = 'block';
    examCtx = null;
  };

  function injectExamCard() {
    var grid = document.querySelector('#examsSubjectStep .units-grid');
    if (!grid || document.getElementById('engExamCard')) return;
    var d = document.createElement('div');
    d.className = 'unit-card';
    d.id = 'engExamCard';
    d.style.cursor = 'pointer';
    d.setAttribute('onclick', 'openEngExam()');
    d.innerHTML = '<h4><i class="fa-solid fa-language"></i> اللغة الإنجليزية</h4>' +
      '<p style="font-size: 0.82rem; color: var(--text-sub); margin-top: 6px;">اختبارات الدروس — كل درس لوحده أو الوحدة كاملة</p>';
    grid.appendChild(d);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectExamCard);
  else injectExamCard();
  setTimeout(injectExamCard, 1500);
})();
