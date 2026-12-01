
const app = document.querySelector('#app');

const p = (b, e) => `${b}<sup>${e}</sup>`;

const product = (bases, exps) =>
  bases.map((b, i) => p(b, exps[i])).join(' × ');

const q = (expr, bases, answers, why) =>
  ({ expr, bases, answers, why });

const n = (expr, answer, why) =>
  q(expr, [], [answer], why);

// ==========================================
// ORIGINAL TEXTBOOK QUESTIONS
// ==========================================

const original = [
  [
    q('2⁵ × 2³ × 3¹¹ × 3⁹',
      ['2', '3'], [8, 20],
      '2 : 5 + 3 = 8 ; 3 : 11 + 9 = 20.'),

    q('3⁹ × 5² × 3¹⁰ × 5¹⁷',
      ['3', '5'], [19, 19],
      '9 + 10 = 19 ; 2 + 17 = 19.'),

    q('(2³)² × (3⁵)³ × 2 × 3²',
      ['2', '3'], [7, 17],
      '3 × 2 + 1 = 7 ; 5 × 3 + 2 = 17.'),

    q('(7,2)³ × 5¹⁰ × (7,2)¹⁷ × 7,2 × 5',
      ['(7,2)', '5'], [21, 11],
      '3 + 17 + 1 = 21 ; 10 + 1 = 11.'),

    q('(3,5)⁷ × (7,01)⁴ × (3,5)¹³ × (7,01)⁹',
      ['(3,5)', '(7,01)'], [20, 13],
      '7 + 13 = 20 ; 4 + 9 = 13.'),

    q('(a²)⁵ × (b²)⁶ × a⁵ × b',
      ['a', 'b'], [15, 13],
      '2 × 5 + 5 = 15 ; 2 × 6 + 1 = 13.'),

    q('(a³ × b²)⁵ × (a⁴ × b³)² × a',
      ['a', 'b'], [24, 16],
      '3 × 5 + 4 × 2 + 1 = 24 ; 2 × 5 + 3 × 2 = 16.')
  ],

  [
    q('(2 × 5)³ × 2² × 5³',
      ['2', '5'], [5, 6],
      '2 : 3 + 2 = 5 ; 5 : 3 + 3 = 6.'),

    q('3² × 7 × (5 × 3)⁴ × 7',
      ['3', '5', '7'], [6, 4, 2],
      '3 : 2 + 4 = 6 ; 5 : 4 ; 7 : 1 + 1 = 2.'),

    q('9² × 27 × (5²)³ × 25',
      ['3', '5'], [7, 8],
      '9 = 3² ; 27 = 3³ ; 25 = 5². Donc 2 × 2 + 3 = 7 et 2 × 3 + 2 = 8.'),

    q('9 × 16 × (27 × 4)²',
      ['2', '3'], [8, 8],
      '9 = 3² ; 16 = 2⁴ ; 27 = 3³ ; 4 = 2². Donc 4 + 2 × 2 = 8 et 2 + 3 × 2 = 8.'),

    q('55 × (2 × 3²)² × 22²',
      ['2', '3', '5', '11'], [4, 4, 1, 3],
      '55 = 5 × 11 ; 22 = 2 × 11. Donc 2² × 3⁴ × 5 × 11 × 2² × 11².')
  ],

  [
    n('3 − 4²', -13, '3 − 16 = −13'),

    n('−7 + 3²', 2, '−7 + 9 = 2'),

    n('5 × 2 − 4²', -6, '10 − 16 = −6'),

    n('2 × 3² − 7 × 2', 4, '18 − 14 = 4'),

    n('3² × 5 − 5 × 2³', 5, '45 − 40 = 5'),

    n('−5² − 7²', -74, '−25 − 49 = −74'),

    n('14⁰ × 3 − 6 × 3³', -159,
      '1 × 3 − 6 × 27 = 3 − 162 = −159'),

    n('−7² + 3² × (−2)', -67,
      '−49 + 9 × (−2) = −49 − 18 = −67'),

    n('3² × 2³ − (2 × 5)²', -28,
      '9 × 8 − 10² = 72 − 100 = −28'),

    n('4² × 3 − 3 × (7 − 5)³', 24,
      '16 × 3 − 3 × 8 = 48 − 24 = 24')
  ]
];

