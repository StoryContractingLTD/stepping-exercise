// Stepping Exercise statements.
// Source: Insights "Jungian Preferences - Stepping Exercise" (c) The Insights Group Ltd, 2013-2014.
//
// Each round uses 10 statements: 5 for each preference, so nobody is pulled towards one end.
// The running order is fixed and mixed (never more than two in a row for one side),
// and each statement's "opposite" is kept apart so people answer honestly rather than by pattern.
//
// To change wording, edit the text between the quote marks.
// "a" = left / front, "b" = right / back. Keep the same number of "a" and "b" lines in a round.
// Unused statements from the original exercise are listed under "spare" if you want to swap one in.

const ROUNDS = {
  1: {
    title: "Introversion and Extraversion",
    a: { name: "Introversion", prompt: "Step to the left if you ...", step: "Step left", dir: -1 },
    b: { name: "Extraversion", prompt: "Step to the right if you ...", step: "Step right", dir: 1 },
    items: [
      ["a", "prefer to work in an environment with few distractions and little noise which allows you to concentrate on the task in hand"],
      ["b", "enjoy meeting new people, sharing ideas and engaging in conversation, even with strangers"],
      ["b", "find generating ideas in the company of others engaging and energising and will seek others to work with on most projects and tasks"],
      ["a", "often find yourself becoming frustrated when someone else makes the point you have already thought about but not articulated"],
      ["b", "after a team discussion, will continue to discuss the outcomes and actions with others for as long as the interest continues"],
      ["a", "need a lot of time to prepare yourself for large gatherings and events where you will be required to interact with large numbers of people"],
      ["a", "tend to hesitate before giving an immediate response to a question, preferring to say ‘I need time to think about it’ or ‘I need to look into it further’"],
      ["b", "prefer to work in an environment where there is a lot of activity, loving to be in the thick of things and at the centre of the action"],
      ["a", "after a meeting, social or otherwise, prefer to take some time to reflect and consider the outcome in private then may have more input to add to the discussion"],
      ["b", "in the excitement of the moment, interrupt others or finish their sentences, without necessarily realising this can be frustrating to them"]
    ],
    spare: [
      ["a", "in a group situation, find it challenging to put across your point of view and may even not speak at the risk of not saying it ‘just right’"],
      ["a", "like to work with your door closed at times and realise this could be perceived by your colleagues as less accessible"],
      ["a", "become upset when others complete your sentences or interrupt you while expressing views and opinions"],
      ["a", "hear your colleagues describe you as ‘a good listener’"],
      ["b", "get distracted and seek opportunities to ‘liven things up’ when discussions get too serious, detailed or dull"],
      ["b", "use meetings as a platform for your opinions to be heard and may become agitated when people have not listened to your point of view"],
      ["b", "like to keep your door open, hoping people will drop by on their way for a quick update or brainstorm, finding the distraction invigorating"],
      ["b", "hear your colleagues describe you as ‘talkative’"]
    ]
  },
  2: {
    title: "Thinking and Feeling",
    a: { name: "Thinking", prompt: "Step towards the front of the room if you ...", step: "Step forward", dir: -1 },
    b: { name: "Feeling", prompt: "Step towards the back of the room if you ...", step: "Step back", dir: 1 },
    items: [
      ["b", "when making important decisions, automatically think about how the decision will impact others"],
      ["a", "when involved in a discussion or argument, will prefer to rely on logic/truth and facts/data to support your position"],
      ["a", "are quite strong-minded and opinionated when you disagree with someone and you may tell them what you think even though it may be kinder to say nothing"],
      ["b", "perceive harmony as preferable to ‘being correct’, avoiding conflict (unless it goes against your values)"],
      ["b", "remember names and faces more easily than facts and figures"],
      ["a", "make important decisions objectively and have difficulty understanding why others find it necessary to mull over so much information"],
      ["b", "when involved in a discussion, seek to understand others first, then may express your perspective supported with stories, examples and options"],
      ["a", "believe that it is most important to get to the result and outcome necessary, knowing this means at times making unpopular choices"],
      ["a", "remember facts and figures more easily than names and faces"],
      ["b", "when you disagree with someone, think carefully about how to tell them in a sensitive way"]
    ],
    spare: [
      ["a", "are often sceptical, especially about new ideas or concepts until you have assimilated all the information available"],
      ["a", "can argue both sides of a topic whether you agree with it or not"],
      ["a", "keep going at a task or project that interests you despite social or relationship calls on your time"],
      ["a", "because of your desire to be objective, you give the impression of being uncaring although this is far from the truth"],
      ["b", "are often seen as considerate, always wanting to be in service to other people ensuring their needs are understood and considered"],
      ["b", "sacrifice your own comfort in order to accommodate others, even if you may be taken advantage of"],
      ["b", "find it difficult to communicate to others or confront situations where your personal needs and values are being neglected or ignored"],
      ["b", "immediately will take back something you have said which has offended anyone and will tend to replay the situation to yourself repeatedly"]
    ]
  }
};

// The running order for a round, as listed above.
function roundItems(r) {
  const R = ROUNDS[r];
  return R.items.map(([s, text]) => ({ side: R[s], text }));
}

// Furthest anyone can step from the middle (works itself out from the lists above).
const STEPS = Math.max(...[1, 2].map(r => {
  const n = s => ROUNDS[r].items.filter(i => i[0] === s).length;
  return Math.max(n("a"), n("b"));
}));

// A person's position in a round: minus = left / front, plus = right / back.
function positionOf(player, r) {
  const items = roundItems(r), ans = (player && player.a) || {};
  let pos = 0;
  items.forEach((it, i) => { if (ans[r + "_" + i] === 1) pos += it.side.dir; });
  return pos;
}
