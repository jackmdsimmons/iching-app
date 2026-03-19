// All 64 hexagrams — King Wen sequence, Wilhelm/Baynes tradition
// binary: 6-char string, pos 0 = line 1 (bottom), '1'=yang '0'=yin

export const TRIGRAM_NAMES = {
  "111": [
    "☰",
    "Heaven",
    "Qian"
  ],
  "001": [
    "☳",
    "Thunder",
    "Zhen"
  ],
  "010": [
    "☵",
    "Water",
    "Kan"
  ],
  "011": [
    "☱",
    "Lake",
    "Dui"
  ],
  "100": [
    "☶",
    "Mountain",
    "Gen"
  ],
  "101": [
    "☲",
    "Fire",
    "Li"
  ],
  "110": [
    "☴",
    "Wind",
    "Xun"
  ],
  "000": [
    "☷",
    "Earth",
    "Kun"
  ]
};

export const HEXAGRAMS = [
  {
    "number": 1,
    "name": "Qian",
    "english": "The Creative",
    "binary": "111111",
    "judgment": "The Creative works sublime success, furthering through perseverance. The movement of Heaven is full of power. The superior man strengthens himself ceaselessly, acting in accordance with Heaven's ceaseless renewal.",
    "image": "The heaven moves with strength. Thus the superior one makes himself strong and untiring.",
    "lines": [
      "Hidden dragon. Do not act. The time is not yet ripe; the superior man does not yet take action.",
      "Dragon appearing in the field. It furthers one to see the great man. Gathering strength, ready to be seen.",
      "All day long the superior man is creatively active. At nightfall his mind is still beset with cares. No blame.",
      "Wavering flight over the depths. No blame. The moment of transition — one may advance or withdraw.",
      "Flying dragon in the heavens. It furthers one to see the great man. The great man has reached the summit.",
      "Arrogant dragon will have cause to repent. One who has risen to the pinnacle must guard against pride."
    ]
  },
  {
    "number": 2,
    "name": "Kun",
    "english": "The Receptive",
    "binary": "000000",
    "judgment": "The Receptive brings about sublime success through perseverance of a mare. Boundless and yielding, it sustains and nourishes all things. The way of the Receptive is to respond, not to initiate.",
    "image": "The earth's condition is receptive devotion. Thus the superior man carries the outer world.",
    "lines": [
      "When there is hoarfrost underfoot, solid ice is not far off. The first signs must be heeded.",
      "Straight, square, great. Without purpose, yet nothing remains unfurthered. The natural state of things.",
      "Hidden lines. One is able to remain persevering. If by chance you are in the service of a king, seek not works.",
      "A tied-up sack. No blame, no praise. Caution now prevents harm.",
      "A yellow lower garment brings supreme good fortune. Inner worth expressed with quiet dignity.",
      "Dragons fight in the meadow. Their blood is black and yellow. Extremes of yin and yang collide."
    ]
  },
  {
    "number": 3,
    "name": "Zhun",
    "english": "Difficulty at the Beginning",
    "binary": "100010",
    "judgment": "Difficulty at the Beginning works supreme success, furthering through perseverance. Nothing should be undertaken. It furthers one to appoint helpers. Clouds and thunder fill the air with difficulty; yet life pushes through.",
    "image": "Clouds and thunder: the image of Difficulty at the Beginning. Thus the superior man brings order out of confusion.",
    "lines": [
      "Hesitation and hindrance. It furthers one to remain persevering. It furthers one to appoint helpers.",
      "Difficulties pile up. Horse and wagon part. Not a robber but a wooer. The maiden is chaste; she does not pledge herself. Ten years — then she pledges herself.",
      "Whoever hunts deer without a forester loses his way in the forest. The superior man understands the signs and gives up.",
      "Horse and wagon part. Strive for union. Going brings good fortune. Everything acts to further.",
      "Difficulties in blessing. A little perseverance brings good fortune. Great perseverance brings misfortune.",
      "Horse and wagon part. Bloody tears flow. The difficulties are too great to overcome at this time."
    ]
  },
  {
    "number": 4,
    "name": "Meng",
    "english": "Youthful Folly",
    "binary": "010001",
    "judgment": "Youthful Folly has success. It is not I who seeks the young fool; the young fool seeks me. I make the first oracle. If he asks two or three times, it is importunity. If he importunes, I give him no information. Perseverance furthers.",
    "image": "A spring wells up at the foot of the mountain: Youthful Folly. The superior man fosters his character by thoroughness in all he does.",
    "lines": [
      "To make a fool develop, it furthers one to apply discipline. Remove the fetters. To go on in this way brings humiliation.",
      "To bear with fools in kindliness brings good fortune. To know how to take women brings good fortune.",
      "Take not a maiden who, when she sees a man of bronze, loses possession of herself. Nothing furthers.",
      "Entangled folly brings humiliation. The fool who clings to illusion cannot develop.",
      "Childlike folly brings good fortune. The innocent beginner is most open to teaching.",
      "In punishing folly, it does not further one to commit transgressions. The only helpful thing is to prevent transgressions."
    ]
  },
  {
    "number": 5,
    "name": "Xu",
    "english": "Waiting",
    "binary": "010111",
    "judgment": "Waiting. If you are sincere, you have light and success. Perseverance brings good fortune. It furthers one to cross the great water. The moment has not yet come; strength is preserved through patient waiting.",
    "image": "Clouds rise up to heaven: the image of Waiting. Thus the superior man eats and drinks, is joyous and of good cheer.",
    "lines": [
      "Waiting in the meadow. It furthers one to abide in what endures. No blame. The time is distant still.",
      "Waiting on the sand. There is some gossip. The end brings good fortune. Small difficulties arise; patience holds.",
      "Waiting in the mud. This brings about the arrival of the enemy. Carelessness invites danger.",
      "Waiting in blood. Get out of the pit. The situation is dangerous; retreat preserves life.",
      "Waiting at meat and drink. Perseverance brings good fortune. Nourishment amid waiting — the time approaches.",
      "One falls into the pit. Three uninvited guests arrive. Honor them and good fortune will come."
    ]
  },
  {
    "number": 6,
    "name": "Song",
    "english": "Conflict",
    "binary": "111010",
    "judgment": "Conflict. You are sincere and are being obstructed. A cautious halt halfway brings good fortune. Going through to the end brings misfortune. It furthers one to see the great man. It does not further one to cross the great water.",
    "image": "Heaven and water go their opposite ways: the image of Conflict. The superior man carefully considers the beginning in all undertakings.",
    "lines": [
      "If one does not perpetuate the affair, there is a little gossip. In the end, good fortune comes.",
      "One cannot engage in conflict. One returns home and gives way. The people of his town — three hundred households — remain free of guilt.",
      "To nourish oneself on ancient virtue induces perseverance. Danger in the end. Good fortune.",
      "One cannot engage in conflict. One turns back and submits to fate. Change one's attitude and find peace.",
      "To contend before him brings supreme good fortune. The right judge resolves the conflict.",
      "Even if by chance a leather belt is bestowed on one, by the end of a morning it will have been snatched away three times."
    ]
  },
  {
    "number": 7,
    "name": "Shi",
    "english": "The Army",
    "binary": "000010",
    "judgment": "The Army. The army needs perseverance and a strong man. Good fortune without blame. The masses must be led by a just cause and a wise general.",
    "image": "In the middle of the earth is water: the image of The Army. The superior man increases his masses by generosity toward the people.",
    "lines": [
      "An army must set forth in proper order. If the order is not good, misfortune threatens.",
      "In the midst of the army. Good fortune. No blame. The king bestows a triple decoration.",
      "Perchance the army carries corpses in the wagon. Misfortune. Incompetent leadership brings disaster.",
      "The army retreats. No blame. Tactical retreat preserves strength.",
      "There is game in the field. It furthers one to catch it. Without blame, let the eldest lead the army.",
      "The great prince issues commands. He founds states and vests families with fiefs. Inferior men should not be employed."
    ]
  },
  {
    "number": 8,
    "name": "Bi",
    "english": "Holding Together",
    "binary": "010000",
    "judgment": "Holding Together brings good fortune. Inquire of the oracle once again whether you possess sublimity, constancy and perseverance; then there is no blame. Those who are uncertain gradually join. Whoever comes too late meets with misfortune.",
    "image": "On the earth is water: the image of Holding Together. Thus the kings of antiquity bestowed the different states as fiefs and cultivated friendly relations with the feudal lords.",
    "lines": [
      "Hold to him in truth and loyalty; this is without blame. Truth, like a full earthen bowl: thus in the end good fortune comes.",
      "Hold to him inwardly. Perseverance brings good fortune. Inner alignment brings the outer together.",
      "You hold together with the wrong people. Misfortune. One who associates with those of inferior character suffers.",
      "Hold to him outwardly also. Perseverance brings good fortune. Right alliances maintained consistently.",
      "Manifestation of holding together. In the hunt the king uses beaters on three sides only. He forgoes game that runs off. The citizens need no warning. Good fortune.",
      "He finds no head for holding together. Misfortune. The leader who comes too late loses the moment."
    ]
  },
  {
    "number": 9,
    "name": "Xiao Xu",
    "english": "The Taming Power of the Small",
    "binary": "110111",
    "judgment": "The Taming Power of the Small has success. Dense clouds, no rain from our western region. Small forces restrain and accumulate; the great moment is not yet come.",
    "image": "The wind drives across heaven: the image of the Taming Power of the Small. Thus the superior man refines the outward aspect of his nature.",
    "lines": [
      "Return to the way. How could there be blame in this? Good fortune. Self-correction leads back to the path.",
      "He allows himself to be drawn into returning. Good fortune. Following wise counsel is auspicious.",
      "The spokes burst out of the wagon wheels. Man and wife roll their eyes. Small power cannot restrain great force.",
      "If you are sincere, blood vanishes and fear gives way. No blame. Sincerity dissolves tension.",
      "If you are sincere and loyally attached, you are rich in your neighbor. Success through shared resources.",
      "The rain comes; there is rest. This is due to the lasting effect of character. Perseverance brings the woman into danger. The moon is nearly full. If the superior man persists, misfortune comes."
    ]
  },
  {
    "number": 10,
    "name": "Lu",
    "english": "Treading",
    "binary": "111011",
    "judgment": "Treading upon the tail of the tiger. It does not bite the man. Success. Careful conduct in the face of danger — proceeding with awareness and respect brings one through.",
    "image": "Heaven above, the lake below: the image of Treading. Thus the superior man discriminates between high and low and thereby fortifies the thinking of the people.",
    "lines": [
      "Simple conduct. Progress without blame. The unassuming person moves forward quietly.",
      "Treading a smooth, level course. The perseverance of a dark man brings good fortune.",
      "A one-eyed man is able to see, a lame man is able to tread. He treads on the tail of the tiger. The tiger bites the man. Misfortune. Overconfidence in one's limited abilities invites disaster.",
      "He treads on the tail of the tiger. Caution and awareness. Good fortune in the end.",
      "Resolute conduct. Perseverance with awareness of danger.",
      "Look to your conduct and weigh the favorable signs. When everything is fulfilled, supreme good fortune comes."
    ]
  },
  {
    "number": 11,
    "name": "Tai",
    "english": "Peace",
    "binary": "000111",
    "judgment": "Peace. The small departs, the great approaches. Good fortune and success. Heaven and earth unite; all things blossom and flourish in a time of great harmony.",
    "image": "Heaven and earth unite: the image of Peace. The ruler divides and completes the course of heaven and earth, and assists the natural transformations of heaven and earth.",
    "lines": [
      "When ribbon grass is pulled up, the sod comes with it. Each according to his kind. Undertakings bring good fortune.",
      "Bearing with the uncultured in gentleness, fording the river with resolution, not neglecting what is distant, not regarding one's companions — thus one may manage to walk in the middle.",
      "No plain not followed by a slope. No going not followed by a return. If one is firm in danger, no blame. Do not complain about this truth; enjoy the good fortune you still possess.",
      "He flutters down, not boasting of his wealth, together with his neighbor, guileless and sincere.",
      "The sovereign I gives his daughter in marriage. This brings blessing and supreme good fortune.",
      "The wall falls back into the moat. Use no army now. Make your commands known within your own town. Perseverance brings humiliation. The time of peace is ending."
    ]
  },
  {
    "number": 12,
    "name": "Pi",
    "english": "Standstill",
    "binary": "111000",
    "judgment": "Standstill. Evil people do not further the perseverance of the superior man. The great departs; the small approaches. Heaven and earth do not unite; all things lose their cohesion.",
    "image": "Heaven and earth do not unite: the image of Standstill. The superior man falls back upon his inner worth to escape the difficulties.",
    "lines": [
      "When ribbon grass is pulled up, the sod comes with it. Each according to his kind. Perseverance brings good fortune and success.",
      "They bear and endure. This means good fortune for inferior men. The great man who is in a standstill accepts it. Success.",
      "They bear shame. The inferior man bears shame but endures.",
      "He who acts at the command of the highest remains without blame. Those of like mind partake of the blessing.",
      "Standstill is giving way. Good fortune for the great man. The standstill is turning toward peace.",
      "The standstill comes to an end. First standstill, then good fortune. Thus it ends and thus it begins again."
    ]
  },
  {
    "number": 13,
    "name": "Tong Ren",
    "english": "Fellowship with Men",
    "binary": "101111",
    "judgment": "Fellowship with Men in the open. Success. It furthers one to cross the great water. The perseverance of the superior man furthers. True fellowship requires openness, not partisanship.",
    "image": "Heaven together with fire: the image of Fellowship with Men. The superior man organizes the clans and makes distinctions between things.",
    "lines": [
      "Fellowship with men at the gate. No blame. Open fellowship from the beginning.",
      "Fellowship with men in the clan. Humiliation. Narrow partisanship brings shame.",
      "He hides weapons in the thicket; he climbs the high hill in front of it. For three years he does not rise up. Suspicion and hidden enmity.",
      "He climbs up on his wall; he cannot attack. Good fortune. Restraint overcomes aggression.",
      "Men bound in fellowship first weep and lament, but afterward they laugh. After great struggles, great reunion.",
      "Fellowship with men in the meadow. No remorse. Open fellowship at the end — peaceful but without great intensity."
    ]
  },
  {
    "number": 14,
    "name": "Da You",
    "english": "Possession in Great Measure",
    "binary": "101111",
    "judgment": "Possession in Great Measure. Supreme success. Fire blazes in the sky; all things come into the light and are seen. Great power in the right hands.",
    "image": "Fire in heaven above: the image of Possession in Great Measure. The superior man curbs evil and furthers good, and thereby obeys the benevolent will of heaven.",
    "lines": [
      "No relationship with what is harmful; there is no blame in this. If you remain conscious of difficulty, you remain without blame.",
      "A big wagon for loading. One may undertake something. No blame. Great capacity for bearing the weight of things.",
      "A prince offers it to the Son of Heaven. A petty man cannot do this. The inferior cannot serve the highest.",
      "He makes a difference between himself and his neighbor. No blame. Careful discernment is not arrogance.",
      "He whose truth is accessible, yet dignified, has good fortune. Those who are sincere prosper.",
      "From heaven comes the blessing. Good fortune. Nothing that does not further. Heaven blesses sincerity and virtue."
    ]
  },
  {
    "number": 15,
    "name": "Qian",
    "english": "Modesty",
    "binary": "000100",
    "judgment": "Modesty creates success. The superior man carries things through. The mountain stands within the earth — great power hidden within, not displayed. True modesty brings everything to completion.",
    "image": "Within the earth, a mountain: the image of Modesty. The superior man reduces that which is too much and augments that which is too little.",
    "lines": [
      "A superior man modest about his modesty may cross the great water. Good fortune. Modesty expressed in action.",
      "Modesty that comes to expression. Perseverance brings good fortune. Inner modesty manifests naturally.",
      "A superior man of merit, modest to the core. Good fortune. Accomplishment without pride.",
      "Nothing that would not further modesty in movement. Others follow and give support.",
      "If one is not rich, one may use one's neighbors. It is advantageous to attack with force. Nothing that would not further.",
      "Modesty that comes to expression. It is favorable to set armies marching to chastise one's own city and one's country."
    ]
  },
  {
    "number": 16,
    "name": "Yu",
    "english": "Enthusiasm",
    "binary": "001000",
    "judgment": "Enthusiasm. It furthers one to install helpers and to set armies marching. Thunder rises from the earth; enthusiasm moves the masses. Proper preparation and leadership create great movement.",
    "image": "Thunder comes resounding out of the earth: the image of Enthusiasm. The ancient kings made music in order to honor merit.",
    "lines": [
      "Enthusiasm that expresses itself brings misfortune. Self-important boasting invites disaster.",
      "Firm as a rock. Not a whole day. Perseverance brings good fortune. Clarity sees the signs early.",
      "Enthusiasm that looks upward creates remorse. Hesitation also creates remorse. One must find the right moment.",
      "The source of enthusiasm. He achieves great things. Doubt not. You gather friends around you as a hair clasp gathers the hair.",
      "Persistently ill, and still does not die. Chronic difficulty — yet life endures. Patience.",
      "Deluded enthusiasm. But if after completion one changes, there is no blame. Self-correction redeems the mistake."
    ]
  },
  {
    "number": 17,
    "name": "Sui",
    "english": "Following",
    "binary": "011001",
    "judgment": "Following has supreme success. Perseverance furthers. No blame. Thunder stirs within the lake — the sage withdraws at nightfall and rests. Following the right lead in the right time.",
    "image": "Thunder in the middle of the lake: the image of Following. The superior man at nightfall goes indoors for rest and recuperation.",
    "lines": [
      "The standard is changing. Perseverance brings good fortune. Going out of doors in company produces results.",
      "If one clings to the little boy, one loses the strong man. Following the lesser, one loses the greater.",
      "If one clings to the strong man, one loses the little boy. Following leads one to what one seeks. It is favorable to remain persevering.",
      "Following creates success. Perseverance brings misfortune. To go one's way with sincerity brings clarity. How could there be blame in this?",
      "Sincere in the good. Good fortune. Genuine alignment with what is truly good.",
      "He meets with firm allegiance and is still further bound. The king introduces him to the Western Mountain."
    ]
  },
  {
    "number": 18,
    "name": "Gu",
    "english": "Work on What Has Been Spoiled",
    "binary": "100110",
    "judgment": "Work on what has been spoiled has supreme success. It furthers one to cross the great water. Before the starting point, three days. After the starting point, three days. The decay must be addressed at its root.",
    "image": "The wind blows low on the mountain: the image of Decay. The superior man stirs up the people and strengthens their spirit.",
    "lines": [
      "Setting right what has been spoiled by the father. If there is a son, no blame rests upon the departed father. Danger. In the end, good fortune.",
      "Setting right what has been spoiled by the mother. One must not be too persevering.",
      "Setting right what has been spoiled by the father. There will be a little remorse. No great blame.",
      "Tolerating what has been spoiled by the father. In continuing one sees humiliation.",
      "Setting right what has been spoiled by the father. One meets with praise. Reform brings recognition.",
      "He does not serve kings and princes, sets himself higher goals. Service to higher principles beyond worldly affairs."
    ]
  },
  {
    "number": 19,
    "name": "Lin",
    "english": "Approach",
    "binary": "000011",
    "judgment": "Approach has supreme success. Perseverance furthers. When the eighth month comes, there will be misfortune. The time of growth and approach is precious — use it well.",
    "image": "The earth above the lake: the image of Approach. The superior man is inexhaustible in his will to teach, and without limit in his tolerance and protection of the people.",
    "lines": [
      "Joint approach. Perseverance brings good fortune. The beginning of union is auspicious.",
      "Joint approach. Good fortune. Everything furthers. Together they move forward with good fortune.",
      "Comfortable approach. Nothing that would further. If one is induced to grieve over it, one becomes free of blame.",
      "Complete approach. No blame. Sincere and full engagement.",
      "Wise approach. This is right for a great prince. Good fortune. The wise leader knows when and how to engage.",
      "Great-hearted approach. Good fortune. No blame. The highest kind of approach: generous and complete."
    ]
  },
  {
    "number": 20,
    "name": "Guan",
    "english": "Contemplation",
    "binary": "110000",
    "judgment": "Contemplation. The ablution has been made, but not yet the offering. Full of trust they look up to him. The wind blows over the earth, touching all things. The sage surveys widely and deeply.",
    "image": "The wind blows over the earth: the image of Contemplation. The ancient kings visited the regions of the world, contemplated the people, and gave them instruction.",
    "lines": [
      "Boylike contemplation. For an inferior man, no blame. For a superior man, humiliation. The childish view is insufficient.",
      "Contemplation through the crack of the door. Furthering for the perseverance of a woman. Limited vision is appropriate only in a limited role.",
      "Contemplation of my life decides the choice between advance and retreat. Honest self-examination.",
      "Contemplation of the light of the kingdom. It furthers one to exert influence as the guest of a king. Seeing from the highest vantage point.",
      "Contemplation of my life. The superior man is without blame. Deep self-examination reveals no fault.",
      "Contemplation of his life. The superior man is without blame. The sage transcends self and contemplates the universal."
    ]
  },
  {
    "number": 21,
    "name": "Shi He",
    "english": "Biting Through",
    "binary": "101001",
    "judgment": "Biting Through has success. It is favorable to let justice be administered. Thunder and lightning together — the obstacle must be decisively removed. Justice clears the way.",
    "image": "Thunder and lightning: the image of Biting Through. The kings of former times made firm the laws through clearly defined penalties.",
    "lines": [
      "His feet are fastened in the stocks, so that his toes disappear. No blame. A light punishment corrects minor transgression.",
      "Bites through tender meat, so that his nose disappears. No blame. The punishment fits the offense.",
      "Bites on old dried meat and strikes on something poisonous. Slight humiliation. No blame. A difficult case, but persistence prevails.",
      "Bites on dried gristly meat. Receives metal arrows. It furthers one to be mindful of difficulties and to be persevering. Good fortune. Hard work yields good results.",
      "Bites on dried lean meat. Receives yellow gold. Perseveringly aware of danger. No blame. The right approach resolves the difficult case.",
      "His neck is fastened in the wooden cangue, so that his ears disappear. Misfortune. The incorrigible will not be corrected."
    ]
  },
  {
    "number": 22,
    "name": "Bi",
    "english": "Grace",
    "binary": "100101",
    "judgment": "Grace has success. In small matters, it is favorable to undertake something. Fire at the foot of the mountain — beauty lights the way, but cannot replace substance.",
    "image": "Fire at the foot of the mountain: the image of Grace. The superior man proceeds in clearing up current affairs, but dare not decide controversial questions in this way.",
    "lines": [
      "He lends grace to his toes, leaves the carriage, and walks. Simplicity and authenticity over display.",
      "Lends grace to the beard on his chin. Only what belongs to the whole can be beautiful.",
      "Graceful and moist. Constant perseverance brings good fortune. Adornment that sustains — not mere ornament.",
      "Grace or simplicity? A white horse comes as if on wings. He is not a robber, he will woo at the right time.",
      "Grace in hills and gardens. The roll of silk is meager and small. Humiliation, but in the end good fortune. Simple sincerity outweighs rich display.",
      "Simple grace. No blame. True beauty needs no ornament."
    ]
  },
  {
    "number": 23,
    "name": "Bo",
    "english": "Splitting Apart",
    "binary": "100000",
    "judgment": "Splitting Apart. It does not further one to go anywhere. The mountain rests on the earth — what was high has been eroded away. The inferior has prevailed. Wait and endure.",
    "image": "The mountain rests on the earth: the image of Splitting Apart. Those above can ensure their position only by giving generously to those below.",
    "lines": [
      "The leg of the bed is split. Those who persevere are destroyed. Misfortune. The foundation is undermined.",
      "The bed is split at the edge. Those who persevere are destroyed. Misfortune. The erosion continues.",
      "He splits with them. No blame. Separating from what is corrupt — no blame.",
      "The bed is split up to the skin. Misfortune. The erosion reaches the person.",
      "A shoal of fishes. Favor comes through the court ladies. Everything acts to further. Inner goodness survives the time of splitting.",
      "There is a large fruit still uneaten. The superior man receives a carriage. The house of the inferior man is split apart. The seed survives for renewal."
    ]
  },
  {
    "number": 24,
    "name": "Fu",
    "english": "Return",
    "binary": "000001",
    "judgment": "Return. Success. Going out and coming in without error. Friends come without blame. To and fro goes the way. On the seventh day comes return. It furthers one to have somewhere to go. The turning point — light returns.",
    "image": "Thunder within the earth: the image of the Turning Point. The kings of antiquity closed the passes at the time of solstice. Merchants and strangers did not travel. The ruler did not journey through the provinces.",
    "lines": [
      "Return from a short distance. No need for remorse. Great good fortune. Turning back before going too far.",
      "Quiet return. Good fortune. Returning through the example of others, through goodness.",
      "Repeated return. Danger. No blame. The difficulty of maintaining the return.",
      "Walking in the midst of others, one returns alone. The one who returns to the right way, though walking among those who do not.",
      "Noblehearted return. No remorse. A wholehearted and reflective turning back.",
      "Missing the return. Misfortune. Disaster from within and without. If armies are set marching in this way, one will in the end suffer a great defeat."
    ]
  },
  {
    "number": 25,
    "name": "Wu Wang",
    "english": "Innocence",
    "binary": "111001",
    "judgment": "Innocence. Supreme success. Perseverance furthers. If someone is not as he should be, he has misfortune, and it does not further him to undertake anything. Act from the pure heart without expectation of result.",
    "image": "Under heaven thunder rolls: all things attain the natural state of innocence. The kings of old fostered and nourished all beings.",
    "lines": [
      "Innocent behavior brings good fortune. Acting from the pure heart, one moves in accordance with heaven.",
      "If one does not count on the harvest while plowing, nor on the use of the ground while clearing it — it furthers one to undertake something.",
      "Undeserved misfortune. The cow that was tethered by someone is the wanderer's gain and the citizen's loss.",
      "He who can be persevering remains without blame. Holding to innocence through the unexpected.",
      "Use no medicine in an illness incurred through no fault of your own. It will pass of itself.",
      "Innocent action brings misfortune. Nothing furthers. When one acts without understanding the time, even innocence cannot save."
    ]
  },
  {
    "number": 26,
    "name": "Da Xu",
    "english": "The Taming Power of the Great",
    "binary": "111100",
    "judgment": "The Taming Power of the Great. Perseverance furthers. Not eating at home brings good fortune. It furthers one to cross the great water. Great force is restrained and stored — accumulated strength.",
    "image": "Heaven within the mountain: the image of the Taming Power of the Great. The superior man acquaints himself with many sayings of antiquity and many deeds of the past, in order to strengthen his character.",
    "lines": [
      "Danger is at hand. It furthers one to desist. Restraint now prevents harm.",
      "The axletrees are taken from the wagon. Preparation and restraint build toward the right moment.",
      "A good horse that follows others. Awareness of danger, with perseverance, furthers. Daily practice of chariot driving and armed defense. It furthers one to have somewhere to go.",
      "The headboard of a young bull. Great good fortune. Restraint applied before force fully develops.",
      "The tusk of a gelded boar. Good fortune. Timely taming removes the danger.",
      "One attains the way of heaven. Success. The restraint has been complete — now the way opens."
    ]
  },
  {
    "number": 27,
    "name": "Yi",
    "english": "Nourishment",
    "binary": "100001",
    "judgment": "Nourishment. Perseverance brings good fortune. Pay heed to the providing of nourishment and to what a man seeks to fill his own mouth with. The mountain below, thunder above — stillness at the foundation, movement at the peak.",
    "image": "At the foot of the mountain, thunder: the image of Providing Nourishment. The superior man is careful of his words and temperate in eating and drinking.",
    "lines": [
      "You let your magic tortoise go, and look at me with the corners of your mouth drooping. Misfortune. Seeking nourishment from others out of envy.",
      "Turning to the summit for nourishment, deviating from the path to seek nourishment from the hill. Continuing to do this brings misfortune.",
      "Turning away from nourishment. Perseverance brings misfortune. Do not act thus for ten years. Nothing serves to further.",
      "Turning to the summit for provision of nourishment. Good fortune. Spying about with sharp eyes like a tiger with insatiable craving. No blame.",
      "Turning away from the path. To remain persevering brings good fortune. One should not cross the great water. The task of nourishing others requires full attention.",
      "The source of nourishment. Awareness of danger brings good fortune. It furthers one to cross the great water."
    ]
  },
  {
    "number": 28,
    "name": "Da Guo",
    "english": "Preponderance of the Great",
    "binary": "011110",
    "judgment": "Preponderance of the Great. The ridgepole sags to the breaking point. It furthers one to have somewhere to go. Success. The lake rises over the trees — extraordinary measures are needed in extraordinary times.",
    "image": "The lake rises above the trees: the image of Preponderance of the Great. The superior man, when he stands alone, is unconcerned. If he has to renounce the world, he is undaunted.",
    "lines": [
      "To spread white rushes underneath. No blame. Extraordinary care in extraordinary times.",
      "A dry poplar sprouts at the root. An older man takes a young wife. Everything furthers. New life from old sources.",
      "The ridgepole sags to the breaking point. Misfortune. The burden is too great — collapse threatened.",
      "The ridgepole is braced. Good fortune. Abasement brings humiliation. Strengthening the structure prevents catastrophe.",
      "A withered poplar puts forth flowers. An older woman takes a husband. No blame. No praise. Temporary bloom — no lasting fruit.",
      "One must go through the water. It goes over one's head. Misfortune. No blame. The extremity is reached; the cause remains noble."
    ]
  },
  {
    "number": 29,
    "name": "Kan",
    "english": "The Abysmal",
    "binary": "010010",
    "judgment": "The Abysmal repeated. If you are sincere, you have success in your heart, and whatever you do succeeds. Water flows on, filling every hollow, fearlessly plunging from height to height — it reaches its goal.",
    "image": "Water flows on uninterruptedly and reaches its goal: the image of the Abysmal. The superior man walks in lasting virtue and carries on the business of teaching.",
    "lines": [
      "The Abysmal repeated. In the abyss one falls into a pit. Misfortune. Repetition of danger deepens the trap.",
      "The abyss is dangerous. One should strive to attain small things only. The danger is real — proceed cautiously.",
      "Forward and backward, abyss on abyss. In danger like this, pause and wait, otherwise you will fall into the pit. Do not act in this way.",
      "A jug of wine, a bowl of rice with it; earthen vessels simply handed in through the window. There is certainly no blame in this.",
      "The abyss is not filled to overflowing, it is filled only to the rim. No blame. Containment and steadiness.",
      "Bound with cords and ropes, shut in between thorn-hedged prison walls: for three years one does not find the way. Misfortune."
    ]
  },
  {
    "number": 30,
    "name": "Li",
    "english": "The Clinging",
    "binary": "101101",
    "judgment": "The Clinging. Perseverance furthers. It brings success. Care of the cow brings good fortune. Fire clings to wood — consciousness depends on its object. Clarity maintained through devotion.",
    "image": "That which is bright rises twice: the image of Fire. The great man, by perpetuating this brightness, illumines the four quarters of the world.",
    "lines": [
      "The footprints run crisscross. If one is seriously intent, no blame. Careful deliberation at the outset.",
      "Yellow light. Supreme good fortune. The center of clarity and balance — all is well.",
      "In the light of the setting sun, men either beat the pot and sing or loudly bewail the approach of old age. Misfortune. Clinging to what must pass.",
      "Its coming is sudden; it flames up, dies down, is thrown away. The blazing flame that burns out quickly.",
      "Tears in floods, sighing and lamenting. Good fortune. The sorrow that comes from genuine insight.",
      "The king uses him to march forth and chastise. Then it is best to kill the leaders and take captive the followers. No blame."
    ]
  },
  {
    "number": 31,
    "name": "Xian",
    "english": "Influence",
    "binary": "011100",
    "judgment": "Influence. Success. Perseverance furthers. To take a maiden to wife brings good fortune. The lake rests on the mountain — the superior influences without force, simply by being open and receptive.",
    "image": "A lake on the mountain: the image of Influence. The superior man encourages people to approach him by his readiness to receive them.",
    "lines": [
      "The influence shows itself in the big toe. The first stirring — still distant from its object.",
      "The influence shows itself in the calves of the legs. Misfortune. Tarrying brings good fortune.",
      "The influence shows itself in the thighs. Holds to that which follows it. To continue is humiliating. Being led rather than leading.",
      "Perseverance brings good fortune. Remorse disappears. If a man is agitated in mind and his thoughts go hither and thither, only those friends on whom he fixes his conscious thoughts will follow.",
      "The influence shows itself in the back of the neck. No remorse. Influence through steadiness and integrity.",
      "The influence shows itself in the jaws, cheeks, and tongue. Mere talk without depth — words without heart."
    ]
  },
  {
    "number": 32,
    "name": "Heng",
    "english": "Duration",
    "binary": "001110",
    "judgment": "Duration. Success without blame. Perseverance furthers. It furthers one to have somewhere to go. Thunder and wind together — each strengthens the other. Duration is the movement that endures.",
    "image": "Thunder and wind: the image of Duration. The superior man stands firm and does not change his direction.",
    "lines": [
      "Seeking duration too hastily brings misfortune persistently. Nothing that would further.",
      "Remorse disappears. The middle way, held firmly, sustains.",
      "He who does not give duration to his character meets with disgrace. Persistent humiliation.",
      "No game in the field. Looking for duration in the wrong place.",
      "Giving duration to one's character through perseverance. This is good fortune for a woman, misfortune for a man. The woman follows the man's way; the man must determine his own way.",
      "Restlessness as an enduring condition brings misfortune. Agitation cannot sustain."
    ]
  },
  {
    "number": 33,
    "name": "Dun",
    "english": "Retreat",
    "binary": "111100",
    "judgment": "Retreat has success. In what is small, perseverance furthers. Heaven above, mountain below — the forces of darkness are advancing. The wise withdraw with dignity to preserve strength.",
    "image": "Mountain under heaven: the image of Retreat. The superior man keeps at a distance from inferior men, not wrathfully but with reserve.",
    "lines": [
      "At the tail in retreat. This is dangerous. One must not wish to undertake anything.",
      "He holds him fast with yellow oxhide. No one can tear him loose. Firm allegiance enables the retreat.",
      "A halted retreat is nerve-wracking and dangerous. To retain people as men and maidservants brings good fortune.",
      "Voluntary retreat brings good fortune to the superior man and downfall to the inferior man.",
      "Friendly retreat. Perseverance brings good fortune. The graceful retreat, maintaining goodwill.",
      "Cheerful retreat. Everything serves to further. The retreat is complete, with joy — freedom."
    ]
  },
  {
    "number": 34,
    "name": "Da Zhuang",
    "english": "The Power of the Great",
    "binary": "001111",
    "judgment": "The Power of the Great. Perseverance furthers. Thunder in heaven — great power in motion. But power must be directed by righteousness, or it turns against itself.",
    "image": "Thunder in heaven above: the image of the Power of the Great. The superior man does not tread upon paths that do not accord with established order.",
    "lines": [
      "Power in the toes. Continuing brings misfortune. This is certainly true. Power asserted without wisdom.",
      "Perseverance brings good fortune. The centered position holds the power in balance.",
      "The inferior man works through power. The superior man does not act thus. To continue is dangerous. A goat butts against a hedge and gets its horns entangled.",
      "Perseverance brings good fortune. Remorse disappears. The hedge opens; there is no entanglement. Power goes forward with the big wagon's wheel.",
      "Loses the goat with ease. No remorse. Power not forced — obstacles dissolve naturally.",
      "A goat butts against a hedge. It cannot go backward, it cannot go forward. Nothing serves to further. If one notes the difficulty, this brings good fortune."
    ]
  },
  {
    "number": 35,
    "name": "Jin",
    "english": "Progress",
    "binary": "101000",
    "judgment": "Progress. The powerful prince is honored with horses in large numbers. In a single day he is granted audience three times. Fire rises over the earth — progress and advance, recognition and reward.",
    "image": "The sun rises over the earth: the image of Progress. The superior man himself brightens his bright virtue.",
    "lines": [
      "Progressing, but turned back. Perseverance brings good fortune. If there is no trust, let him remain calm. No mistake.",
      "Progressing, but in sorrow. Perseverance brings good fortune. Then one obtains great happiness from one's ancestress.",
      "All are in accord. Remorse disappears. Progress with the support of all.",
      "Progress like a hamster. Perseverance brings danger. Hoarding progress — a small advance used for small ends.",
      "Remorse disappears. Take not gain and loss to heart. Undertakings bring good fortune. Everything serves to further.",
      "Making progress with the horns is permissible only for the purpose of punishing one's own city. To be conscious of danger brings good fortune. No blame."
    ]
  },
  {
    "number": 36,
    "name": "Ming Yi",
    "english": "Darkening of the Light",
    "binary": "000101",
    "judgment": "Darkening of the Light. In adversity, it furthers one to be persevering. The light is wounded — the superior man conceals his brightness among the masses while still shining inwardly.",
    "image": "The light has sunk into the earth: the image of Darkening of the Light. The superior man lives with the great mass of men. He veils his light, yet still shines.",
    "lines": [
      "Darkening of the light during flight. He lowers his wings. The superior man does not eat for three days on his wanderings. But he has somewhere to go. The host has occasion to gossip about him.",
      "Darkening of the light injures him in the left thigh. He gives aid with the strength of a horse. Good fortune.",
      "Darkening of the light during the hunt in the south. Their great leader is captured. One must not expect perseverance too soon.",
      "He penetrates the left side of the belly. One gets at the very heart of the darkening of the light and leaves gate and courtyard.",
      "Darkening of the light as with Prince Chi. Perseverance furthers. The wise one within the darkness — preserving the inner light.",
      "Not light but darkness. First he climbed up to heaven, then he plunged into the depths of the earth. What has been gained by darkness is now lost."
    ]
  },
  {
    "number": 37,
    "name": "Jia Ren",
    "english": "The Family",
    "binary": "110101",
    "judgment": "The Family. The perseverance of the woman furthers. Wind comes forth from fire — the family is the basis of all society. Proper order within the home creates order in the world.",
    "image": "Wind comes forth from fire: the image of the Family. The superior man has substance in his words and duration in his way of life.",
    "lines": [
      "Firm seclusion within the family. Remorse disappears. The family must be properly ordered from the beginning.",
      "She should not follow her whims. She must attend within to the food. Perseverance brings good fortune.",
      "When tempers flare up in the family, too great severity brings remorse. Good fortune nonetheless. When woman and child dally and laugh, it leads in the end to humiliation.",
      "She is the treasure of the house. Great good fortune. The woman who truly holds the family together.",
      "As a king he approaches his family. Fear not. Good fortune. The authority of love, not compulsion.",
      "His work commands respect. In the end good fortune comes. True self-cultivation creates the foundation of the family."
    ]
  },
  {
    "number": 38,
    "name": "Kui",
    "english": "Opposition",
    "binary": "101011",
    "judgment": "Opposition. In small matters, good fortune. Fire above, lake below — two forces moving in opposite directions. In such a time of opposition, great things cannot be accomplished; yet the small can still succeed.",
    "image": "Above, fire; below, the lake: the image of Opposition. The superior man retains his individuality amid a multitude.",
    "lines": [
      "Remorse disappears. If you lose your horse, do not run after it; it will come back of its own accord. When you see evil people, guard yourself against mistakes.",
      "One meets his lord in a narrow street. No blame. An unexpected meeting in difficult circumstances.",
      "One sees the wagon dragged back, the oxen halted, a man's hair and nose cut off. Not a good beginning, but a good end.",
      "Isolated through opposition, one meets a like-minded man with whom one can associate in good faith. Despite the danger, no blame.",
      "Remorse disappears. The companion bites his way through the wrappings. If one goes to him, how could it be a mistake?",
      "Isolated through opposition, one sees one's companion as a pig covered with dirt, as a wagon full of devils. First one draws a bow against him, then one lays the bow aside. He is not a robber; he will woo at the right time."
    ]
  },
  {
    "number": 39,
    "name": "Jian",
    "english": "Obstruction",
    "binary": "010100",
    "judgment": "Obstruction. The southwest furthers. The northeast does not further. It furthers one to see the great man. Perseverance brings good fortune. Water on the mountain — the path is blocked. Seek wise counsel.",
    "image": "Water on the mountain: the image of Obstruction. The superior man turns his attention to himself and molds his character.",
    "lines": [
      "Going leads to obstructions, coming meets with praise. Retreat and wait.",
      "The king's servant is beset by obstruction upon obstruction, but it is not his own fault. Loyal service despite difficulty.",
      "Going leads to obstructions; hence he comes back. The inner group awaits the leader's return.",
      "Going leads to obstructions, coming leads to union. The right response is to return and gather strength.",
      "In the midst of the greatest obstructions, friends come. The great person attracts helpers in the time of greatest need.",
      "Going leads to obstructions, coming leads to great good fortune. It furthers one to see the great man."
    ]
  },
  {
    "number": 40,
    "name": "Xie",
    "english": "Deliverance",
    "binary": "001010",
    "judgment": "Deliverance. The southwest furthers. If there is no longer anything where one has to go, return brings good fortune. If there is still something where one has to go, hastening brings good fortune. Thunder and rain — deliverance comes.",
    "image": "Thunder and rain set in: the image of Deliverance. The superior man pardons mistakes and forgives misdeeds.",
    "lines": [
      "Without blame. The deliverance from difficulty — no further action required.",
      "One kills three foxes in the field and receives a yellow arrow. Perseverance brings good fortune. Removing the sources of corruption.",
      "If a man carries a burden on his back and nonetheless rides in a carriage, he thereby encourages robbers to draw near. Misfortune.",
      "Deliver yourself from your great toe. Then the companion comes, and him you can trust.",
      "If only the superior man can deliver himself, good fortune comes. The man's power is thus confirmed.",
      "The prince shoots at a hawk on a high wall. He kills it. Everything serves to further."
    ]
  },
  {
    "number": 41,
    "name": "Sun",
    "english": "Decrease",
    "binary": "100011",
    "judgment": "Decrease combined with sincerity brings about supreme good fortune without blame. One may be persevering in this. It furthers one to undertake something. How is this to be carried out? One may use two small bowls for the sacrifice.",
    "image": "At the foot of the mountain, the lake: the image of Decrease. The superior man controls his anger and restrains his instincts.",
    "lines": [
      "Going quickly when one's tasks are finished is without blame. But one must reflect on how much one may decrease others.",
      "Perseverance furthers. To undertake something brings misfortune. Without decreasing oneself, one is able to bring increase to others.",
      "When three people journey together, their number decreases by one. When one man journeys alone, he finds a companion.",
      "If a man decreases his faults, it makes the other hasten to come and rejoice. No blame.",
      "Someone does indeed increase him. Ten pairs of tortoises cannot oppose it. Supreme good fortune.",
      "If one is increased without depriving others, there is no blame. Perseverance brings good fortune."
    ]
  },
  {
    "number": 42,
    "name": "Yi",
    "english": "Increase",
    "binary": "110001",
    "judgment": "Increase. It furthers one to undertake something. It furthers one to cross the great water. Wind and thunder reinforce each other — all beings are nourished and supported in a time of abundance.",
    "image": "Wind and thunder: the image of Increase. The superior man, when he sees goodness, imitates it. When he has faults, he rids himself of them.",
    "lines": [
      "It furthers one to accomplish great deeds. Supreme good fortune. No blame.",
      "Someone does indeed increase him. Ten pairs of tortoises cannot oppose it. Constant perseverance brings good fortune.",
      "One is enriched through unfortunate events. No blame, if you are sincere and walk in the middle, and report with a seal to the prince.",
      "If you walk in the middle and report to the prince, he will follow. It furthers one to be used in the removal of the capital.",
      "If in truth you have a kind heart, ask not. Supreme good fortune. Truly, kindness will be recognized as your virtue.",
      "He brings increase to no one. Indeed, someone even strikes him. He does not keep his heart constantly steady. Misfortune."
    ]
  },
  {
    "number": 43,
    "name": "Guai",
    "english": "Breakthrough",
    "binary": "011111",
    "judgment": "Breakthrough. One must resolutely make the matter known at the court of the king. It must be announced truthfully. Danger. It is necessary to notify one's own city. It does not further one to resort to arms. It furthers one to undertake something.",
    "image": "The lake has risen up to heaven: the image of Breakthrough. The superior man dispenses riches downward and refrains from resting on his virtue.",
    "lines": [
      "Mighty in the forward-striding toes. When one goes and is not equal to the task, one makes a mistake.",
      "A cry of alarm. Arms at evening and at night. Fear not. The alert approach keeps one safe.",
      "To be powerful in the cheekbones brings misfortune. The superior man is firmly resolved. He walks alone and is caught in the rain. He is bespattered, and people murmur against him. No blame.",
      "There is no skin on his thighs, and walking comes hard. If a man were to let himself be led like a sheep, remorse would disappear. But if these words are heard, they will not be believed.",
      "In dealing with weeds, firm resolution is necessary. Walking in the middle remains free of blame. The resolute clearing of what is harmful.",
      "No cry. In the end misfortune comes. Overconfidence at the moment of breakthrough invites reversal."
    ]
  },
  {
    "number": 44,
    "name": "Gou",
    "english": "Coming to Meet",
    "binary": "111110",
    "judgment": "Coming to Meet. The maiden is powerful. One should not marry such a maiden. Heaven's wind blows outward — the unexpected encounter. A single inferior element can undermine great strength if not recognized.",
    "image": "Under heaven, wind: the image of Coming to Meet. The prince acts in accordance with the commands of heaven and makes his ordinances known to all under heaven.",
    "lines": [
      "It must be checked with a brake of bronze. Perseverance brings good fortune. If one lets it take its course, one experiences misfortune. The inferior element must be arrested at the outset.",
      "There is a fish in the tank. No blame. Does not further guests. The inferior is contained but not eliminated.",
      "There is no skin on his thighs, and walking comes hard. If one is mindful of the danger, no great mistake.",
      "No fish in the tank. This leads to misfortune. Losing hold of the inferior element is dangerous.",
      "A melon covered with willow leaves. Hidden lines. Then it drops down to one from heaven. The good hidden within — sudden good fortune from above.",
      "He comes to meet with his horns. Humiliation. No blame. The isolated sage who cannot be reached — no blame but no connection."
    ]
  },
  {
    "number": 45,
    "name": "Cui",
    "english": "Gathering Together",
    "binary": "011000",
    "judgment": "Gathering Together. Success. The king approaches his temple. It furthers one to see the great man. This brings success. Perseverance furthers. To bring great offerings creates good fortune. The lake rises over the earth — all things come together.",
    "image": "Over the earth, the lake: the image of Gathering Together. The superior man renews his weapons in order to meet the unforeseen.",
    "lines": [
      "If you are sincere, but not to the end, there is sometimes confusion, sometimes gathering together. If you call out, then after one grasp of the hand you can laugh again. Regret not. Going is without blame.",
      "Letting oneself be drawn brings good fortune and remains blameless. If one is sincere, it furthers one to bring even a small offering.",
      "Gathering together amid sighs. Nothing that would further. Going is without blame. Slight humiliation.",
      "Great good fortune. No blame. Gathering with integrity and good purpose.",
      "If in gathering together one has position, this is without blame. If there are some who are not yet sincerely in the work, sublime and enduring perseverance is needed. Then remorse disappears.",
      "Lamenting and sighing, floods of tears. No blame. Grief that is genuine finds its place."
    ]
  },
  {
    "number": 46,
    "name": "Sheng",
    "english": "Pushing Upward",
    "binary": "000110",
    "judgment": "Pushing Upward has supreme success. One must see the great man. Fear not. Departure toward the south brings good fortune. The tree grows upward from within the earth — steady, patient advance.",
    "image": "Within the earth, wood grows: the image of Pushing Upward. The superior man of devoted character heaps up small things in order to achieve something high and great.",
    "lines": [
      "Pushing upward that meets with confidence brings great good fortune. The beginning of advance with full trust.",
      "If one is sincere, it furthers one to bring even a small offering. No blame.",
      "One pushes upward into an empty city. Advance without obstruction — the way is open.",
      "The king offers him Mount Chi. Good fortune. No blame. Recognition and elevation.",
      "Perseverance brings good fortune. One pushes upward by steps. Steady, deliberate advance.",
      "Pushing upward in the dark. It furthers one to be unremittingly persevering. Continuing to advance even when direction is unclear."
    ]
  },
  {
    "number": 47,
    "name": "Kun",
    "english": "Oppression",
    "binary": "011010",
    "judgment": "Oppression. Success. Perseverance. The great man brings about good fortune. No blame. When one has something to say, it is not believed. The lake is empty — the water has drained away. The superior man holds his course despite exhaustion.",
    "image": "There is no water in the lake: the image of Exhaustion. The superior man stakes his life on following his will.",
    "lines": [
      "One sits oppressed under a bare tree and strays into a gloomy valley. For three years one sees nothing.",
      "One is oppressed while at meat and drink. The man with the scarlet knee bands is just coming. It furthers one to offer sacrifice. To set forth brings misfortune. No blame.",
      "A man permits himself to be oppressed by stone and leans on thorns and thistles. He enters the palace and does not see his wife. Misfortune.",
      "He comes very quietly, oppressed in a golden carriage. Humiliation, but the end is reached. Wealth cannot alleviate oppression.",
      "His nose and feet are cut off. Oppression at the hands of the man with the purple knee bands. Joy comes softly. It furthers one to offer sacrifice and libation.",
      "He is oppressed by creeping vines. He moves uncertainly and says, 'Movement brings remorse.' If one feels remorse over this and makes a beginning, good fortune comes."
    ]
  },
  {
    "number": 48,
    "name": "Jing",
    "english": "The Well",
    "binary": "010110",
    "judgment": "The Well. The town may be changed, but the well cannot be changed. It neither decreases nor increases. They come and go and draw from the well. If one gets down almost to the water and the rope does not go all the way, or the jug breaks, it brings misfortune.",
    "image": "Water over wood: the image of the Well. The superior man encourages the people at their work and exhorts them to help one another.",
    "lines": [
      "One does not drink the mud of the well. No animals come to an old well. A well that has fallen into disuse.",
      "The well is like a valley. One shoots fishes at the well. The jug is broken and leaks. A well that is not used properly.",
      "The well is cleaned, but no one drinks from it. This is my heart's grief, for one might draw from it. If the king were clear-minded, good fortune might be enjoyed in common.",
      "The well is being lined. No blame. Preparation for full use — still not complete.",
      "In the well there is a clear, cold spring from which one can drink. The pure source revealed.",
      "One draws from the well without hindrance. It is dependable. Supreme good fortune. The well in full use — inexhaustible abundance."
    ]
  },
  {
    "number": 49,
    "name": "Ge",
    "english": "Revolution",
    "binary": "011101",
    "judgment": "Revolution. On your own day you are believed. Supreme success, furthering through perseverance. Remorse disappears. Fire in the lake — the two elements fight each other. Change that is genuine and timely brings great results.",
    "image": "Fire in the lake: the image of Revolution. The superior man sets the calendar in order and makes the seasons clear.",
    "lines": [
      "Wrapped in the hide of a yellow cow. No change is possible yet. Wait and build strength.",
      "When one's own day comes, one may create revolution. Starting brings good fortune. No blame.",
      "Starting brings misfortune. Perseverance brings danger. When talk of revolution has gone the rounds three times, one may commit oneself, and men will believe him.",
      "Remorse disappears. Men believe him. Changing the form of government brings good fortune. The genuine revolution is recognized and accepted.",
      "The great man changes like a tiger. Even before he questions the oracle, he is believed. The transformation is unmistakable.",
      "The superior man changes like a panther. The inferior man molts in the face. Going forward brings misfortune. To remain persevering brings good fortune."
    ]
  },
  {
    "number": 50,
    "name": "Ding",
    "english": "The Cauldron",
    "binary": "101110",
    "judgment": "The Cauldron. Supreme good fortune. Success. Fire over wood — the cauldron transforms raw material into nourishment. The supreme vessel of civilization and culture.",
    "image": "Fire over wood: the image of the Cauldron. The superior man consolidates his fate by making his position correct.",
    "lines": [
      "A ting with legs upturned. Furthers removal of stagnating stuff. One takes a concubine for the sake of her son. No blame.",
      "There is food in the ting. My comrades are envious, but they cannot harm me. Good fortune.",
      "The handle of the ting is altered. One is impeded in his way of life. The fat of the pheasant is not eaten. Once rain falls, remorse is spent. Good fortune comes in the end.",
      "The legs of the ting are broken. The prince's meal is spilled and his person is soiled. Misfortune.",
      "The ting has yellow handles, golden carrying rings. Perseverance furthers. The vessel of the highest quality — sublime nourishment.",
      "The ting has rings of jade. Great good fortune. Nothing that would not act to further. The vessel complete and perfect."
    ]
  },
  {
    "number": 51,
    "name": "Zhen",
    "english": "The Arousing",
    "binary": "001001",
    "judgment": "The Arousing. Success. Shock comes — oh, oh! Laughing words — ha, ha! The shock terrifies for a hundred miles, and he does not let fall the sacrificial spoon and chalice. Thunder strikes — the superior man remains unshaken.",
    "image": "Thunder repeated: the image of Shock. The superior man, in fear and trembling, sets his life in order and examines himself.",
    "lines": [
      "Shock comes — oh, oh! Then follow laughing words — ha, ha! Good fortune.",
      "Shock comes bringing danger. A hundred thousand times you lose your treasures and must climb the nine hills. Do not go in pursuit of them. After seven days you will get them back again.",
      "Shock comes and makes one distraught. If shock spurs to action, one remains free of misfortune.",
      "Shock is mired. Through shock one falls into the mud.",
      "Shock goes hither and thither. Danger. However, nothing at all is lost. Yet there are things to be done.",
      "Shock brings ruin and terrified gazing around. Going ahead brings misfortune. If it has not yet touched one's own body but has reached one's neighbor first, there is no blame."
    ]
  },
  {
    "number": 52,
    "name": "Gen",
    "english": "Keeping Still",
    "binary": "100100",
    "judgment": "Keeping Still. Keeping his back still so that he no longer feels his body. He goes into his courtyard and does not see his people. No blame. The mountain upon the mountain — stillness deepens into perfect peace.",
    "image": "Mountains standing close together: the image of Keeping Still. The superior man does not permit his thoughts to go beyond his situation.",
    "lines": [
      "Keeping his toes still. No blame. Continued perseverance furthers. The first step of stillness.",
      "Keeping his calves still. He cannot rescue him whom he follows. His heart is not glad.",
      "Keeping his hips still. Making his sacrum stiff. Dangerous. The heart suffocates. Forced stillness is dangerous.",
      "Keeping his trunk still. No blame. The stillness of the body's center.",
      "Keeping his jaws still. The words are well-ordered. Remorse disappears. Silence kept at the right moment.",
      "Noblehearted keeping still. Good fortune. The deepest stillness — perfect peace."
    ]
  },
  {
    "number": 53,
    "name": "Jian",
    "english": "Development",
    "binary": "110100",
    "judgment": "Development. The maiden is given in marriage. Good fortune. Perseverance furthers. The tree grows slowly on the mountain — gradual, organic development is the way of lasting achievement.",
    "image": "On the mountain, a tree: the image of Development. The superior man abides in dignity and virtue, in order to improve the mores.",
    "lines": [
      "The wild goose gradually draws near the shore. The young son is in danger. There is talk. No blame. The beginning of the journey.",
      "The wild goose gradually draws near the cliff. Eating and drinking in peace and concord. Good fortune. Finding a resting place in the journey.",
      "The wild goose gradually draws near the highlands. The man goes forth and does not return. The woman carries a child but does not bring it forth. Misfortune. It furthers one to fight off robbers. Haste without preparation.",
      "The wild goose gradually draws near the tree. Perhaps it will find a flat branch. No blame. Finding the right position despite difficulty.",
      "The wild goose gradually draws near the summit. For three years the woman has no child. In the end nothing can hinder her. Good fortune. Patience brings the fulfillment.",
      "The wild goose gradually draws near the cloud heights. Its feathers can be used for the sacred dance. Good fortune. The complete journey — the highest development."
    ]
  },
  {
    "number": 54,
    "name": "Gui Mei",
    "english": "The Marrying Maiden",
    "binary": "001011",
    "judgment": "The Marrying Maiden. Undertakings bring misfortune. Nothing that would further. Thunder stirs above the lake — the younger daughter follows the elder. Action from inferior position requires great care.",
    "image": "Thunder over the lake: the image of the Marrying Maiden. The superior man understands the transitory in the light of the eternity of the end.",
    "lines": [
      "The marrying maiden as a concubine. A lame man who is able to tread. Undertakings bring good fortune. A subordinate position, but still effective.",
      "A one-eyed man who is able to see. The perseverance of a solitary man furthers. Inner clarity serves despite outer limitation.",
      "The marrying maiden as a slave. She marries as a concubine. One who accepts an inferior position may still find good.",
      "The marrying maiden draws out the allotted time. A late marriage comes in due time. Patience brings the right moment.",
      "The sovereign I gave his daughter in marriage. The embroidered garments of the princess were not as gorgeous as those of the serving maid. The moon that is nearly full brings good fortune. The truly valuable is often plain.",
      "The woman holds the basket, but there are no fruits in it. The man stabs the sheep, but no blood flows. Nothing that acts to further."
    ]
  },
  {
    "number": 55,
    "name": "Feng",
    "english": "Abundance",
    "binary": "001101",
    "judgment": "Abundance has success. The king attains abundance. Be not sad. Be like the sun at midday. Thunder and lightning together — the moment of fullness and brilliance.",
    "image": "Both thunder and lightning come: the image of Abundance. The superior man decides lawsuits and carries out punishments.",
    "lines": [
      "When a man meets his destined ruler, they can be together ten days, and it is not a mistake. Going meets with recognition.",
      "The curtain is of such fullness that the polestars can be seen at noon. Through going one meets with mistrust and hate. If one rouses him through truth, good fortune comes.",
      "The underbrush is of such abundance that the small stars can be seen at noon. He breaks his right arm. No blame.",
      "The curtain is of such fullness that the polestars can be seen at noon. He meets his ruler, who is of like kind. Good fortune.",
      "Lines are coming. Blessing and fame draw near. Good fortune.",
      "His house is in a state of abundance. He screens off his family. He peers through the gate and no longer perceives anyone. For three years he sees nothing. Misfortune. Greatness withdrawn into isolation — misfortune."
    ]
  },
  {
    "number": 56,
    "name": "Lu",
    "english": "The Wanderer",
    "binary": "101100",
    "judgment": "The Wanderer. Success through smallness. Perseverance brings good fortune to the wanderer. Fire on the mountain — the stranger who passes through must be careful, modest, and alert.",
    "image": "Fire on the mountain: the image of the Wanderer. The superior man is clear-minded and cautious in imposing penalties, and protracts no lawsuits.",
    "lines": [
      "If the wanderer busies himself with trivial things, he draws down misfortune upon himself.",
      "The wanderer comes to an inn. He has his property with him. He wins the steadfastness of a young servant. Finding shelter and loyal support.",
      "The wanderer's inn burns down. He loses the steadfastness of his young servant. Danger. Carelessness destroys what was gained.",
      "The wanderer rests in a shelter. He obtains his property and an ax. My heart is not glad. Security without belonging.",
      "He shoots a pheasant. It drops with the first arrow. In the end this brings both praise and office.",
      "The bird's nest burns up. The wanderer laughs at first, then must needs lament and weep. Through carelessness he loses his cow. Misfortune. The end of the journey — if reckless, catastrophe."
    ]
  },
  {
    "number": 57,
    "name": "Xun",
    "english": "The Gentle",
    "binary": "110110",
    "judgment": "The Gentle. Success through what is small. It furthers one to have somewhere to go. It furthers one to see the great man. Wind repeated — gentle penetration and influence. Like wind and wood, the gentle works subtly and persistently.",
    "image": "Winds following one upon the other: the image of the Gently Penetrating. The superior man spreads his commands abroad and carries out his undertakings.",
    "lines": [
      "In advancing and in retreating, the perseverance of a warrior furthers. Gentle but decisive action.",
      "Penetration under the bed. Priests and magicians are used in great number. Good fortune. No blame.",
      "Repeated penetration. Humiliation. Too much gentle probing becomes indecision.",
      "Remorse vanishes. During the hunt three kinds of game are caught. The gentle approach succeeds abundantly.",
      "Perseverance brings good fortune. Remorse vanishes. Nothing that does not further. No beginning, but an end. Before the change, three days. After the change, three days. Good fortune.",
      "Penetration under the bed. He loses his property and his ax. Perseverance brings misfortune."
    ]
  },
  {
    "number": 58,
    "name": "Dui",
    "english": "The Joyous",
    "binary": "011011",
    "judgment": "The Joyous. Success. Perseverance is favorable. Lake joined to lake — joy shared and deepened. True joy comes from within and is shared freely.",
    "image": "Lakes resting one on the other: the image of the Joyous. The superior man joins with his friends for discussion and practice.",
    "lines": [
      "Contented joyousness. Good fortune. Joy that is grounded and peaceful.",
      "Sincere joyousness. Good fortune. Remorse disappears. Joy from inner truth.",
      "Coming joyousness. Misfortune. Seeking joy from outside brings misfortune.",
      "Joyousness that is weighed is not at peace. After ridding himself of mistakes a man has joy. Joy that is deliberate — tested and genuine.",
      "Sincerity toward disintegrating influences is dangerous. The danger of being seduced by what glitters.",
      "Seductive joyousness. Joy that seduces is ultimately hollow."
    ]
  },
  {
    "number": 59,
    "name": "Huan",
    "english": "Dispersion",
    "binary": "110010",
    "judgment": "Dispersion. Success. The king approaches his temple. It furthers one to cross the great water. Perseverance furthers. Wind drives over water — dispersion of what has stiffened and rigidified. The ice breaks up in spring.",
    "image": "The wind drives over the water: the image of Dispersion. The ancient kings sacrificed to the Lord and built temples.",
    "lines": [
      "He brings help with the strength of a horse. Good fortune. Swift action dissolves the beginning of stagnation.",
      "At the dissolution he hurries to that which supports him. Remorse disappears. Seeking support in time of dissolution.",
      "He dissolves his self. No remorse. Setting aside personal interests for the greater good.",
      "He dissolves his bond with his group. Supreme good fortune. Dispersion leads to accumulation. This is something that ordinary men do not think of.",
      "His loud cries are as dissolving as sweat. Dissolution! A king abides without blame. Dispersing the wrong energies, the king acts correctly.",
      "He dissolves his blood. Departing, keeping at a distance, going out, is without blame. The final dissolution — the correct departure."
    ]
  },
  {
    "number": 60,
    "name": "Jie",
    "english": "Limitation",
    "binary": "010011",
    "judgment": "Limitation. Success. Galling limitation must not be persevered in. Water over lake — the lake has definite shores. Limitation gives form and meaning to freedom.",
    "image": "Water over lake: the image of Limitation. The superior man creates number and measure, and examines the nature of virtue and correct conduct.",
    "lines": [
      "Not going out of the door and the courtyard is without blame. Knowing when not to act.",
      "Not going out of the gate and the courtyard brings misfortune. Missing the right moment through excessive caution.",
      "He who knows no limitation will have cause to lament. No blame. Excess brings its own consequence.",
      "Contented limitation. Success. When limitation is natural and not forced, it succeeds.",
      "Sweet limitation brings good fortune. Going brings esteem. Joyful discipline — freely chosen order.",
      "Galling limitation. Perseverance brings misfortune. Remorse disappears. Limitations imposed that crush the spirit must eventually change."
    ]
  },
  {
    "number": 61,
    "name": "Zhong Fu",
    "english": "Inner Truth",
    "binary": "110011",
    "judgment": "Inner Truth. Pigs and fishes. Good fortune. It furthers one to cross the great water. Perseverance furthers. Wind over the lake — the power of inner truth reaches even the most insensitive creatures.",
    "image": "Wind over lake: the image of Inner Truth. The superior man discusses criminal cases in order to delay executions.",
    "lines": [
      "Being prepared brings good fortune. If there are secret designs, it is disquieting. Inner truth that is consistent whether observed or not.",
      "A crane calling in the shade. Its young answers it. I have a good goblet. I will share it with you.",
      "He finds a comrade. Now he beats the drum, now he stops. Now he sobs, now he sings. The inner truth seeks its outer expression.",
      "The moon nearly at the full. The horse in the team goes astray. No blame. One who reflects on what is nearest loses his horse.",
      "He possesses truth, which links together. No blame. Inner truth expressed creates lasting bonds.",
      "Cockcrow penetrating to heaven. Perseverance brings misfortune. Words that claim too much — truth overextended."
    ]
  },
  {
    "number": 62,
    "name": "Xiao Guo",
    "english": "Preponderance of the Small",
    "binary": "001100",
    "judgment": "Preponderance of the Small. Success. Perseverance furthers. Small things may be done; great things should not be done. The flying bird brings the message: it is not well to strive upward; it is well to remain below. Great good fortune.",
    "image": "Thunder on the mountain: the image of Preponderance of the Small. In his conduct the superior man gives preponderance to reverence. In bereavement he gives preponderance to grief. In his expenditures he gives preponderance to thrift.",
    "lines": [
      "The bird meets with misfortune through flying. Overreaching brings harm.",
      "She passes her ancestor and meets her ancestress. He does not reach his prince and meets the official. No blame.",
      "If one is not extremely careful, somebody may come up from behind and strike him. Misfortune.",
      "No blame. He meets him without passing by. Going brings danger. One must be on guard. Do not act. Be constantly persevering.",
      "Dense clouds, no rain from our western territory. The prince shoots and hits him who is in the cave.",
      "He passes him by, not meeting him. The flying bird leaves him behind. Misfortune. This means bad luck and injury. Overextension brings final failure."
    ]
  },
  {
    "number": 63,
    "name": "Ji Ji",
    "english": "After Completion",
    "binary": "010101",
    "judgment": "After Completion. Success in small matters. Perseverance furthers. At the beginning good fortune, at the end disorder. Water over fire — all six lines in their proper places. Yet completion contains the seed of new disorder.",
    "image": "Water over fire: the image of the condition in After Completion. The superior man takes thought of misfortune and arms himself against it in advance.",
    "lines": [
      "He brakes his wheels. He gets his tail in the water. No blame. Caution at the very beginning.",
      "The woman loses the curtain of her carriage. Do not run after it; on the seventh day you will get it. Trust in the natural return.",
      "The Illustrious Ancestor disciplines the Devil's Country. After three years he conquers it. Inferior men must not be employed. Completion achieved through great effort.",
      "The finest clothes turn to rags. Be careful all day long. Vigilance maintains what was achieved.",
      "The neighbor in the east who slaughters an ox does not attain as much real happiness as the neighbor in the west with his small offering. Sincerity matters more than splendor.",
      "He gets his head in the water. Danger. Carelessness at the end reverses all that was achieved."
    ]
  },
  {
    "number": 64,
    "name": "Wei Ji",
    "english": "Before Completion",
    "binary": "101010",
    "judgment": "Before Completion. Success. But if the little fox, after nearly completing the crossing, gets his tail in the water, there is nothing that would further. Fire over water — the elements are not yet in proper relation. The work is nearly done, but not yet.",
    "image": "Fire over water: the image of the condition before transition. The superior man is careful in the differentiation of things, so that each finds its place.",
    "lines": [
      "He gets his tail in the water. Humiliation. Haste at the beginning leads to setback.",
      "He brakes his wheels. Perseverance brings good fortune. Restraint at the critical moment.",
      "Before completion, attack brings misfortune. It furthers one to cross the great water.",
      "Perseverance brings good fortune. Remorse disappears. Shock, thus to discipline the Devil's Country. For three years, great realms are rewarded.",
      "Perseverance brings good fortune. No remorse. The light of the superior man is real. Good fortune.",
      "There is drinking of wine in genuine confidence. No blame. But if one wets his head, he loses it, in truth."
    ]
  }
];

export function byBinary(binary) {
  return HEXAGRAMS.find(h => h.binary === binary);
}

export function byNumber(n) {
  return HEXAGRAMS.find(h => h.number === n);
}

export function trigrams(hexagram) {
  const lower = hexagram.binary.slice(0, 3);
  const upper = hexagram.binary.slice(3, 6);
  const [ls, le, ln] = TRIGRAM_NAMES[lower];
  const [us, ue, un] = TRIGRAM_NAMES[upper];
  return {
    lower: { symbol: ls, element: le, name: ln },
    upper: { symbol: us, element: ue, name: un },
  };
}