// ==========================================
// WORLDS AND HINTS
// ==========================================

const worlds = [
  ['🌲', 'La forêt des puissances', 'Exercice 9'],
  ['💎', 'La mine des nombres', 'Exercice 10'],
  ['🏰', 'Le château des calculs', 'Exercice 11'],
  ['🐉', 'Le boss final', 'Défi mixte']
];

const hints = [
  'Même base : additionne les exposants. Puissance d’une puissance : multiplie les exposants.',

  'Décompose les nombres en facteurs premiers, puis regroupe les bases identiques.',

  'Parenthèses, puissances, multiplications, puis additions et soustractions. Attention : −a² = −(a²).'
];

// ==========================================
// SAVE AND LOAD PROGRESS
// ==========================================

let save = {
  xp: 0,
  done: []
};

try {
  const s = JSON.parse(
    localStorage.getItem('powerQuest')
  );

  if (
    s &&
    Array.isArray(s.done) &&
    Number.isFinite(s.xp)
  ) {
    save = s;
  }
} catch (error) {
  console.error('Erreur de chargement', error);
}

function persist() {
  try {
    localStorage.setItem(
      'powerQuest',
      JSON.stringify(save)
    );
  } catch (error) {
    console.error('Erreur de sauvegarde', error);
  }
}

// ==========================================
// RANDOM QUESTION GENERATOR
// ==========================================

const rand = (a, b) =>
  a + Math.floor(Math.random() * (b - a + 1));

function generated(t) {
  let a = rand(2, 5);
  let b = rand(2, 5);
  let c = rand(2, 4);
  let d = rand(1, 4);

  if (t === 0) {
    return q(
      `${p(2, a)} × ${p(3, b)} × ${p(2, c)} × ${p(3, d)}`,
      ['2', '3'],
      [a + c, b + d],
      `2 : ${a} + ${c} ; 3 : ${b} + ${d}.`
    );
  }

  if (t === 1) {
    return q(
      `${p(9, a)} × ${p(25, b)} × ${p(3, c)} × ${p(5, d)}`,
      ['3', '5'],
      [2 * a + c, 2 * b + d],
      `9 = 3² ; 25 = 5². Exposants : 2 × ${a} + ${c} ; 2 × ${b} + ${d}.`
    );
  }

  return n(
    `${a} × ${p(b, 2)} − ${c} × ${p(d, 2)}`,
    a * b * b - c * d * d,
    `${a} × ${b * b} − ${c} × ${d * d} = ${a * b * b} − ${c * d * d} = ${a * b * b - c * d * d}`
  );
}

// ==========================================
// RESUME SAVED GAME
// ==========================================

let battle;

function resume() {
  battle = save.active;

  if (battle.pos >= battle.qs.length) {
    finish();
  } else {
    render();
  }
}

// ==========================================
// HOME SCREEN
// ==========================================

function home() {
  app.innerHTML = `
    <div class="top">
      <span class="muted">
        AVENTURE MATHÉMATIQUE
      </span>

      <span class="xp">
        ★ ${save.xp} XP
      </span>
    </div>

    <h1>⚡ POWER QUEST</h1>

    <p>
      Maîtrise les puissances et terrasse les gardiens !
    </p>

    ${save.active ? `
      <section class="card">
        <h2>💾 Partie sauvegardée</h2>

        <p>
          ${worlds[save.active.i][1]}
          ·
          ${Math.min(
            save.active.pos + 1,
            save.active.qs.length
          )}/${save.active.qs.length}
        </p>

        <button class="full" onclick="resume()">
          Reprendre la partie
        </button>
      </section>
    ` : ''}

    ${worlds.map((w, i) => `
      <section class="card world">

        <span class="emoji">${w[0]}</span>

        <div>
          <span class="muted">
            MONDE ${i + 1} · ${w[2]}
          </span>

          <h2>${w[1]}</h2>

          <span class="muted">
            ${
              save.done.includes(i)
                ? '✓ Terminé'
                : i === 3
                  ? '9 défis'
                  : original[i].length + ' défis du livre'
            }
          </span>
        </div>

        <button
          onclick="start(${i}, false)"
          ${i > 0 && !save.done.includes(i - 1)
            ? 'disabled'
            : ''}
        >
          ${i > 0 && !save.done.includes(i - 1)
            ? '🔒'
            : 'Jouer'}
        </button>

      </section>
    `).join('')}

    <section class="card">
      <h2>🎯 Entraînement libre</h2>

      <p>De nouveaux exercices à chaque partie.</p>

      <div class="row">
        ${[0, 1, 2].map(i => `
          <button
            class="secondary"
            onclick="start(${i}, true)"
          >
            Ex. ${i + 9}
          </button>
        `).join('')}
      </div>
    </section>

    <button
      class="secondary full"
      onclick="rules()"
    >
      📖 Les règles à retenir
    </button>
  `;
}

