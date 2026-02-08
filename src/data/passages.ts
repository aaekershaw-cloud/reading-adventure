// Reading Passages for Reading Adventure
// Organized by level (1-20) with comprehension questions

export interface ComprehensionQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  type: 'literal' | 'inferential' | 'vocabulary';
}

export interface ReadingPassage {
  id: string;
  title: string;
  text: string;
  level: number;
  wordCount: number;
  comprehensionQuestions: ComprehensionQuestion[];
}

export const passages: ReadingPassage[] = [
  // ===== LEVEL 1 =====
  {
    id: 'p-1-01',
    title: 'My Cat',
    text: 'I see a cat. The cat is big. The cat can sit.',
    level: 1,
    wordCount: 14,
    comprehensionQuestions: [
      { question: 'What do I see?', options: ['A dog', 'A cat', 'A hat'], correctAnswer: 1, type: 'literal' },
      { question: 'Is the cat big or little?', options: ['Big', 'Little', 'Red'], correctAnswer: 0, type: 'literal' },
    ],
  },
  {
    id: 'p-1-02',
    title: 'Go Up',
    text: 'I can go up. We go up and up. It is fun to go up.',
    level: 1,
    wordCount: 16,
    comprehensionQuestions: [
      { question: 'Where do we go?', options: ['Down', 'Up', 'In'], correctAnswer: 1, type: 'literal' },
      { question: 'Is it fun?', options: ['Yes', 'No', 'Maybe'], correctAnswer: 0, type: 'literal' },
    ],
  },
  {
    id: 'p-1-03',
    title: 'Red Hat',
    text: 'I see a hat. The hat is red. I like the red hat.',
    level: 1,
    wordCount: 15,
    comprehensionQuestions: [
      { question: 'What color is the hat?', options: ['Blue', 'Red', 'Green'], correctAnswer: 1, type: 'literal' },
      { question: 'Do I like the hat?', options: ['Yes', 'No', 'Maybe'], correctAnswer: 0, type: 'inferential' },
    ],
  },
  {
    id: 'p-1-04',
    title: 'My Dog',
    text: 'I have a dog. My dog can run. My dog is my friend.',
    level: 1,
    wordCount: 15,
    comprehensionQuestions: [
      { question: 'What can my dog do?', options: ['Fly', 'Run', 'Swim'], correctAnswer: 1, type: 'literal' },
      { question: 'Is the dog a friend?', options: ['Yes', 'No', 'Maybe'], correctAnswer: 0, type: 'literal' },
    ],
  },

  // ===== LEVEL 2 =====
  {
    id: 'p-2-01',
    title: 'At the Park',
    text: 'We go to the park. I can run and play. The sun is big and hot. We have fun at the park.',
    level: 2,
    wordCount: 24,
    comprehensionQuestions: [
      { question: 'Where do we go?', options: ['The store', 'The park', 'Home'], correctAnswer: 1, type: 'literal' },
      { question: 'What is the sun like?', options: ['Big and hot', 'Small and cold', 'Dark'], correctAnswer: 0, type: 'literal' },
      { question: 'Do they have fun?', options: ['Yes', 'No', 'We do not know'], correctAnswer: 0, type: 'literal' },
    ],
  },
  {
    id: 'p-2-02',
    title: 'A Big Fish',
    text: 'I see a big fish. The fish is in the water. It can swim fast. I like the fish.',
    level: 2,
    wordCount: 21,
    comprehensionQuestions: [
      { question: 'Where is the fish?', options: ['In the sky', 'In the water', 'On the land'], correctAnswer: 1, type: 'literal' },
      { question: 'How does the fish swim?', options: ['Slow', 'Fast', 'Not at all'], correctAnswer: 1, type: 'literal' },
    ],
  },
  {
    id: 'p-2-03',
    title: 'My Bed',
    text: 'I get in my bed. My bed is soft. I like to sleep. Good night!',
    level: 2,
    wordCount: 17,
    comprehensionQuestions: [
      { question: 'What is the bed like?', options: ['Hard', 'Soft', 'Big'], correctAnswer: 1, type: 'literal' },
      { question: 'What does the child like to do?', options: ['Run', 'Sleep', 'Eat'], correctAnswer: 1, type: 'literal' },
    ],
  },

  // ===== LEVEL 3 =====
  {
    id: 'p-3-01',
    title: 'The Little Frog',
    text: 'A little frog sat on a log. The frog was green. It could hop and hop. The frog jumped into the pond with a big splash!',
    level: 3,
    wordCount: 27,
    comprehensionQuestions: [
      { question: 'What color was the frog?', options: ['Red', 'Blue', 'Green'], correctAnswer: 2, type: 'literal' },
      { question: 'Where did the frog sit?', options: ['On a rock', 'On a log', 'In the grass'], correctAnswer: 1, type: 'literal' },
      { question: 'Where did the frog jump?', options: ['Into the pond', 'Over the log', 'Into the tree'], correctAnswer: 0, type: 'literal' },
    ],
  },
  {
    id: 'p-3-02',
    title: 'Fun with Friends',
    text: 'Tom and Mia play in the sun. They run and jump. They kick a ball. Tom and Mia are very good friends. They play every day.',
    level: 3,
    wordCount: 28,
    comprehensionQuestions: [
      { question: 'Who plays together?', options: ['Tom and Sam', 'Tom and Mia', 'Mia and Kim'], correctAnswer: 1, type: 'literal' },
      { question: 'What do they kick?', options: ['A rock', 'A ball', 'A can'], correctAnswer: 1, type: 'literal' },
      { question: 'How often do they play?', options: ['Once a week', 'Every day', 'Never'], correctAnswer: 1, type: 'literal' },
    ],
  },
  {
    id: 'p-3-03',
    title: 'A Rainy Day',
    text: 'It is a rainy day. The sky is gray. We can not go out to play. We sit by the window and look at the rain come down.',
    level: 3,
    wordCount: 28,
    comprehensionQuestions: [
      { question: 'What is the weather like?', options: ['Sunny', 'Rainy', 'Snowy'], correctAnswer: 1, type: 'literal' },
      { question: 'Why can they not go out?', options: ['It is dark', 'It is raining', 'They are tired'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 4 =====
  {
    id: 'p-4-01',
    title: 'The Lost Kitten',
    text: 'Sam found a little kitten under a bush. The kitten was cold and wet. Sam picked it up and took it home. He gave the kitten some warm milk. The kitten purred and fell asleep in his lap.',
    level: 4,
    wordCount: 40,
    comprehensionQuestions: [
      { question: 'Where did Sam find the kitten?', options: ['In a box', 'Under a bush', 'In the road'], correctAnswer: 1, type: 'literal' },
      { question: 'What did Sam give the kitten?', options: ['Water', 'Food', 'Warm milk'], correctAnswer: 2, type: 'literal' },
      { question: 'How did the kitten feel at the end?', options: ['Happy and safe', 'Scared', 'Cold'], correctAnswer: 0, type: 'inferential' },
    ],
  },
  {
    id: 'p-4-02',
    title: 'Going to the Store',
    text: 'Mom and I went to the store. We needed bread and apples. I helped Mom push the cart. At the store, I saw my friend Jake. We said hello and waved. Then Mom and I went home.',
    level: 4,
    wordCount: 39,
    comprehensionQuestions: [
      { question: 'What did they need at the store?', options: ['Bread and apples', 'Milk and eggs', 'Cake and candy'], correctAnswer: 0, type: 'literal' },
      { question: 'Who did they see at the store?', options: ['Dad', 'Jake', 'The teacher'], correctAnswer: 1, type: 'literal' },
      { question: 'Was the child helpful?', options: ['Yes', 'No', 'We do not know'], correctAnswer: 0, type: 'inferential' },
    ],
  },
  {
    id: 'p-4-03',
    title: 'My Best Friend',
    text: 'My best friend is Lily. She has brown hair and a nice smile. We like to draw pictures together. Sometimes we trade our drawings. Lily always makes me laugh. I am glad she is my friend.',
    level: 4,
    wordCount: 38,
    comprehensionQuestions: [
      { question: 'What do they like to do together?', options: ['Sing songs', 'Draw pictures', 'Play soccer'], correctAnswer: 1, type: 'literal' },
      { question: 'What does Lily have?', options: ['Red hair', 'Brown hair', 'Blonde hair'], correctAnswer: 1, type: 'literal' },
      { question: 'How does the narrator feel about Lily?', options: ['Sad', 'Angry', 'Glad'], correctAnswer: 2, type: 'inferential' },
    ],
  },

  // ===== LEVEL 5 =====
  {
    id: 'p-5-01',
    title: 'The Brave Little Bird',
    text: 'A small bird sat in a nest high up in a tree. The wind blew hard, but the bird held on tight. When the storm passed, the bird sang a happy song. The other birds came back and joined in. The forest was full of music again.',
    level: 5,
    wordCount: 48,
    comprehensionQuestions: [
      { question: 'Where was the bird\'s nest?', options: ['On the ground', 'High up in a tree', 'By the river'], correctAnswer: 1, type: 'literal' },
      { question: 'What happened during the storm?', options: ['The bird flew away', 'The bird held on tight', 'The bird fell down'], correctAnswer: 1, type: 'literal' },
      { question: 'Why is the bird called brave?', options: ['It sang loudly', 'It stayed through the storm', 'It found food'], correctAnswer: 1, type: 'inferential' },
    ],
  },
  {
    id: 'p-5-02',
    title: 'Stars in the Sky',
    text: 'At night, the sky is full of stars. Each star is very far away. Some stars look bright, and some look dim. If you look closely, you might see shapes in the stars. People call these shapes constellations. My favorite constellation looks like a big bear.',
    level: 5,
    wordCount: 48,
    comprehensionQuestions: [
      { question: 'When can you see stars?', options: ['In the morning', 'At night', 'At noon'], correctAnswer: 1, type: 'literal' },
      { question: 'What are shapes in the stars called?', options: ['Planets', 'Constellations', 'Galaxies'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What does the favorite constellation look like?', options: ['A dog', 'A fish', 'A big bear'], correctAnswer: 2, type: 'literal' },
    ],
  },
  {
    id: 'p-5-03',
    title: 'The School Garden',
    text: 'Our class planted a garden at school. We put seeds in the dirt and watered them every day. After two weeks, tiny green shoots came up. We were so excited! Soon we will have tomatoes, beans, and sunflowers. Taking care of a garden takes patience.',
    level: 5,
    wordCount: 46,
    comprehensionQuestions: [
      { question: 'What did the class plant?', options: ['Flowers only', 'A garden', 'Trees'], correctAnswer: 1, type: 'literal' },
      { question: 'How long did it take for shoots to appear?', options: ['One day', 'Two weeks', 'One month'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "patience" mean in this story?', options: ['Being fast', 'Waiting without getting upset', 'Being strong'], correctAnswer: 1, type: 'vocabulary' },
    ],
  },

  // ===== LEVEL 6 =====
  {
    id: 'p-6-01',
    title: 'Dolphins at Play',
    text: 'Dolphins are amazing animals that live in the ocean. They swim together in groups called pods. Dolphins are very smart and can learn tricks. They talk to each other using clicks and whistles. Baby dolphins stay close to their mothers for many years. Dolphins love to jump and play in the waves.',
    level: 6,
    wordCount: 53,
    comprehensionQuestions: [
      { question: 'What is a group of dolphins called?', options: ['A herd', 'A flock', 'A pod'], correctAnswer: 2, type: 'vocabulary' },
      { question: 'How do dolphins talk to each other?', options: ['With words', 'Using clicks and whistles', 'They cannot talk'], correctAnswer: 1, type: 'literal' },
      { question: 'Why do baby dolphins stay near their mothers?', options: ['For protection and learning', 'They are lazy', 'They cannot swim'], correctAnswer: 0, type: 'inferential' },
    ],
  },
  {
    id: 'p-6-02',
    title: 'The Treasure Map',
    text: 'Jake found an old map in the attic. The map had an X on it with the words "treasure here." Jake showed it to his sister Grace. They decided to follow the map. It led them through the yard, past the big oak tree, and to the garden shed. Inside the shed, they found a box. It was full of old coins and a note from their grandfather!',
    level: 6,
    wordCount: 66,
    comprehensionQuestions: [
      { question: 'Where did Jake find the map?', options: ['In the basement', 'In the attic', 'At school'], correctAnswer: 1, type: 'literal' },
      { question: 'Who went on the treasure hunt with Jake?', options: ['His brother', 'His friend', 'His sister Grace'], correctAnswer: 2, type: 'literal' },
      { question: 'Who probably made the treasure map?', options: ['Jake', 'A pirate', 'Their grandfather'], correctAnswer: 2, type: 'inferential' },
    ],
  },
  {
    id: 'p-6-03',
    title: 'How Butterflies Grow',
    text: 'A butterfly starts its life as a tiny egg. When the egg hatches, a caterpillar comes out. The caterpillar eats leaves and grows bigger. Then it makes a hard shell around itself called a chrysalis. Inside the chrysalis, the caterpillar changes completely. After some time, a beautiful butterfly comes out with colorful wings!',
    level: 6,
    wordCount: 54,
    comprehensionQuestions: [
      { question: 'What is a chrysalis?', options: ['A type of leaf', 'A hard shell the caterpillar makes', 'A baby butterfly'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What comes out of the egg first?', options: ['A butterfly', 'A caterpillar', 'A moth'], correctAnswer: 1, type: 'literal' },
      { question: 'What is the correct order of a butterfly\'s life?', options: ['Egg, chrysalis, caterpillar, butterfly', 'Egg, caterpillar, chrysalis, butterfly', 'Caterpillar, egg, butterfly, chrysalis'], correctAnswer: 1, type: 'literal' },
    ],
  },

  // ===== LEVEL 7 =====
  {
    id: 'p-7-01',
    title: 'The Clever Crow',
    text: 'There was once a thirsty crow who found a tall pitcher with water at the bottom. The crow could not reach the water with its beak. It thought for a while and had an idea. The crow began dropping small stones into the pitcher, one by one. As the stones piled up, the water level rose higher and higher. Finally, the crow could reach the water and drink. Sometimes, thinking carefully solves problems better than being strong.',
    level: 7,
    wordCount: 76,
    comprehensionQuestions: [
      { question: 'What was the crow\'s problem?', options: ['It was hungry', 'It could not reach the water', 'It was lost'], correctAnswer: 1, type: 'literal' },
      { question: 'How did the crow solve its problem?', options: ['It broke the pitcher', 'It dropped stones to raise the water', 'It asked another bird for help'], correctAnswer: 1, type: 'literal' },
      { question: 'What lesson does this story teach?', options: ['Being strong is most important', 'Clever thinking can solve problems', 'Birds are smarter than people'], correctAnswer: 1, type: 'inferential' },
    ],
  },
  {
    id: 'p-7-02',
    title: 'Life on the Space Station',
    text: 'Astronauts on the International Space Station live in a very unusual way. Because there is no gravity, everything floats! Astronauts must strap themselves into sleeping bags so they do not drift away at night. They eat food from special pouches and drink through straws so liquids do not float around the cabin. Exercise is very important in space because muscles and bones get weaker without gravity. Astronauts exercise for about two hours every day.',
    level: 7,
    wordCount: 75,
    comprehensionQuestions: [
      { question: 'Why does everything float on the space station?', options: ['Because it is windy', 'Because there is no gravity', 'Because things are light'], correctAnswer: 1, type: 'literal' },
      { question: 'Why do astronauts exercise so much?', options: ['For fun', 'Because muscles get weaker without gravity', 'They are bored'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "unusual" mean in this passage?', options: ['Normal', 'Not normal; different', 'Exciting'], correctAnswer: 1, type: 'vocabulary' },
    ],
  },
  {
    id: 'p-7-03',
    title: 'The Rain Forest',
    text: 'Rain forests are found in warm parts of the world. They get a lot of rain, sometimes over 80 inches per year! Rain forests have more kinds of animals and plants than any other place on Earth. The trees grow so tall and thick that very little sunlight reaches the forest floor. Many animals, like monkeys, toucans, and tree frogs, live high up in the tree tops. Scientists believe there are still thousands of species in rain forests that have not been discovered yet.',
    level: 7,
    wordCount: 83,
    comprehensionQuestions: [
      { question: 'Where are rain forests found?', options: ['In cold places', 'In warm parts of the world', 'Only in Africa'], correctAnswer: 1, type: 'literal' },
      { question: 'Why is the forest floor dark?', options: ['There are no windows', 'Trees block the sunlight', 'It rains all the time'], correctAnswer: 1, type: 'inferential' },
      { question: 'What does "species" mean?', options: ['A type of tree', 'A kind of animal or plant', 'A weather pattern'], correctAnswer: 1, type: 'vocabulary' },
    ],
  },

  // ===== LEVEL 8 =====
  {
    id: 'p-8-01',
    title: 'The Underground City',
    text: 'Deep beneath a city in Turkey lies an ancient underground world called Derinkuyu. Thousands of years ago, people carved rooms and tunnels out of soft rock. The underground city had homes, churches, schools, and even stables for animals. It could hold up to 20,000 people! The tunnels had heavy stone doors that could be rolled shut to keep out enemies. Air shafts brought fresh air down to the lowest levels. People used these underground cities to hide during times of danger, sometimes staying underground for months at a time.',
    level: 8,
    wordCount: 92,
    comprehensionQuestions: [
      { question: 'Where is Derinkuyu located?', options: ['Egypt', 'Turkey', 'Greece'], correctAnswer: 1, type: 'literal' },
      { question: 'Why did people build underground cities?', options: ['For fun', 'To hide from enemies', 'To stay cool'], correctAnswer: 1, type: 'literal' },
      { question: 'What were the air shafts used for?', options: ['To let in light', 'To bring in fresh air', 'To send messages'], correctAnswer: 1, type: 'inferential' },
    ],
  },
  {
    id: 'p-8-02',
    title: 'Coral Reefs in Danger',
    text: 'Coral reefs are sometimes called the rainforests of the sea. They are home to more than 25% of all ocean species, even though they cover less than 1% of the ocean floor. Corals may look like rocks, but they are actually tiny living animals. They build hard skeletons around themselves, and over time, these skeletons form huge reefs. Sadly, coral reefs around the world are in danger. Warmer ocean temperatures cause corals to turn white and die, a process called coral bleaching. Pollution and overfishing also hurt reefs. Scientists are working hard to find ways to protect these important ecosystems.',
    level: 8,
    wordCount: 104,
    comprehensionQuestions: [
      { question: 'What are corals?', options: ['Plants', 'Rocks', 'Tiny living animals'], correctAnswer: 2, type: 'literal' },
      { question: 'What is coral bleaching?', options: ['When corals grow faster', 'When corals turn white and die', 'When corals move to new areas'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why are coral reefs compared to rainforests?', options: ['They are green', 'They support a huge variety of life', 'They have tall trees'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 9 =====
  {
    id: 'p-9-01',
    title: 'The Power of Teamwork',
    text: 'In the African savanna, wild dogs are some of the most successful hunters. Unlike lions, which succeed in only about 25% of their hunts, wild dogs catch their prey about 80% of the time. Their secret is extraordinary teamwork. Before a hunt, the pack gathers together and touches noses, almost like a team huddle. During the chase, different dogs take turns leading so that no single dog gets too tired. Some dogs run ahead to cut off the prey\'s escape route. The pack shares every meal equally, even feeding dogs that stayed behind to guard the puppies. Wild dogs prove that working together can be more powerful than individual strength.',
    level: 9,
    wordCount: 114,
    comprehensionQuestions: [
      { question: 'How often do wild dogs succeed in hunting?', options: ['25% of the time', '50% of the time', '80% of the time'], correctAnswer: 2, type: 'literal' },
      { question: 'Why do the dogs take turns leading?', options: ['So no single dog gets too tired', 'To confuse the prey', 'Because they do not have a leader'], correctAnswer: 0, type: 'literal' },
      { question: 'What does "extraordinary" mean in this passage?', options: ['Ordinary', 'Remarkable; very unusual', 'Weak'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What is the main idea of this passage?', options: ['Wild dogs are faster than lions', 'Teamwork makes wild dogs successful hunters', 'All animals work in teams'], correctAnswer: 1, type: 'inferential' },
    ],
  },
  {
    id: 'p-9-02',
    title: 'Volcanoes: Earth\'s Pressure Valves',
    text: 'Deep beneath Earth\'s surface, it is incredibly hot. Rocks melt into a thick, glowing liquid called magma. When pressure builds up underground, magma pushes its way toward the surface through cracks in the Earth\'s crust. A volcano forms where magma reaches the surface. Once magma erupts and flows out of the volcano, it is called lava. Lava can be as hot as 1,200 degrees Celsius! Some volcanic eruptions are explosive and violent, while others produce slow-moving rivers of lava. Not all volcanoes are dangerous. In fact, volcanic soil is extremely fertile, which is why many people live near volcanoes and grow crops there.',
    level: 9,
    wordCount: 107,
    comprehensionQuestions: [
      { question: 'What is magma?', options: ['Cold rock', 'Melted rock underground', 'A type of volcano'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What is the difference between magma and lava?', options: ['There is no difference', 'Magma is underground, lava is on the surface', 'Lava is hotter'], correctAnswer: 1, type: 'literal' },
      { question: 'Why do people live near volcanoes?', options: ['They like danger', 'Volcanic soil is great for growing crops', 'Volcanoes are pretty'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 10 =====
  {
    id: 'p-10-01',
    title: 'The Invention of the Printing Press',
    text: 'Before the 1440s, every book in Europe had to be copied by hand, making books extremely rare and expensive. Then a German inventor named Johannes Gutenberg changed everything with his printing press. Gutenberg\'s machine used movable metal letters that could be arranged to form words, inked, and pressed onto paper. A single press could produce hundreds of pages per day, compared to just a few pages that a person could copy by hand. Within fifty years, millions of books had been printed across Europe. Suddenly, ordinary people could afford books and learn to read. Many historians believe the printing press was one of the most important inventions in human history because it spread knowledge and ideas faster than ever before.',
    level: 10,
    wordCount: 122,
    comprehensionQuestions: [
      { question: 'Who invented the printing press?', options: ['Leonardo da Vinci', 'Johannes Gutenberg', 'Benjamin Franklin'], correctAnswer: 1, type: 'literal' },
      { question: 'Why were books rare before the printing press?', options: ['People did not want them', 'They had to be copied by hand', 'Paper had not been invented'], correctAnswer: 1, type: 'literal' },
      { question: 'Why is the printing press considered so important?', options: ['It made books cheap', 'It spread knowledge faster than ever before', 'It created new jobs'], correctAnswer: 1, type: 'inferential' },
      { question: 'What does "movable" mean in this context?', options: ['Heavy', 'Able to be rearranged', 'Colorful'], correctAnswer: 1, type: 'vocabulary' },
    ],
  },
  {
    id: 'p-10-02',
    title: 'Migration: The Great Journey',
    text: 'Every year, millions of animals make incredible journeys called migrations. The Arctic tern holds the record for the longest migration of any animal, traveling over 44,000 miles round trip from the Arctic to Antarctica and back. Monarch butterflies travel up to 3,000 miles from Canada to Mexico each fall, and remarkably, they navigate to the exact same trees their great-grandparents used. Wildebeest in Africa move in massive herds of over a million animals, crossing crocodile-filled rivers in their search for fresh grass. Scientists are still studying how animals navigate such enormous distances. Some use the position of the sun and stars, while others may sense Earth\'s magnetic field.',
    level: 10,
    wordCount: 116,
    comprehensionQuestions: [
      { question: 'Which animal has the longest migration?', options: ['Monarch butterfly', 'Wildebeest', 'Arctic tern'], correctAnswer: 2, type: 'literal' },
      { question: 'What is remarkable about monarch butterfly migration?', options: ['They fly very fast', 'They return to the same trees as their ancestors', 'They do not eat during the journey'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "navigate" mean?', options: ['To swim', 'To find your way', 'To fly'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why is animal migration still a mystery?', options: ['Animals refuse to be studied', 'Scientists do not fully understand how they navigate', 'No one cares about migration'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 11 =====
  {
    id: 'p-11-01',
    title: 'The Science of Sleep',
    text: 'Sleep is one of the most important things your body does, yet scientists are still uncovering its mysteries. During sleep, your brain does not simply shut off. Instead, it cycles through different stages, including a phase called REM sleep, when your eyes move rapidly and you experience vivid dreams. While you sleep, your brain sorts through the day\'s experiences, strengthening important memories and discarding unneeded information. Your body also uses sleep time to repair muscles, grow bones, and fight off infections. Studies show that children between ages 6 and 12 need 9 to 12 hours of sleep each night. Getting too little sleep can affect concentration, mood, and even physical health. That is why developing good sleep habits early in life is so valuable.',
    level: 11,
    wordCount: 130,
    comprehensionQuestions: [
      { question: 'What happens during REM sleep?', options: ['Your body stops breathing', 'Your eyes move rapidly and you dream', 'Your brain shuts off completely'], correctAnswer: 1, type: 'literal' },
      { question: 'How many hours of sleep do children ages 6-12 need?', options: ['6 to 8 hours', '9 to 12 hours', '12 to 14 hours'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "discarding" mean?', options: ['Keeping', 'Getting rid of', 'Sharing'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why is sleep important for learning?', options: ['It gives your eyes a rest', 'Your brain sorts and strengthens memories while you sleep', 'You can study in your dreams'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 12 =====
  {
    id: 'p-12-01',
    title: 'The Hidden World of Fungi',
    text: 'When most people think of fungi, they picture mushrooms growing in a forest. However, the mushroom is only a small, visible part of a much larger organism. Beneath the soil lies an extensive network of thin white threads called mycelium. This network can spread for miles underground, connecting trees and plants in what scientists call the "wood wide web." Through this network, trees can actually share nutrients with each other. A large tree in sunlight might send sugars through the fungal network to a smaller tree growing in the shade. Trees can even send chemical warning signals through the network when insects attack them, allowing neighboring trees to prepare their defenses. Some scientists believe that forests function less like collections of individual trees and more like interconnected communities, with fungi serving as the communication system that holds everything together.',
    level: 12,
    wordCount: 145,
    comprehensionQuestions: [
      { question: 'What is mycelium?', options: ['A type of mushroom', 'A network of thin white threads underground', 'A kind of tree root'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What is the "wood wide web"?', options: ['A website about forests', 'A fungal network connecting trees', 'A spider web in the woods'], correctAnswer: 1, type: 'literal' },
      { question: 'How can trees help each other through the network?', options: ['By growing taller', 'By sharing nutrients and sending warning signals', 'By blocking the wind'], correctAnswer: 1, type: 'literal' },
      { question: 'What is the main idea of this passage?', options: ['Mushrooms are interesting', 'Fungi connect forests into communities', 'Trees grow in shade'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 13 =====
  {
    id: 'p-13-01',
    title: 'The Rosetta Stone',
    text: 'For centuries, the ancient Egyptian writing system known as hieroglyphics remained a complete mystery. Scholars could see the beautiful picture-like symbols carved into temples and tombs, but no one could read them. The knowledge of how to read hieroglyphics had been lost for over a thousand years.\n\nThen, in 1799, French soldiers discovered a large stone slab near the town of Rosetta in Egypt. The stone contained the same message written in three different scripts: hieroglyphics, a simpler Egyptian script called Demotic, and ancient Greek. Since scholars could already read Greek, the stone provided a crucial key to unlocking hieroglyphics.\n\nIt took another twenty years of painstaking work before a young French scholar named Jean-Francois Champollion finally cracked the code in 1822. He realized that hieroglyphics were not just pictures representing ideas but also represented sounds, much like letters in an alphabet. This breakthrough opened up thousands of years of Egyptian history that had been locked away, allowing us to understand their civilization, beliefs, and daily life in remarkable detail.',
    level: 13,
    wordCount: 175,
    comprehensionQuestions: [
      { question: 'What was special about the Rosetta Stone?', options: ['It was very old', 'It had the same text in three scripts', 'It was made of gold'], correctAnswer: 1, type: 'literal' },
      { question: 'Who deciphered hieroglyphics?', options: ['Napoleon', 'Jean-Francois Champollion', 'The French soldiers who found the stone'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "painstaking" mean?', options: ['Painful', 'Very careful and thorough', 'Quick and easy'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why was cracking the hieroglyphic code so important?', options: ['It made Egypt famous', 'It opened up thousands of years of history', 'It helped build pyramids'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 14 =====
  {
    id: 'p-14-01',
    title: 'The Deep Sea: Earth\'s Last Frontier',
    text: 'Humans have mapped the surface of Mars in greater detail than we have mapped the floor of our own oceans. The deep sea, defined as the ocean below 200 meters, remains one of the least explored places on Earth. Conditions there are extraordinarily harsh: complete darkness, near-freezing temperatures, and crushing pressure that would instantly destroy an unprotected human body.\n\nYet despite these extreme conditions, the deep sea teems with life. Bizarre creatures have evolved remarkable adaptations to survive. The anglerfish uses a glowing lure dangling from its head to attract prey in the total darkness. Giant tube worms, some over six feet long, cluster around hydrothermal vents on the ocean floor, feeding on chemicals rather than sunlight. Transparent jellyfish drift through the water column, their bodies perfectly adapted to withstand immense pressure.\n\nScientists estimate that up to two-thirds of all ocean species remain undiscovered. Every expedition to the deep sea reveals new organisms, many of which possess unique biological properties that could lead to breakthroughs in medicine and technology. The deep sea reminds us that there is still an enormous amount to discover right here on our own planet.',
    level: 14,
    wordCount: 189,
    comprehensionQuestions: [
      { question: 'What defines the deep sea?', options: ['Ocean below 200 meters', 'Ocean near the shore', 'The Arctic Ocean'], correctAnswer: 0, type: 'literal' },
      { question: 'How does the anglerfish catch prey?', options: ['With speed', 'Using a glowing lure', 'By hiding in rocks'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "teems" mean?', options: ['Is empty', 'Is full of', 'Flows slowly'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why does the author compare ocean mapping to Mars mapping?', options: ['To show we know more about Mars\'s surface', 'To prove Mars is more interesting', 'To explain how maps are made'], correctAnswer: 0, type: 'inferential' },
    ],
  },

  // ===== LEVEL 15 =====
  {
    id: 'p-15-01',
    title: 'The Mathematics of Music',
    text: 'At first glance, mathematics and music might seem like completely unrelated subjects. However, the connection between them runs deep and has been recognized since the time of the ancient Greeks. The philosopher Pythagoras discovered that musical harmony depends on precise mathematical ratios. When a string is divided exactly in half, the resulting note is one octave higher than the original. Dividing it into thirds or quarters produces other harmonious notes.\n\nModern music continues to rely heavily on mathematical patterns. Rhythm is essentially the division of time into equal parts. A waltz divides each measure into three beats, while a march uses four. Composers use mathematical structures called sequences and inversions to create melodies that feel both surprising and satisfying.\n\nDigital music takes this relationship even further. Every song stored on your phone or computer has been converted into a series of numbers. Sound waves are sampled thousands of times per second and translated into binary code. When you press play, your device converts those numbers back into sound waves that your ears interpret as music. In this way, the music you enjoy every day is, at its core, mathematics made audible.',
    level: 15,
    wordCount: 186,
    comprehensionQuestions: [
      { question: 'Who first discovered the mathematical basis of music?', options: ['Beethoven', 'Pythagoras', 'Einstein'], correctAnswer: 1, type: 'literal' },
      { question: 'What happens when a string is divided in half?', options: ['It breaks', 'It produces a note one octave higher', 'It becomes quieter'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "audible" mean?', options: ['Visible', 'Able to be heard', 'Touchable'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What is the author\'s main argument?', options: ['Music is better than math', 'Math and music are deeply connected', 'Digital music is the best kind'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 16 =====
  {
    id: 'p-16-01',
    title: 'The Paradox of Choice',
    text: 'In modern society, we have more choices than any generation in history. A typical supermarket stocks over 30,000 products. Streaming services offer thousands of movies and shows. Social media connects us with millions of potential friends and communities. Most people assume that having more options leads to greater satisfaction, but psychological research suggests otherwise.\n\nPsychologist Barry Schwartz coined the term "the paradox of choice" to describe how an abundance of options can actually decrease happiness. When faced with too many choices, people often experience decision paralysis: they become so overwhelmed by the possibilities that they struggle to choose anything at all. Even when they do make a decision, they tend to feel less satisfied because they constantly wonder whether one of the other options might have been better.\n\nSchwartz distinguishes between two types of decision-makers: "satisficers," who choose the first option that meets their basic criteria, and "maximizers," who exhaustively compare every possibility before deciding. Research consistently shows that satisficers tend to be happier with their decisions, even though maximizers technically make objectively better choices. The lesson seems clear: sometimes limiting our options, or at least our pursuit of the perfect option, leads to greater contentment than having unlimited freedom to choose.',
    level: 16,
    wordCount: 195,
    comprehensionQuestions: [
      { question: 'What is the "paradox of choice"?', options: ['Having no choices is bad', 'More choices can lead to less happiness', 'People always make good choices'], correctAnswer: 1, type: 'literal' },
      { question: 'What is "decision paralysis"?', options: ['Making decisions quickly', 'Being unable to choose because of too many options', 'Always choosing wrong'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Who tends to be happier: satisficers or maximizers?', options: ['Maximizers', 'Satisficers', 'They are equally happy'], correctAnswer: 1, type: 'literal' },
      { question: 'What does this passage suggest about modern life?', options: ['We should eliminate all choices', 'Sometimes less choice leads to more happiness', 'Technology is bad'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 17 =====
  {
    id: 'p-17-01',
    title: 'The Fermi Paradox',
    text: 'The universe contains an estimated two trillion galaxies, each containing hundreds of billions of stars. Given these incomprehensible numbers, it seems statistically almost certain that intelligent life must exist somewhere beyond Earth. The physicist Enrico Fermi famously captured this tension with a simple question: "Where is everybody?"\n\nThis question, known as the Fermi Paradox, highlights the contradiction between the high probability of extraterrestrial civilizations and the complete absence of evidence for them. Scientists have proposed numerous explanations. Perhaps intelligent civilizations inevitably destroy themselves through war or environmental catastrophe before developing interstellar travel. Perhaps the distances between stars are simply too vast for any civilization to bridge, regardless of technological advancement. Some researchers suggest that advanced civilizations might deliberately avoid contact with less developed species, a concept known as the "zoo hypothesis."\n\nAnother possibility is that we are looking for the wrong signs. Our search for extraterrestrial intelligence primarily focuses on radio signals, but an advanced civilization might communicate using technologies we have not yet conceived. Alternatively, perhaps the conditions required for intelligent life to emerge are far more rare and specific than we currently believe, making Earth genuinely exceptional in the cosmos.',
    level: 17,
    wordCount: 184,
    comprehensionQuestions: [
      { question: 'What is the Fermi Paradox?', options: ['A math equation', 'The contradiction between likely alien life and no evidence of it', 'A physics experiment'], correctAnswer: 1, type: 'literal' },
      { question: 'What is the "zoo hypothesis"?', options: ['Aliens keep us in a zoo', 'Advanced civilizations avoid contact with less developed ones', 'We should build a space zoo'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why might we not detect alien signals?', options: ['Our telescopes are too small', 'They might use technology we cannot detect', 'Aliens do not communicate'], correctAnswer: 1, type: 'inferential' },
      { question: 'What does "incomprehensible" mean?', options: ['Very small', 'Too vast to fully understand', 'Incorrect'], correctAnswer: 1, type: 'vocabulary' },
    ],
  },

  // ===== LEVEL 18 =====
  {
    id: 'p-18-01',
    title: 'The Ethics of Artificial Intelligence',
    text: 'As artificial intelligence systems become increasingly sophisticated, society faces profound ethical questions that have no easy answers. Self-driving cars illustrate this dilemma vividly. If a collision is unavoidable, should the car\'s algorithm prioritize protecting its passengers or minimizing total harm, even if that means endangering the people inside? Engineers must essentially program moral decisions into machines, a task that philosophers have debated for centuries without reaching consensus.\n\nBias in AI systems presents another significant concern. Machine learning algorithms learn from historical data, which often reflects existing societal prejudices. Studies have shown that facial recognition systems are significantly less accurate when identifying people with darker skin tones, and that automated hiring tools can perpetuate gender and racial discrimination. These systems do not intentionally discriminate; they simply replicate the biases present in their training data, often in ways that are difficult to detect and correct.\n\nPerhaps most fundamentally, the increasing capability of AI raises questions about human autonomy and purpose. As machines become capable of performing tasks that once required human intelligence, creativity, and judgment, we must thoughtfully consider what role humans will play and how we define meaningful work and contribution in a world where machines can do much of what we once considered uniquely human.',
    level: 18,
    wordCount: 198,
    comprehensionQuestions: [
      { question: 'What ethical problem do self-driving cars present?', options: ['They use too much fuel', 'They must make moral decisions about who to protect', 'They are too expensive'], correctAnswer: 1, type: 'literal' },
      { question: 'How do AI systems develop bias?', options: ['Programmers add it intentionally', 'They learn from biased historical data', 'They are programmed to be unfair'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "autonomy" mean?', options: ['Speed', 'Self-governance; the ability to make your own decisions', 'Automation'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What is the author\'s main concern about AI\'s future?', options: ['AI will take over the world', 'We need to carefully consider AI\'s impact on human purpose', 'AI is too expensive to develop'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 19 =====
  {
    id: 'p-19-01',
    title: 'The Cognitive Revolution',
    text: 'Approximately 70,000 years ago, Homo sapiens underwent a transformation that would ultimately distinguish our species from every other organism on Earth. Historians and anthropologists refer to this period as the Cognitive Revolution, though its precise causes remain a subject of scholarly debate. What is clear is that during this era, humans developed an unprecedented capacity for abstract thought, symbolic communication, and collective imagination.\n\nPerhaps the most consequential product of the Cognitive Revolution was the development of fictional narratives: the ability to speak about things that do not physically exist. While other animals can communicate about concrete realities, such as warning calls for predators, only humans can construct and share elaborate stories about gods, nations, human rights, and economic systems. These shared fictions, as historian Yuval Noah Harari argues, enable large-scale cooperation among strangers, something no other species has achieved.\n\nConsider the concept of a corporation. A corporation has no physical form; it exists entirely as a legal and social construct that millions of people agree to recognize. Money operates on the same principle: a banknote is intrinsically worthless paper, but it functions as a medium of exchange because an entire society collectively believes in its value. These examples illustrate how our capacity for shared imagination has enabled us to build civilizations, organize complex economies, and coordinate the actions of millions of individuals who have never met.',
    level: 19,
    wordCount: 216,
    comprehensionQuestions: [
      { question: 'When did the Cognitive Revolution occur?', options: ['About 7,000 years ago', 'About 70,000 years ago', 'About 700,000 years ago'], correctAnswer: 1, type: 'literal' },
      { question: 'What makes human communication unique according to the passage?', options: ['We can speak louder', 'We can talk about things that do not physically exist', 'We have more words'], correctAnswer: 1, type: 'literal' },
      { question: 'What does "intrinsically" mean?', options: ['By its very nature; inherently', 'Externally', 'Temporarily'], correctAnswer: 0, type: 'vocabulary' },
      { question: 'Why does the author use the example of a corporation?', options: ['To explain business', 'To illustrate how shared imagination creates real-world institutions', 'To criticize capitalism'], correctAnswer: 1, type: 'inferential' },
    ],
  },

  // ===== LEVEL 20 =====
  {
    id: 'p-20-01',
    title: 'Emergence: When More Becomes Different',
    text: 'One of the most fascinating concepts in science is emergence: the phenomenon whereby complex systems exhibit properties that cannot be predicted from, or reduced to, the behavior of their individual components. A single water molecule possesses no wetness, no fluidity, no capacity to form waves. Yet when trillions of water molecules interact, these macroscopic properties emerge spontaneously. The whole, in a very real sense, becomes greater than the sum of its parts.\n\nEmergence challenges our deeply ingrained reductionist intuition: the assumption that understanding something means breaking it down into its smallest components. While reductionism has been extraordinarily productive in science, it has limitations. Understanding every property of individual neurons does not fully explain consciousness. Knowing the behavior of individual ants provides little insight into the sophisticated architecture and organizational strategies of an ant colony. The relevant information resides not in the components themselves but in the patterns of interaction between them.\n\nThis concept has profound implications across disciplines. Economists recognize that market dynamics emerge from millions of individual transactions in ways that no single participant intends or controls. Linguists observe that the meaning of a sentence is not merely the sum of its words\' definitions but emerges from their syntactical arrangement and cultural context. Even human consciousness itself may be an emergent property of neural activity, a possibility that simultaneously humbles and astonishes, suggesting that the most intimate aspect of our existence arises from processes that individually possess no awareness whatsoever.',
    level: 20,
    wordCount: 221,
    comprehensionQuestions: [
      { question: 'What is emergence?', options: ['Breaking things into small parts', 'Complex properties arising from simpler components', 'A type of emergency'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'What example does the author use to explain emergence?', options: ['Fire and heat', 'Water molecules and wetness', 'Stars and light'], correctAnswer: 1, type: 'literal' },
      { question: 'What is reductionism?', options: ['Making things larger', 'Understanding something by breaking it into smallest parts', 'A political movement'], correctAnswer: 1, type: 'vocabulary' },
      { question: 'Why might consciousness be considered an emergent property?', options: ['Because brains are large', 'Because individual neurons have no awareness, yet together they produce consciousness', 'Because scientists cannot study it'], correctAnswer: 1, type: 'inferential' },
    ],
  },
];

export function getPassagesByLevel(level: number): ReadingPassage[] {
  return passages.filter(p => p.level === level);
}

export function getPassagesByLevelRange(min: number, max: number): ReadingPassage[] {
  return passages.filter(p => p.level >= min && p.level <= max);
}

export function getPassageById(id: string): ReadingPassage | undefined {
  return passages.find(p => p.id === id);
}

export function getTotalPassageCount(): number {
  return passages.length;
}
