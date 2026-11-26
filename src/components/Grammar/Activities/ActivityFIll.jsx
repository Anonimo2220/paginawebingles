import { useState, useCallback } from 'react';
import '../Grammar.css';

const SETS = {
    present: [
        { before: 'She usually', after: 'to school by metro.', answer: 'goes', hint: 'He/She/It → verbo + s' },
        { before: 'They', after: 'TV on weekdays.', answer: "don't watch", hint: 'Negativo: do not + verbo base' },
        { before: '', after: 'French?', answer: 'Do you speak', hint: 'Pregunta: Do + sujeto + verbo' },
        { before: 'He', after: 'every night for two hours.', answer: 'studies', hint: 'study → studies (regla -y)' },
        { before: 'I', after: 'spicy food very much.', answer: "don't like", hint: 'I/You/We/They → do not' },
        { before: 'My brother', after: 'coffee every morning.', answer: 'drinks', hint: 'Tercera persona singular → + s' },
        { before: 'We', after: 'our homework after dinner.', answer: 'do', hint: 'We → verbo base sin -s' },
        { before: '', after: 'near the university?', answer: 'Does she live', hint: 'Pregunta con She → Does + sujeto + base' },
        { before: 'The train', after: 'at 8:00 AM.', answer: 'arrives', hint: 'It/singular → + s' },
        { before: 'He', after: 'meat because he is vegetarian.', answer: "doesn't eat", hint: 'Negativo con He → doesn\'t + verbo base' },
        { before: 'They', after: 'soccer on Saturdays.', answer: 'play', hint: 'They → verbo base' },
        { before: 'Lisa', after: 'her teeth twice a day.', answer: 'brushes', hint: 'Verbo terminado en -sh → + es' },
        { before: '', after: 'English in class?', answer: 'Do they practice', hint: 'Pregunta con They → Do + sujeto + base' },
        { before: 'I', after: 'at 6:30 AM on weekdays.', answer: 'wake up', hint: 'I → verbo base' },
        { before: 'She', after: 'new apps every week.', answer: 'tests', hint: 'She → + s' },
        { before: 'We', after: 'fast food during the week.', answer: "don't eat", hint: 'Negativo con We → don\'t + verbo base' },
        { before: 'Tom', after: 'his bike to work.', answer: 'rides', hint: 'He → + s' },
        { before: '', after: 'your glasses?', answer: 'Do you wear', hint: 'Pregunta con You → Do + sujeto + base' },
        { before: 'The sun', after: 'in the east.', answer: 'rises', hint: 'Hecho general con singular → + s' },
        { before: 'They', after: 'late to meetings.', answer: "don't arrive", hint: 'Negativo con They → don\'t + verbo base' },
        { before: 'My mom', after: 'dinner every evening.', answer: 'cooks', hint: 'She → + s' },
        { before: '', after: 'how this software works?', answer: 'Does he know', hint: 'Pregunta con He → Does + sujeto + base' },
        { before: 'I', after: 'notes in every class.', answer: 'take', hint: 'I → verbo base' },
        { before: 'She', after: 'very fast.', answer: 'types', hint: 'She → + s' },
        { before: 'We', after: 'in a small apartment.', answer: 'live', hint: 'We → verbo base' },
    ],
    past: [
        { before: 'Yesterday I', after: 'to the market.', answer: 'went', hint: 'go → went (irregular)' },
        { before: 'She', after: 'me last night.', answer: "didn't call", hint: "Negativo: didn't + verbo base" },
        { before: '', after: 'that movie last weekend?', answer: 'Did you see', hint: 'Pregunta: Did + sujeto + base' },
        { before: 'They', after: 'pizza for dinner.', answer: 'ate', hint: 'eat → ate (irregular)' },
        { before: 'He', after: 'all night for the exam.', answer: 'studied', hint: 'study → studied (regular)' },
        { before: 'We', after: 'a great time at the park.', answer: 'had', hint: 'have → had (irregular)' },
        { before: 'I', after: 'the report two days ago.', answer: 'finished', hint: 'finish → finished (regular)' },
        { before: '', after: 'to the meeting yesterday?', answer: 'Did she go', hint: 'Pregunta en pasado → Did + sujeto + base' },
        { before: 'He', after: 'his keys at home.', answer: 'forgot', hint: 'forget → forgot (irregular)' },
        { before: 'They', after: 'the match on TV.', answer: "didn't watch", hint: "Negativo en pasado → didn't + verbo base" },
        { before: 'She', after: 'a new laptop last month.', answer: 'bought', hint: 'buy → bought (irregular)' },
        { before: 'We', after: 'the whole project on time.', answer: 'completed', hint: 'complete → completed (regular)' },
        { before: '', after: 'your homework before dinner?', answer: 'Did they finish', hint: 'Pregunta con They → Did + sujeto + base' },
        { before: 'I', after: 'an email to the teacher.', answer: 'sent', hint: 'send → sent (irregular)' },
        { before: 'It', after: 'heavily last night.', answer: 'rained', hint: 'rain → rained (regular)' },
        { before: 'He', after: 'the message until morning.', answer: "didn't read", hint: "Negativo en pasado → didn't + verbo base" },
        { before: 'They', after: 'to La Paz in September.', answer: 'traveled', hint: 'travel → traveled (pasado simple)' },
        { before: 'She', after: 'the answer immediately.', answer: 'knew', hint: 'know → knew (irregular)' },
        { before: '', after: 'well last night?', answer: 'Did you sleep', hint: 'Pregunta con You → Did + sujeto + base' },
        { before: 'We', after: 'three chapters yesterday.', answer: 'read', hint: 'read en pasado se escribe igual (pronunciación red)' },
        { before: 'I', after: 'the file by mistake.', answer: 'deleted', hint: 'delete → deleted (regular)' },
        { before: 'They', after: 'at 6:00 AM this morning.', answer: 'woke up', hint: 'wake up → woke up (irregular)' },
        { before: '', after: 'the error in the code?', answer: 'Did he find', hint: 'Pregunta con He → Did + sujeto + base' },
        { before: 'She', after: 'a song at the event.', answer: 'sang', hint: 'sing → sang (irregular)' },
        { before: 'We', after: 'the bus by two minutes.', answer: 'missed', hint: 'miss → missed (regular)' },
    ],
    future: [
        { before: 'I', after: 'you with your homework tonight.', answer: 'will help', hint: 'will + verbo base' },
        { before: 'She', after: 'next summer.', answer: 'is going to travel', hint: 'Plan: be + going to + verbo' },
        { before: 'By 2030, we', after: 'flying cars.', answer: 'will have developed', hint: 'Future Perfect: will have + participio' },
        { before: '', after: 'to the party on Friday?', answer: 'Will you come', hint: 'Pregunta: Will + sujeto + base' },
        { before: 'I', after: 'available this afternoon.', answer: "won't be", hint: "Negativo: won't + verbo" },
        { before: 'They', after: 'a new course next month.', answer: 'are going to start', hint: 'Plan con They → are going to + verbo' },
        { before: 'He', after: 'you as soon as he arrives.', answer: 'will call', hint: 'Promesa/acción futura → will + verbo base' },
        { before: '', after: 'the presentation tomorrow?', answer: 'Are you going to present', hint: 'Pregunta con going to y You' },
        { before: 'We', after: 'the project before Friday.', answer: 'will finish', hint: 'will + verbo base' },
        { before: 'She', after: 'to that event.', answer: "won't go", hint: "Negativo con will → won't + verbo base" },
        { before: 'Look at those clouds; it', after: 'soon.', answer: 'is going to rain', hint: 'Evidencia presente → is going to + verbo' },
        { before: '', after: 'us at the station?', answer: 'Will they meet', hint: 'Pregunta con will → Will + sujeto + base' },
        { before: 'I', after: 'my project next week.', answer: 'am going to defend', hint: 'Intención/plan con I → am going to + verbo' },
        { before: 'By next year, she', after: 'her degree.', answer: 'will have graduated', hint: 'Future Perfect: will have + participio' },
        { before: 'They', after: 'their tickets online.', answer: 'will buy', hint: 'will + verbo base' },
        { before: 'He', after: 'missing the bus tomorrow.', answer: "won't risk", hint: "Negativo con will → won't + verbo base" },
        { before: '', after: 'studying English next year?', answer: 'Are you going to keep', hint: 'Pregunta con going to → Are + sujeto + going to + verbo' },
        { before: 'We', after: 'the new feature tomorrow.', answer: 'are going to deploy', hint: 'Plan con We → are going to + verbo' },
        { before: 'I', after: 'forget to save the file.', answer: "won't", hint: "Negativo corto con will → won't" },
        { before: 'By 8:00 PM, they', after: 'the test.', answer: 'will have completed', hint: 'Future Perfect: will have + participio' },
        { before: '', after: 'me a hand with this?', answer: 'Will you give', hint: 'Petición educada → Will you + verbo base' },
        { before: 'She', after: 'a presentation on Monday.', answer: 'is going to give', hint: 'Plan con She → is going to + verbo' },
        { before: 'The system', after: 'automatically.', answer: 'will update', hint: 'Predicción → will + verbo base' },
        { before: 'They', after: 'the class today.', answer: "aren't going to attend", hint: "Negativo con going to → aren't going to + verbo" },
        { before: 'We', after: 'ready when you call.', answer: 'will be', hint: 'will be + adjetivo' },
    ],
};

