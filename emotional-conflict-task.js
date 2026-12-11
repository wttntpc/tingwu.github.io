(function exposeEmotionalConflictTask(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EmotionalConflictTask = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createEmotionalConflictTaskApi() {
  const EXPRESSIONS = ['happy', 'angry'];
  const CONDITIONS = ['congruent', 'incongruent'];
  const IDENTITIES = ['a', 'b', 'c', 'd'];
  const LIMITS = { minRt: 150, maxRt: 1800 };

  function shuffle(items, random = Math.random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function keyFor(expression, mapping = 'A') {
    if (!EXPRESSIONS.includes(expression)) throw new Error(`Unknown expression: ${expression}`);
    const happyLeft = mapping !== 'B';
    if (expression === 'happy') return happyLeft ? 'left' : 'right';
    return happyLeft ? 'right' : 'left';
  }

  function wordFor(expression, condition) {
    if (!EXPRESSIONS.includes(expression)) throw new Error(`Unknown expression: ${expression}`);
    if (!CONDITIONS.includes(condition)) throw new Error(`Unknown condition: ${condition}`);
    return condition === 'congruent' ? expression : (expression === 'happy' ? 'angry' : 'happy');
  }

  function longestConditionRun(trials) {
    let best = 0;
    let run = 0;
    let last = null;
    for (const trial of trials) {
      run = trial.condition === last ? run + 1 : 1;
      last = trial.condition;
      best = Math.max(best, run);
    }
    return best;
  }

  function transitionCounts(trials) {
    const counts = { cC: 0, cI: 0, iC: 0, iI: 0 };
    for (let i = 1; i < trials.length; i++) {
      const previous = trials[i - 1].condition === 'congruent' ? 'c' : 'i';
      const current = trials[i].condition === 'congruent' ? 'C' : 'I';
      counts[`${previous}${current}`] += 1;
    }
    return counts;
  }

  function createTrials(perCell = 8, mapping = 'A', random = Math.random) {
    if (!Number.isInteger(perCell) || perCell <= 0) throw new Error('perCell must be a positive integer');
    const trials = [];
    for (const face of EXPRESSIONS) {
      for (const condition of CONDITIONS) {
        const identities = shuffle(IDENTITIES, random);
        for (let i = 0; i < perCell; i++) {
          trials.push({
            face,
            word: wordFor(face, condition),
            condition,
            identity: identities[i % identities.length],
            correctKey: keyFor(face, mapping),
            response: null,
            rt: null,
            correct: false,
            timedOut: false
          });
        }
      }
    }

    let best = shuffle(trials, random);
    for (let attempt = 0; attempt < 800; attempt++) {
      const candidate = shuffle(trials, random);
      const transitions = transitionCounts(candidate);
      best = candidate;
      if (longestConditionRun(candidate) <= 3 && Math.min(...Object.values(transitions)) >= Math.max(1, Math.floor(perCell / 2))) break;
    }
    return best;
  }

  function median(values) {
    if (!values.length) return null;
    const ordered = values.slice().sort((a, b) => a - b);
    const middle = Math.floor(ordered.length / 2);
    return ordered.length % 2 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2;
  }

  function summarizeCell(trials, predicate, limits = LIMITS) {
    const subset = trials.filter(predicate);
    const correct = subset.filter(trial => trial.correct);
    const usable = correct.filter(trial => Number.isFinite(trial.rt) && trial.rt >= limits.minRt && trial.rt <= limits.maxRt);
    return {
      count: subset.length,
      accuracy: subset.length ? correct.length / subset.length : null,
      medianRt: median(usable.map(trial => trial.rt)),
      usableCount: usable.length,
      excluded: correct.length - usable.length,
      timeouts: subset.filter(trial => trial.timedOut).length
    };
  }

  function subtract(a, b) {
    return a === null || b === null ? null : a - b;
  }

  function summarizeTrials(trials, limits = LIMITS) {
    const byCondition = {};
    for (const condition of CONDITIONS) byCondition[condition] = summarizeCell(trials, trial => trial.condition === condition, limits);

    const sequenced = trials.slice(1).map((trial, index) => ({ ...trial, previousCondition: trials[index].condition }));
    const sequence = {
      cI: summarizeCell(sequenced, trial => trial.previousCondition === 'congruent' && trial.condition === 'incongruent', limits),
      iI: summarizeCell(sequenced, trial => trial.previousCondition === 'incongruent' && trial.condition === 'incongruent', limits)
    };

    return {
      byCondition,
      overall: summarizeCell(trials, () => true, limits),
      conflictEffect: subtract(byCondition.incongruent.medianRt, byCondition.congruent.medianRt),
      accuracyCost: subtract(byCondition.congruent.accuracy, byCondition.incongruent.accuracy),
      sequence,
      adaptation: subtract(sequence.cI.medianRt, sequence.iI.medianRt),
      excludedRtCount: byCondition.congruent.excluded + byCondition.incongruent.excluded,
      timeouts: byCondition.congruent.timeouts + byCondition.incongruent.timeouts,
      totalCount: trials.length
    };
  }

  return {
    EXPRESSIONS: EXPRESSIONS.slice(), CONDITIONS: CONDITIONS.slice(), IDENTITIES: IDENTITIES.slice(), LIMITS: { ...LIMITS },
    keyFor, wordFor, createTrials, summarizeTrials, longestConditionRun, transitionCounts
  };
});
