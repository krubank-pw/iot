(function () {
  'use strict';

  var topics = window.QUIZ_TOPICS || [];
  var storageKey = 'iot-review-quiz-best-v1';
  var currentTopic = null;
  var currentIndex = 0;
  var selectedAnswers = [];
  var checkedAnswers = [];
  var submitted = false;
  var bestScores = {};

  var selectionView = document.getElementById('topicSelection');
  var quizView = document.getElementById('quizSession');
  var topicList = document.getElementById('topicList');
  var navigator = document.getElementById('questionNavigator');
  var questionCard = document.getElementById('questionCard');
  var storageNotice = document.getElementById('storageNotice');
  var summary = document.getElementById('quizSummary');

  function language() {
    return document.documentElement.lang === 'en' ? 'en' : 'th';
  }

  function localized(value) {
    return value && value[language()] ? value[language()] : '';
  }

  function optionLetter(index) {
    return language() === 'en' ? 'ABCD'.charAt(index) : ['ก', 'ข', 'ค', 'ง'][index];
  }

  function element(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function setNotice(message) {
    storageNotice.textContent = message;
    storageNotice.hidden = !message;
  }

  function loadBestScores() {
    try {
      var stored = localStorage.getItem(storageKey);
      if (stored) {
        var parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) bestScores = parsed;
        else throw new Error('Stored scores are not an object.');
      }
    } catch (error) {
      bestScores = {};
      setNotice(language() === 'en'
        ? 'Saved scores could not be read. Best scores may not be available in this browser context.'
        : 'อ่านคะแนนที่บันทึกไว้ไม่ได้ คะแนนดีที่สุดอาจใช้ไม่ได้ในบริบทเบราว์เซอร์นี้');
      console.warn('Could not read quiz scores from localStorage.', error);
    }
  }

  function saveBestScore(topic, score) {
    var previous = bestScores[topic.id];
    if (typeof previous === 'number' && previous >= score) return;
    bestScores[topic.id] = score;
    try {
      localStorage.setItem(storageKey, JSON.stringify(bestScores));
    } catch (error) {
      setNotice(language() === 'en'
        ? 'Your result is shown, but this browser could not save the best score.'
        : 'แสดงผลคะแนนแล้ว แต่เบราว์เซอร์นี้ไม่สามารถบันทึกคะแนนดีที่สุดได้');
      console.warn('Could not save quiz scores to localStorage.', error);
    }
  }

  function bestScoreLabel(topic) {
    var best = bestScores[topic.id];
    if (typeof best !== 'number') {
      return language() === 'en' ? 'Best score: —' : 'คะแนนดีที่สุด: —';
    }
    return language() === 'en'
      ? 'Best score: ' + best + '/' + topic.questions.length
      : 'คะแนนดีที่สุด: ' + best + '/' + topic.questions.length;
  }

  function renderTopics() {
    topicList.textContent = '';
    topics.forEach(function (topic) {
      var available = topic.status === 'ready' && topic.questions.length > 0;
      var card = element('button', 'quiz-topic-card' + (available ? '' : ' unavailable'));
      card.type = 'button';
      card.disabled = !available;
      card.appendChild(element('span', 'quiz-topic-group', localized(topic.group)));
      card.appendChild(element('strong', 'quiz-topic-title', localized(topic.title)));
      card.appendChild(element('span', 'quiz-topic-description', localized(topic.description)));
      card.appendChild(element('span', 'quiz-topic-meta', available
        ? (language() === 'en' ? topic.questions.length + ' questions · ' + bestScoreLabel(topic) : topic.questions.length + ' ข้อ · ' + bestScoreLabel(topic))
        : (language() === 'en' ? 'Questions coming soon' : 'กำลังเพิ่มข้อสอบ')));
      topicList.appendChild(card);
      if (available) {
        card.addEventListener('click', function () { selectTopic(topic); });
      }
    });
  }

  function selectTopic(topic) {
    currentTopic = topic;
    currentIndex = 0;
    selectedAnswers = topic.questions.map(function () { return null; });
    checkedAnswers = topic.questions.map(function () { return false; });
    submitted = false;
    selectionView.hidden = true;
    quizView.hidden = false;
    summary.hidden = true;
    document.getElementById('retryQuiz').hidden = true;
    document.getElementById('submitQuiz').hidden = false;
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function answerStatus(index) {
    if (checkedAnswers[index] || submitted) {
      return selectedAnswers[index] === currentTopic.questions[index].answer ? 'correct' : 'incorrect';
    }
    return selectedAnswers[index] === null ? 'unanswered' : 'pending';
  }

  function renderNavigator() {
    navigator.textContent = '';
    currentTopic.questions.forEach(function (_question, index) {
      var button = element('button', 'quiz-number ' + answerStatus(index), String(index + 1));
      button.type = 'button';
      button.setAttribute('aria-label', (language() === 'en' ? 'Question ' : 'ข้อ ') + (index + 1) + ': ' + answerStatus(index));
      button.setAttribute('aria-current', index === currentIndex ? 'step' : 'false');
      button.addEventListener('click', function () {
        currentIndex = index;
        renderQuestion();
      });
      navigator.appendChild(button);
    });
  }

  function renderQuestion() {
    var question = currentTopic.questions[currentIndex];
    var locked = submitted;
    document.getElementById('activeGroup').textContent = localized(currentTopic.group);
    document.getElementById('quizHeading').textContent = localized(currentTopic.title);
    document.getElementById('activeDescription').textContent = localized(currentTopic.description);
    document.getElementById('activeBest').textContent = bestScoreLabel(currentTopic);
    questionCard.textContent = '';

    var heading = element('h3', 'quiz-question-title');
    heading.appendChild(element('span', 'quiz-question-count', (language() === 'en' ? 'Question ' : 'ข้อ ') + (currentIndex + 1) + ' / ' + currentTopic.questions.length));
    heading.appendChild(element('span', '', localized(question.q)));
    questionCard.appendChild(heading);

    var choices = element('div', 'quiz-options');
    question.options.forEach(function (option, index) {
      var label = element('label', 'quiz-option');
      if (submitted && index === question.answer) label.classList.add('is-correct');
      if (submitted && selectedAnswers[currentIndex] === index && index !== question.answer) label.classList.add('is-incorrect');
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'question-' + currentIndex;
      radio.value = String(index);
      radio.checked = selectedAnswers[currentIndex] === index;
      radio.disabled = locked;
      radio.addEventListener('change', function () {
        selectedAnswers[currentIndex] = index;
        checkedAnswers[currentIndex] = false;
        renderQuestion();
      });
      label.appendChild(radio);
      label.appendChild(element('span', 'quiz-option-letter', optionLetter(index) + '.'));
      label.appendChild(element('span', 'quiz-option-text', localized(option)));
      choices.appendChild(label);
    });
    questionCard.appendChild(choices);

    if (checkedAnswers[currentIndex] || submitted) {
      var correct = selectedAnswers[currentIndex] === question.answer;
      var explanation = element('div', 'quiz-explanation ' + (correct ? 'correct' : 'incorrect'));
      explanation.appendChild(element('strong', '', correct
        ? (language() === 'en' ? 'Correct!' : 'ตอบถูก!')
        : (language() === 'en' ? 'Not quite.' : 'ยังไม่ถูก')));
      explanation.appendChild(element('p', '', (language() === 'en' ? 'Correct answer: ' : 'คำตอบที่ถูก: ')
        + optionLetter(question.answer) + '. ' + localized(question.options[question.answer])));
      explanation.appendChild(element('p', '', localized(question.explanation)));
      questionCard.appendChild(explanation);
    }

    document.getElementById('previousQuestion').disabled = currentIndex === 0;
    document.getElementById('nextQuestion').disabled = currentIndex === currentTopic.questions.length - 1;
    document.getElementById('checkQuestion').disabled = locked || selectedAnswers[currentIndex] === null || checkedAnswers[currentIndex];
    document.getElementById('submitQuiz').disabled = locked;
    renderNavigator();
  }

  function checkCurrentQuestion() {
    if (selectedAnswers[currentIndex] === null || submitted) return;
    checkedAnswers[currentIndex] = true;
    renderQuestion();
  }

  function submitQuiz() {
    if (submitted) return;
    submitted = true;
    var score = currentTopic.questions.reduce(function (total, question, index) {
      return total + (selectedAnswers[index] === question.answer ? 1 : 0);
    }, 0);
    saveBestScore(currentTopic, score);
    summary.textContent = language() === 'en'
      ? 'Your score: ' + score + ' / ' + currentTopic.questions.length + (score === currentTopic.questions.length ? ' — Perfect score!' : '')
      : 'คะแนนของคุณ: ' + score + ' / ' + currentTopic.questions.length + (score === currentTopic.questions.length ? ' — ยอดเยี่ยม!' : '');
    summary.hidden = false;
    document.getElementById('submitQuiz').hidden = true;
    document.getElementById('retryQuiz').hidden = false;
    renderQuestion();
    summary.focus();
  }

  document.getElementById('backToTopics').addEventListener('click', function () {
    quizView.hidden = true;
    selectionView.hidden = false;
    renderTopics();
    window.scrollTo(0, 0);
  });
  document.getElementById('previousQuestion').addEventListener('click', function () {
    if (currentIndex > 0) { currentIndex -= 1; renderQuestion(); }
  });
  document.getElementById('nextQuestion').addEventListener('click', function () {
    if (currentIndex < currentTopic.questions.length - 1) { currentIndex += 1; renderQuestion(); }
  });
  document.getElementById('checkQuestion').addEventListener('click', checkCurrentQuestion);
  document.getElementById('submitQuiz').addEventListener('click', submitQuiz);
  document.getElementById('retryQuiz').addEventListener('click', function () { selectTopic(currentTopic); });

  loadBestScores();
  renderTopics();
  var requestedTopic = new URLSearchParams(window.location.search).get('topic');
  var topicAliases = {
    'ch08-uart': 'ch08-communication',
    'ch08-spi': 'ch08-communication',
    'ch08-i2c': 'ch08-communication',
    'ch08-oled-ssd1306': 'ch08-communication'
  };
  requestedTopic = topicAliases[requestedTopic] || requestedTopic;
  if (requestedTopic) {
    var match = topics.find(function (topic) {
      return topic.id === requestedTopic && topic.status === 'ready';
    });
    if (match) selectTopic(match);
    else setNotice(language() === 'en'
      ? 'That topic is not available yet. Choose one of the available topics below.'
      : 'ยังไม่มีข้อสอบเรื่องนี้ โปรดเลือกจากเรื่องที่เปิดให้ทำด้านล่าง');
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (target && target.classList && target.classList.contains('lang-btn')) {
      window.setTimeout(function () {
        renderTopics();
        if (currentTopic) renderQuestion();
      }, 0);
    }
  });
}());
