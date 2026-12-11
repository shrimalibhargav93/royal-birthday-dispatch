// All screen definitions and wording live here, so the writing stays editable in one place.
//
// cta:    label of the main button, or null when there is no next screen.
// ownCta: true when the screen draws its own button inside its layout
//         (the App then skips the sticky bottom button for that screen).

export const screens = [
  { id: 'invitation', title: 'A Royal Invitation', cta: 'Accept the invitation', ownCta: true },
  { id: 'announcement', title: 'The Birthday Announcement', cta: 'Read the gossip' },
  { id: 'dossier', title: 'The Royal Gossip Gazette', cta: 'Claim your privileges' },
  { id: 'privileges', title: 'Royal Privileges', cta: 'On to the cake' },
  { id: 'celebration', title: 'The Birthday Celebration', cta: 'On to the final dispatch' },
  { id: 'closing', title: 'One Final Observation', cta: null },
]

// Screen 1: The Royal Invitation
export const invitation = {
  eyebrow: 'The Office of Birthday Affairs',
  teaser: 'An important little surprise awaits Her Ladyship.',
  envelopeLabel: 'For Her Ladyship', // printed on the front of the envelope
  salutation: 'Milady,', // written on the letter that slides out
  letterBody: 'A little birthday dispatch has arrived for Her Ladyship.', // the letter's opening line
  openingStatus: 'Opening the invitation', // announced to screen readers only
}

// Screen 2: The Birthday Announcement
// (the date reads on screen as a big "15" with "January" under it; screen readers get it as one sentence)
export const announcement = {
  intro: 'After careful consideration, the Office is pleased to confirm that',
  day: '15',
  month: 'January',
  statement: 'is officially Her Ladyship\u2019s birthday.',
  noteLines: ['The calendar has been checked twice.', 'The cake has been informed.'],
  aside: 'Naturally, people have been talking.',
}

// Screen 3: The Royal Gossip Gazette
// Each row/remark is: a bold opening word or phrase (lead) followed by the rest (text).
// Labels are written normally; the design turns them into capitals.
export const gazette = {
  issue: 'Issue No. 15',
  edition: 'Birthday Edition',
  titleTop: 'The Royal', // the heading reads "The Royal Gossip Gazette"
  titleMain: 'Gossip Gazette',
  publishedBy: 'Published by the Office of Birthday Affairs',
  priceLine: 'Price: Free \u00B7 Circulation: One',

  dossier: {
    label: 'Special Report',
    title: 'The Ladyship Dossier',
    intro: 'The Office has been taking notes for a while now. Here is what we know.',
    rows: [
      { label: 'Position', lead: 'In charge.', text: 'Nobody voted. Nobody objected.' },
      { label: 'Speciality', lead: 'Gossip.', text: 'The Office has tried to beat her to a story. It has never worked.' },
      { label: 'Soundtrack', lead: 'Always on.', text: 'Whether it\u2019s playing from a speaker or her phone.' },
      { label: 'Hobby', lead: 'Fun.', text: 'If a plan has none, she fixes the plan.' },
    ],
    // Two standing appointments, shown after the Hobby row under their own divider
    appointments: {
      label: 'Standing Appointments',
      items: [
        {
          who: 'Her Ladyship',
          role: 'Administrative Affairs',
          text: 'The teacher supplied the absent numbers; Her Ladyship entered them in the class register. On occasion, she took attendance herself.',
        },
        {
          who: 'The Chief Observer',
          role: 'Quality Control',
          text: 'Answer keys were entrusted to the Chief Observer, first to check for mistakes and then to grade classmates\u2019 answer sheets. The Office considers this a rather significant responsibility, and is still slightly surprised nobody objected.',
        },
      ],
    },
    factCheck: {
      label: 'From the Fact-Check Desk',
      quote: 'Her Ladyship can be the smartest person in the room, until someone asks her where a city is.',
      note: 'The Office has tried explaining it. More than once. We are still waiting for results.',
      stamp: 'Results pending',
    },
    evenings: {
      title: 'Evenings',
      text: 'Somewhere between a busy day and a fun evening, Her Ladyship makes time to visit Lord Krishna\u2019s temple. Some things simply deserve their own place in the day.',
    },
    pullQuote: {
      text: 'Some people have a way of making even an ordinary day more interesting.',
      by: 'A Rather Observant Reader',
    },
  },

  archive: {
    label: 'From the Archives',
    title: 'January 15',
    intro: 'Her Ladyship\u2019s date has quite a record.',
    events: [
      { year: '1559', text: 'Elizabeth I is crowned Queen of England. Her astrologer helped choose the date.' },
      { year: '1759', text: 'The British Museum opens its doors in London. It is the world\u2019s first national public museum.' },
      { year: '2001', text: 'Wikipedia goes live. By the end of the year it had over 20,000 articles, in 18 languages.' },
    ],
  },

  editorial: {
    label: 'Editorial',
    title: 'The Office\u2019s Editorial Remarks',
    intro: 'The Office has reviewed the evidence. Three observations stood out.',
    remarks: [
      'In 1559, a queen was crowned on a date chosen with help from her astrologer. The Office sees a pattern.',
      'Wikipedia has been answering questions since 2001. Her Ladyship\u2019s sources are faster, and the stories are better.',
      'Some readers have asked how the Office knows so many little things about Her Ladyship. Let\u2019s just say she is rather hard not to notice.',
    ],
  },

  // The Observer's Mark sits beside this signature. It is never explained on the site.
  signature: { by: 'Filed by:', name: 'A Certain Observer' },

  bridge: 'One more thing. Her Ladyship has some privileges waiting.',
}

