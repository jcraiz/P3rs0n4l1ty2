/* ============================================================
   PERSONALITY FIELD GUIDE — VOLUME II
   Sentence-level vocabulary data.
   Each entry now carries a "phrase" — a full sentence the
   learner must say aloud in the Sentence Booth, instead of a
   single isolated word.
   ============================================================ */

const SPECIMENS = [
  {
    id: "outgoing",
    word: "Outgoing",
    ipa: "/ˈaʊt.ɡoʊ.ɪŋ/",
    part: "adjective",
    definition: "Friendly, sociable, and comfortable meeting new people.",
    example: "He's very {blank} and makes new friends wherever he goes.",
    phrase: "My cousin is very outgoing at parties.",
    tip: "Stress the first syllable: OUT-go-ing."
  },
  {
    id: "punctual",
    word: "Punctual",
    ipa: "/ˈpʌŋk.tʃu.əl/",
    part: "adjective",
    definition: "Always on time; never late.",
    example: "Our teacher is always {blank}; class starts at exactly nine o'clock.",
    phrase: "Our boss is always punctual for meetings.",
    tip: "Stress the first syllable: PUNC-tu-al."
  },
  {
    id: "whiney",
    word: "Whiney",
    ipa: "/ˈwaɪ.ni/",
    part: "adjective",
    definition: "Complaining in an annoying, childish way.",
    example: "Stop being so {blank} about the homework and just finish it.",
    phrase: "Stop being so whiney about the weather.",
    tip: "Rhymes with 'shiny': WHY-nee."
  },
  {
    id: "well-read",
    word: "Well-read",
    ipa: "/ˌwelˈred/",
    part: "adjective",
    definition: "Having read a lot of books; knowledgeable through reading.",
    example: "She's very {blank} and can discuss almost any novel you mention.",
    phrase: "She is extremely well-read for her age.",
    tip: "Pronounced like 'red' (past tense), not 'reed': well-RED."
  },
  {
    id: "rational",
    word: "Rational",
    ipa: "/ˈræʃ.ən.əl/",
    part: "adjective",
    definition: "Based on clear thinking and reason; sensible and logical.",
    example: "Try to stay {blank} when you make big decisions.",
    phrase: "Try to stay rational when you make big decisions.",
    tip: "Stress the first syllable: RA-tion-al."
  },
  {
    id: "bossy",
    word: "Bossy",
    ipa: "/ˈbɒs.i/",
    part: "adjective",
    definition: "Always telling other people what to do; too controlling.",
    example: "My older sister can be quite {blank} sometimes.",
    phrase: "My older sister can be quite bossy sometimes.",
    tip: "Two syllables: BOSS-ee. The double 's' is a hard /s/ sound."
  },
  {
    id: "romantic",
    word: "Romantic",
    ipa: "/roʊˈmæn.tɪk/",
    part: "adjective",
    definition: "Showing strong feelings of love, or connected to romance.",
    example: "He wrote her a very {blank} letter.",
    phrase: "He wrote her a very romantic letter.",
    tip: "Stress the second syllable: ro-MAN-tic."
  },
  {
    id: "addictive",
    word: "Addictive",
    ipa: "/əˈdɪk.tɪv/",
    part: "adjective",
    definition: "Describing someone who becomes dependent on habits or substances easily (an \"addictive personality\").",
    example: "Some people say he has an {blank} personality.",
    phrase: "Some people say he has an addictive personality.",
    tip: "Stress the second syllable: a-DIC-tive."
  },
  {
    id: "caring",
    word: "Caring",
    ipa: "/ˈker.ɪŋ/",
    part: "adjective",
    definition: "Feeling and showing concern for other people.",
    example: "Our neighbour is a very {blank} person.",
    phrase: "Our neighbor is a very caring person.",
    tip: "Two syllables: CARE-ing."
  },
  {
    id: "moody",
    word: "Moody",
    ipa: "/ˈmuː.di/",
    part: "adjective",
    definition: "Changing emotions often, and sometimes unfriendly or bad-tempered.",
    example: "He's been really {blank} since the exam results came out.",
    phrase: "He's been really moody since the exam results came out.",
    tip: "Long 'oo' sound: MOO-dee."
  },
  {
    id: "conceited",
    word: "Conceited",
    ipa: "/kənˈsiː.tɪd/",
    part: "adjective",
    definition: "Having too much pride in your own abilities or appearance.",
    example: "Winning the award made him a bit {blank}.",
    phrase: "Winning the award made him a bit conceited.",
    tip: "Stress the second syllable: con-CEIT-ed."
  },
  {
    id: "cruel",
    word: "Cruel",
    ipa: "/ˈkruː.əl/",
    part: "adjective",
    definition: "Willing to cause pain or suffering to others; not kind.",
    example: "It was {blank} of them to laugh at his mistake.",
    phrase: "It was cruel of them to laugh at his mistake.",
    tip: "Two syllables: CRU-el, not one syllable like 'cool'."
  },
  {
    id: "malicious",
    word: "Malicious",
    ipa: "/məˈlɪʃ.əs/",
    part: "adjective",
    definition: "Intending to cause harm; deliberately hurtful.",
    example: "The rumour was completely {blank} and untrue.",
    phrase: "The rumor was completely malicious and untrue.",
    tip: "Stress the second syllable: ma-LI-cious."
  }
];
