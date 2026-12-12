var BANK = {
  'Science': {
    'Healthy Food & Habits': { g: [1, 1],
      mcq: [
        ['Which of these foods is healthy?', 'Fruit', ['Sweets', 'Chips', 'Fizzy drinks'], 1],
        ['How often should we brush our teeth?', 'Twice a day', ['Once a week', 'Never', 'Once a month'], 1],
        ['We should wash our hands before:', 'Eating', ['Sleeping', 'Watching TV', 'Reading'], 1],
        ['Milk helps to make our bones:', 'Strong', ['Weak', 'Soft', 'Thin'], 2]
      ],
      fib: [
        ['We should drink clean ___.', 'water', 1],
        ['Fruits and vegetables keep us ___.', 'healthy', 1],
        ['We should sleep early and wake up ___.', 'early', 2]
      ],
      short: [
        ['Name three healthy foods.', 'e.g. fruit, vegetables, milk, eggs, daal, roti.', 1],
        ['Why should we wash our hands before eating?', 'To wash away germs so they do not go into our mouth and make us sick.', 2]
      ]
    },
    'Sun, Moon & Stars': { g: [2, 2],
      mcq: [
        ['What does the Sun give us?', 'Light and heat', ['Rain and snow', 'Darkness', 'Wind only'], 1],
        ['When can we usually see the stars?', 'At night', ['At noon', 'In the morning', 'Never'], 1],
        ['The Moon goes around the:', 'Earth', ['Mars', 'Stars', 'Clouds'], 2],
        ['The Sun is a:', 'Star', ['Planet', 'Moon', 'Cloud'], 3]
      ],
      fib: [
        ['The Sun rises in the ___.', 'east', 1],
        ['We live on the planet ___.', 'Earth', 1],
        ['The Moon does not make its own ___.', 'light', 3]
      ],
      short: [
        ['Write two ways the Sun helps us.', 'e.g. it gives light and heat, helps plants grow, dries our clothes.', 1],
        ['Why does the Moon shine at night?', 'The Moon reflects light from the Sun; it does not make its own light.', 3]
      ]
    },
    'Animal Homes (Habitats)': { g: [3, 3],
      mcq: [
        ['Where does a camel live?', 'Desert', ['Sea', 'Icy lands', 'Rainforest'], 1],
        ['Which animal lives in very cold places?', 'Polar bear', ['Camel', 'Monkey', 'Lizard'], 1],
        ['The natural home of an animal is called its:', 'Habitat', ['Zoo', 'Cage', 'Shop'], 2],
        ['What does a camel store in its hump?', 'Fat, for energy', ['Water', 'Babies', 'Sand'], 3]
      ],
      fib: [
        ['Fish live in ___.', 'water', 1],
        ['A bird lives in a ___.', 'nest', 1],
        ['Frogs can live both on land and in water, so they are called ___.', 'amphibians', 3]
      ],
      short: [
        ['Name two animals that live in water and two that live on land.', 'Water: e.g. fish, whale, crab. Land: e.g. lion, goat, horse.', 1],
        ['How is a polar bear suited to live in the cold?', 'It has thick white fur and a layer of fat to keep warm, and its white colour hides it in the snow.', 2]
      ]
    },
    'Food Chains': { g: [4, 4],
      mcq: [
        ['In a food chain, green plants are called:', 'Producers', ['Consumers', 'Decomposers', 'Predators'], 1],
        ['Grass → Goat → Lion. Which is the predator?', 'Lion', ['Grass', 'Goat', 'Sun'], 1],
        ['Where do all food chains get their energy from?', 'The Sun', ['The Moon', 'Rain', 'Soil'], 2],
        ['Living things that break down dead plants and animals are:', 'Decomposers', ['Producers', 'Herbivores', 'Predators'], 3]
      ],
      fib: [
        ['An animal that is hunted and eaten is called ___.', 'prey', 1],
        ['Animals that eat other living things are called ___.', 'consumers', 2],
        ['Many food chains joined together make a food ___.', 'web', 3]
      ],
      short: [
        ['Make a food chain with three living things.', 'e.g. grass → rabbit → fox.', 1],
        ['What would happen if all the frogs in a pond died?', 'Insects that frogs eat would increase, and snakes or birds that eat frogs would have less food.', 3]
      ]
    },
    'Light & Sound': { g: [5, 5],
      mcq: [
        ['Light travels in:', 'Straight lines', ['Circles', 'Zig-zags', 'Curves only'], 1],
        ['A shadow is formed when light is:', 'Blocked by an object', ['Reflected by a mirror', 'Made brighter', 'Turned into sound'], 1],
        ['Sound is made when objects:', 'Vibrate', ['Freeze', 'Melt', 'Shine'], 2],
        ['Which travels faster?', 'Light', ['Sound', 'Both the same', 'Neither moves'], 3]
      ],
      fib: [
        ['We hear sounds with our ___.', 'ears', 1],
        ['A mirror ___ light.', 'reflects', 2],
        ['Sound cannot travel through empty space, called a ___.', 'vacuum', 3]
      ],
      short: [
        ['Name two sources of light.', 'e.g. the Sun, a bulb, a candle, fire.', 1],
        ['Why do we see lightning before we hear thunder?', 'Light travels much faster than sound, so the flash reaches us first.', 2]
      ]
    },
    'Heat & Temperature': { g: [6, 6],
      mcq: [
        ['Temperature is measured with a:', 'Thermometer', ['Barometer', 'Ruler', 'Balance'], 1],
        ['Which is a good conductor of heat?', 'Iron', ['Wood', 'Plastic', 'Wool'], 1],
        ['Heat always moves from:', 'Hot objects to cold objects', ['Cold objects to hot objects', 'Only upwards', 'Only through water'], 2],
        ['Heat from the Sun reaches the Earth by:', 'Radiation', ['Conduction', 'Convection', 'Evaporation'], 3]
      ],
      fib: [
        ['Normal human body temperature is about ___ °C.', '37', 2],
        ['Most things ___ when they are heated.', 'expand', 2],
        ['Heat travels through a metal spoon by ___.', 'conduction', 3]
      ],
      short: [
        ['Why do we wear woollen clothes in winter?', 'Wool is an insulator: it traps warm air and stops our body heat from escaping.', 1],
        ['Why are cooking pots made of metal but their handles of plastic or wood?', 'Metal conducts heat to cook the food; plastic and wood are insulators, so the handle stays cool to hold.', 2]
      ]
    },
    'Human Respiration': { g: [7, 7],
      mcq: [
        ['Which gas do we need to breathe in for respiration?', 'Oxygen', ['Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1],
        ['Which organs do we breathe with?', 'Lungs', ['Kidneys', 'Liver', 'Heart'], 1],
        ['The dome-shaped muscle below the lungs that helps us breathe is the:', 'Diaphragm', ['Biceps', 'Heart', 'Stomach'], 2],
        ['Tiny air sacs in the lungs are called:', 'Alveoli', ['Villi', 'Neurons', 'Nephrons'], 3]
      ],
      fib: [
        ['Respiration releases ___ from food.', 'energy', 1],
        ['The windpipe is also called the ___.', 'trachea', 2],
        ['We breathe out ___ and water vapour.', 'carbon dioxide', 2]
      ],
      short: [
        ['Write the word equation for respiration.', 'Glucose + oxygen → carbon dioxide + water + energy.', 2],
        ['Why is smoking harmful to the lungs?', 'Smoke and tar damage the alveoli and airways, causing coughing, breathing problems and diseases like lung cancer.', 3]
      ]
    },
    'Atoms, Elements & Compounds': { g: [8, 8],
      mcq: [
        ['The smallest particle of an element is an:', 'Atom', ['Cell', 'Organ', 'Tissue'], 1],
        ['The chemical symbol for oxygen is:', 'O', ['Ox', 'Og', 'Om'], 1],
        ['Water is a:', 'Compound', ['Element', 'Metal', 'Single atom'], 2],
        ['The particle in an atom that has a negative charge is the:', 'Electron', ['Proton', 'Neutron', 'Nucleus'], 3]
      ],
      fib: [
        ['The chemical formula of water is ___.', 'H2O', 1],
        ['Elements are arranged in the ___ Table.', 'Periodic', 2],
        ['The symbol Na stands for ___.', 'sodium', 3]
      ],
      short: [
        ['Give two examples of elements and two of compounds.', 'Elements: e.g. iron, oxygen, gold. Compounds: e.g. water, salt, carbon dioxide.', 1],
        ['What is the difference between an element and a compound?', 'An element is made of only one kind of atom; a compound is two or more elements chemically joined together.', 2]
      ]
    },
    'Plants & Animals': { g: [2, 2],
      mcq: [
        ['Which part of a plant holds it in the soil?', 'Roots', ['Leaves', 'Flowers', 'Fruit'], 1],
        ['Which animal gives us milk?', 'Cow', ['Hen', 'Fish', 'Parrot'], 1],
        ['Which of these animals lives in water?', 'Fish', ['Camel', 'Lion', 'Sparrow'], 1],
        ['An animal that eats only plants is called a:', 'Herbivore', ['Carnivore', 'Omnivore', 'Predator'], 2],
        ['Which part of a plant grows into a fruit?', 'Flower', ['Root', 'Stem', 'Leaf'], 3]
      ],
      fib: [
        ['Birds have ___ to fly.', 'wings', 1],
        ['A young frog is called a ___.', 'tadpole', 2],
        ['The ___ carries water from the roots to the leaves.', 'stem', 2],
        ['A lion eats meat, so it is a ___.', 'carnivore', 3]
      ],
      short: [
        ['Name three parts of a plant.', 'Any three of: roots, stem, leaves, flowers, fruit, seeds.', 1],
        ['Write two ways animals are useful to us.', 'e.g. cows and goats give milk, hens give eggs, sheep give wool, donkeys carry loads.', 2],
        ['How is a fish suited to live in water?', 'It has fins to swim, gills to breathe under water and a smooth body.', 3]
      ]
    },
    'Solids, Liquids & Gases': { g: [4, 4],
      mcq: [
        ['Which of these is a solid?', 'Ice', ['Water', 'Steam', 'Air'], 1],
        ['Which of these is a liquid?', 'Milk', ['Stone', 'Oxygen', 'Wood'], 1],
        ['What is water called when it turns into a gas?', 'Water vapour', ['Ice', 'Snow', 'Frost'], 2],
        ['A liquid takes the shape of its:', 'Container', ['Lid', 'Room', 'Shadow'], 2],
        ['Changing a liquid into a solid by cooling is called:', 'Freezing', ['Melting', 'Boiling', 'Evaporation'], 3]
      ],
      fib: [
        ['Ice changes into water when it ___.', 'melts', 1],
        ['Anything that has mass and takes up space is called ___.', 'matter', 2],
        ['Pure water boils at ___ °C.', '100', 3]
      ],
      short: [
        ['Name the three states of matter and give one example of each.', 'Solid: stone or ice. Liquid: water or milk. Gas: air or steam.', 1],
        ['Why do wet clothes dry in the sun?', 'The heat of the sun makes the water evaporate: it changes into water vapour and goes into the air.', 3]
      ]
    },
    'Forces & Motion': { g: [6, 6],
      mcq: [
        ['A push or a pull is called a:', 'Force', ['Mass', 'Speed', 'Energy'], 1],
        ['Which force pulls things down towards the Earth?', 'Gravity', ['Friction', 'Magnetism', 'Air resistance'], 1],
        ['The force that slows down a ball rolling on grass is:', 'Friction', ['Gravity', 'Magnetism', 'Upthrust'], 2],
        ['Force is measured in:', 'Newtons', ['Metres', 'Kilograms', 'Seconds'], 2],
        ['Which tool is used to measure force?', 'Spring balance (newton meter)', ['Thermometer', 'Ruler', 'Stopwatch'], 3]
      ],
      fib: [
        ['A magnet attracts objects made of ___.', 'iron', 1],
        ['Speed = distance ÷ ___', 'time', 2],
        ['Smooth surfaces have less ___ than rough surfaces.', 'friction', 2]
      ],
      short: [
        ['Give two examples of friction being useful in daily life.', 'e.g. shoes grip the floor so we do not slip, brakes stop a car, a pencil can write on paper.', 2],
        ['A car travels 120 km in 2 hours. What is its average speed? Show your working.', 'Speed = distance ÷ time = 120 ÷ 2 = 60 km per hour.', 3]
      ]
    },
    'Electricity & Circuits': { g: [8, 8],
      mcq: [
        ['Which of these is a good conductor of electricity?', 'Copper', ['Plastic', 'Rubber', 'Wood'], 1],
        ['Which device is used to open and close a circuit?', 'Switch', ['Battery', 'Bulb', 'Wire'], 1],
        ['A circuit with a break in it is called:', 'An open circuit', ['A closed circuit', 'A short circuit', 'A parallel circuit'], 2],
        ['Electric current is measured in:', 'Amperes', ['Volts', 'Ohms', 'Watts'], 2],
        ['In a series circuit, if one bulb breaks:', 'All the bulbs go off', ['Only that bulb goes off', 'The others get brighter', 'Nothing changes'], 3]
      ],
      fib: [
        ['Materials that do not let electricity pass through them are called ___.', 'insulators', 1],
        ['Voltage is measured in ___.', 'volts', 2],
        ["Ohm's law: V = I × ___", 'R (resistance)', 3]
      ],
      short: [
        ['Why are electric wires covered with plastic?', 'Plastic is an insulator, so the covering protects us from electric shocks and stops short circuits.', 1],
        ['Give one advantage of a parallel circuit over a series circuit.', 'If one bulb breaks the others stay on, and each bulb gets the full voltage so they all shine brightly.', 3]
      ]
    },
    'Living & Non-living Things': { g: [1, 1],
      mcq: [
        ['Which of these is a living thing?', 'A tree', ['A rock', 'A chair', 'A pencil'], 1],
        ['Which of these is a non-living thing?', 'A stone', ['A cat', 'A flower', 'A fish'], 1],
        ['What do all living things need to stay alive?', 'Food and water', ['Toys', 'Paint', 'Plastic'], 1],
        ['Which part of a plant takes in water from the soil?', 'Roots', ['Leaves', 'Flowers', 'Fruit'], 2],
        ['Which baby animal hatches from an egg?', 'A chick', ['A kitten', 'A puppy', 'A calf'], 2],
        ['Which of these is NOT a sign of a living thing?', 'Being made of metal', ['Growing', 'Breathing', 'Having babies'], 3]
      ],
      fib: [
        ['Plants need sunlight, air and ___ to grow.', 'water', 1],
        ['A baby cat is called a ___.', 'kitten', 1],
        ['The ___ of a plant make food for it.', 'leaves', 2],
        ['A seed grows into a new ___.', 'plant', 2]
      ],
      short: [
        ['Name three living things and three non-living things.', 'Living: e.g. dog, tree, bird. Non-living: e.g. table, stone, book.', 1],
        ['Write two things a plant needs to grow.', 'Any two of: water, sunlight, air, soil.', 2],
        ['A car can move. Why is it not a living thing?', 'A car does not eat, breathe, grow or have babies. Living things do all of these.', 3]
      ]
    },
    'Human Body': { g: [3, 3],
      mcq: [
        ['Which organ pumps blood around the body?', 'Heart', ['Lungs', 'Stomach', 'Brain'], 1],
        ['Which organ helps us breathe?', 'Lungs', ['Heart', 'Kidneys', 'Liver'], 1],
        ['Which sense organ helps us smell?', 'Nose', ['Ear', 'Tongue', 'Skin'], 1],
        ['Which organ controls the whole body?', 'Brain', ['Heart', 'Stomach', 'Lungs'], 2],
        ['How many bones does an adult human have?', '206', ['106', '306', '26'], 2],
        ['Most food is digested and taken into the blood in the:', 'Small intestine', ['Heart', 'Lungs', 'Skull'], 3]
      ],
      fib: [
        ['We have ___ sense organs.', 'five', 1],
        ['The ___ protects the brain.', 'skull', 2],
        ['All our bones together make the ___.', 'skeleton', 2],
        ['Blood travels through tubes called blood ___.', 'vessels', 3]
      ],
      short: [
        ['Name the five sense organs.', 'Eyes, ears, nose, tongue and skin.', 1],
        ['Why should we exercise every day?', 'Exercise makes our heart, lungs and muscles strong and keeps us healthy.', 2],
        ['What happens to the food we eat? Explain in steps.', 'We chew it in the mouth, it goes down the food pipe to the stomach, and the small intestine takes the useful parts into the blood.', 3]
      ]
    },
    'Cells': { g: [7, 7],
      mcq: [
        ['Which organelle is called the "powerhouse" of the cell?', 'Mitochondria', ['Nucleus', 'Ribosome', 'Vacuole'], 1],
        ['Which part of the cell controls all its activities?', 'Nucleus', ['Cytoplasm', 'Cell membrane', 'Vacuole'], 1],
        ['Which structure is found in plant cells but NOT in animal cells?', 'Cell wall', ['Nucleus', 'Cell membrane', 'Mitochondria'], 2],
        ['Chloroplasts contain a green pigment called:', 'Chlorophyll', ['Haemoglobin', 'Melanin', 'Keratin'], 2],
        ['Which organelle makes proteins for the cell?', 'Ribosome', ['Lysosome', 'Vacuole', 'Cell wall'], 3]
      ],
      fib: [
        ['The basic unit of life is the ___.', 'cell', 1],
        ['The jelly-like substance that fills a cell is called ___.', 'cytoplasm', 1],
        ['The ___ controls what enters and leaves the cell.', 'cell membrane', 2],
        ['Plant cells usually have one large ___ that stores water.', 'vacuole', 3]
      ],
      short: [
        ['Give two differences between a plant cell and an animal cell.', 'Plant cells have a cell wall and chloroplasts; animal cells have neither. Plant cells also have one large vacuole.', 1],
        ['Why are cells called the building blocks of life?', 'All living things are made of cells, and every life process (growth, using energy, repair) happens inside cells.', 2],
        ['A muscle cell has many more mitochondria than a skin cell. Explain why.', 'Mitochondria release energy from food. Muscle cells work hard and need lots of energy, so they need more mitochondria.', 3]
      ]
    },
    'Photosynthesis': { g: [5, 5],
      mcq: [
        ['Which gas do plants take in for photosynthesis?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Hydrogen'], 1],
        ['Where does most photosynthesis take place?', 'Leaves', ['Roots', 'Flowers', 'Seeds'], 1],
        ['Which gas is given out during photosynthesis?', 'Oxygen', ['Carbon dioxide', 'Nitrogen', 'Methane'], 1],
        ['The sugar made during photosynthesis is:', 'Glucose', ['Protein', 'Fat', 'Vitamin C'], 2],
        ['Tiny pores on a leaf that let gases in and out are called:', 'Stomata', ['Xylem', 'Phloem', 'Root hairs'], 3]
      ],
      fib: [
        ['Plants make food using sunlight, water and ___.', 'carbon dioxide', 1],
        ['The green pigment that traps sunlight is ___.', 'chlorophyll', 1],
        ['Plants store extra glucose as ___.', 'starch', 2],
        ['Water travels from the roots to the leaves through tubes called ___.', 'xylem', 3]
      ],
      short: [
        ['Write the word equation for photosynthesis.', 'Carbon dioxide + water → (sunlight, chlorophyll) → glucose + oxygen.', 1],
        ['Why are green plants called producers?', 'They make their own food from sunlight, and animals (consumers) depend on that food.', 2],
        ['What would happen to a plant kept in a dark cupboard for two weeks? Why?', 'It would turn yellow, weaken and may die, because without light it cannot photosynthesise to make food.', 3]
      ]
    }
  },
  'English': {
    'Rhyming Words': { g: [1, 1],
      mcq: [
        ['Which word rhymes with "sun"?', 'fun', ['sit', 'sat', 'sea'], 1],
        ['Which word rhymes with "ball"?', 'tall', ['bell', 'bowl', 'bill'], 1],
        ['Which word rhymes with "cake"?', 'lake', ['cook', 'kite', 'cat'], 2],
        ['Which pair of words rhymes?', 'star – car', ['dog – cat', 'pen – pin', 'book – bag'], 2]
      ],
      fib: [
        ['cat, hat, ___ (bat / dog)', 'bat', 1],
        ['Fish rhymes with ___. (dish / fan)', 'dish', 1],
        ['Moon rhymes with ___. (spoon / man)', 'spoon', 2]
      ],
      short: [
        ['Write two words that rhyme with "red".', 'e.g. bed, fed, led.', 1],
        ['Write two words that rhyme with "play".', 'e.g. day, say, way, stay.', 2]
      ]
    },
    'Is, Am & Are': { g: [2, 2],
      mcq: [
        ['I ___ a student.', 'am', ['is', 'are', 'be'], 1],
        ['They ___ playing.', 'are', ['is', 'am', 'was'], 1],
        ['She ___ my sister.', 'is', ['am', 'are', 'were'], 1],
        ['The books ___ on the table.', 'are', ['is', 'am', 'was'], 2]
      ],
      fib: [
        ['We ___ friends.', 'are', 1],
        ['The cat ___ black.', 'is', 1],
        ['You and I ___ in Grade 2.', 'are', 3]
      ],
      short: [
        ['Write two sentences using "is".', 'Any correct sentences, e.g. "The sky is blue." "My bag is new."', 1],
        ['Change this sentence to talk about many: "The dog is happy."', 'The dogs are happy.', 2]
      ]
    },
    'Synonyms (Same Meaning)': { g: [3, 3],
      mcq: [
        ['Which word means the same as "big"?', 'large', ['small', 'tiny', 'thin'], 1],
        ['Which word means the same as "happy"?', 'glad', ['sad', 'angry', 'tired'], 1],
        ['Which word means the same as "quick"?', 'fast', ['slow', 'late', 'heavy'], 2],
        ['Which word means the same as "begin"?', 'start', ['finish', 'stop', 'end'], 2]
      ],
      fib: [
        ['"Shut" means the same as ___. (close / open)', 'close', 1],
        ['"Little" means the same as ___. (small / huge)', 'small', 1],
        ['"Shout" means the same as ___. (yell / whisper)', 'yell', 2]
      ],
      short: [
        ['Write a sentence using the word "huge".', 'Any correct sentence, e.g. "An elephant is a huge animal."', 1],
        ['Write a word that means the same as: pretty, sick.', 'pretty – beautiful; sick – ill', 2]
      ]
    },
    'Articles: A, An & The': { g: [4, 4],
      mcq: [
        ['I have ___ umbrella.', 'an', ['a', 'many', 'two'], 1],
        ['___ sun rises in the east.', 'The', ['A', 'An', 'Some'], 1],
        ['She bought ___ new bag.', 'a', ['an', 'many', 'two'], 2],
        ['He is ___ honest man.', 'an', ['a', 'many', 'two'], 3]
      ],
      fib: [
        ['We use "an" before a word that begins with a ___ sound.', 'vowel', 2],
        ['___ Earth goes around the Sun. (A / The)', 'The', 2],
        ['It is ___ hour past noon. (a / an)', 'an', 3]
      ],
      short: [
        ['Write a or an: ___ orange, ___ book, ___ egg', 'an orange, a book, an egg', 1],
        ['Why do we say "an hour" but "a horse"?', 'The "h" in "hour" is silent, so it starts with a vowel sound; "horse" starts with an "h" sound.', 3]
      ]
    },
    'Kinds of Sentences': { g: [5, 5],
      mcq: [
        ['Which of these is a question?', 'Where is my pen?', ['Close the door.', 'What a lovely day!', 'I like mangoes.'], 1],
        ['Which sentence is a statement?', 'The sun is hot.', ['Is the sun hot?', 'Wow, it is hot!', 'Bring some water.'], 1],
        ['"Please sit down." is a:', 'Command (imperative sentence)', ['Question', 'Exclamation', 'Statement'], 2],
        ['"What a big fish!" is an:', 'Exclamatory sentence', ['Interrogative sentence', 'Imperative sentence', 'Declarative sentence'], 2]
      ],
      fib: [
        ['A sentence that asks something ends with a ___ mark.', 'question', 1],
        ['A sentence that gives an order is called an ___ sentence.', 'imperative', 2],
        ['Every sentence has a subject and a ___.', 'predicate', 3]
      ],
      short: [
        ['Write one statement and one question about your school.', 'e.g. "My school is big." "When does school start?"', 1],
        ['Change into a question: "Ali is playing cricket."', 'Is Ali playing cricket?', 2]
      ]
    },
    'Prepositions': { g: [6, 6],
      mcq: [
        ['The cat is hiding ___ the bed.', 'under', ['at', 'to', 'from'], 1],
        ['She was born ___ 2014.', 'in', ['on', 'at', 'by'], 2],
        ['The meeting is ___ Monday.', 'on', ['in', 'at', 'by'], 2],
        ['He walked ___ the room and sat down.', 'into', ['onto', 'at', 'off'], 3]
      ],
      fib: [
        ['The picture is hanging ___ the wall. (on / in)', 'on', 1],
        ['There is a bridge ___ the river. (over / under)', 'over', 1],
        ["I will meet you ___ 5 o'clock. (at / on)", 'at', 2]
      ],
      short: [
        ['Write three sentences using in, on and under.', 'e.g. "The pen is in the box." "The book is on the desk." "The ball is under the chair."', 1],
        ['What is a preposition? Give two examples.', 'A word that shows the position or time of something, e.g. in, on, at, under.', 2]
      ]
    },
    'Direct & Indirect Speech': { g: [7, 7],
      mcq: [
        ['He said, "I am tired." In indirect speech:', 'He said that he was tired.', ['He said that I am tired.', 'He says he is tired.', 'He said that he is being tired.'], 2],
        ['She said, "I like tea." In indirect speech:', 'She said that she liked tea.', ['She said that I like tea.', 'She said she likes tea always.', 'She told that she liked tea.'], 2],
        ['In indirect speech, "said to" usually changes to:', 'told', ['spoke', 'shouted', 'talked'], 2],
        ['"Where do you live?" he asked me. In indirect speech:', 'He asked me where I lived.', ['He asked me where did I live.', 'He told me where I lived.', 'He asked me where do you live.'], 3]
      ],
      fib: [
        ['The exact words of a speaker are written inside ___.', 'inverted commas', 1],
        ['In indirect speech, "today" changes to ___.', 'that day', 2],
        ['In indirect speech, "here" changes to ___.', 'there', 2]
      ],
      short: [
        ['Change to indirect speech: Sara said, "I am going to Lahore."', 'Sara said that she was going to Lahore.', 2],
        ['Change to direct speech: The teacher told us to open our books.', 'The teacher said to us, "Open your books."', 3]
      ]
    },
    'Conditional Sentences': { g: [8, 8],
      mcq: [
        ['If it rains, we ___ at home.', 'will stay', ['stayed', 'would have stayed', 'stays'], 1],
        ['If I were a bird, I ___ fly.', 'would', ['will', 'shall', 'am'], 2],
        ['If you heat ice, it ___.', 'melts', ['melted', 'would have melted', 'will have melted'], 2],
        ['If she had studied, she ___ passed.', 'would have', ['will have', 'would', 'has'], 3]
      ],
      fib: [
        ['If you mix red and white, you ___ pink. (get / got)', 'get', 1],
        ['If I ___ rich, I would build a school. (were / am)', 'were', 2],
        ['If he ___ early, he will catch the bus. (leaves / left)', 'leaves', 2]
      ],
      short: [
        ['Complete the sentence: If I win the prize, ...', 'e.g. "If I win the prize, I will share it with my friends."', 1],
        ['Explain the difference between "If I have time, I will help" and "If I had time, I would help".', 'The first talks about something that can really happen; the second is imaginary – I do not have time now.', 3]
      ]
    },
    'Vowels & Simple Words': { g: [1, 1],
      mcq: [
        ['Which of these letters is a vowel?', 'e', ['b', 't', 'm'], 1],
        ['How many vowels are there in English?', '5', ['3', '7', '26'], 1],
        ['Which word starts with a vowel?', 'apple', ['ball', 'cat', 'dog'], 1],
        ['Which word rhymes with "cat"?', 'hat', ['cup', 'sun', 'pen'], 2],
        ['Which word has the vowel "o" in it?', 'dog', ['cat', 'pen', 'sun'], 2]
      ],
      fib: [
        ['There are ___ letters in the English alphabet.', '26', 1],
        ['The missing vowel in "c _ t" (an animal that says meow) is ___.', 'a', 2],
        ['We write "an" before words that start with a ___.', 'vowel', 3]
      ],
      short: [
        ['Write the five vowels.', 'a, e, i, o, u', 1],
        ['Write three words that start with a vowel.', 'e.g. apple, egg, ink, orange, umbrella.', 2]
      ]
    },
    'Nouns, Pronouns & Verbs': { g: [3, 3],
      mcq: [
        ['Which word is a noun?', 'school', ['run', 'happy', 'slowly'], 1],
        ['Which word is a verb (action word)?', 'jump', ['table', 'green', 'she'], 1],
        ['Which pronoun can take the place of "Ali"?', 'he', ['she', 'it', 'they'], 1],
        ['In "The dog barks loudly", the verb is:', 'barks', ['dog', 'loudly', 'The'], 2],
        ['Which pronoun can take the place of "Sara and I"?', 'we', ['they', 'she', 'it'], 3]
      ],
      fib: [
        ['Birds ___ in the sky. (fly / table)', 'fly', 1],
        ['Fatima is my friend. ___ lives next door.', 'She', 1],
        ['Names of people, places and things are called ___.', 'nouns', 2]
      ],
      short: [
        ['Write three nouns you can see in your classroom.', 'e.g. desk, board, book, chair.', 1],
        ['Write a sentence and underline the verb.', 'Any correct sentence, e.g. "The boy kicks the ball." (verb: kicks)', 2]
      ]
    },
    'Adjectives & Adverbs': { g: [4, 4],
      mcq: [
        ['Which word is an adjective?', 'beautiful', ['sing', 'quickly', 'garden'], 1],
        ['In "The red car is fast", which word tells the colour?', 'red', ['car', 'is', 'The'], 1],
        ['Which word is an adverb?', 'slowly', ['slow', 'snail', 'road'], 2],
        ['Choose the correct word: The tortoise walks ___.', 'slowly', ['slow', 'slowest', 'slower'], 2],
        ['Which is the superlative form of "tall"?', 'tallest', ['taller', 'more tall', 'tallish'], 3]
      ],
      fib: [
        ['An ___ describes a noun.', 'adjective', 1],
        ['An ___ tells us how an action is done.', 'adverb', 2],
        ['big, bigger, ___', 'biggest', 3]
      ],
      short: [
        ['Write two adjectives to describe your school bag.', 'e.g. heavy, blue, big, new.', 1],
        ['Add an adverb to this sentence: "The children played."', 'e.g. "The children played happily."', 2]
      ]
    },
    'Punctuation': { g: [6, 6],
      mcq: [
        ['Which mark ends a question?', 'Question mark (?)', ['Full stop (.)', 'Comma (,)', 'Colon (:)'], 1],
        ['Which sentence is punctuated correctly?', 'Where do you live?', ['where do you live?', 'Where do you live.', 'Where, do you live'], 1],
        ['A comma is used to:', 'Separate items in a list', ['End a sentence', 'Show strong feeling', 'Start a question'], 2],
        ['Which shows that the book belongs to Ali?', "Ali's book", ['Alis book', 'Ali book', "Alis' book"], 2],
        ['Which sentence uses inverted commas correctly?', '"I am hungry," said Ahmed.', ['"I am hungry, said Ahmed."', 'I am "hungry," said Ahmed.', '"I am hungry" said, Ahmed.'], 3]
      ],
      fib: [
        ['Every sentence begins with a ___ letter.', 'capital', 1],
        ['The short form of "do not" is ___.', "don't", 2],
        ['We use ___ to show the exact words someone says.', 'inverted commas (quotation marks)', 2]
      ],
      short: [
        ['Punctuate this sentence: my brother ahmed lives in lahore', 'My brother Ahmed lives in Lahore.', 1],
        ['Punctuate: what a beautiful day said sana', '"What a beautiful day!" said Sana.', 3]
      ]
    },
    'Active & Passive Voice': { g: [8, 8],
      mcq: [
        ['Which sentence is in the passive voice?', 'The letter was written by Ali.', ['Ali wrote the letter.', 'Ali is writing a letter.', 'Ali will write a letter.'], 1],
        ['Change to passive: "The cat chased the mouse."', 'The mouse was chased by the cat.', ['The cat was chased by the mouse.', 'The mouse chased the cat.', 'The mouse is chased by the cat.'], 2],
        ['In the passive voice, the ___ of the active sentence becomes the subject.', 'object', ['verb', 'adverb', 'subject'], 2],
        ['Change to active: "The match was won by our team."', 'Our team won the match.', ['Our team wins the match.', 'The match won our team.', 'Our team is winning the match.'], 2],
        ['Passive of "They are building a bridge":', 'A bridge is being built by them.', ['A bridge was built by them.', 'A bridge is built by them.', 'A bridge has been built by them.'], 3]
      ],
      fib: [
        ['"Rice is grown in Punjab" is in the ___ voice.', 'passive', 1],
        ['The passive voice uses a form of "be" + the past ___.', 'participle', 2],
        ['Passive of "She sings a song": A song ___ by her.', 'is sung', 3]
      ],
      short: [
        ['Change into passive voice: "The teacher praised the students."', 'The students were praised by the teacher.', 1],
        ['When do we use the passive voice? Give an example.', 'When the action matters more than who did it, or the doer is unknown, e.g. "The window was broken."', 3]
      ]
    },
    'Opposites & Plurals': { g: [2, 2],
      mcq: [
        ['What is the opposite of "hot"?', 'cold', ['warm', 'sunny', 'big'], 1],
        ['What is the plural of "cat"?', 'cats', ['cates', 'caties', 'cat'], 1],
        ['What is the opposite of "happy"?', 'sad', ['glad', 'funny', 'kind'], 1],
        ['What is the plural of "box"?', 'boxes', ['boxs', 'boxies', 'boxen'], 2],
        ['What is the plural of "child"?', 'children', ['childs', 'childes', 'childrens'], 3]
      ],
      fib: [
        ['The opposite of "big" is ___.', 'small', 1],
        ['One book, two ___.', 'books', 1],
        ['One baby, three ___.', 'babies', 2],
        ['The opposite of "early" is ___.', 'late', 2]
      ],
      short: [
        ['Write the opposites of: up, day, open.', 'down, night, closed (shut)', 1],
        ['Write the plurals of: apple, bus, leaf.', 'apples, buses, leaves', 2],
        ['Write one sentence that uses a word and its opposite.', 'Any correct sentence, e.g. "The elephant is big but the mouse is small."', 3]
      ]
    },
    'Parts of Speech': { g: [5, 5],
      mcq: [
        ['In "The cat slept quietly", which word is an adverb?', 'quietly', ['cat', 'slept', 'The'], 1],
        ['In "She gave him a book", the word "him" is a:', 'Pronoun', ['Noun', 'Verb', 'Adjective'], 1],
        ['Which of these words is a preposition?', 'under', ['jump', 'blue', 'and'], 1],
        ['Which of these words is an abstract noun?', 'happiness', ['run', 'beautiful', 'quickly'], 2],
        ['In "Wow! What a goal!", the word "Wow" is a:', 'Interjection', ['Conjunction', 'Adverb', 'Pronoun'], 3]
      ],
      fib: [
        ['A ___ is a naming word for a person, place or thing.', 'noun', 1],
        ['In "The tall boy ran", the word "tall" is an ___.', 'adjective', 1],
        ['In "They sang loudly", the verb is ___.', 'sang', 2],
        ['Joining words like "and", "but" and "because" are called ___.', 'conjunctions', 2]
      ],
      short: [
        ['Write a sentence with one noun, one verb and one adjective. Label each one.', 'Any correct sentence, e.g. "The happy (adjective) dog (noun) barked (verb)."', 1],
        ['What is the difference between a noun and a pronoun? Give an example of each.', 'A noun names something (Ahmed, school); a pronoun takes the place of a noun (he, it).', 2],
        ['Name the part of speech of each word: "Oh, the small bird sang sweetly in the garden."', 'Oh – interjection; the – article; small – adjective; bird – noun; sang – verb; sweetly – adverb; in – preposition; garden – noun.', 3]
      ]
    },
    'Tenses': { g: [7, 7],
      mcq: [
        ['She ___ to school every day.', 'goes', ['went', 'going', 'gone'], 1],
        ['Which sentence is in the past tense?', 'We played cricket.', ['We play cricket.', 'We will play cricket.', 'We are playing cricket.'], 1],
        ['They ___ lunch right now.', 'are eating', ['eats', 'ate', 'have eaten'], 2],
        ['He has ___ his homework.', 'finished', ['finish', 'finishing', 'finishes'], 2],
        ['By next year, I ___ my exams.', 'will have finished', ['finished', 'have finish', 'am finishing'], 3]
      ],
      fib: [
        ['Yesterday, Ali ___ (write) a letter.', 'wrote', 1],
        ['Tomorrow we ___ (visit) our grandparents.', 'will visit', 1],
        ['Look! The baby ___ (sleep).', 'is sleeping', 2],
        ['She ___ (live) in Lahore since 2020.', 'has lived', 3]
      ],
      short: [
        ['Change into the past tense: "I eat breakfast and go to school."', '"I ate breakfast and went to school."', 1],
        ['Name the three main tenses and write one sentence for each.', 'Past: I played. Present: I play. Future: I will play.', 2],
        ['Explain the difference between "I lived in Karachi" and "I have lived in Karachi".', 'The first is finished – I do not live there now. The second started in the past and is still true now.', 3]
      ]
    }
  },
  'Geography': {
    'My Neighbourhood': { g: [1, 1],
      mcq: [
        ['Where do we go to buy medicine?', 'Pharmacy (medical store)', ['Bakery', 'Post office', 'Park'], 1],
        ['Who helps us when we are sick?', 'Doctor', ['Baker', 'Tailor', 'Barber'], 1],
        ['Where do we go to play outdoors?', 'Park', ['Hospital', 'Bank', 'Post office'], 1],
        ['Who puts out fires?', 'Firefighter', ['Postman', 'Farmer', 'Pilot'], 2]
      ],
      fib: [
        ['We offer prayers in a ___. (mosque / shop)', 'mosque', 1],
        ['A ___ brings letters to our home.', 'postman', 2],
        ['We borrow books from a ___.', 'library', 2]
      ],
      short: [
        ['Name three places in your neighbourhood.', 'e.g. mosque, park, school, shop, hospital.', 1],
        ['How can we keep our street clean?', 'Put rubbish in the dustbin, do not litter, and help clean up with neighbours.', 2]
      ]
    },
    'Means of Transport': { g: [2, 2],
      mcq: [
        ['Which transport moves on water?', 'Boat', ['Bus', 'Train', 'Aeroplane'], 1],
        ['Which transport flies in the sky?', 'Aeroplane', ['Ship', 'Car', 'Rickshaw'], 1],
        ['A train runs on:', 'Railway tracks', ['Roads', 'Water', 'Air'], 1],
        ['Which is the fastest way to travel to a faraway country?', 'Aeroplane', ['Bicycle', 'Donkey cart', 'Walking'], 2]
      ],
      fib: [
        ['A ___ has two wheels and we pedal it.', 'bicycle', 1],
        ['A ___ carries goods across the sea.', 'ship', 2],
        ['We should cross the road at the ___ crossing.', 'zebra', 2]
      ],
      short: [
        ['Name two land, one water and one air transport.', 'Land: e.g. bus, car. Water: e.g. boat. Air: e.g. aeroplane.', 1],
        ['Write two road safety rules.', 'e.g. look both ways before crossing, use the zebra crossing, wear a seat belt or helmet.', 2]
      ]
    },
    'Our Earth': { g: [3, 3],
      mcq: [
        ['What is the shape of the Earth?', 'Round, like a ball', ['Flat', 'Square', 'Triangle'], 1],
        ['Most of the Earth is covered with:', 'Water', ['Sand', 'Ice', 'Forests'], 1],
        ['The Earth goes around the:', 'Sun', ['Moon', 'Mars', 'Stars'], 1],
        ['How long does the Earth take to go once around the Sun?', 'About 365 days (1 year)', ['1 day', '1 month', '1 week'], 3]
      ],
      fib: [
        ['The Earth is a ___. (planet / star)', 'planet', 1],
        ["About ___ of the Earth's surface is water. (one-third / three-fourths)", 'three-fourths', 2],
        ['The layer of air around the Earth is called the ___.', 'atmosphere', 3]
      ],
      short: [
        ['Why is the Earth called the blue planet?', 'Most of its surface is covered with water, so it looks blue from space.', 1],
        ['Write two things that make life possible on Earth.', 'e.g. air to breathe, water, sunlight, the right temperature.', 2]
      ]
    },
    'Natural Resources': { g: [4, 4],
      mcq: [
        ['Which of these is a natural resource?', 'Water', ['Plastic', 'Glass', 'Paper'], 1],
        ['Coal, oil and natural gas are called:', 'Fossil fuels', ['Renewable resources', 'Metals', 'Crops'], 2],
        ['Which resource will never run out?', 'Sunlight', ['Coal', 'Oil', 'Natural gas'], 2],
        ['Sui gas was found in which province?', 'Balochistan', ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa'], 3]
      ],
      fib: [
        ['Trees give us wood, fruit and ___.', 'oxygen', 1],
        ['Resources that can be used again and again are called ___ resources.', 'renewable', 2],
        ['The Khewra Salt Mine is in ___.', 'Punjab', 3]
      ],
      short: [
        ['Write three ways to save water at home.', 'e.g. close the tap while brushing, fix leaking taps, use a bucket instead of a hose.', 1],
        ['Why should we use solar energy?', 'Sunlight never runs out, it does not pollute the air, and it saves money on electricity.', 2]
      ]
    },
    'Agriculture in Pakistan': { g: [5, 5],
      mcq: [
        ['Which is the main food crop of Pakistan?', 'Wheat', ['Tea', 'Coffee', 'Rubber'], 1],
        ['Cotton is a ___ crop.', 'Cash', ['Food', 'Fodder', 'Wild'], 2],
        ['Most farms in Pakistan get water from:', 'Canals (irrigation)', ['Sea water', 'Snow only', 'Bottled water'], 2],
        ['Wheat is sown in Pakistan in the:', 'Rabi (winter) season', ['Kharif (summer) season', 'Monsoon only', 'Spring only'], 3]
      ],
      fib: [
        ['Pakistan is an ___ country, as many people work in farming.', 'agricultural', 1],
        ['Sugar is made from sugar ___.', 'cane', 1],
        ['Rice and cotton are ___ crops, grown in summer.', 'Kharif', 3]
      ],
      short: [
        ['Name three crops grown in Pakistan.', 'e.g. wheat, rice, cotton, sugarcane, maize.', 1],
        ['Give two problems that farmers in Pakistan face.', 'e.g. shortage of water, floods, old farming methods, costly seeds and fertiliser.', 2]
      ]
    },
    'Population of Pakistan': { g: [6, 6],
      mcq: [
        ['Population means:', 'The number of people living in a place', ['The size of a country', 'The number of cities', 'The number of farms'], 1],
        ['Which is the largest city of Pakistan by population?', 'Karachi', ['Lahore', 'Islamabad', 'Quetta'], 1],
        ['People moving from villages to cities is called:', 'Rural–urban migration', ['Deforestation', 'Irrigation', 'Erosion'], 2],
        ['Pakistan is about the ___ most populated country in the world.', '5th', ['1st', '15th', '25th'], 3]
      ],
      fib: [
        ['Most people of Pakistan live in the province of ___.', 'Punjab', 1],
        ['A count of all the people in a country is called a ___.', 'census', 2],
        ['Areas with very few people are called ___ populated.', 'sparsely', 3]
      ],
      short: [
        ['Give two problems caused by fast population growth.', 'e.g. not enough schools, hospitals, jobs, houses or clean water; more traffic and pollution.', 1],
        ['Why do people move from villages to cities?', 'For jobs, better schools and hospitals, and more facilities.', 2]
      ]
    },
    'Industries & Trade of Pakistan': { g: [7, 7],
      mcq: [
        ['Which is the biggest manufacturing industry of Pakistan?', 'Textiles', ['Cars', 'Aeroplanes', 'Computers'], 1],
        ['The largest seaport of Pakistan is in:', 'Karachi', ['Gwadar', 'Lahore', 'Multan'], 1],
        ['Sialkot is famous worldwide for making:', 'Sports goods and surgical instruments', ['Cars', 'Ships', 'Tea'], 2],
        ['Selling goods to other countries is called:', 'Exporting', ['Importing', 'Farming', 'Mining'], 2]
      ],
      fib: [
        ['Buying goods from other countries is called ___.', 'importing', 1],
        ['Gwadar Port is in the province of ___.', 'Balochistan', 2],
        ['CPEC stands for China–Pakistan Economic ___.', 'Corridor', 3]
      ],
      short: [
        ['Name two things Pakistan exports.', 'e.g. textiles, rice, sports goods, surgical instruments.', 1],
        ['How do industries help a country?', 'They create jobs, make goods to export, bring in money and help the country develop.', 2]
      ]
    },
    'Map Skills: Scale & Contours': { g: [8, 8],
      mcq: [
        ['The scale of a map shows:', 'How map distance compares with real distance', ['The colours used', 'Only the height of mountains', 'The names of places'], 1],
        ['Contour lines join places of the same:', 'Height', ['Temperature', 'Rainfall', 'Population'], 2],
        ['When contour lines are very close together, the slope is:', 'Steep', ['Gentle', 'Flat', 'Under water'], 2],
        ['On a map with a scale of 1 cm = 5 km, 4 cm stands for:', '20 km', ['9 km', '4 km', '1.25 km'], 3]
      ],
      fib: [
        ['The direction halfway between north and east is ___.', 'north-east', 1],
        ['Maps that show the height of land use ___ lines.', 'contour', 1],
        ['Grid references give the ___ of a place on a map.', 'location', 2]
      ],
      short: [
        ['Why do maps need a scale?', 'A map is much smaller than the real land; the scale lets us work out real distances.', 1],
        ['Two towns are 7 cm apart on a map with a scale of 1 cm = 10 km. What is the real distance?', '7 × 10 = 70 km.', 3]
      ]
    },
    'Land & Water': { g: [1, 1],
      mcq: [
        ['A very high piece of land is called a:', 'Mountain', ['River', 'Lake', 'Plain'], 1],
        ['A dry, sandy place with very little rain is a:', 'Desert', ['Forest', 'River', 'Sea'], 1],
        ['Water flowing across the land to the sea is a:', 'River', ['Hill', 'Desert', 'Island'], 1],
        ['Land with water all around it is called an:', 'Island', ['Mountain', 'Desert', 'Valley'], 2]
      ],
      fib: [
        ['A small mountain is called a ___.', 'hill', 1],
        ['Sea water tastes ___.', 'salty', 2],
        ['A place with many trees is called a ___.', 'forest', 2]
      ],
      short: [
        ['Name two kinds of land and two kinds of water.', 'Land: e.g. mountain, desert, plain. Water: e.g. river, sea, lake.', 1],
        ['Why should we not throw rubbish into rivers?', 'It makes the water dirty, harms fish and animals, and makes people sick.', 2]
      ]
    },
    'Weather & Seasons': { g: [3, 3],
      mcq: [
        ['How many seasons does Pakistan have?', '4', ['2', '3', '6'], 1],
        ['Which season is the hottest?', 'Summer', ['Winter', 'Spring', 'Autumn'], 1],
        ['Which instrument measures temperature?', 'Thermometer', ['Compass', 'Ruler', 'Clock'], 1],
        ['The heavy rain in Pakistan in July and August is called the:', 'Monsoon', ['Blizzard', 'Drought', 'Breeze'], 2],
        ['In which season do leaves fall from trees?', 'Autumn', ['Spring', 'Summer', 'Monsoon'], 2]
      ],
      fib: [
        ['We wear warm clothes in ___.', 'winter', 1],
        ['Flowers bloom in ___.', 'spring', 2],
        ['A ___ shows which way the wind blows.', 'wind vane', 3]
      ],
      short: [
        ['Name the four seasons.', 'Winter, spring, summer and autumn.', 1],
        ['How does rain help farmers?', 'Rain waters the crops and fills rivers, ponds and dams.', 2]
      ]
    },
    'Provinces of Pakistan': { g: [4, 4],
      mcq: [
        ['How many provinces does Pakistan have?', '4', ['3', '5', '6'], 1],
        ['What is the capital of Punjab?', 'Lahore', ['Karachi', 'Quetta', 'Peshawar'], 1],
        ['What is the capital of Sindh?', 'Karachi', ['Hyderabad', 'Lahore', 'Sukkur'], 1],
        ['Quetta is the capital of:', 'Balochistan', ['Sindh', 'Punjab', 'Khyber Pakhtunkhwa'], 2],
        ['Peshawar is the capital of:', 'Khyber Pakhtunkhwa', ['Punjab', 'Balochistan', 'Sindh'], 2],
        ['Which province has the most people?', 'Punjab', ['Balochistan', 'Sindh', 'Khyber Pakhtunkhwa'], 3]
      ],
      fib: [
        ['The largest province of Pakistan by area is ___.', 'Balochistan', 2],
        ['Pakistan has a coastline along the ___ Sea.', 'Arabian', 2],
        ['Gilgit-Baltistan is in the ___ of Pakistan.', 'north', 3]
      ],
      short: [
        ['Name the four provinces of Pakistan and their capitals.', 'Punjab – Lahore; Sindh – Karachi; Khyber Pakhtunkhwa – Peshawar; Balochistan – Quetta.', 1],
        ['Why is Punjab called the land of five rivers?', '"Punj" means five and "ab" means water: the Jhelum, Chenab, Ravi, Sutlej and Beas flow through the region.', 3]
      ]
    },
    'Latitude & Longitude': { g: [6, 6],
      mcq: [
        ['The Equator is at:', '0° latitude', ['90° latitude', '0° longitude', '180° longitude'], 1],
        ['The Prime Meridian passes through:', 'Greenwich (London)', ['Karachi', 'New York', 'Tokyo'], 2],
        ['Lines that run from the North Pole to the South Pole are:', 'Lines of longitude', ['Lines of latitude', 'Contour lines', 'Isobars'], 2],
        ['The North Pole is at:', '90° N', ['0°', '45° N', '180°'], 2],
        ['The Tropic of Cancer is at about:', '23.5° N', ['66.5° N', '0°', '23.5° S'], 3]
      ],
      fib: [
        ['The Earth spins on its ___.', 'axis', 1],
        ['Places near the Equator are usually ___.', 'hot', 1],
        ['Lines of latitude are also called ___.', 'parallels', 2]
      ],
      short: [
        ['Why do we have day and night?', 'The Earth spins on its axis once every 24 hours; the side facing the Sun has day and the other side has night.', 1],
        ['What is the difference between latitude and longitude?', 'Latitude lines run east–west and measure distance north or south of the Equator; longitude lines run north–south and measure distance east or west of the Prime Meridian.', 2]
      ]
    },
    'Climate & Natural Disasters': { g: [8, 8],
      mcq: [
        ['A sudden shaking of the ground is called:', 'An earthquake', ['A flood', 'A cyclone', 'A drought'], 1],
        ['A long period with no rain is called:', 'A drought', ['A flood', 'A monsoon', 'A tsunami'], 1],
        ['The big floods in Pakistan in 2022 were mainly caused by:', 'Heavy monsoon rain', ['An earthquake', 'A volcano', 'A snowstorm'], 2],
        ['Global warming is mainly caused by:', 'Greenhouse gases like carbon dioxide', ['Planting trees', 'Oxygen from plants', 'Rain water'], 2],
        ['Which scale measures the strength of earthquakes?', 'Richter scale', ['Celsius scale', 'Decibel scale', 'Pascal scale'], 3]
      ],
      fib: [
        ['Cutting down forests on a large scale is called ___.', 'deforestation', 2],
        ['A huge sea wave caused by an earthquake under the sea is a ___.', 'tsunami', 2],
        ['The 2005 earthquake hit northern Pakistan and ___ Kashmir.', 'Azad', 3]
      ],
      short: [
        ['Write three things you should do during an earthquake.', 'Drop, cover and hold on under a strong table; stay away from windows; go to an open space when the shaking stops.', 1],
        ['How can we reduce the effects of climate change in Pakistan?', 'e.g. plant trees, save electricity and water, use less plastic, use public transport and clean energy like solar.', 2]
      ]
    },
    'Maps & Directions': { g: [2, 2],
      mcq: [
        ['In which direction does the sun rise?', 'East', ['West', 'North', 'South'], 1],
        ['A drawing of a place seen from above is called a:', 'Map', ['Photo', 'Poem', 'Story'], 1],
        ['Which tool shows us directions?', 'Compass', ['Ruler', 'Clock', 'Thermometer'], 2],
        ['On most maps, North is at the:', 'Top', ['Bottom', 'Left', 'Right'], 2],
        ['The box that explains the symbols on a map is the:', 'Key', ['Title', 'Scale', 'Border'], 3]
      ],
      fib: [
        ['The sun sets in the ___.', 'west', 1],
        ['There are ___ main directions.', 'four', 1],
        ['A round model of the Earth is called a ___.', 'globe', 2],
        ['On a map, blue colour usually shows ___.', 'water', 2]
      ],
      short: [
        ['Name the four main directions.', 'North, South, East and West.', 1],
        ['Why do we use maps?', 'To find places, see where things are and plan how to get from one place to another.', 2],
        ['Draw a simple map of your classroom with a key. Write where your desk is.', 'Any neat map with a key, e.g. "My desk is near the window, to the east of the door."', 3]
      ]
    },
    'Pakistan: Rivers & Mountains': { g: [7, 7],
      mcq: [
        ['What is the longest river in Pakistan?', 'Indus', ['Jhelum', 'Chenab', 'Ravi'], 1],
        ['What is the capital city of Pakistan?', 'Islamabad', ['Karachi', 'Lahore', 'Peshawar'], 1],
        ['K2 is part of which mountain range?', 'Karakoram', ['Himalayas', 'Hindu Kush', 'Sulaiman'], 2],
        ['Which desert lies in Sindh?', 'Thar', ['Sahara', 'Gobi', 'Kalahari'], 2],
        ['Tarbela Dam is built on which river?', 'Indus', ['Jhelum', 'Kabul', 'Sutlej'], 3]
      ],
      fib: [
        ['K2 is the ___ highest mountain in the world.', 'second', 1],
        ['The Indus River flows into the ___ Sea.', 'Arabian', 1],
        ['The largest province of Pakistan by area is ___.', 'Balochistan', 2],
        ['Mangla Dam is built on the ___ River.', 'Jhelum', 3]
      ],
      short: [
        ['Name two mountain ranges in northern Pakistan.', 'Any two of: Karakoram, Himalayas, Hindu Kush.', 1],
        ['Why is the Indus River important to Pakistan?', 'It gives water for farming, drinking and industry, and its dams (like Tarbela) make electricity.', 2],
        ['How do glaciers in the north help farmers in Punjab and Sindh?', 'Glaciers melt in summer and feed the rivers, which carry water through canals to the farms.', 3]
      ]
    },
    'Continents & Oceans': { g: [5, 5],
      mcq: [
        ['Which is the largest continent?', 'Asia', ['Africa', 'Europe', 'Antarctica'], 1],
        ['Which is the largest ocean?', 'Pacific', ['Atlantic', 'Indian', 'Arctic'], 1],
        ['How many continents are there?', '7', ['5', '6', '8'], 1],
        ['Which continent is almost completely covered in ice?', 'Antarctica', ['Australia', 'Europe', 'South America'], 2],
        ['The Equator does NOT pass through which continent?', 'Europe', ['Africa', 'South America', 'Asia'], 3]
      ],
      fib: [
        ['Pakistan is in the continent of ___.', 'Asia', 1],
        ['The smallest continent is ___.', 'Australia', 2],
        ['The imaginary line at 0° latitude is the ___.', 'Equator', 2],
        ['The ___ Ocean lies between Africa and Australia.', 'Indian', 2]
      ],
      short: [
        ['Name the five oceans of the world.', 'Pacific, Atlantic, Indian, Southern and Arctic.', 1],
        ['Name two continents that the Equator passes through.', 'Any two of: Africa, South America, Asia (Indonesia).', 2],
        ['Why is Antarctica cold all year round?', 'It is at the South Pole, so sunlight hits it at a low angle, and its white ice reflects most of the heat away.', 3]
      ]
    }
  },
  'Maths': {
    'Counting & Comparing': { g: [1, 1], gen: 'Counting & Comparing' },
    'Place Value': { g: [2, 2], gen: 'Place Value' },
    'Money': { g: [3, 3], gen: 'Money' },
    'Area & Perimeter': { g: [4, 4], gen: 'Area & Perimeter' },
    'Decimals': { g: [5, 5], gen: 'Decimals' },
    'Ratio': { g: [6, 6], gen: 'Ratio' },
    'Squares & Square Roots': { g: [7, 7], gen: 'Squares & Square Roots' },
    'Algebraic Expressions': { g: [8, 8], gen: 'Algebraic Expressions' },
    'Adding & Taking Away (up to 20)': { g: [1, 1], gen: 'Addition & Subtraction' },
    'Addition & Subtraction (up to 100)': { g: [2, 2], gen: 'Addition & Subtraction' },
    'Times Tables': { g: [3, 3], gen: 'Multiplication & Division' },
    'Multiplication & Division': { g: [4, 4], gen: 'Multiplication & Division' },
    'Fractions': { g: [5, 5], gen: 'Fractions' },
    'Integers': { g: [6, 6], gen: 'Integers' },
    'Simple Equations': { g: [7, 7], gen: 'Simple Equations' },
    'Percentages': { g: [8, 8], gen: 'Percentages' }
  },
  'History': {
    'Important Days of Pakistan': { g: [1, 1],
      mcq: [
        ['Independence Day is celebrated on:', '14 August', ['23 March', '25 December', '9 November'], 1],
        ['Pakistan Day is celebrated on:', '23 March', ['14 August', '6 September', '25 December'], 1],
        ['Quaid-e-Azam Day is on:', '25 December', ['14 August', '11 September', '21 April'], 2],
        ['Iqbal Day is on:', '9 November', ['23 March', '25 December', '1 May'], 2]
      ],
      fib: [
        ['On 14 August we fly the national ___.', 'flag', 1],
        ['25 December is the birthday of ___.', 'Quaid-e-Azam', 2],
        ['Defence Day is on ___ September.', '6', 3]
      ],
      short: [
        ['How do you celebrate Independence Day?', 'e.g. hoist the flag, sing the national anthem, decorate our homes, pray for Pakistan.', 1],
        ['Why do we remember Quaid-e-Azam on 25 December?', 'It is his birthday; he was the founder of Pakistan.', 2]
      ]
    },
    'Then and Now': { g: [2, 2],
      mcq: [
        ['Very long ago, people travelled far on:', 'Horses and camels', ['Aeroplanes', 'Cars', 'Motorbikes'], 1],
        ['Before electricity, people used ___ for light.', 'Oil lamps and candles', ['Bulbs', 'Battery torches', 'Mobile phones'], 1],
        ['Long ago, people sent messages by:', 'Letters', ['Email', 'Text message', 'Video call'], 2],
        ['Which of these is a new invention?', 'Mobile phone', ['Wheel', 'Clay pot', 'Bow and arrow'], 2]
      ],
      fib: [
        ['Long ago, people washed clothes by ___. (hand / machine)', 'hand', 1],
        ['The study of the past is called ___.', 'history', 2],
        ['Old things kept to learn about the past are shown in a ___.', 'museum', 3]
      ],
      short: [
        ['Ask your grandparents one thing that was different when they were young. Write it.', 'Any sensible answer, e.g. "There was no TV, so they played outside."', 1],
        ['Write two ways life is easier today than long ago.', 'e.g. fast transport, electricity, phones to talk to family, machines to wash clothes.', 2]
      ]
    },
    'Great Muslim Scientists': { g: [3, 3],
      mcq: [
        ['Ibn Sina (Avicenna) was a famous:', 'Doctor', ['Sailor', 'Painter', 'King'], 1],
        ['Ibn Battuta was a famous:', 'Traveller', ['Doctor', 'Poet', 'Builder'], 1],
        ['Who is known as the father of algebra?', 'Al-Khwarizmi', ['Ibn Sina', 'Al-Biruni', 'Ibn Battuta'], 2],
        ['Ibn al-Haytham is famous for his work on:', 'Light and how we see', ['Music', 'Farming', 'Cooking'], 3]
      ],
      fib: [
        ['The word "algorithm" comes from the name of ___.', 'Al-Khwarizmi', 2],
        ['Muslim scholars worked in the "House of Wisdom" in the city of ___.', 'Baghdad', 2],
        ['Ibn Sina wrote a famous book called "The ___ of Medicine".', 'Canon', 3]
      ],
      short: [
        ['Name two Muslim scientists and what they are famous for.', 'e.g. Ibn Sina – medicine; Al-Khwarizmi – algebra; Ibn al-Haytham – light; Ibn Battuta – travel.', 1],
        ['Why is learning important in Islam?', 'The first word revealed was "Iqra" (Read), and Islam teaches every Muslim to seek knowledge.', 2]
      ]
    },
    'Gandhara Civilization': { g: [4, 4],
      mcq: [
        ['Taxila was a great centre of learning in:', 'Gandhara', ['Egypt', 'Rome', 'China'], 1],
        ['Gandhara was mainly in the area of present-day:', 'Northern Pakistan (around Peshawar and Taxila)', ['Southern Sindh', 'The Balochistan coast', 'Southern India'], 2],
        ['Gandhara art is famous for its stone statues of:', 'The Buddha', ['Pharaohs', 'Roman emperors', 'Mughal kings'], 2],
        ['Gandhara art is a mix of local and ___ styles.', 'Greek', ['Chinese', 'Egyptian', 'Mughal'], 3]
      ],
      fib: [
        ['The old city of Taxila is near ___.', 'Islamabad', 1],
        ['Most Gandhara people followed ___.', 'Buddhism', 2],
        ['Today, Gandhara statues are kept in the Taxila and Peshawar ___.', 'museums', 2]
      ],
      short: [
        ['Why is Taxila important?', 'It was an ancient centre of learning; its ruins and museum tell us about the Gandhara civilization, and it is a World Heritage Site.', 1],
        ['What do Gandhara statues tell us about the past?', 'They show the people were skilled artists, followed Buddhism, and traded and mixed with the Greeks.', 3]
      ]
    },
    'The Delhi Sultanate': { g: [5, 5],
      mcq: [
        ['Qutb Minar is in:', 'Delhi', ['Lahore', 'Multan', 'Agra'], 1],
        ['Which Sultan of Delhi was a woman?', 'Razia Sultana', ['Iltutmish', 'Balban', 'Ibrahim Lodi'], 1],
        ['The Delhi Sultanate was founded in 1206 by:', 'Qutb-ud-din Aibak', ['Babur', 'Akbar', 'Alauddin Khilji'], 2],
        ['The last Sultan of Delhi, defeated at Panipat in 1526, was:', 'Ibrahim Lodi', ['Bahlol Lodi', 'Muhammad Tughlaq', 'Firoz Shah'], 3]
      ],
      fib: [
        ['Qutb-ud-din Aibak was once a slave, so his family is called the ___ dynasty.', 'Slave (Mamluk)', 2],
        ['The Delhi Sultanate ended in the year ___.', '1526', 2],
        ['Alauddin ___ stopped the Mongol attacks.', 'Khilji', 3]
      ],
      short: [
        ['Name two dynasties of the Delhi Sultanate.', 'Any two of: Slave, Khilji, Tughlaq, Sayyid, Lodi.', 1],
        ['Why is Razia Sultana remembered?', 'She was the first woman to rule the Delhi Sultanate; she was brave and a capable ruler.', 2]
      ]
    },
    'British Rule in the Subcontinent': { g: [6, 6],
      mcq: [
        ['The British first came to the subcontinent as:', 'Traders (East India Company)', ['Soldiers', 'Tourists', 'Teachers'], 1],
        ['The War of Independence was fought in:', '1857', ['1757', '1947', '1906'], 1],
        ['The Battle of Plassey (1757) was won by:', 'The British under Robert Clive', ['Tipu Sultan', 'Nawab Siraj-ud-Daulah', 'The Mughals'], 2],
        ['Which ruler of Mysore fought bravely against the British?', 'Tipu Sultan', ['Bahadur Shah Zafar', 'Ranjit Singh', 'Siraj-ud-Daulah'], 2]
      ],
      fib: [
        ['Tipu Sultan is known as the Tiger of ___.', 'Mysore', 2],
        ['After 1857, the subcontinent was ruled directly by the British ___.', 'Crown', 3],
        ['The British East India Company was set up in the year ___.', '1600', 3]
      ],
      short: [
        ['Why did the East India Company come to the subcontinent?', 'To trade in spices, cotton, silk and tea and make money.', 1],
        ['Give two causes of the War of Independence of 1857.', 'e.g. the greased cartridges, unfair taxes and laws, the British taking over states, and the end of Mughal power.', 2]
      ]
    },
    'Sir Syed & the Aligarh Movement': { g: [7, 7],
      mcq: [
        ['Sir Syed Ahmad Khan wanted Muslims to learn:', 'Modern education and English', ['Only farming', 'Only Persian poetry', 'Nothing new'], 1],
        ['Sir Syed founded the MAO College at Aligarh in:', '1875', ['1857', '1906', '1947'], 2],
        ['MAO College later became:', 'Aligarh Muslim University', ['Punjab University', 'Karachi University', 'Dhaka University'], 2],
        ['Sir Syed wrote a famous booklet on the causes of:', 'The War of 1857', ['The First World War', 'The Partition', 'The fall of Baghdad'], 3]
      ],
      fib: [
        ['Sir Syed is often called the father of the ___ Theory.', 'Two-Nation', 2],
        ['Sir Syed set up the Scientific ___ to translate books into Urdu.', 'Society', 2],
        ['Sir Syed started the magazine Tahzib-ul-___.', 'Akhlaq', 3]
      ],
      short: [
        ['Name two services of Sir Syed for the Muslims.', 'e.g. founded MAO College, set up the Scientific Society, wrote about the causes of 1857, started Tahzib-ul-Akhlaq.', 1],
        ['Why did Sir Syed think Muslims needed modern education?', 'After 1857 Muslims were left behind; modern education and English would help them get jobs and improve their condition.', 2]
      ]
    },
    'Road to Independence (1929–1947)': { g: [8, 8],
      mcq: [
        ['Pakistan came into being on:', '14 August 1947', ['23 March 1940', '3 June 1947', '15 August 1948'], 1],
        ['Quaid-e-Azam presented his Fourteen Points in:', '1929', ['1919', '1940', '1946'], 2],
        ['The 3rd June Plan of 1947 was announced by:', 'Lord Mountbatten', ['Lord Curzon', 'Lord Irwin', 'Lord Wavell'], 2],
        ['The Lahore Resolution of 1940 was moved by:', 'A. K. Fazlul Haq', ['Liaquat Ali Khan', 'Allama Iqbal', 'Sir Syed Ahmad Khan'], 3]
      ],
      fib: [
        ['The last Viceroy of British India was Lord ___.', 'Mountbatten', 2],
        ['The 1946 British plan to keep India united was the ___ Mission Plan.', 'Cabinet', 2],
        ['The Muslim League observed Direct Action Day in the year ___.', '1946', 3]
      ],
      short: [
        ['Why were the elections of 1945–46 important for the Muslim League?', 'The League won almost all Muslim seats, proving that Muslims wanted Pakistan and that the League spoke for them.', 2],
        ['What was decided in the 3rd June Plan?', 'British India would be divided into India and Pakistan; Punjab and Bengal would be split, and provinces would vote on which country to join.', 3]
      ]
    },
    'Our National Symbols': { g: [1, 1],
      mcq: [
        ['What colours are on the flag of Pakistan?', 'Green and white', ['Red and white', 'Blue and green', 'Green and yellow'], 1],
        ['What is the national flower of Pakistan?', 'Jasmine', ['Rose', 'Tulip', 'Sunflower'], 1],
        ['What is the national language of Pakistan?', 'Urdu', ['Punjabi', 'Sindhi', 'Pashto'], 1],
        ['What is the national animal of Pakistan?', 'Markhor', ['Lion', 'Tiger', 'Camel'], 2],
        ['What is the national bird of Pakistan?', 'Chukar partridge', ['Parrot', 'Peacock', 'Eagle'], 2]
      ],
      fib: [
        ['The flag of Pakistan has a crescent and a ___.', 'star', 1],
        ['We stand still when the national ___ is played.', 'anthem', 1],
        ['The national sport of Pakistan is ___.', 'hockey', 2]
      ],
      short: [
        ['Draw the flag of Pakistan and colour it.', 'A green flag with a white stripe on the left side, and a white crescent and star on the green part.', 1],
        ['Why do we respect our national flag?', 'It is the symbol of our country, our freedom and the people who worked for Pakistan.', 2]
      ]
    },
    'Historical Places of Pakistan': { g: [3, 3],
      mcq: [
        ['Minar-e-Pakistan is in which city?', 'Lahore', ['Karachi', 'Islamabad', 'Multan'], 1],
        ['Faisal Mosque is in:', 'Islamabad', ['Lahore', 'Peshawar', 'Quetta'], 1],
        ['Mazar-e-Quaid, the tomb of Quaid-e-Azam, is in:', 'Karachi', ['Lahore', 'Islamabad', 'Ziarat'], 1],
        ['Mohenjo-daro is in the province of:', 'Sindh', ['Punjab', 'Balochistan', 'Khyber Pakhtunkhwa'], 2],
        ['Which famous fort is in the city of Lahore?', 'Shahi Qila (Lahore Fort)', ['Rohtas Fort', 'Derawar Fort', 'Ranikot Fort'], 3]
      ],
      fib: [
        ['The Badshahi Mosque is in ___.', 'Lahore', 1],
        ['Quaid-e-Azam Residency is in Ziarat, in ___.', 'Balochistan', 2],
        ['Taxila is famous for its old ___ ruins and museum.', 'Buddhist', 3]
      ],
      short: [
        ['Name two historical places in Lahore.', 'Any two of: Badshahi Mosque, Lahore Fort, Minar-e-Pakistan, Shalimar Gardens.', 1],
        ['Why should we protect historical places?', 'They tell us about our history and culture, attract tourists, and once destroyed they cannot be replaced.', 2]
      ]
    },
    'Indus Valley Civilization': { g: [4, 4],
      mcq: [
        ['The Indus Valley Civilization grew along which river?', 'Indus', ['Nile', 'Ganges', 'Euphrates'], 1],
        ['Which is a famous city of the Indus Valley Civilization?', 'Mohenjo-daro', ['Lahore', 'Delhi', 'Kabul'], 1],
        ['Harappa is in which province of Pakistan?', 'Punjab', ['Sindh', 'Balochistan', 'Khyber Pakhtunkhwa'], 2],
        ['The people of Mohenjo-daro were famous for their:', 'Planned streets and drains', ['Tall skyscrapers', 'Iron bridges', 'Railways'], 2],
        ['About how old is the Indus Valley Civilization?', 'About 4,500 years', ['About 500 years', 'About 1,000 years', 'About 100 years'], 3]
      ],
      fib: [
        ['The houses of Mohenjo-daro were made of baked ___.', 'bricks', 1],
        ['The Great ___ of Mohenjo-daro was a large public pool.', 'Bath', 2],
        ['The Indus Valley people used stamp ___ to mark their goods.', 'seals', 3]
      ],
      short: [
        ['Why did people settle near the Indus River?', 'The river gave water for drinking and farming, fertile soil for crops, and a way to travel and trade.', 1],
        ['Write two things that show the Indus Valley people were well organised.', 'e.g. straight planned streets, covered drains, a big granary, houses of baked bricks.', 2]
      ]
    },
    'Arrival of Islam in the Subcontinent': { g: [5, 5],
      mcq: [
        ['Who conquered Sindh in 712 CE?', 'Muhammad bin Qasim', ['Mahmud Ghaznavi', 'Babur', 'Shahabuddin Ghori'], 1],
        ['Muhammad bin Qasim defeated which ruler of Sindh?', 'Raja Dahir', ['Raja Ranjit Singh', 'Prithviraj', 'Ashoka'], 2],
        ['Which region is called Bab-ul-Islam (Gateway of Islam)?', 'Sindh', ['Punjab', 'Bengal', 'Kashmir'], 2],
        ['Mahmud Ghaznavi came from:', 'Ghazni (Afghanistan)', ['Baghdad', 'Delhi', 'Makkah'], 2],
        ['Hazrat Data Ganj Bakhsh (Ali Hajveri), a great Sufi saint, is buried in:', 'Lahore', ['Multan', 'Ajmer', 'Karachi'], 3]
      ],
      fib: [
        ['Sufi saints spread Islam through love and ___ behaviour.', 'kind (good)', 1],
        ['The first Muslim traders came to the subcontinent by ___.', 'sea', 2],
        ['Muhammad bin Qasim was only about ___ years old when he came to Sindh.', '17', 3]
      ],
      short: [
        ['Why is Muhammad bin Qasim remembered with respect?', 'He brought Islam to Sindh and treated the local people fairly and kindly, giving them freedom of religion.', 1],
        ['How did Sufi saints help spread Islam in the subcontinent?', 'They lived simply, served the poor, taught love and equality, and their kindness drew many people to Islam.', 2]
      ]
    },
    'Pakistan After 1947': { g: [8, 8],
      mcq: [
        ['Who was the first Governor-General of Pakistan?', 'Quaid-e-Azam', ['Liaquat Ali Khan', 'Iskander Mirza', 'Ayub Khan'], 1],
        ['The present Constitution of Pakistan was made in:', '1973', ['1956', '1962', '1949'], 1],
        ['The Objectives Resolution was passed in:', '1949', ['1947', '1956', '1973'], 2],
        ['East Pakistan became Bangladesh in:', '1971', ['1965', '1958', '1977'], 2],
        ['Pakistan became a nuclear power in:', '1998', ['1974', '1988', '2001'], 3]
      ],
      fib: [
        ['The capital of Pakistan was moved from Karachi to ___.', 'Islamabad', 1],
        ["Pakistan's first constitution was made in ___.", '1956', 2],
        ['Liaquat Ali Khan was assassinated in 1951 in ___.', 'Rawalpindi', 3]
      ],
      short: [
        ['Name two problems Pakistan faced soon after independence.', 'e.g. looking after millions of refugees, no proper offices or money, division of assets, the Kashmir issue, the canal water dispute.', 1],
        ['Why is the Constitution of 1973 important?', 'It is the present constitution: it made Pakistan a parliamentary democracy and an Islamic republic, and it protects the rights of citizens.', 3]
      ]
    },
    'Our National Heroes': { g: [2, 2],
      mcq: [
        ['Who is known as Quaid-e-Azam, the Father of the Nation?', 'Muhammad Ali Jinnah', ['Allama Iqbal', 'Liaquat Ali Khan', 'Sir Syed Ahmad Khan'], 1],
        ['Who is the national poet of Pakistan?', 'Allama Muhammad Iqbal', ['Hafeez Jalandhari', 'Faiz Ahmed Faiz', 'Mirza Ghalib'], 1],
        ['Pakistan became independent on:', '14 August 1947', ['23 March 1940', '25 December 1876', '9 November 1877'], 1],
        ['Who wrote the national anthem of Pakistan?', 'Hafeez Jalandhari', ['Allama Iqbal', 'Quaid-e-Azam', 'Fatima Jinnah'], 2],
        ['Who is called Madar-e-Millat (Mother of the Nation)?', 'Fatima Jinnah', ['Malala Yousafzai', 'Bilquis Edhi', 'Bano Qudsia'], 2],
        ['Who was the first Prime Minister of Pakistan?', 'Liaquat Ali Khan', ['Muhammad Ali Jinnah', 'Allama Iqbal', 'Ayub Khan'], 3]
      ],
      fib: [
        ['Quaid-e-Azam was born in the city of ___.', 'Karachi', 1],
        ['Allama Iqbal was born in ___.', 'Sialkot', 2],
        ['Quaid-e-Azam was born on 25 ___ 1876.', 'December', 2],
        ['The national animal of Pakistan is the ___.', 'markhor', 3]
      ],
      short: [
        ['Write two things you know about Quaid-e-Azam.', 'e.g. He founded Pakistan and was its first Governor-General. He was born in Karachi on 25 December 1876.', 1],
        ['Why do we celebrate 14 August?', 'It is Independence Day: on 14 August 1947 Pakistan became a free country.', 2],
        ['How did Allama Iqbal help in the creation of Pakistan?', 'His poetry inspired the Muslims, and in his Allahabad Address (1930) he gave the idea of a separate Muslim homeland.', 3]
      ]
    },
    'Creation of Pakistan': { g: [7, 7],
      mcq: [
        ['The Lahore Resolution (Pakistan Resolution) was passed in:', '1940', ['1906', '1930', '1947'], 1],
        ['The All-India Muslim League was founded in 1906 in:', 'Dhaka', ['Lahore', 'Delhi', 'Karachi'], 2],
        ['Who gave the Allahabad Address in 1930?', 'Allama Iqbal', ['Quaid-e-Azam', 'Sir Syed Ahmad Khan', 'Liaquat Ali Khan'], 2],
        ['Minar-e-Pakistan stands where the ___ was passed.', 'Lahore Resolution', ['Objectives Resolution', 'Nehru Report', 'Delhi Proposals'], 2],
        ['Who founded the Muhammadan Anglo-Oriental College at Aligarh?', 'Sir Syed Ahmad Khan', ['Allama Iqbal', 'Quaid-e-Azam', 'Liaquat Ali Khan'], 3],
        ['Who first used the name "Pakistan" in 1933?', 'Choudhry Rahmat Ali', ['Allama Iqbal', 'Liaquat Ali Khan', 'Quaid-e-Azam'], 3]
      ],
      fib: [
        ['Pakistan Day is celebrated on 23 ___.', 'March', 1],
        ['The idea that Muslims and Hindus are two separate nations is called the ___ Theory.', 'Two-Nation', 2],
        ['The first Governor-General of Pakistan was ___.', 'Quaid-e-Azam Muhammad Ali Jinnah', 2],
        ['The Lahore Resolution was passed at Minto Park, now called ___ Park.', 'Iqbal', 3]
      ],
      short: [
        ['Why is 23 March 1940 important in our history?', 'The Lahore Resolution was passed, demanding a separate homeland for the Muslims of the subcontinent.', 1],
        ['What is the Two-Nation Theory?', 'Muslims and Hindus were two separate nations with different religions, cultures and ways of life, so Muslims needed their own homeland.', 2],
        ['Name two leaders of the Pakistan Movement and write one contribution of each.', 'e.g. Quaid-e-Azam led the Muslim League to independence; Allama Iqbal gave the idea of a separate Muslim state in 1930.', 3]
      ]
    },
    'The Mughal Empire': { g: [6, 6],
      mcq: [
        ['Who founded the Mughal Empire?', 'Babur', ['Akbar', 'Humayun', 'Aurangzeb'], 1],
        ['Which emperor built the Taj Mahal?', 'Shah Jahan', ['Akbar', 'Jahangir', 'Babur'], 1],
        ['Babur won the First Battle of Panipat in:', '1526', ['1556', '1605', '1707'], 2],
        ['The Badshahi Mosque in Lahore was built by:', 'Aurangzeb', ['Shah Jahan', 'Akbar', 'Babur'], 2],
        ['Who was the last Mughal emperor?', 'Bahadur Shah Zafar', ['Aurangzeb', 'Akbar II', 'Humayun'], 3]
      ],
      fib: [
        ['The Taj Mahal is in the city of ___.', 'Agra', 1],
        ['Babur defeated Ibrahim ___ at Panipat.', 'Lodi', 2],
        ['Shah Jahan built the ___ Gardens in Lahore.', 'Shalimar', 2],
        ['Humayun lost his empire for some years to Sher Shah ___.', 'Suri', 3]
      ],
      short: [
        ['Name three Mughal emperors in the correct order.', 'e.g. Babur, Humayun, Akbar (then Jahangir, Shah Jahan, Aurangzeb).', 1],
        ['Why is Akbar called "Akbar the Great"?', 'He made the empire bigger, set up a strong system of government and treated people of all religions fairly.', 2],
        ['Give two reasons why the Mughal Empire became weak after Aurangzeb.', 'e.g. weak rulers, wars over the throne, an empire too big to control, and the rise of the British East India Company.', 3]
      ]
    }
  },
  'Computer': {
    'Uses of a Computer': { g: [1, 1],
      mcq: [
        ['We can use a computer to:', 'Draw pictures', ['Cook food', 'Wash clothes', 'Water plants'], 1],
        ['A computer works with:', 'Electricity', ['Water', 'Petrol', 'Wind'], 1],
        ['A computer can play:', 'Videos and songs', ['Football', 'Outdoor cricket', 'Hide and seek'], 1],
        ['Which place uses computers to keep records of money?', 'Bank', ['Garden', 'River', 'Forest'], 2]
      ],
      fib: [
        ['A computer is a ___. (machine / animal)', 'machine', 1],
        ['We should not touch a computer with ___ hands.', 'wet', 1],
        ['A computer cannot think by ___. It follows our instructions.', 'itself', 3]
      ],
      short: [
        ['Write two things you can do on a computer.', 'e.g. draw, type, play learning games, watch videos.', 1],
        ['Name two places where computers are used.', 'e.g. school, bank, hospital, office, airport.', 2]
      ]
    },
    'Computer Care & Safety': { g: [2, 2],
      mcq: [
        ['We should keep food and drinks ___ the computer.', 'away from', ['on top of', 'inside', 'behind'], 1],
        ['How should we sit at the computer?', 'Straight, not too close to the screen', ['Very close to the screen', 'Lying down', 'Standing on the chair'], 1],
        ['Before switching off a computer, we should:', 'Shut it down properly', ['Pull out the plug', 'Hit the keys', 'Close the door'], 2],
        ['To keep dust away from a computer, we use a:', 'Dust cover', ['Wet cloth', 'Newspaper', 'Bucket of water'], 2]
      ],
      fib: [
        ['Use the computer with ___ hands. (clean / dirty)', 'clean', 1],
        ['We should take a ___ after using the computer for a long time.', 'break', 1],
        ['Never open the CPU without an ___.', 'adult', 2]
      ],
      short: [
        ['Write two rules for the computer lab.', 'e.g. no food or drinks, walk do not run, handle the mouse gently, switch off properly.', 1],
        ['Why should we not sit very close to the screen?', 'It strains our eyes and can cause headaches.', 2]
      ]
    },
    'Hardware & Software': { g: [3, 3],
      mcq: [
        ['Parts of a computer that we can touch are called:', 'Hardware', ['Software', 'Files', 'The Internet'], 1],
        ['Programs that tell the computer what to do are called:', 'Software', ['Hardware', 'Cables', 'Speakers'], 1],
        ['Which of these is software?', 'MS Paint', ['Keyboard', 'Mouse', 'Monitor'], 2],
        ['Windows is an example of an:', 'Operating system', ['Input device', 'Output device', 'Storage device'], 3]
      ],
      fib: [
        ['The keyboard is ___. (hardware / software)', 'hardware', 1],
        ['A game on a computer is ___. (hardware / software)', 'software', 2],
        ['Hardware cannot work without ___.', 'software', 2]
      ],
      short: [
        ['Write two examples of hardware and two of software.', 'Hardware: e.g. mouse, monitor. Software: e.g. Paint, Word, a game.', 1],
        ['Why does a computer need an operating system?', 'It starts and controls the computer, manages the hardware and lets us run other programs.', 3]
      ]
    },
    'Files & Folders': { g: [4, 4],
      mcq: [
        ['Work saved on a computer is called a:', 'File', ['Folder', 'Desk', 'Window'], 1],
        ['A folder is used to:', 'Keep files organised', ['Print files', 'Switch off the computer', 'Type letters'], 1],
        ['Deleted files first go to the:', 'Recycle Bin', ['Desktop', 'Printer', 'Start menu'], 2],
        ['To give a file a new name, we:', 'Rename it', ['Copy it', 'Print it', 'Shut down'], 2]
      ],
      fib: [
        ['The main screen we see after the computer starts is the ___.', 'desktop', 1],
        ['Small pictures on the desktop are called ___.', 'icons', 2],
        ['A folder inside another folder is called a ___.', 'subfolder', 3]
      ],
      short: [
        ['Why should we keep files in folders?', 'Files are organised and easy to find.', 1],
        ['Write the steps to make a new folder on the desktop.', 'Right-click on the desktop, choose New, then Folder, type a name and press Enter.', 2]
      ]
    },
    'Spreadsheets (MS Excel)': { g: [5, 5],
      mcq: [
        ['MS Excel is a:', 'Spreadsheet program', ['Drawing program', 'Web browser', 'Game'], 1],
        ['A box in a spreadsheet is called a:', 'Cell', ['Page', 'Slide', 'Window'], 1],
        ['Columns in Excel are named with:', 'Letters (A, B, C…)', ['Numbers', 'Colours', 'Pictures'], 2],
        ['Which formula adds the cells A1 to A5?', '=SUM(A1:A5)', ['=ADD(A1:A5)', '=A1-A5', '=TOTAL A1 A5'], 3]
      ],
      fib: [
        ['Rows in Excel are named with ___.', 'numbers', 1],
        ['Every formula in Excel starts with the ___ sign.', '=', 2],
        ['The ___ function finds the average of numbers.', 'AVERAGE', 3]
      ],
      short: [
        ['Write two uses of a spreadsheet.', 'e.g. keeping marks, making a budget, drawing charts.', 1],
        ['Write a formula to add the marks in cells B2, C2 and D2.', '=B2+C2+D2 or =SUM(B2:D2)', 2]
      ]
    },
    'Presentations (MS PowerPoint)': { g: [6, 6],
      mcq: [
        ['MS PowerPoint is used to make:', 'Presentations (slides)', ['Spreadsheets', 'Paint drawings', 'Websites'], 1],
        ['Each page in PowerPoint is called a:', 'Slide', ['Cell', 'Sheet', 'Tab'], 1],
        ['Movement effects between slides are called:', 'Transitions', ['Formulas', 'Folders', 'Fonts'], 2],
        ['To start a slide show from the beginning, press:', 'F5', ['F1', 'Ctrl + S', 'Esc'], 3]
      ],
      fib: [
        ['The first slide is usually the ___ slide.', 'title', 1],
        ['Ctrl + S is used to ___ the presentation.', 'save', 1],
        ['Movement effects on text or pictures inside a slide are called ___.', 'animations', 2]
      ],
      short: [
        ['Write the steps to add a new slide.', 'Click the Home tab, then click New Slide and choose a layout.', 1],
        ['Write three tips for a good presentation.', 'e.g. use few words, big clear text, helpful pictures, and practise before presenting.', 2]
      ]
    },
    'Binary Numbers': { g: [7, 7],
      mcq: [
        ['Computers store data using the ___ number system.', 'Binary', ['Decimal', 'Roman', 'Tally'], 1],
        ['Binary uses only the digits:', '0 and 1', ['0 to 9', '1 to 10', 'A to F'], 1],
        ['The binary number 11 equals ___ in decimal.', '3', ['11', '2', '4'], 2],
        ['The decimal number 6 in binary is:', '110', ['101', '111', '011'], 3]
      ],
      fib: [
        ['Each 0 or 1 in binary is called a ___.', 'bit', 1],
        ['8 bits make one ___.', 'byte', 2],
        ['The binary number 100 equals ___ in decimal.', '4', 2]
      ],
      short: [
        ['Why do computers use binary?', 'A computer is made of tiny electronic switches that are either off (0) or on (1).', 2],
        ['Convert 13 into binary. Show your working.', '13 = 8 + 4 + 1 → 1101', 3]
      ]
    },
    'Computer Networks': { g: [8, 8],
      mcq: [
        ['Two or more computers connected to share data make a:', 'Network', ['Folder', 'Program', 'Byte'], 1],
        ['Wi-Fi is a ___ connection.', 'Wireless', ['Wired', 'Paper', 'Disc'], 1],
        ['A network inside one school or building is a:', 'LAN', ['WAN', 'URL', 'CPU'], 2],
        ['Which device connects a home network to the Internet?', 'Router', ['Monitor', 'Scanner', 'Speaker'], 2],
        ['The Internet is the biggest example of a:', 'WAN', ['LAN', 'CPU', 'USB'], 3]
      ],
      fib: [
        ['LAN stands for Local Area ___.', 'Network', 1],
        ['Every device on the Internet has an ___ address.', 'IP', 2],
        ['A ___ protects a network from hackers.', 'firewall', 3]
      ],
      short: [
        ['Write two advantages of computer networks.', 'e.g. sharing files and printers, sharing the Internet, sending messages quickly.', 1],
        ['What is the difference between a LAN and a WAN?', 'A LAN covers a small area like a school; a WAN covers a large area like a country or the whole world.', 2]
      ]
    },
    'Mouse & Keyboard Skills': { g: [2, 2],
      mcq: [
        ['Which key do we press to put a space between words?', 'Space bar', ['Enter', 'Shift', 'Esc'], 1],
        ['Which key takes the cursor to a new line?', 'Enter', ['Space bar', 'Tab', 'Ctrl'], 1],
        ['Pressing the left mouse button two times quickly is called:', 'Double-click', ['Right-click', 'Drag', 'Scroll'], 2],
        ['Which key removes the letter to the left of the cursor?', 'Backspace', ['Delete', 'Enter', 'Shift'], 2],
        ['The small wheel on a mouse is used to:', 'Scroll up and down', ['Type letters', 'Switch off', 'Print'], 3]
      ],
      fib: [
        ['The mouse moves a small arrow called the ___ on the screen.', 'pointer (cursor)', 1],
        ['Keys with 0 to 9 on them are called ___ keys.', 'number', 2],
        ['Holding the mouse button down while moving the mouse is called ___.', 'dragging', 3]
      ],
      short: [
        ['Write two things we can do with a mouse.', 'e.g. point, click, double-click, drag, scroll.', 1],
        ['Why should we keep our fingers on the home row keys (A S D F and J K L ;)?', 'It helps us type faster and correctly without looking at the keys.', 3]
      ]
    },
    'Drawing with Paint': { g: [3, 3],
      mcq: [
        ['Which tool in Paint fills an area with colour?', 'Fill with colour (bucket)', ['Eraser', 'Pencil', 'Text'], 1],
        ['Which tool removes part of a drawing?', 'Eraser', ['Brush', 'Bucket', 'Magnifier'], 1],
        ['Which tool draws a straight line?', 'Line tool', ['Pencil', 'Brush', 'Spray'], 2],
        ['Which tool lets us write words on a picture?', 'Text tool (A)', ['Eraser', 'Fill', 'Select'], 2],
        ['To draw a perfect circle, we hold down the ___ key while drawing an oval.', 'Shift', ['Ctrl', 'Alt', 'Tab'], 3]
      ],
      fib: [
        ['Paint is a program for ___ pictures.', 'drawing', 1],
        ['To keep our drawing, we click ___.', 'Save', 1],
        ['The colours to choose from are shown in the colour ___.', 'palette', 2]
      ],
      short: [
        ['Name three tools in Paint.', 'Any three of: pencil, brush, eraser, fill (bucket), text, shapes, line, colour picker.', 1],
        ['Write the steps to save a drawing in Paint.', 'Click File, then Save. Type a name for the picture, choose a folder, then click Save.', 2]
      ]
    },
    'Word Processing': { g: [5, 5],
      mcq: [
        ['Which program is a word processor?', 'Microsoft Word', ['Microsoft Paint', 'Calculator', 'Google Chrome'], 1],
        ['Which shortcut makes text bold?', 'Ctrl + B', ['Ctrl + C', 'Ctrl + V', 'Ctrl + P'], 1],
        ['Ctrl + C is used to:', 'Copy', ['Cut', 'Paste', 'Close'], 2],
        ['Which button puts text in the middle of the line?', 'Center align', ['Bold', 'Underline', 'Bullets'], 2],
        ['To undo your last action, press:', 'Ctrl + Z', ['Ctrl + U', 'Ctrl + Y', 'Ctrl + X'], 3]
      ],
      fib: [
        ['Ctrl + V is used to ___ text.', 'paste', 1],
        ['A red wavy line under a word shows a ___ mistake.', 'spelling', 2],
        ['Ctrl + P is used to ___ a document.', 'print', 2]
      ],
      short: [
        ['Write the steps to change the colour of text in Word.', 'Select the text, click the Font Colour button (A) on the Home tab, and choose a colour.', 2],
        ['What is the difference between Cut and Copy?', 'Cut removes the text from its place so you can move it; Copy leaves the text and makes a copy to paste somewhere else.', 3]
      ]
    },
    'Internet & Email': { g: [6, 6],
      mcq: [
        ['The Internet is:', 'A worldwide network of computers', ['A single computer', 'A type of printer', 'A game'], 1],
        ['Which of these is a search engine?', 'Google', ['Microsoft Word', 'Paint', 'Excel'], 1],
        ['Which symbol is always used in an email address?', '@', ['#', '&', '%'], 1],
        ['Sending an email you received on to another person is called:', 'Forwarding', ['Replying', 'Deleting', 'Drafting'], 2],
        ['A file sent along with an email is called an:', 'Attachment', ['Inbox', 'Address', 'Subject'], 2]
      ],
      fib: [
        ['Emails we receive are stored in the ___.', 'inbox', 1],
        ['WWW stands for World Wide ___.', 'Web', 2],
        ['A harmful program that can damage a computer is called a ___.', 'virus', 2]
      ],
      short: [
        ['Write two uses of the Internet for students.', 'e.g. searching for information, online classes, sending email, watching educational videos.', 1],
        ['Why should you not open emails from people you do not know?', 'They may contain viruses or fake links (phishing) that can steal information or harm the computer.', 3]
      ]
    },
    'Programming Basics': { g: [8, 8],
      mcq: [
        ['A named box that stores a value in a program is a:', 'Variable', ['Loop', 'Bug', 'Comment'], 1],
        ['A mistake in a program is called a:', 'Bug', ['Loop', 'Variable', 'Byte'], 1],
        ['Which block lets a program make a choice?', 'If… else', ['Repeat', 'Print', 'Input'], 2],
        ['What does print("Hello") do in Python?', 'Shows Hello on the screen', ['Prints Hello on paper', 'Deletes Hello', 'Saves Hello in a file'], 2],
        ['In binary, the number 5 is written as:', '101', ['111', '110', '100'], 3]
      ],
      fib: [
        ['A ___ repeats instructions many times.', 'loop', 1],
        ['Finding and fixing mistakes in code is called ___.', 'debugging', 2],
        ['The binary number 1010 equals ___ in decimal.', '10', 3]
      ],
      short: [
        ['What is the difference between a "repeat" loop and an "if" block?', 'A loop repeats steps many times; an if block runs steps only when a condition is true.', 2],
        ['Write a short program (Scratch or Python) that asks for your name and says hello.', 'Python: name = input("What is your name? ") then print("Hello", name). Scratch: "ask [What is your name?] and wait", then "say (join [Hello ] (answer))".', 3]
      ]
    },
    'Parts of a Computer': { g: [1, 1],
      mcq: [
        ['Which part of a computer shows pictures and words?', 'Monitor', ['Keyboard', 'Mouse', 'Speaker'], 1],
        ['Which part do we use to type letters?', 'Keyboard', ['Monitor', 'Printer', 'Speaker'], 1],
        ['Which part lets us hear sound?', 'Speakers', ['Mouse', 'Keyboard', 'Scanner'], 1],
        ['Which part is called the brain of the computer?', 'CPU', ['Mouse', 'Monitor', 'Speaker'], 2],
        ['Which device prints our work on paper?', 'Printer', ['Scanner', 'Monitor', 'Webcam'], 2]
      ],
      fib: [
        ['We use the ___ to point and click.', 'mouse', 1],
        ['The longest key on the keyboard is the ___ bar.', 'space', 2],
        ['A computer is an ___ machine.', 'electronic', 2],
        ['The ___ key is used to type capital letters.', 'Shift (or Caps Lock)', 3]
      ],
      short: [
        ['Name four parts of a computer.', 'Monitor, keyboard, mouse and CPU (also speakers, printer).', 1],
        ['Write two ways a computer helps us.', 'e.g. learning, drawing, doing sums, talking to family far away.', 2],
        ['Write two rules for using a computer safely.', 'e.g. sit straight and not too close to the screen, keep food and drinks away, use it with dry hands, take breaks.', 3]
      ]
    },
    'Input, Output & Storage': { g: [4, 4],
      mcq: [
        ['Which of these is an input device?', 'Scanner', ['Printer', 'Monitor', 'Speaker'], 1],
        ['Which of these is an output device?', 'Printer', ['Keyboard', 'Microphone', 'Mouse'], 1],
        ['Which small device stores files and fits in a pocket?', 'USB flash drive', ['Monitor', 'Keyboard', 'Projector'], 2],
        ['RAM is a type of:', 'Temporary memory', ['Printer', 'Input device', 'Website'], 2],
        ['1 kilobyte (KB) is equal to:', '1024 bytes', ['100 bytes', '1000 bits', '8 bytes'], 3]
      ],
      fib: [
        ['We speak into the computer using a ___.', 'microphone', 1],
        ['The smallest unit of data is a ___.', 'bit', 2],
        ['8 bits make one ___.', 'byte', 2],
        ['The ___ disk is the main storage inside a computer.', 'hard', 3]
      ],
      short: [
        ['Name two input devices and two output devices.', 'Input: keyboard, mouse (scanner, microphone). Output: monitor, printer (speakers).', 1],
        ['What is the difference between hardware and software?', 'Hardware is the parts we can touch (mouse, monitor). Software is the programs that tell the computer what to do (Paint, Word).', 2],
        ['What is the difference between RAM and a hard disk?', 'RAM is fast, temporary memory that is cleared when the computer is switched off. The hard disk keeps files saved permanently.', 3]
      ]
    },
    'Algorithms & Online Safety': { g: [7, 7],
      mcq: [
        ['A step-by-step set of instructions to solve a problem is called:', 'An algorithm', ['A browser', 'A virus', 'A spreadsheet'], 1],
        ['Which of these is the strongest password?', 'T!ger_92#Moon', ['password', '123456', 'ali2012'], 1],
        ['In a flowchart, which shape shows a decision?', 'Diamond', ['Oval', 'Rectangle', 'Parallelogram'], 2],
        ['In a flowchart, which shape shows Start and End?', 'Oval', ['Diamond', 'Rectangle', 'Parallelogram'], 2],
        ['In Scratch, which block repeats instructions?', 'Repeat (loop)', ['Say', 'Show', 'Hide'], 2],
        ['A fake email that tries to steal your password is called:', 'Phishing', ['Coding', 'Streaming', 'Browsing'], 3]
      ],
      fib: [
        ['A program used to open websites, like Chrome, is called a web ___.', 'browser', 1],
        ['Repeating a set of steps again and again is called a ___.', 'loop', 2],
        ['A website address such as www.example.com is called a ___.', 'URL', 2],
        ['Being mean or hurtful to someone online is called ___.', 'cyberbullying', 3]
      ],
      short: [
        ['Write an algorithm (numbered steps) for making a cup of tea.', 'e.g. 1. Boil water 2. Put tea in a cup 3. Pour in the water 4. Add milk and sugar 5. Stir 6. Serve.', 1],
        ['Write three rules to stay safe online.', 'e.g. never share passwords or your address, do not talk to strangers, tell an adult if something upsets you.', 2],
        ['Draw a flowchart that checks whether a number is even or odd. Name the shapes you used.', 'Start (oval) → input number (parallelogram) → "Is number ÷ 2 remainder 0?" (diamond) → Yes: print "Even" / No: print "Odd" (parallelograms) → End (oval).', 3]
      ]
    }
  },
  'Islamic Studies': {
    'Good Manners (Adab)': { g: [1, 1],
      mcq: [
        ['What should we say when someone helps us?', 'JazakAllah (thank you)', ['Nothing', 'Go away', 'Ameen'], 1],
        ['We should eat with our:', 'Right hand', ['Left hand', 'Feet', 'Elbow'], 1],
        ['How should we talk to our parents?', 'Politely and kindly', ['Loudly', 'Rudely', 'Angrily'], 1],
        ['What should we do when an elder comes into the room?', 'Greet them with Salam', ['Ignore them', 'Shout', 'Run away'], 2]
      ],
      fib: [
        ['We should always speak the ___.', 'truth', 1],
        ['We should share our things with ___.', 'others', 1],
        ['A Muslim keeps his body and clothes ___.', 'clean', 2]
      ],
      short: [
        ['Write two good manners at the dinner table.', 'e.g. say Bismillah, eat with the right hand, do not waste food, say Alhamdulillah after eating.', 1],
        ['Why should we respect our elders?', 'The Holy Prophet (PBUH) taught us to respect elders, and they love and take care of us.', 2]
      ]
    },
    'Angels of Allah': { g: [2, 2],
      mcq: [
        ['Angels are made of:', 'Light (Noor)', ['Fire', 'Clay', 'Water'], 1],
        ['Which angel brought revelation to the Prophets?', 'Hazrat Jibraeel (AS)', ['Hazrat Mikaeel (AS)', 'Hazrat Israfeel (AS)', 'Hazrat Izraeel (AS)'], 1],
        ['Which angel will blow the trumpet on the Day of Judgement?', 'Hazrat Israfeel (AS)', ['Hazrat Jibraeel (AS)', 'Hazrat Mikaeel (AS)', 'Hazrat Izraeel (AS)'], 2],
        ['The angels who write down our good and bad deeds are called:', 'Kiraman Katibin', ['Munkar Nakir', 'Ansar', 'Muhajirun'], 3]
      ],
      fib: [
        ['Angels always ___ Allah. (obey / disobey)', 'obey', 1],
        ['Belief in angels is part of our ___.', 'faith (Iman)', 2],
        ['Hazrat ___ (AS) is in charge of rain and food.', 'Mikaeel', 2]
      ],
      short: [
        ['Name four great angels.', 'Hazrat Jibraeel, Hazrat Mikaeel, Hazrat Israfeel and Hazrat Izraeel (AS).', 1],
        ['Angels write down all our deeds. How should this change the way we behave?', 'We should try to do good deeds and stay away from bad ones, even when no one is watching.', 3]
      ]
    },
    'Islamic Months & Eids': { g: [3, 3],
      mcq: [
        ['How many months are there in the Islamic calendar?', '12', ['10', '11', '13'], 1],
        ['Eid-ul-Fitr is celebrated after the month of:', 'Ramadan', ['Muharram', 'Rajab', 'Shaban'], 1],
        ['The first month of the Islamic year is:', 'Muharram', ['Ramadan', 'Shawwal', 'Rajab'], 2],
        ['Eid-ul-Adha is celebrated in the month of:', 'Dhul Hijjah', ['Ramadan', 'Shawwal', 'Safar'], 2]
      ],
      fib: [
        ['The Islamic calendar follows the ___. (moon / sun)', 'moon', 1],
        ['On Eid-ul-Adha, Muslims sacrifice an animal to remember Hazrat ___ (AS).', 'Ibrahim', 2],
        ['Eid-ul-Fitr is on the first day of ___.', 'Shawwal', 3]
      ],
      short: [
        ['How do you celebrate Eid?', 'e.g. wear new clothes, offer Eid prayer, visit family, give and receive Eidi, help the poor.', 1],
        ['What is Sadqa-tul-Fitr and why is it given?', 'A charity given before the Eid prayer so that poor people can also celebrate Eid.', 3]
      ]
    },
    'Duas for Daily Life': { g: [4, 4],
      mcq: [
        ['What do we say when we start eating?', 'Bismillah', ['Alhamdulillah', 'Assalamu Alaikum', 'Ameen'], 1],
        ['What do we say after finishing a meal?', 'Alhamdulillah', ['Bismillah', 'Insha Allah', 'Astaghfirullah'], 1],
        ['When we plan to do something in the future, we say:', 'Insha Allah', ['Masha Allah', 'Astaghfirullah', 'Subhan Allah'], 2],
        ['When we ask Allah for forgiveness, we say:', 'Astaghfirullah', ['Masha Allah', 'Insha Allah', 'JazakAllah'], 2],
        ['When we see something beautiful, we say:', 'Masha Allah', ['Astaghfirullah', 'Inna lillahi', 'Bismillah'], 3]
      ],
      fib: [
        ['Dua means asking ___ for help.', 'Allah', 1],
        ['We say "Ameen" at the end of a ___.', 'dua', 2],
        ['"Rabbi zidni ilma" means "My Lord, increase me in ___."', 'knowledge', 3]
      ],
      short: [
        ['When can we make dua?', 'At any time, e.g. after Salah, before sleeping, before travelling, when we are worried or thankful.', 1],
        ['Write the meaning of "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar".', 'Our Lord, give us good in this world and good in the Hereafter, and save us from the punishment of the Fire.', 3]
      ]
    },
    'Rights of Parents & Neighbours': { g: [5, 5],
      mcq: [
        ['According to a Hadith, Paradise lies under the feet of:', 'Mothers', ['Teachers', 'Kings', 'Friends'], 1],
        ['If a neighbour is sick, we should:', 'Visit and help them', ['Ignore them', 'Make noise', 'Laugh at them'], 1],
        ['The Quran tells us not to say even ___ to our parents.', '"Uff"', ['"Thank you"', '"Salam"', '"Please"'], 2],
        ['The Holy Prophet (PBUH) said Hazrat Jibraeel (AS) advised him so much about the rights of ___ that he thought they would inherit.', 'Neighbours', ['Traders', 'Soldiers', 'Kings'], 3]
      ],
      fib: [
        ['We should obey our parents and treat them with ___.', 'kindness', 1],
        ['We should share food with our ___.', 'neighbours', 2],
        ['A true Muslim does not harm others with his ___ or his hands.', 'tongue', 3]
      ],
      short: [
        ['Write three ways to help your parents at home.', 'e.g. tidy my room, help in the kitchen, look after younger siblings, obey them.', 1],
        ['Write two rights of neighbours in Islam.', 'e.g. greet them, help them, visit them when sick, share food, do not trouble them.', 2]
      ]
    },
    'Hajj & Umrah': { g: [6, 6],
      mcq: [
        ['Hajj is performed in the city of:', 'Makkah', ['Madinah', 'Taif', 'Jeddah'], 1],
        ['Hajj is fard (compulsory) on a Muslim who is:', 'Healthy and can afford it', ['Under 10 years old', 'Too sick to travel', 'Not a Muslim'], 1],
        ['The simple white clothes worn for Hajj are called:', 'Ihram', ['Kafan', 'Jubbah', 'Abaya'], 2],
        ['Walking seven times around the Kaaba is called:', 'Tawaf', ["Sa'i", 'Wuquf', 'Rami'], 2],
        ['The most important day of Hajj is spent at the plain of:', 'Arafat', ['Mina', 'Muzdalifah', 'Uhud'], 3]
      ],
      fib: [
        ['Umrah can be performed at any time of the ___.', 'year', 1],
        ["Walking between Safa and ___ is called Sa'i.", 'Marwah', 2],
        ['Pilgrims throw pebbles at the pillars in ___.', 'Mina', 3]
      ],
      short: [
        ['What lesson of equality does Hajj teach?', 'Rich and poor, from every country, wear the same simple clothes and pray together as equals.', 1],
        ['What is the difference between Hajj and Umrah?', 'Hajj is fard once in a lifetime and done on set days in Dhul Hijjah; Umrah is Sunnah and can be done at any time.', 2]
      ]
    },
    'Great Women of Islam': { g: [7, 7],
      mcq: [
        ['Hazrat Khadijah (RA) was a successful:', 'Businesswoman (trader)', ['Soldier', 'Queen', 'Poet'], 1],
        ['Hazrat Fatimah (RA) was the daughter of:', 'The Holy Prophet (PBUH)', ['Hazrat Abu Bakr (RA)', 'Hazrat Umar (RA)', 'Hazrat Ali (RA)'], 1],
        ['Hazrat Aishah (RA) was the daughter of:', 'Hazrat Abu Bakr (RA)', ['Hazrat Umar (RA)', 'Hazrat Usman (RA)', 'Hazrat Ali (RA)'], 2],
        ['Hazrat Aishah (RA) is especially famous for:', 'Narrating many Hadith and teaching', ['Leading armies', 'Building ships', 'Ruling a kingdom'], 2]
      ],
      fib: [
        ['Hazrat Fatimah (RA) was married to Hazrat ___ (RA).', 'Ali', 1],
        ['The sons of Hazrat Fatimah (RA) were Hazrat Hasan (RA) and Hazrat ___ (RA).', 'Husain', 2],
        ['Hazrat Fatimah (RA) is known by the title al-___.', 'Zahra', 3]
      ],
      short: [
        ['How did Hazrat Khadijah (RA) support the Holy Prophet (PBUH)?', 'She was the first to believe in him, comforted him after the first revelation, and spent her wealth for Islam.', 2],
        ['What can we learn from Hazrat Aishah (RA)?', 'The value of seeking knowledge and teaching others; she taught many Companions about Islam.', 3]
      ]
    },
    'Hadith & Sunnah': { g: [8, 8],
      mcq: [
        ['The sayings and actions of the Holy Prophet (PBUH) are called:', 'Hadith', ['Surah', 'Ayah', 'Para'], 1],
        ['The most authentic book of Hadith is:', 'Sahih Bukhari', ['Bang-e-Dara', 'Shahnama', 'Diwan-e-Ghalib'], 2],
        ['Imam Bukhari was born in the city of:', 'Bukhara', ['Baghdad', 'Makkah', 'Cairo'], 2],
        ['The six main books of Hadith are called:', 'Sihah Sitta', ['Khulafa-e-Rashideen', 'Ashra Mubashra', 'Ahl-e-Bait'], 3]
      ],
      fib: [
        ['The way of life of the Holy Prophet (PBUH) is called the ___.', 'Sunnah', 1],
        ['Sahih Muslim was compiled by Imam ___.', 'Muslim', 2],
        ['The Quran and the ___ are the two main sources of Islamic teachings.', 'Sunnah (Hadith)', 2]
      ],
      short: [
        ['Write one Hadith you know and its meaning.', 'e.g. "Actions are judged by intentions" – Allah rewards us according to why we do something.', 1],
        ['Why is the Hadith important for understanding the Quran?', 'The Quran gives the commands; the Hadith shows how to follow them, e.g. how to offer Salah and give Zakat.', 3]
      ]
    },
    'Kalimah & Basic Beliefs': { g: [1, 1],
      mcq: [
        ['Who created us and everything around us?', 'Allah', ['People', 'The Sun', 'Angels'], 1],
        ['Who is the last Prophet of Allah?', 'Hazrat Muhammad (PBUH)', ['Hazrat Musa (AS)', 'Hazrat Isa (AS)', 'Hazrat Ibrahim (AS)'], 1],
        ['What is the holy book of Muslims?', 'The Holy Quran', ['The Torah', 'The Injeel', 'The Zabur'], 1],
        ['What do Muslims say when they meet each other?', 'Assalamu Alaikum', ['Bismillah', 'Alhamdulillah', 'Subhan Allah'], 2],
        ['What do we say before starting any work?', 'Bismillah', ['Alhamdulillah', 'Subhan Allah', 'Assalamu Alaikum'], 2]
      ],
      fib: [
        ['Allah is ___. (one / two)', 'one', 1],
        ['We say ___ after sneezing.', 'Alhamdulillah', 2],
        ['The first Kalimah is called Kalimah ___.', 'Tayyibah', 3]
      ],
      short: [
        ['Write two blessings of Allah that you are thankful for.', 'e.g. family, food, eyes to see, water, good health.', 1],
        ['Write the meaning of the first Kalimah.', 'There is no god but Allah, and Muhammad (PBUH) is the Messenger of Allah.', 2]
      ]
    },
    'Wudu & Salah': { g: [3, 3],
      mcq: [
        ['What do we do before offering Salah?', 'Wudu (ablution)', ['Eat food', 'Sleep', 'Play'], 1],
        ['How many daily prayers are there?', '5', ['3', '4', '6'], 1],
        ['Which prayer is offered at dawn?', 'Fajr', ['Isha', 'Asr', 'Maghrib'], 1],
        ['Which prayer is offered just after sunset?', 'Maghrib', ['Zuhr', 'Fajr', 'Isha'], 2],
        ['How many fard rakats are there in the Fajr prayer?', '2', ['3', '4', '1'], 3]
      ],
      fib: [
        ['The call to prayer is called the ___.', 'Azan (Adhan)', 1],
        ['In Salah we face the ___.', 'Qibla (Kaaba)', 2],
        ['The special Friday prayer is called ___.', "Jumu'ah", 2]
      ],
      short: [
        ['Name the five daily prayers in order.', 'Fajr, Zuhr, Asr, Maghrib and Isha.', 1],
        ['Write the steps of Wudu in order.', 'Niyyah and Bismillah, wash hands, rinse mouth, clean nose, wash face, wash arms up to elbows, wipe the head (masah), wash feet up to ankles.', 3]
      ]
    },
    'The Holy Quran': { g: [5, 5],
      mcq: [
        ['How many Surahs are there in the Holy Quran?', '114', ['100', '30', '99'], 1],
        ['How many Paras (Juz) does the Holy Quran have?', '30', ['20', '40', '114'], 1],
        ['Which is the first Surah of the Holy Quran?', 'Surah Al-Fatiha', ['Surah Al-Baqarah', 'Surah Al-Ikhlas', 'Surah An-Nas'], 1],
        ['Which is the longest Surah?', 'Surah Al-Baqarah', ['Surah Yaseen', 'Surah Al-Kauthar', 'Surah Al-Fatiha'], 2],
        ['Which is the shortest Surah?', 'Surah Al-Kauthar', ['Surah Al-Ikhlas', 'Surah An-Nas', 'Surah Al-Fatiha'], 3]
      ],
      fib: [
        ['The Holy Quran was revealed in the month of ___.', 'Ramadan', 1],
        ['The Quran was revealed over about ___ years.', '23', 2],
        ['The night the Quran was first revealed is called Laylat al-___.', 'Qadr', 3]
      ],
      short: [
        ['Write two ways to show respect to the Holy Quran.', 'e.g. do Wudu before touching it, keep it in a clean high place, listen quietly when it is recited, read it with care.', 1],
        ['Why do Muslims call the Quran a complete guide for life?', 'It teaches us how to worship Allah and how to live with others: honesty, kindness, justice and good manners.', 2]
      ]
    },
    'Prophets of Allah': { g: [6, 6],
      mcq: [
        ['Who was the first Prophet?', 'Hazrat Adam (AS)', ['Hazrat Nuh (AS)', 'Hazrat Ibrahim (AS)', 'Hazrat Musa (AS)'], 1],
        ['Which Prophet built the Ark?', 'Hazrat Nuh (AS)', ['Hazrat Yunus (AS)', 'Hazrat Isa (AS)', 'Hazrat Dawud (AS)'], 1],
        ['The Torah (Taurat) was given to:', 'Hazrat Musa (AS)', ['Hazrat Isa (AS)', 'Hazrat Dawud (AS)', 'Hazrat Ibrahim (AS)'], 2],
        ['The Zabur was given to:', 'Hazrat Dawud (AS)', ['Hazrat Sulaiman (AS)', 'Hazrat Musa (AS)', 'Hazrat Yusuf (AS)'], 2],
        ['Which Prophet built the Kaaba with his son Hazrat Ismail (AS)?', 'Hazrat Ibrahim (AS)', ['Hazrat Adam (AS)', 'Hazrat Nuh (AS)', 'Hazrat Musa (AS)'], 3]
      ],
      fib: [
        ['Hazrat Yunus (AS) was swallowed by a big ___.', 'fish (whale)', 1],
        ['The Injeel was revealed to Hazrat ___ (AS).', 'Isa', 2],
        ['The names of ___ Prophets are mentioned in the Holy Quran.', '25', 3]
      ],
      short: [
        ['Why did Allah send Prophets?', 'To guide people to worship one Allah and to teach them how to live good lives.', 1],
        ['What lesson do we learn from the story of Hazrat Ayub (AS)?', 'Patience: he stayed patient and thankful to Allah through illness and loss, and Allah rewarded him.', 3]
      ]
    },
    'Khulafa-e-Rashideen': { g: [8, 8],
      mcq: [
        ['Who was the first Caliph of Islam?', 'Hazrat Abu Bakr Siddiq (RA)', ['Hazrat Umar Farooq (RA)', 'Hazrat Usman Ghani (RA)', 'Hazrat Ali (RA)'], 1],
        ['Who was the fourth Caliph?', 'Hazrat Ali (RA)', ['Hazrat Usman (RA)', 'Hazrat Hasan (RA)', 'Hazrat Umar (RA)'], 1],
        ['Who was the second Caliph?', 'Hazrat Umar Farooq (RA)', ['Hazrat Abu Bakr (RA)', 'Hazrat Usman (RA)', 'Hazrat Ali (RA)'], 2],
        ['Which Caliph had standard copies of the Quran made and sent to different cities?', 'Hazrat Usman Ghani (RA)', ['Hazrat Umar (RA)', 'Hazrat Ali (RA)', 'Hazrat Abu Bakr (RA)'], 2],
        ['Which Caliph started the Hijri calendar?', 'Hazrat Umar Farooq (RA)', ['Hazrat Abu Bakr (RA)', 'Hazrat Usman (RA)', 'Hazrat Ali (RA)'], 3]
      ],
      fib: [
        ['There were ___ rightly guided Caliphs.', 'four', 1],
        ['Hazrat Ali (RA) is known as Asadullah, which means the ___ of Allah.', 'Lion', 2],
        ['Hazrat Abu Bakr (RA) had the Quran collected into one book on the advice of Hazrat ___ (RA).', 'Umar', 3]
      ],
      short: [
        ['Write two qualities of Hazrat Umar Farooq (RA) as a ruler.', 'e.g. strict justice, simple living, care for the poor (he walked at night to check on people), setting up the public treasury (Bait-ul-Mal).', 2],
        ['What can leaders today learn from the Khulafa-e-Rashideen?', 'Honesty, justice for everyone, simple living, taking advice (shura), and caring for the poor.', 3]
      ]
    },
    'Pillars of Islam': { g: [2, 2],
      mcq: [
        ['How many pillars of Islam are there?', '5', ['3', '4', '7'], 1],
        ['How many times a day do Muslims offer Salah?', '5', ['3', '2', '7'], 1],
        ['In which month do Muslims fast?', 'Ramadan', ['Shawwal', 'Muharram', 'Rajab'], 1],
        ['Hajj is performed in the city of:', 'Makkah', ['Madinah', 'Lahore', 'Taif'], 1],
        ['Which pillar means declaring faith in Allah and His Messenger (PBUH)?', 'Shahadah', ['Sawm', 'Zakat', 'Hajj'], 2],
        ['Zakat is usually ___ of savings kept for one year.', '2.5%', ['10%', '25%', '50%'], 3]
      ],
      fib: [
        ['Muslims face the ___ in Makkah when they pray.', 'Kaaba', 1],
        ['The first pillar of Islam is ___.', 'Shahadah (Kalimah)', 1],
        ['Fasting is called ___ in Arabic.', 'Sawm', 2],
        ['Hajj is performed in the month of ___.', 'Dhul Hijjah', 3]
      ],
      short: [
        ['Name the five pillars of Islam.', 'Shahadah, Salah, Zakat, Sawm and Hajj.', 1],
        ['Why do Muslims give Zakat?', 'It is a duty from Allah; it helps the poor and needy and purifies our wealth.', 2],
        ['How does fasting in Ramadan help us become better people?', 'It teaches patience and self-control, helps us feel the hunger of the poor, and brings us closer to Allah.', 3]
      ]
    },
    'Life of the Holy Prophet (PBUH)': { g: [4, 4],
      mcq: [
        ['In which city was the Holy Prophet (PBUH) born?', 'Makkah', ['Madinah', 'Taif', 'Jerusalem'], 1],
        ['Where did the first revelation come to the Holy Prophet (PBUH)?', 'Cave Hira', ['Cave Thawr', 'Mount Uhud', 'Mount Arafat'], 1],
        ['What was the name of the mother of the Holy Prophet (PBUH)?', 'Hazrat Aminah', ['Hazrat Khadijah', 'Hazrat Fatimah', 'Hazrat Halimah'], 2],
        ['Which angel brought the revelation?', 'Hazrat Jibraeel (AS)', ['Hazrat Mikaeel (AS)', 'Hazrat Israfeel (AS)', 'Hazrat Izraeel (AS)'], 2],
        ['The Holy Prophet (PBUH) was called Al-Amin, which means:', 'The Trustworthy', ['The Brave', 'The Rich', 'The Strong'], 2],
        ['Who was the first woman to accept Islam?', 'Hazrat Khadijah (RA)', ['Hazrat Aishah (RA)', 'Hazrat Fatimah (RA)', 'Hazrat Halimah (RA)'], 3]
      ],
      fib: [
        ['The father of the Holy Prophet (PBUH) was named ___.', 'Abdullah', 1],
        ['The first word of the first revelation was "___".', 'Iqra (Read)', 2],
        ['After his grandfather died, his uncle ___ looked after him.', 'Abu Talib', 2],
        ['The Holy Prophet (PBUH) was born in the Year of the ___.', 'Elephant', 3]
      ],
      short: [
        ['Write two good qualities of the Holy Prophet (PBUH).', 'e.g. he was always truthful (Al-Amin), kind, forgiving, and helped the poor.', 1],
        ['What happened in Cave Hira?', 'Hazrat Jibraeel (AS) brought the first revelation of the Quran: "Iqra" (Read), the start of Surah Al-Alaq.', 2],
        ['How can we follow the Sunnah of the Holy Prophet (PBUH) in daily life?', 'e.g. telling the truth, being kind to parents and neighbours, keeping clean, sharing food and saying Salam.', 3]
      ]
    },
    'Hijrah & Early Madinah': { g: [7, 7],
      mcq: [
        ['The Hijrah from Makkah to Madinah took place in:', '622 CE', ['570 CE', '610 CE', '632 CE'], 1],
        ['Who travelled with the Holy Prophet (PBUH) on the Hijrah?', 'Hazrat Abu Bakr (RA)', ['Hazrat Umar (RA)', 'Hazrat Ali (RA)', 'Hazrat Usman (RA)'], 1],
        ['The first mosque built in Islam was:', 'Masjid Quba', ['Masjid Nabawi', 'Masjid al-Haram', 'Masjid al-Aqsa'], 2],
        ['The Muslims of Madinah who helped the migrants were called:', 'Ansar', ['Muhajirun', 'Quraysh', 'Bedouins'], 2],
        ['About how many Muslims fought in the Battle of Badr?', '313', ['1000', '700', '3000'], 2],
        ['The Treaty of Hudaybiyyah was signed in:', '6 AH', ['2 AH', '8 AH', '10 AH'], 3]
      ],
      fib: [
        ['The Muslims who migrated from Makkah were called ___.', 'Muhajirun', 1],
        ['During the Hijrah, the Holy Prophet (PBUH) hid in Cave ___.', 'Thawr', 2],
        ['The Islamic calendar starts from the year of the ___.', 'Hijrah', 2],
        ['The Conquest of Makkah took place in ___ AH.', '8', 3]
      ],
      short: [
        ['Why did the Holy Prophet (PBUH) migrate to Madinah?', 'The Quraysh of Makkah troubled the Muslims and planned to harm him; the people of Madinah invited him and promised to protect Islam.', 1],
        ['What was the brotherhood (Mawakhat) of Madinah?', 'Each Ansari was made a brother of a Muhajir, sharing homes, food and work so the migrants could settle.', 2],
        ['Give two lessons we learn from the Charter (Misaq) of Madinah.', 'e.g. people of different faiths can live together in peace; everyone has rights and duties; disputes should be settled with justice.', 3]
      ]
    }
  }
};

// ---------- Helpers ----------
function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function ri(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
function shuffle(arr, rng) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
function frac(n, d) { var g = gcd(n, d); n = n / g; d = d / g; return d === 1 ? String(n) : n + '/' + d; }
function sgn(n) { return n < 0 ? '(' + n + ')' : String(n); }
function uniqueWrong(answer, cands, rng, maker) {
  var out = [], seen = {}; seen[answer] = true;
  for (var i = 0; i < cands.length && out.length < 3; i++) { var c = String(cands[i]); if (!seen[c]) { seen[c] = true; out.push(c); } }
  var guard = 0;
  while (out.length < 3 && guard++ < 50) { var m = String(maker()); if (!seen[m]) { seen[m] = true; out.push(m); } }
  return out;
}

// ---------- Maths question builders (new numbers every time) ----------
function addRange(grade, lv) { return [10, 20, 100, 1000, 10000][Math.min(grade, 4)] * (lv === 3 ? 2 : 1) / (lv === 1 ? 2 : 1); }
function mulTable(grade) { return grade <= 2 ? 5 : grade === 3 ? 10 : 12; }
// ---------- More Maths builders (one per topic) ----------
function numWords(n) {
  var o = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var t = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  if (n < 20) return o[n];
  if (n < 100) return t[Math.floor(n / 10)] + (n % 10 ? '-' + o[n % 10] : '');
  return o[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + numWords(n % 100) : '');
}
function fourDifferent(rng, max) {
  var seen = {}, out = [];
  while (out.length < 4) { var x = ri(rng, 1, max); if (!seen[x]) { seen[x] = true; out.push(x); } }
  return out;
}
function tenths(x) { return (x / 10).toFixed(1); }
var RATIOS = [[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5], [4, 5]];
var EXTRA = {
  'Counting & Comparing': {
    mcq: function (lv, rng) {
      var a = fourDifferent(rng, lv * 20 + 10), big = Math.max.apply(null, a);
      return ['Which is the biggest number?', String(big), a.filter(function (x) { return x !== big; }).map(String)];
    },
    fib: function (lv, rng) {
      var n = ri(rng, 2, lv * 20 + 8);
      return rng() < 0.5 ? ['The number that comes just after ' + n + ' is ___', String(n + 1)] : ['The number that comes just before ' + n + ' is ___', String(n - 1)];
    },
    short: function (lv, rng) {
      var a = fourDifferent(rng, lv * 20 + 10);
      return ['Write these numbers from smallest to biggest: ' + a.join(', '), a.slice().sort(function (p, q) { return p - q; }).join(', ')];
    }
  },
  'Place Value': {
    mcq: function (lv, rng) {
      var h = ri(rng, 1, 9), t = ri(rng, 1, 9), o = ri(rng, 0, 9), n = lv === 1 ? t * 10 + o : h * 100 + t * 10 + o;
      if (n >= 100 && rng() < 0.5) {
        return ['In ' + n + ', what is the value of the hundreds digit?', String(h * 100), uniqueWrong(String(h * 100), [h, h * 10, t * 10], rng, function () { return ri(rng, 1, 9) * 100; })];
      }
      return ['In ' + n + ', what is the value of the tens digit?', String(t * 10), uniqueWrong(String(t * 10), [t, t * 100, o], rng, function () { return ri(rng, 1, 9) * 10; })];
    },
    fib: function (lv, rng) {
      var h = ri(rng, 1, 9), t = ri(rng, 1, 9), o = ri(rng, 0, 9);
      return lv === 1 ? [t + ' tens and ' + o + ' ones = ___', String(t * 10 + o)] : [h + ' hundreds, ' + t + ' tens and ' + o + ' ones = ___', String(h * 100 + t * 10 + o)];
    },
    short: function (lv, rng) {
      var h = ri(rng, 1, 9), t = ri(rng, 1, 9), o = ri(rng, 1, 9), n = lv === 1 ? t * 10 + o : h * 100 + t * 10 + o;
      var exp = n >= 100 ? (h * 100) + ' + ' + (t * 10) + ' + ' + o : (t * 10) + ' + ' + o;
      return ['Write ' + n + ' in expanded form and in words.', exp + '; ' + numWords(n)];
    }
  },
  'Money': {
    mcq: function (lv, rng) {
      var a = ri(rng, 5, lv * 30 + 15), b = ri(rng, 5, lv * 30 + 15), s = a + b;
      return ['A pencil costs Rs. ' + a + ' and an eraser costs Rs. ' + b + '. How much do both cost together?', 'Rs. ' + s, uniqueWrong('Rs. ' + s, ['Rs. ' + (s + 10), 'Rs. ' + Math.abs(a - b), 'Rs. ' + (s - 1)], rng, function () { return 'Rs. ' + (s + ri(rng, -9, 9)); })];
    },
    fib: function (lv, rng) {
      var paid = lv === 3 ? 500 : 100, c = ri(rng, 10, paid - 5);
      return ['You pay Rs. ' + paid + ' for a toy that costs Rs. ' + c + '. You get back Rs. ___', String(paid - c)];
    },
    short: function (lv, rng) {
      var x = ri(rng, 2, lv + 3), p = ri(rng, 2, 9) * 5, tot = x * p, paid = Math.ceil((tot + 1) / 100) * 100;
      return ['Sara buys ' + x + ' notebooks at Rs. ' + p + ' each. She pays with Rs. ' + paid + '. How much do the notebooks cost, and how much change does she get?', x + ' × ' + p + ' = Rs. ' + tot + '. Change = ' + paid + ' − ' + tot + ' = Rs. ' + (paid - tot) + '.'];
    }
  },
  'Area & Perimeter': {
    mcq: function (lv, rng) {
      var l = ri(rng, 3, 5 + lv * 4), w = ri(rng, 2, l - 1), p = 2 * (l + w);
      return ['What is the perimeter of a rectangle ' + l + ' cm long and ' + w + ' cm wide?', p + ' cm', uniqueWrong(p + ' cm', [(l * w) + ' cm', (l + w) + ' cm', (2 * l + w) + ' cm'], rng, function () { return (p + ri(rng, -6, 6)) + ' cm'; })];
    },
    fib: function (lv, rng) {
      var s = ri(rng, 2, 4 + lv * 3);
      return ['The area of a square with sides of ' + s + ' cm is ___ cm²', String(s * s)];
    },
    short: function (lv, rng) {
      var l = ri(rng, 5, 20), w = ri(rng, 3, l - 1);
      return ['A garden is ' + l + ' m long and ' + w + ' m wide. How much fencing is needed to go all around it, and what is its area?', 'Perimeter = 2 × (' + l + ' + ' + w + ') = ' + (2 * (l + w)) + ' m of fencing. Area = ' + l + ' × ' + w + ' = ' + (l * w) + ' m².'];
    }
  },
  'Decimals': {
    mcq: function (lv, rng) {
      var a = ri(rng, 11, 10 + lv * 30), b = ri(rng, 11, 10 + lv * 30), s = a + b;
      return ['What is ' + tenths(a) + ' + ' + tenths(b) + '?', tenths(s), uniqueWrong(tenths(s), [tenths(s + 10), tenths(s - 1), tenths(s + 1)], rng, function () { return tenths(s + ri(rng, -15, 15)); })];
    },
    fib: function (lv, rng) {
      if (lv === 1 || rng() < 0.5) { var k = ri(rng, 1, 9); return ['Write ' + k + '/10 as a decimal: ___', '0.' + k]; }
      var n = ri(rng, 11, 99); if (n % 10 === 0) n++;
      return ['Write ' + n + '/100 as a decimal: ___', '0.' + n];
    },
    short: function (lv, rng) {
      var a = ri(rng, 11, 49), b = ri(rng, 11, 49);
      return ['Ali ran ' + tenths(a) + ' km on Monday and ' + tenths(b) + ' km on Tuesday. How far did he run in all, and how much further did he run on the longer day?', 'Total = ' + tenths(a) + ' + ' + tenths(b) + ' = ' + tenths(a + b) + ' km. Difference = ' + tenths(Math.abs(a - b)) + ' km.'];
    }
  },
  'Ratio': {
    mcq: function (lv, rng) {
      var r = RATIOS[ri(rng, 0, RATIOS.length - 1)], k = ri(rng, 2, lv * 3 + 2), ans = r[0] + ' : ' + r[1];
      return ['Write the ratio ' + (r[0] * k) + ' : ' + (r[1] * k) + ' in its simplest form.', ans, uniqueWrong(ans, [r[1] + ' : ' + r[0], (r[0] + 1) + ' : ' + r[1], r[0] + ' : ' + (r[1] + 1)], rng, function () { return ri(rng, 1, 5) + ' : ' + ri(rng, 6, 9); })];
    },
    fib: function (lv, rng) {
      var r = RATIOS[ri(rng, 0, RATIOS.length - 1)], k = ri(rng, 2, lv * 4 + 2), T = (r[0] + r[1]) * k * 10;
      return ['Rs. ' + T + ' is shared between Ali and Sara in the ratio ' + r[0] + ' : ' + r[1] + '. Ali gets Rs. ___', String(r[0] * k * 10)];
    },
    short: function (lv, rng) {
      var r = RATIOS[ri(rng, 0, RATIOS.length - 1)], k = ri(rng, 3, 8), N = (r[0] + r[1]) * k;
      return ['In a class, the ratio of boys to girls is ' + r[0] + ' : ' + r[1] + '. There are ' + N + ' students. How many boys and how many girls are there?', 'Total parts = ' + (r[0] + r[1]) + '; one part = ' + N + ' ÷ ' + (r[0] + r[1]) + ' = ' + k + '. Boys = ' + (r[0] * k) + ', girls = ' + (r[1] * k) + '.'];
    }
  },
  'Squares & Square Roots': {
    mcq: function (lv, rng) {
      var n = ri(rng, 2, 5 + lv * 5), sq = n * n;
      return ['What is ' + n + '²?', String(sq), uniqueWrong(String(sq), [n * 2, sq + n, (n + 1) * (n + 1)], rng, function () { return sq + ri(rng, -9, 9); })];
    },
    fib: function (lv, rng) {
      var n = ri(rng, 2, 5 + lv * 5);
      return ['√' + (n * n) + ' = ___', String(n)];
    },
    short: function (lv, rng) {
      var s = ri(rng, 4, 20);
      return ['A square field has an area of ' + (s * s) + ' m². How long is each side, and what is its perimeter?', 'Side = √' + (s * s) + ' = ' + s + ' m. Perimeter = 4 × ' + s + ' = ' + (4 * s) + ' m.'];
    }
  },
  'Algebraic Expressions': {
    mcq: function (lv, rng) {
      var a = ri(rng, 2, 9), b = ri(rng, 2, 9), c = ri(rng, 1, 12);
      if (lv === 1) return ['Simplify: ' + a + 'x + ' + b + 'x', (a + b) + 'x', uniqueWrong((a + b) + 'x', [(a * b) + 'x', (a + b) + 'x²', (a + b + 1) + 'x'], rng, function () { return ri(rng, 2, 20) + 'x'; })];
      if (lv === 2) return ['Simplify: ' + a + 'x + ' + c + ' + ' + b + 'x', (a + b) + 'x + ' + c, uniqueWrong((a + b) + 'x + ' + c, [(a + b + c) + 'x', (a + b) + 'x', (a + c) + 'x + ' + b], rng, function () { return ri(rng, 2, 20) + 'x + ' + ri(rng, 1, 12); })];
      return ['Expand: ' + a + '(x + ' + c + ')', a + 'x + ' + (a * c), uniqueWrong(a + 'x + ' + (a * c), [a + 'x + ' + c, 'x + ' + (a * c), (a + c) + 'x'], rng, function () { return a + 'x + ' + ri(rng, 1, 99); })];
    },
    fib: function (lv, rng) {
      var a = ri(rng, 2, 9), c = ri(rng, 1, 12), v = ri(rng, 2, 9);
      return ['If x = ' + v + ', then ' + a + 'x − ' + c + ' = ___', String(a * v - c)];
    },
    short: function (lv, rng) {
      var a = ri(rng, 2, 9), w = ri(rng, 2, 9), v = ri(rng, 2, 8);
      return ['A rectangle is (x + ' + a + ') cm long and ' + w + ' cm wide. Write an expression for its perimeter, then find the perimeter when x = ' + v + '.', 'Perimeter = 2(x + ' + a + ') + 2 × ' + w + ' = 2x + ' + (2 * a + 2 * w) + '. When x = ' + v + ': ' + (2 * v + 2 * a + 2 * w) + ' cm.'];
    }
  }
};

function mathMcq(topic, lv, rng, grade) {
  if (EXTRA[topic]) return EXTRA[topic].mcq(lv, rng, grade);
  if (topic === 'Percentages') {
    var pcts = lv === 1 ? [10, 50] : lv === 2 ? [20, 25, 75] : [5, 15, 35, 45];
    var pc = pcts[ri(rng, 0, pcts.length - 1)], pn = ri(rng, 2, 20) * 20, pa = pc * pn / 100;
    return ['What is ' + pc + '% of ' + pn + '?', String(pa), uniqueWrong(String(pa), [pa + 10, pn - pa, pc * pn / 10], rng, function () { return Math.abs(pa + ri(rng, -8, 8) * 5); })];
  }
  if (topic === 'Addition & Subtraction') {
    var M = addRange(grade, lv), a0 = ri(rng, 1, M), b0 = ri(rng, 1, M), add = rng() < 0.5;
    if (!add && b0 > a0) { var t0 = a0; a0 = b0; b0 = t0; }
    var an = add ? a0 + b0 : a0 - b0;
    return ['What is ' + a0 + (add ? ' + ' : ' − ') + b0 + '?', String(an), uniqueWrong(String(an), [an + 1, Math.abs(an - 1), an + 10], rng, function () { return Math.abs(an + ri(rng, -5, 5)); })];
  }
  if (topic === 'Multiplication & Division') {
    var T = mulTable(grade), m1 = lv === 3 && grade >= 4 ? ri(rng, 11, 50) : ri(rng, 2, T), m2 = ri(rng, 2, lv === 1 ? Math.min(T, 5) : T), dv = grade >= 3 && rng() < 0.4;
    var mans = dv ? m1 : m1 * m2;
    return [dv ? 'What is ' + (m1 * m2) + ' ÷ ' + m2 + '?' : 'What is ' + m1 + ' × ' + m2 + '?', String(mans), uniqueWrong(String(mans), [mans + m2, Math.abs(mans - 1), m1 + m2], rng, function () { return mans + ri(rng, -6, 6); })];
  }
  if (topic === 'Fractions') {
    if (lv === 1) {
      var d = ri(rng, 5, 12), a = ri(rng, 1, d - 2), b = ri(rng, 1, d - a - 1);
      var ans = frac(a + b, d);
      return ['What is ' + a + '/' + d + ' + ' + b + '/' + d + '?', ans, uniqueWrong(ans, [(a + b) + '/' + (d + d), frac(a + b + 1, d), frac(Math.abs(a - b) || 1, d)], rng, function () { return ri(rng, 1, 9) + '/' + d; })];
    }
    if (lv === 2) {
      var ds = [2, 3, 4, 5, 6], d1 = ds[ri(rng, 0, 4)], d2 = ds[ri(rng, 0, 4)];
      if (d1 === d2) d2 = d1 === 6 ? 4 : d1 + 1;
      var ans2 = frac(d2 + d1, d1 * d2);
      return ['What is 1/' + d1 + ' + 1/' + d2 + '?', ans2, uniqueWrong(ans2, ['2/' + (d1 + d2), '1/' + (d1 + d2), frac(2, d1 * d2)], rng, function () { return ri(rng, 1, 7) + '/' + ri(rng, 6, 15); })];
    }
    var p = ri(rng, 1, 4), q = ri(rng, p + 1, 7), r = ri(rng, 1, 4), s = ri(rng, r + 1, 9);
    var ans3 = frac(p * r, q * s);
    return ['What is ' + p + '/' + q + ' × ' + r + '/' + s + '?', ans3, uniqueWrong(ans3, [(p + r) + '/' + (q + s), frac(p * s, q * r), frac(p * r, q + s)], rng, function () { return ri(rng, 1, 9) + '/' + ri(rng, 10, 40); })];
  }
  if (topic === 'Integers') {
    var R = lv === 1 ? 10 : lv === 2 ? 25 : 60;
    var x = ri(rng, -R, R), y = ri(rng, -R, -1), op = lv === 3 && rng() < 0.5 ? '−' : '+';
    var ans4 = op === '+' ? x + y : x - y;
    return ['What is ' + sgn(x) + ' ' + op + ' ' + sgn(y) + '?', String(ans4), uniqueWrong(String(ans4), [-ans4, ans4 + 2, op === '+' ? x - y : x + y], rng, function () { return ans4 + ri(rng, -9, 9); })];
  }
  var xv = ri(rng, 2, lv === 1 ? 12 : 20), k = ri(rng, 2, 9), c = ri(rng, 1, 15);
  var qtext = lv === 1 ? 'Solve: x + ' + c + ' = ' + (xv + c) : lv === 2 ? 'Solve: ' + k + 'x = ' + (k * xv) : 'Solve: ' + k + 'x + ' + c + ' = ' + (k * xv + c);
  return [qtext, 'x = ' + xv, uniqueWrong('x = ' + xv, ['x = ' + (xv + c), 'x = ' + (xv + 1), 'x = ' + (xv * 2)], rng, function () { return 'x = ' + ri(rng, 1, 30); })];
}
function mathFib(topic, lv, rng, grade) {
  if (EXTRA[topic]) return EXTRA[topic].fib(lv, rng, grade);
  if (topic === 'Percentages') {
    var fr = [['1/2', '50%'], ['1/4', '25%'], ['3/4', '75%'], ['1/5', '20%'], ['2/5', '40%'], ['1/10', '10%'], ['3/10', '30%'], ['7/10', '70%']][ri(rng, 0, 7)];
    return rng() < 0.5 ? ['Write ' + fr[0] + ' as a percentage: ___', fr[1]] : [fr[1] + ' written as a fraction in its simplest form is ___', fr[0]];
  }
  if (topic === 'Addition & Subtraction') {
    var M = addRange(grade, lv), a0 = ri(rng, 1, M), b0 = ri(rng, 1, M);
    return rng() < 0.5 ? [a0 + ' + ___ = ' + (a0 + b0), String(b0)] : [(a0 + b0) + ' − ' + a0 + ' = ___', String(b0)];
  }
  if (topic === 'Multiplication & Division') {
    var T = mulTable(grade), m1 = ri(rng, 2, T), m2 = ri(rng, 2, T);
    return grade >= 3 && rng() < 0.5 ? [(m1 * m2) + ' ÷ ' + m1 + ' = ___', String(m2)] : [m1 + ' × ___ = ' + (m1 * m2), String(m2)];
  }
  if (topic === 'Fractions') {
    var m = ri(rng, 2, lv === 1 ? 4 : 9), n = ri(rng, 1, 4), d = ri(rng, n + 1, 7);
    if (gcd(n, d) !== 1) { n = 1; }
    return ['Write ' + (n * m) + '/' + (d * m) + ' in its simplest form: ___', n + '/' + d];
  }
  if (topic === 'Integers') {
    var R = lv === 1 ? 6 : lv === 2 ? 12 : 20, a = ri(rng, -R, -1), b = ri(rng, 2, R);
    return lv === 3 ? [sgn(a * b) + ' ÷ ' + sgn(b) + ' = ___', String(a)] : [sgn(a) + ' × ' + b + ' = ___', String(a * b)];
  }
  var xv = ri(rng, 2, 10), k = ri(rng, 2, lv === 1 ? 5 : 9), c = ri(rng, 1, 12);
  return ['If x = ' + xv + ', then ' + k + 'x + ' + c + ' = ___', String(k * xv + c)];
}
function mathShort(topic, lv, rng, grade) {
  if (EXTRA[topic]) return EXTRA[topic].short(lv, rng, grade);
  if (topic === 'Percentages') {
    var price = ri(rng, 5, 40) * 100, off = [10, 20, 25, 50][ri(rng, 0, 3)], save = price * off / 100;
    return ['A pair of shoes costs Rs. ' + price + '. The shop gives a ' + off + '% discount. How much money is saved, and what is the new price? Show your working.', off + '% of ' + price + ' = Rs. ' + save + ' saved. New price = ' + price + ' − ' + save + ' = Rs. ' + (price - save) + '.'];
  }
  if (topic === 'Addition & Subtraction') {
    var M = addRange(grade, lv), a0 = ri(rng, 2, M), b0 = ri(rng, 1, a0);
    return rng() < 0.5
      ? ['Hina had ' + a0 + ' stickers. Her friend gave her ' + b0 + ' more. How many stickers does Hina have now?', a0 + ' + ' + b0 + ' = ' + (a0 + b0) + ' stickers']
      : ['There were ' + a0 + ' birds on a tree. ' + b0 + ' flew away. How many birds are left?', a0 + ' − ' + b0 + ' = ' + (a0 - b0) + ' birds'];
  }
  if (topic === 'Multiplication & Division') {
    var T = mulTable(grade), m1 = ri(rng, 2, T), m2 = ri(rng, 2, T);
    return grade >= 3 && rng() < 0.5
      ? [(m1 * m2) + ' mangoes are shared equally among ' + m1 + ' children. How many mangoes does each child get?', (m1 * m2) + ' ÷ ' + m1 + ' = ' + m2 + ' mangoes each']
      : ['There are ' + m1 + ' boxes with ' + m2 + ' pencils in each box. How many pencils are there in all?', m1 + ' × ' + m2 + ' = ' + (m1 * m2) + ' pencils'];
  }
  if (topic === 'Fractions') {
    var d = 8, a = ri(rng, 1, 3), b = ri(rng, 1, 4);
    return ['Ali ate ' + a + '/' + d + ' of a pizza and Sara ate ' + b + '/' + d + '. What fraction of the pizza was eaten, and what fraction is left? Show your working.', a + '/8 + ' + b + '/8 = ' + frac(a + b, 8) + ' eaten; 1 − ' + frac(a + b, 8) + ' = ' + frac(8 - a - b, 8) + ' left.'];
  }
  if (topic === 'Integers') {
    var night = -ri(rng, 2, lv * 6), rise = ri(rng, 5, 15 + lv * 3);
    return ['At night the temperature in Skardu was ' + night + '°C. By noon it rose by ' + rise + '°C. What was the temperature at noon? Show your working.', night + ' + ' + rise + ' = ' + (night + rise) + '°C'];
  }
  var xv = ri(rng, 3, 15), k = lv === 1 ? 2 : ri(rng, 2, 5), c = ri(rng, 3, 12);
  return ['I think of a number, multiply it by ' + k + ' and add ' + c + '. The answer is ' + (k * xv + c) + '. Write an equation and find the number.', k + 'x + ' + c + ' = ' + (k * xv + c) + ' → ' + k + 'x = ' + (k * xv) + ' → x = ' + xv];
}

// ---------- The worksheet builder ----------
function buildWorksheet(subject, topic, level, counts, seed, grade) {
  var rng = makeRng(seed * 9973 + level * 31 + grade * 7 + topic.length);
  var letters = ['a', 'b', 'c', 'd'];
  var raw = { mcq: [], fib: [], short: [] };
  if (BANK[subject][topic].gen) {
    var kind = BANK[subject][topic].gen;
    // younger grades get gentler fractions
    var ml = kind === 'Fractions' ? Math.max(1, Math.min(level, grade - 3)) : level;
    // make questions, trying again if the same question comes up twice
    var fresh = function (list, make, n) {
      var seen = {};
      for (var i = 0; i < n; i++) {
        var q = make(), tries = 0;
        while (seen[q[0]] && tries++ < 30) q = make();
        seen[q[0]] = true;
        list.push(q);
      }
    };
    fresh(raw.mcq, function () { return mathMcq(kind, ml, rng, grade); }, counts.mcq);
    fresh(raw.fib, function () { return mathFib(kind, ml, rng, grade); }, counts.fib);
    fresh(raw.short, function () { return mathShort(kind, ml, rng, grade); }, counts.short);
  } else {
    var t = BANK[subject][topic];
    var pick = function (list, n) {
      // shuffle, then put the questions closest to the chosen level first
      var s = shuffle(list, rng).map(function (it, idx) { return { it: it, idx: idx }; });
      s.sort(function (p, q) { var lp = p.it[p.it.length - 1], lq = q.it[q.it.length - 1]; return (Math.abs(lp - level) - Math.abs(lq - level)) || (p.idx - q.idx); });
      return s.slice(0, n).map(function (x) { return x.it; });
    };
    raw.mcq = pick(t.mcq, counts.mcq);
    raw.fib = pick(t.fib, counts.fib);
    raw.short = pick(t.short, counts.short);
  }
  return {
    mcq: raw.mcq.map(function (m, i) {
      var opts = shuffle([m[1]].concat(m[2]), rng);
      var keyIdx = opts.indexOf(m[1]);
      return { n: i + 1, q: m[0], answer: m[1], keyLetter: letters[keyIdx], opts: opts.map(function (o, oi) { return { letter: letters[oi], text: o }; }) };
    }),
    fib: raw.fib.map(function (f, i) { return { n: i + 1, q: f[0].replace('___', '______________'), answer: f[1] }; }),
    short: raw.short.map(function (s, i) { return { n: i + 1, q: s[0], answer: s[1] }; })
  };
}

// ---------- Word download: builds a Word-compatible document ----------
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function buildDoc(ws, meta, withKey, color) {
  var line = '<p style="margin:2pt 0">__________________________________________________________________</p>';
  var h = [];
  h.push('<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>' + esc(meta.title) + '</title>');
  h.push('<style>body{font-family:Calibri,Arial,sans-serif;font-size:12pt;color:#16203A} h1{font-size:20pt;margin:2pt 0 6pt} h2{font-size:14pt;color:' + color + ';margin:16pt 0 2pt} .tag{color:' + color + ';font-weight:bold;font-size:10pt} .note{color:#535C70;font-size:10pt;margin:0 0 6pt} td{padding:1pt 18pt 1pt 12pt;font-size:11.5pt}</style></head><body>');
  h.push('<p class="tag">' + esc(meta.tag) + '</p><h1>' + esc(meta.title) + '</h1>');
  h.push('<p>Name: ________________________ &nbsp;&nbsp; Date: ______________ &nbsp;&nbsp; Score: ______ / ' + meta.total + '</p><hr>');
  if (ws.mcq.length) {
    h.push('<h2>Section A · Multiple choice</h2><p class="note">Circle the correct answer. (1 mark each)</p>');
    ws.mcq.forEach(function (q) {
      var o = q.opts.map(function (x) { return '<td>(' + x.letter + ') ' + esc(x.text) + '</td>'; });
      h.push('<p style="margin:8pt 0 2pt"><b>' + q.n + '.</b> ' + esc(q.q) + '</p><table><tr>' + o[0] + o[1] + '</tr><tr>' + o[2] + o[3] + '</tr></table>');
    });
  }
  if (ws.fib.length) {
    h.push('<h2>Section B · Fill in the blanks</h2><p class="note">Write the missing word or number. (1 mark each)</p>');
    ws.fib.forEach(function (q) { h.push('<p style="margin:8pt 0"><b>' + q.n + '.</b> ' + esc(q.q) + '</p>'); });
  }
  if (ws.short.length) {
    h.push('<h2>Section C · Short answers</h2><p class="note">Answer in 2–3 sentences or show your working. (3 marks each)</p>');
    ws.short.forEach(function (q) { h.push('<p style="margin:10pt 0 2pt"><b>' + q.n + '.</b> ' + esc(q.q) + '</p>' + line + line + line); });
  }
  if (withKey) {
    h.push('<br clear="all" style="page-break-before:always"><h1 style="color:' + color + '">Answer sheet</h1><p class="tag">' + esc(meta.title) + '</p>');
    if (ws.mcq.length) { h.push('<h2>Section A</h2>'); ws.mcq.forEach(function (q) { h.push('<p style="margin:2pt 0">' + q.n + '. (' + q.keyLetter + ') ' + esc(q.answer) + '</p>'); }); }
    if (ws.fib.length) { h.push('<h2>Section B</h2>'); ws.fib.forEach(function (q) { h.push('<p style="margin:2pt 0">' + q.n + '. ' + esc(q.answer) + '</p>'); }); }
    if (ws.short.length) { h.push('<h2>Section C</h2>'); ws.short.forEach(function (q) { h.push('<p style="margin:2pt 0">' + q.n + '. ' + esc(q.answer) + '</p>'); }); }
  }
  h.push('<p class="note" style="text-align:center;margin-top:24pt">Made with PaperPal – The AI Worksheet Maker</p></body></html>');
  return h.join('');
}

function buildPlain(ws, meta, withKey) {
  var t = [meta.tag, meta.title, '', 'Name: ____________   Date: ________   Score: ____ / ' + meta.total, ''];
  if (ws.mcq.length) { t.push('Section A · Multiple choice (1 mark each)'); ws.mcq.forEach(function (q) { t.push(q.n + '. ' + q.q); t.push('   ' + q.opts.map(function (o) { return '(' + o.letter + ') ' + o.text; }).join('   ')); }); t.push(''); }
  if (ws.fib.length) { t.push('Section B · Fill in the blanks (1 mark each)'); ws.fib.forEach(function (q) { t.push(q.n + '. ' + q.q); }); t.push(''); }
  if (ws.short.length) { t.push('Section C · Short answers (3 marks each)'); ws.short.forEach(function (q) { t.push(q.n + '. ' + q.q, '______________________________', '______________________________'); }); t.push(''); }
  if (withKey) {
    t.push('ANSWER SHEET');
    ws.mcq.forEach(function (q) { t.push('A' + q.n + '. (' + q.keyLetter + ') ' + q.answer); });
    ws.fib.forEach(function (q) { t.push('B' + q.n + '. ' + q.answer); });
    ws.short.forEach(function (q) { t.push('C' + q.n + '. ' + q.answer); });
  }
  return t.join('\n');
}

// Each subject has its own colour (all pass contrast with white text)
var SUBJECT_COLORS = {
  'Science': '#0F766E', 'English': '#7A3FC2', 'Geography': '#0369A1', 'Maths': '#BE185D',
  'History': '#C2410C', 'Computer': '#4338CA', 'Islamic Studies': '#166534'
};
var LEVEL_COLORS = ['#15803D', '#B45309', '#B91C1C'];