// Screen 4: Royal Privileges
// Five claimable privileges (promise + terms), then the Royal Wish Pass.
// Terms are written in lower case; the design puts them after the "Terms:" label.
export const privileges = {
  intro: 'Every birthday comes with privileges. Her Ladyship has five. Claim them one by one.',

  claim: 'Claim', // label on each button before it is pressed
  stamp: 'Claimed', // what the button becomes afterwards
  termsPending: 'Terms apply.', // shown on a card until it is claimed
  termsLabel: 'Terms:',

  counter: { prefix: 'Claimed', of: 'of 5', allClaimed: 'All five claimed', allNote: 'The Office expected nothing less.' },

  items: [
    {
      id: 'gossip',
      title: 'Unlimited Gossip Access',
      promise: 'Every story, every rumour, and every \u201Cyou will not believe what happened.\u201D',
      terms: 'do not name sources.',
    },
    {
      id: 'music',
      title: 'Music on Demand',
      promise: 'Any song, any time. Her Ladyship picks, and everyone else enjoys it.',
      terms: 'others may request. Slowly.',
    },
    {
      id: 'fun',
      title: 'Official Fun Pass',
      promise: 'Approved for every fun plan, including the ones that were not planned.',
      terms: 'fun must be had.',
    },
    {
      id: 'geography',
      title: 'Geography Assistance',
      promise: 'Help finding any city, country or street, whenever it is needed.',
      terms: 'no sighing.',
    },
    {
      id: 'petitioner',
      title: 'The Royal Petitioner\u2019s Pass',
      promise: 'Good for one early exit, one late arrival and one \u201CI can explain.\u201D',
      terms: 'one particular teacher may disagree.',
    },
  ],

  transition: 'There appears to be one final privilege. This one is a little different.',

  wish: {
    label: 'The Royal Wish Pass',
    heading: 'A wish, whenever you like.',
    opening: 'This one is not from the Office. It is from me.',
    body: 'If there is something you would like, just ask me. It can be big or small, and it does not need a reason.',
    askHeading: 'You could ask for',
    asks: [
      'Something to wear or own.',
      'Something useful, or something you have wanted for a while.',
      'A meal, an outing, or a new experience.',
      'A thoughtful surprise.',
      'Company, a listening ear, a warm hug, or someone to stand by you.',
    ],
    how: 'Message me directly. Today, next month or next year, there is no rush. There is no form to fill in, and nothing is expected in return.',
    promise: 'I will do my best to make it happen.',
    validity: 'Valid whenever Her Ladyship likes.',
    signature: 'A Certain Observer',
  },
}

// Screen 5: The Birthday Celebration
// A lit cake, then (once she blows the candles out) the birthday message.
export const celebration = {
  intro: 'The cake has been informed. It is ready when you are.',
  prompt: 'Make a wish. This one stays with you.',
  blow: 'Blow out the candles',
  again: 'Light them again',
  relit: 'The candles are lit again.', // announced to screen readers only, after a replay

  heading: 'Happy Birthday, Milady.',
  // Four short paragraphs, shown one under the other
  body: [
    'I hope today spoils you a little: your favourite songs, far too much cake, plenty of laughter, and people making a fuss over you (as if you ever needed help with that).',
    'You have a way of bringing life into a room. You\u2019re wonderfully bold, occasionally unpredictable, and honestly, rather difficult not to adore.',
    'I hope this year brings you countless reasons to smile, new places to explore, spontaneous adventures, and people who make you feel as special as you are.',
    'And, selfishly, I hope I get to be part of a few more of those moments.',
  ],
  note: 'The Office has noted the wish, and will not ask what it was.',
}

// Screen 6: One Final Observation
// The last screen: an ivory letter that darkens into the night sky, then a quiet sign-off.
// There is no button. The stamp at the end is a decoration, not a control.
export const closing = {
  eyebrow: 'The Office of Birthday Affairs',
  label: 'A Personal Addendum',
  salutation: 'Milady,',
  official:
    'The Office has stayed completely professional throughout this assignment. Its Chief Observer, however, may have been a little too keen to make Her Ladyship smile.',
  offRecord: 'Off the record',

  p1: 'Between your effortless charm, your love of fun and the occasional chaos you bring along, you have caught someone\u2019s attention.',
  pivot: 'Yes, someone.',
  pivotNote: 'The Chief Observer, to be precise.',
  p2: 'It also doesn\u2019t help that you\u2019re pretty. I would genuinely like to get to know you better.',
  p3: 'More conversations, spontaneous outings, plenty of stories and, if I\u2019m lucky, a joke or two that are actually funny. I think that sounds like a rather good arrangement.',
  formal: 'Birthday formalities are no longer required.',

  night: 'The dispatch may be over, Milady.',
  nightLine: 'But I\u2019d quite like the conversations to continue.',
  soft: 'No pressure and no rush. You know where to find me.',
  signature: 'The Chief Observer',

  stampTop: 'End of Dispatch',
  stampBottom: 'Beginning of Correspondence',
}