const VISIBLE_COUNT = 5;

function pickRandomFive(tenseKey) {
    const pool = [...SETS[tenseKey]];
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, VISIBLE_COUNT);
}

export default function ActivityFill() {
    const [tense, setTense]     = useState('present');
    const [round, setRound]     = useState(0);
    const [items, setItems]     = useState(() => pickRandomFive('present'));
    const [values, setValues]   = useState({});
    const [results, setResults] = useState({});

    const refreshBatch = useCallback((nextTense) => {
        setTense(nextTense);
        setItems(pickRandomFive(nextTense));
        setValues({});
        setResults({});
        setRound(r => r + 1);
    }, []);

    function check(i) {
        const val = (values[i] || '').trim().toLowerCase();
        const ans = items[i].answer.toLowerCase();
        setResults(r => ({ ...r, [i]: val === ans ? 'ok' : 'err' }));
    }

    return (
        <div>
            <div className="gr-act-header">
                <div>
                    <h3>Completa la frase</h3>
                    <p>Escribe la forma correcta del verbo (5 frases aleatorias por ronda)</p>
                </div>
                <div className="gr-act-tabs">
                    {['present', 'past', 'future'].map(t => (
                        <button
                            key={t}
                            className={`gat-btn ${tense === t ? 'active' : ''}`}
                            onClick={() => refreshBatch(t)}
                        >
                            {{ present: 'Presente', past: 'Pasado', future: 'Futuro' }[t]}
                        </button>
                    ))}
                    <button
                        className="btn-ghost"
                        style={{ fontSize: 12, padding: '6px 12px' }}
                        onClick={() => refreshBatch(tense)}
                    >
                        Cambiar frases ↻
                    </button>
                </div>
            </div>

            {items.map((item, i) => {
                const res = results[i];
                const inputColor = res === 'ok' ? 'var(--teal)' : res === 'err' ? 'var(--red)' : 'inherit';
                const borderColor = res === 'ok' ? 'var(--teal)' : res === 'err' ? 'var(--red)' : 'var(--muted2)';

                return (
                    <div className="act-box" key={`${tense}-${round}-${i}`}>
                        <h4>Frase {i + 1} de {items.length}</h4>
                        <div className="act-sentence">
                            {item.before && `${item.before} `}
                            <input
                                className="act-blank"
                                type="text"
                                placeholder="________"
                                autoComplete="off"
                                value={values[i] || ''}
                                style={{
                                    color: inputColor,
                                    borderBottomColor: borderColor,
                                }}
                                onChange={e => setValues(v => ({ ...v, [i]: e.target.value }))}
                                onKeyDown={e => e.key === 'Enter' && check(i)}
                            />
                            {item.after && ` ${item.after}`}
                        </div>
                        <div className="act-hint">💡 {item.hint}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                            <div className={`act-feedback ${res === 'ok' ? 'ok' : res === 'err' ? 'err' : ''}`} style={{ textAlign: 'left' }}>
                                {res === 'ok' ? '✅ ¡Perfecto!' : res === 'err' ? `❌ Era: ${item.answer}` : ''}
                            </div>
                            <button className="gat-btn active" style={{ fontSize: 12, padding: '8px 16px' }} onClick={() => check(i)}>
                                Verificar →
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}