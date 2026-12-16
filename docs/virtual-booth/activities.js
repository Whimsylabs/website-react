// A short, deterministic classroom illustration. Readings are in hundredths of a mL.
const endpoint = 2435;
const freshFlask = () => ({ volume: 2400, stopped: false });
export function newVisit() {
  return {
    flask: freshFlask(),
    board: { parallel: false, connected: true, tried: new Set() },
    steps: []
  };
}

const ml = n => (n / 100).toFixed(2) + ' mL';
export function reading({volume, stopped}) {
  const exact = volume === endpoint, over = volume > endpoint;
  const colour = over ? 'Deep pink' : exact ? 'Pale pink' : 'Colourless';
  const hint = over ? 'You passed the endpoint. Try again with smaller additions near the colour change.'
    : stopped && exact ? 'You caught the first lasting pale pink. Record ' + ml(volume) + ' as your titre.'
    : stopped ? 'A little early. The indicator is still colourless. Try again and watch for pink.'
    : exact ? 'The pale pink stays after mixing. What should you do now?'
    : volume >= 2430 ? 'Still colourless. How small can you make the next addition?'
    : 'Still colourless after mixing.';
  const question = over ? 'Which addition would you make smaller on a second run?'
    : exact ? 'What would one more drop do to the titre you report?'
    : stopped ? 'What observation would justify stopping the next run?'
    : 'When would you switch to single drops, and why?';
  return { colour, tint: over ? '#ff307b' : exact ? '#ffb2cc' : '#d5f6ff',
    volume: ml(volume), hint, question, finished: stopped || over, success: stopped && exact };
}

export function circuit({parallel, connected, tried}) {
  const mode = parallel ? 'Parallel' : 'Series';
  const a = connected, b = parallel || connected;
  const observation = a ? 'Both lamps are on.' : b ? 'A is off. B stays on.' : 'Both lamps went out.';
  const reason = connected ? 'Predict what will happen to B when you disconnect A on the left.'
    : parallel ? 'B has its own complete path back to the battery.' : 'The break at A opens the only path through B.';
  const question = connected ? 'How many paths can you trace through the lamps?'
    : b ? 'Can you trace a complete loop through B without passing through A?'
    : 'Where would you add a branch to keep B lit when A goes out?';
  return { mode, a, b, observation, reason, question, success: tried.size === 2 };
}

export function act(visit, action) {
  const {flask, board, steps} = visit;
  if (action === 'reset') {
    visit.flask = freshFlask();
    return;
  }
  if (['drop','pair','stop'].includes(action)) {
    if (reading(flask).finished) return;
    if (action === 'stop') flask.stopped = true;
    else flask.volume += action === 'drop' ? 5 : 10;
    const value = reading(flask);
    const title = flask.stopped ? 'Stopped at ' + value.volume
      : 'Added ' + ml(action === 'drop' ? 5 : 10) + ' to reach ' + value.volume;
    steps.push({ station: 1, title, detail: value.colour + ' after mixing.', question: value.question });
  } else if (['series','parallel','toggle'].includes(action)) {
    if (action === 'toggle') board.connected = !board.connected;
    else {
      if (board.parallel === (action === 'parallel')) return;
      board.parallel = !board.parallel;
      board.connected = true;
    }
    if (!board.connected) board.tried.add(board.parallel);
    const value = circuit(board);
    const title = action !== 'toggle' ? 'Switched to ' + value.mode.toLowerCase()
      : (board.connected ? 'Reconnected' : 'Disconnected') + ' A in ' + value.mode.toLowerCase();
    steps.push({ station: 3, title, detail: value.observation, question: value.question });
  }
  if (steps.length > 80) steps.shift();
}