// ==========================================
// REVISION SHEET
// ==========================================

function rules() {
  app.innerHTML = `
    <button class="secondary" onclick="home()">
      ← Accueil
    </button>

    <section class="card">

      <h2>Les règles à retenir</h2>

      <p>aᵐ × aⁿ = aᵐ⁺ⁿ</p>

      <p>
        (aᵐ)ⁿ = aᵐⁿ
        (on multiplie les exposants)
      </p>

      <p>(a × b)ⁿ = aⁿ × bⁿ</p>

      <p>a⁰ = 1 (a ≠ 0) ; a¹ = a</p>

      <p>−3² = −9 mais (−3)² = 9</p>

      <p>
        Priorités : parenthèses, puissances,
        multiplications et divisions,
        additions et soustractions.
      </p>

    </section>
  `;
}

// ==========================================
// START A BATTLE
// ==========================================

function start(i, practice) {

  // Check whether a saved battle exists.
  if (save.active) {

    if (
      save.active.i === i &&
      save.active.practice === practice
    ) {
      resume();
      return;
    }

    if (!confirm(
      'Commencer une nouvelle partie et remplacer la sauvegarde en cours ?'
    )) {
      return;
    }
  }

  let qs;

  if (i === 3) {
    qs = [0, 1, 2].flatMap(t =>
      Array.from({ length: 3 }, () => ({
        ...generated(t),
        type: t
      }))
    );
  } else if (practice) {
    qs = Array.from({ length: 8 }, () => ({
      ...generated(i),
      type: i
    }));
  } else {
    qs = original[i].map(x => ({
      ...x,
      type: i
    }));
  }

  // Shuffle final boss questions.
  if (i === 3) {
    for (let j = qs.length - 1; j > 0; j--) {
      let k = rand(0, j);

      [qs[j], qs[k]] = [qs[k], qs[j]];
    }
  }

  battle = {
    i,
    practice,
    qs,
    pos: 0,
    wrong: 0,
    first: 0,
    attempts: 0,
    earned: 0
  };

  // Save the new battle immediately.
  save.active = battle;
  persist();

  render();
}

// ==========================================
// BATTLE SCREEN
// ==========================================

function render() {
  let b = battle;
  let x = b.qs[b.pos];

  let hp = Math.round(
    100 * (b.qs.length - b.pos) / b.qs.length
  );

  app.innerHTML = `
    <div class="top">

      <button class="secondary" onclick="home()">
        ← Accueil
      </button>

      <span class="xp">
        ★ ${save.xp} XP
      </span>

    </div>

    <section class="card">

      <div class="row">
        <strong>${worlds[b.i][1]}</strong>
        <span>${b.pos + 1}/${b.qs.length}</span>
      </div>

      <div class="enemy" id="enemy">
        ${['👹', '👾', '🧙', '🐉'][b.i]}
      </div>

      <div class="row muted">
        <span>PV du gardien</span>
        <span>${hp}%</span>
      </div>

      <div class="bar">
        <i style="width:${hp}%"></i>
      </div>

    </section>

    <section class="card">

      <p>
        ${
          x.type === 0
            ? 'Écris sous forme d’un produit de deux puissances.'
            : x.type === 1
              ? 'Écris sous forme d’un produit de puissances de 2, 3, 5, 7 ou 11.'
              : 'Calcule l’expression suivante.'
        }
      </p>

      <div class="question">
        ${x.expr}
      </div>

      <form id="answer">

        <div class="answers">

          ${x.bases.length
            ? x.bases.map((base, i) => `
                ${i ? ' × ' : ''}

                <span>
                  ${base}
                  <sup>
                    <input
                      aria-label="Exposant de ${base}"
                      inputmode="numeric"
                      autocomplete="off"
                      required
                    >
                  </sup>
                </span>
              `).join('')
            : `
              <input
                class="numeric"
                aria-label="Résultat"
                inputmode="text"
                autocomplete="off"
                required
                placeholder="?"
              >
            `
          }

        </div>

        <button class="full" id="attack">
          ⚔ Attaquer
        </button>

      </form>

      <button class="secondary full" id="hint">
        💡 Indice
      </button>

      <div
        id="feedback"
        class="feedback"
        aria-live="polite"
      ></div>

      <button class="full" id="next" hidden>
        Continuer →
      </button>

    </section>
  `;

  // Show hint.
  document.querySelector('#hint').onclick = () => {
    document.querySelector('#feedback').textContent =
      hints[x.type];
  };

  // Check answer.
  document.querySelector('#answer').onsubmit = e => {
    e.preventDefault();

    let inputs = [
      ...e.target.querySelectorAll('input')
    ];

    let values = inputs.map(v =>
      v.value.trim().replace('−', '-')
    );

    if (values.some(v => !/^-?\d+$/.test(v))) {
      document.querySelector('#feedback').textContent =
        'Entre un nombre entier dans chaque case.';

      return;
    }

    let ok = values.every(
      (v, i) => Number(v) === x.answers[i]
    );

    let f = document.querySelector('#feedback');

    // Incorrect answer.
    if (!ok) {
      b.wrong++;
      b.attempts++;

      save.active = b;
      persist();

      f.className = 'feedback bad';

      f.innerHTML = `
        Pas encore ! ${hints[x.type]}

        ${b.attempts >= 2
          ? '<br>Correction : ' + x.why +
            '<br>Réponse : ' +
            (x.bases.length
              ? product(x.bases, x.answers)
              : x.answers[0])
          : ''}
      `;

      return;
    }

    // Correct answer.
    if (!b.attempts) {
      b.first++;
    }

    let points = b.attempts ? 50 : 100;

    b.earned += points;
    save.xp += points;

    // Save the NEXT question immediately.
    // This prevents earning XP twice by refreshing.
    save.active = {
      ...b,
      pos: b.pos + 1,
      attempts: 0
    };

    persist();

    f.className = 'feedback good';

    f.innerHTML = `
      ⚡ Attaque réussie ! +${points} XP
      <br>
      ${x.why}
    `;

    document.querySelector('.bar i').style.width =
      100 * (b.qs.length - b.pos - 1) /
      b.qs.length + '%';

    document.querySelector('#enemy')
      .classList.add('hit');

    inputs.forEach(v => v.disabled = true);

    document.querySelector('#attack').disabled = true;

    document.querySelector('#hint').disabled = true;

    document.querySelector('#next').hidden = false;
  };

  // Continue to next question.
  document.querySelector('#next').onclick = () => {
    b.pos++;
    b.attempts = 0;

    save.active = b;
    persist();

    if (b.pos === b.qs.length) {
      finish();
    } else {
      render();
    }
  };
}

// ==========================================
// VICTORY SCREEN
// ==========================================

function finish() {
  let b = battle;

  // Remove the unfinished battle.
  delete save.active;

  // Unlock next world.
  if (!b.practice && !save.done.includes(b.i)) {
    save.done.push(b.i);
  }

  persist();

  let rate = b.first / b.qs.length;

  app.innerHTML = `
    <section class="card center">

      <div class="enemy">🏆</div>

      <h1>Victoire !</h1>

      <h2>
        ${rate >= .9
          ? '⭐⭐⭐'
          : rate >= .6
            ? '⭐⭐'
            : '⭐'}
      </h2>

      <p>
        ${b.first}/${b.qs.length}
        bonnes réponses du premier coup
      </p>

      <p class="xp">
        +${b.earned} XP
      </p>

      <p>
        ${!b.practice && b.i < 3
          ? 'Le monde suivant est débloqué !'
          : 'Continue à t’entraîner !'}
      </p>

      <button class="full" onclick="home()">
        Retour aux mondes
      </button>

      <button
        class="secondary full"
        onclick="start(${b.i}, ${b.practice})"
      >
        Rejouer
      </button>

    </section>
  `;
}

// ==========================================
// INITIALIZE GAME
// ==========================================

home();
