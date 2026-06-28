import { useState, useEffect, useRef } from "react";

// ─── QUESTION DATA (inlined) ──────────────────────────────────────────────────

const Y1 = {
  maths: [
    { type:"mcq", q:"Count the stars! ⭐⭐⭐ How many?", vis:"⭐⭐⭐", opts:["2","3","4","5"], ans:"3", exp:"1, 2, 3 — three stars! Great counting! 🌟" },
    { type:"mcq", q:"Count the 🐸 frogs! 🐸🐸🐸🐸🐸🐸", vis:"🐸🐸🐸🐸🐸🐸", opts:["4","5","6","7"], ans:"6", exp:"1,2,3,4,5,6 — six frogs! 🐸" },
    { type:"mcq", q:"How many 🍕 slices? 🍕🍕🍕🍕", vis:"🍕🍕🍕🍕", opts:["3","4","5","6"], ans:"4", exp:"Four slices of pizza! Yum! 🍕" },
    { type:"mcq", q:"Which number is biggest?", vis:"3   7   5   2", opts:["3","7","5","2"], ans:"7", exp:"7 is the biggest number here! 🏆" },
    { type:"mcq", q:"What number comes AFTER 9?", vis:"8 → 9 → ?", opts:["7","10","11","12"], ans:"10", exp:"After 9 comes 10! 🎉" },
    { type:"mcq", q:"2 + 3 = ?", vis:"🍎🍎 + 🍎🍎🍎", opts:["4","5","6","7"], ans:"5", exp:"2 + 3 = 5. Count all the apples! 🍎" },
    { type:"mcq", q:"3 + 4 = ?", vis:"🌟🌟🌟 + 🌟🌟🌟🌟", opts:["6","7","8","9"], ans:"7", exp:"3 + 4 = 7 stars! ⭐" },
    { type:"mcq", q:"5 + 3 = ?", vis:"🍭🍭🍭🍭🍭 + 🍭🍭🍭", opts:["7","8","9","10"], ans:"8", exp:"5 + 3 = 8 lollipops! 🍭" },
    { type:"mcq", q:"6 + 4 = ?", vis:"🐠🐠🐠🐠🐠🐠 + 🐠🐠🐠🐠", opts:["8","9","10","11"], ans:"10", exp:"6 + 4 = 10! You made ten! 🎉" },
    { type:"mcq", q:"5 - 2 = ?", vis:"🍎🍎🍎🍎🍎 (take away 2)", opts:["2","3","4","5"], ans:"3", exp:"5 - 2 = 3. Cross out 2 apples! 🍎" },
    { type:"mcq", q:"6 - 3 = ?", vis:"🐥🐥🐥🐥🐥🐥 (take away 3)", opts:["2","3","4","5"], ans:"3", exp:"6 - 3 = 3 chicks left! 🐥" },
    { type:"mcq", q:"10 - 5 = ?", vis:"🍕🍕🍕🍕🍕🍕🍕🍕🍕🍕 (eat 5!)", opts:["4","5","6","7"], ans:"5", exp:"10 - 5 = 5! Half the pizza is gone! 🍕" },
    { type:"mcq", q:"Which shape has 3 sides? 🔺", vis:"🔺 🟦 ⭕ 🟣", opts:["Square","Triangle","Circle","Oval"], ans:"Triangle", exp:"A triangle has 3 sides and 3 corners! 🔺" },
    { type:"mcq", q:"How many sides does a square have?", vis:"🟦", opts:["3","4","5","6"], ans:"4", exp:"A square has 4 equal sides! 🟦" },
    { type:"mcq", q:"Which shape has NO corners?", vis:"🔺 🟦 ⭕ 🔷", opts:["Triangle","Square","Circle","Diamond"], ans:"Circle", exp:"A circle is perfectly round — no corners! ⭕" },
    { type:"mcq", q:"What comes next? 🔴🔵🔴🔵🔴___", vis:"🔴🔵🔴🔵🔴 ?", opts:["🔴","🔵","🟡","🟢"], ans:"🔵", exp:"Red, blue, red, blue — next is BLUE! 🔵" },
    { type:"mcq", q:"What comes next? 2, 4, 6, 8, ___", vis:"2 → 4 → 6 → 8 → ?", opts:["9","10","11","12"], ans:"10", exp:"Count by 2s! 2, 4, 6, 8, 10! 🎯" },
    { type:"mcq", q:"What is double 3?", vis:"3 + 3 = ?", opts:["4","5","6","7"], ans:"6", exp:"Double 3 = 3 + 3 = 6! 🌟" },
    { type:"mcq", q:"What is half of 10?", vis:"10 ÷ 2 = ?", opts:["4","5","6","7"], ans:"5", exp:"Half of 10 is 5! 🍕" },
    { type:"mcq", q:"How many days in a week?", vis:"📅", opts:["5","6","7","8"], ans:"7", exp:"7 days: Mon, Tue, Wed, Thu, Fri, Sat, Sun! 📅" },
    { type:"mcq", q:"Which is an ODD number?", vis:"2  4  5  6", opts:["2","4","6","5"], ans:"5", exp:"5 is odd — can't split into 2 equal groups! 🔢" },
    { type:"mcq", q:"1 + 9 = ?", vis:"1️⃣ + 9️⃣", opts:["8","9","10","11"], ans:"10", exp:"1 + 9 = 10! Number bonds to 10! 🎯" },
    { type:"mcq", q:"What is 10 + 7?", vis:"1️⃣0️⃣ + 7️⃣", opts:["15","16","17","18"], ans:"17", exp:"10 + 7 = 17! Seventeen! 🔢" },
    { type:"mcq", q:"How many corners does a triangle have?", vis:"🔺", opts:["2","3","4","5"], ans:"3", exp:"A triangle has 3 corners (vertices)! 🔺" },
    { type:"mcq", q:"Put in order smallest to biggest: 3, 1, 5, 2", vis:"3  1  5  2", opts:["3,1,5,2","1,2,3,5","5,3,2,1","2,1,3,5"], ans:"1,2,3,5", exp:"1, 2, 3, 5! 🔢" },
    { type:"mcq", q:"What is 6 + 6?", vis:"6️⃣ + 6️⃣", opts:["10","11","12","13"], ans:"12", exp:"6 + 6 = 12! Double 6! 🌟" },
    { type:"mcq", q:"How many sides does a pentagon have?", vis:"⬠", opts:["4","5","6","7"], ans:"5", exp:"A pentagon has 5 sides! Penta = 5! ⬠" },
    { type:"mcq", q:"3 red + 4 blue balloons = how many?", vis:"🔴🔴🔴 + 🔵🔵🔵🔵", opts:["5","6","7","8"], ans:"7", exp:"3 + 4 = 7 balloons! 🎈" },
    { type:"mcq", q:"Count by 5s: 5, 10, 15, ___", vis:"5, 10, 15, ?", opts:["16","18","20","25"], ans:"20", exp:"Count by 5: 5, 10, 15, 20! 🖐️" },
    { type:"mcq", q:"8 toys, give 3 away — how many left?", vis:"🧸🧸🧸🧸🧸🧸🧸🧸 (-3)", opts:["4","5","6","7"], ans:"5", exp:"8 - 3 = 5 toys! 🧸" },
  ],
  english: [
    { type:"mcq", q:"What sound does 'S' make?", vis:"S 🐍", opts:["Buh","Sss","Kuh","Tuh"], ans:"Sss", exp:"S says 'Ssss' like a snake! 🐍" },
    { type:"mcq", q:"Which word rhymes with CAT?", vis:"🐱 CAT", opts:["Dog","Hat","Sun","Big"], ans:"Hat", exp:"CAT and HAT rhyme — both end in '-at'! 🎵" },
    { type:"mcq", q:"Which word rhymes with SUN?", vis:"☀️ SUN", opts:["Moon","Star","Run","Sky"], ans:"Run", exp:"SUN and RUN rhyme — both end in '-un'! ☀️" },
    { type:"mcq", q:"What letter does 'Apple' start with?", vis:"🍎 Apple", opts:["B","A","E","O"], ans:"A", exp:"Apple starts with 'A'! 🍎" },
    { type:"mcq", q:"Which word is a NOUN (a thing)?", vis:"🤔", opts:["Run","Happy","Apple","Quickly"], ans:"Apple", exp:"Apple is a noun — it's a thing! 🍎" },
    { type:"mcq", q:"Which word is a VERB (an action)?", vis:"💪", opts:["Cat","Blue","Jump","House"], ans:"Jump", exp:"Jump is a verb — something you DO! 🏃" },
    { type:"mcq", q:"Which sentence is correct?", vis:"📝", opts:["the dog ran fast","The dog ran fast.","The dog ran fast","the Dog ran fast."], ans:"The dog ran fast.", exp:"Capital at start, full stop at end! ✏️" },
    { type:"mcq", q:"What punctuation ends a question?", vis:"Where are you___", opts:[".","!","?",","], ans:"?", exp:"Questions end with a question mark ? 🤔" },
    { type:"mcq", q:"How many syllables in RABBIT?", vis:"🐰 RAB-BIT", opts:["1","2","3","4"], ans:"2", exp:"Rab-bit = 2 syllables! 👏👏" },
    { type:"mcq", q:"How many syllables in ELEPHANT?", vis:"🐘 EL-E-PHANT", opts:["2","3","4","5"], ans:"3", exp:"El-e-phant = 3 syllables! 👏👏👏" },
    { type:"mcq", q:"What is the OPPOSITE of hot?", vis:"🔥 ↔ ❄️", opts:["Warm","Cool","Cold","Mild"], ans:"Cold", exp:"Opposite of hot = COLD! 🔥↔️❄️" },
    { type:"mcq", q:"What is the OPPOSITE of day?", vis:"☀️ ↔ 🌙", opts:["Evening","Morning","Night","Noon"], ans:"Night", exp:"Opposite of day = NIGHT! ☀️↔️🌙" },
    { type:"mcq", q:"Which word starts with the 'SH' sound?", vis:"SH...", opts:["Star","Ship","Spin","Slim"], ans:"Ship", exp:"SHIP starts with 'SH'! ⛵" },
    { type:"mcq", q:"'The cat sat on the mat.' Where did the cat sit?", vis:"🐱 on a 🟫", opts:["On a chair","On a mat","On a bed","On the floor"], ans:"On a mat", exp:"'The cat sat on the MAT'! 🐱🟫" },
    { type:"mcq", q:"Which is a COLOUR word?", vis:"🎨", opts:["Run","Blue","Dog","Happy"], ans:"Blue", exp:"Blue is a colour word! 🔵" },
    { type:"mcq", q:"An exclamation mark (!) shows...?", vis:"!", opts:["A question","Strong feeling or excitement","A pause","An instruction"], ans:"Strong feeling or excitement", exp:"! shows strong feelings — Wow! 🎉" },
    { type:"mcq", q:"What does TINY mean?", vis:"🐜 TINY", opts:["Large","Huge","Very small","Medium"], ans:"Very small", exp:"Tiny means very, very small! 🐜" },
    { type:"mcq", q:"In a story, the MAIN CHARACTER is...?", vis:"📖", opts:["The place","The problem","The most important person","The ending"], ans:"The most important person", exp:"Main character = most important person in the story! 📖" },
    { type:"mcq", q:"Which word ALWAYS needs a capital letter?", vis:"🏷️", opts:["dog","run","sarah","blue"], ans:"sarah", exp:"Names always start with a capital! Sarah, not sarah! ✏️" },
    { type:"mcq", q:"What does BRAVE mean?", vis:"🦁", opts:["Scared","Silly","Not afraid, courageous","Shy"], ans:"Not afraid, courageous", exp:"Brave means courageous — not afraid! 🦁" },
    { type:"mcq", q:"Which word rhymes with MOON?", vis:"🌙 MOON", opts:["Star","Sun","Spoon","Night"], ans:"Spoon", exp:"MOON and SPOON rhyme — '-oon'! 🌙" },
    { type:"mcq", q:"Which word rhymes with TREE?", vis:"🌳 TREE", opts:["Leaf","Bee","Trunk","Green"], ans:"Bee", exp:"TREE and BEE rhyme — '-ee'! 🌳🐝" },
    { type:"mcq", q:"'She' refers to...?", vis:"She 🙋‍♀️", opts:["A boy","A girl or woman","A thing","A place"], ans:"A girl or woman", exp:"'She' is a pronoun for a girl or woman! 🙋‍♀️" },
    { type:"mcq", q:"What does DELICIOUS mean?", vis:"😋", opts:["Ugly","Smelly","Tasting very good","Very loud"], ans:"Tasting very good", exp:"Delicious = tastes amazing! 😋🍰" },
    { type:"mcq", q:"Which sentence makes sense?", vis:"🤔", opts:["Cat the happy is","The cat is happy.","Is happy cat the.","Happy is the cat"], ans:"The cat is happy.", exp:"Words in the right order make a proper sentence! 🐱" },
    { type:"mcq", q:"What is the SETTING of a story?", vis:"📖", opts:["The problem","Where and when the story happens","The characters","The ending"], ans:"Where and when the story happens", exp:"Setting = WHERE and WHEN! 🏰" },
    { type:"mcq", q:"'The ___ dog barked.' Which word fits best?", vis:"🐶 barked!", opts:["quietly","big","running","eat"], ans:"big", exp:"'The BIG dog barked' — big describes the dog! 🐶" },
    { type:"mcq", q:"What does ENORMOUS mean?", vis:"🐘🐘🐘", opts:["Tiny","Very large","Quite small","Normal"], ans:"Very large", exp:"Enormous = incredibly large! 🐘" },
    { type:"mcq", q:"Which word has a LONG 'A' sound?", vis:"long A = 'ay'", opts:["Cat","Can","Cake","Cap"], ans:"Cake", exp:"CAKE has a long 'A' sound — c-AY-k! 🎂" },
    { type:"mcq", q:"How many words in: 'I love cats'?", vis:"I love cats", opts:["2","3","4","5"], ans:"3", exp:"I (1) love (2) cats (3) — three words! 🔢" },
  ],
  science: [
    { type:"mcq", q:"Which of these is ALIVE?", vis:"🌻 🪨 💧 🔑", opts:["Rock","Flower","Water","Key"], ans:"Flower", exp:"Flowers are living — they grow and need water! 🌻" },
    { type:"mcq", q:"What do plants need to grow?", vis:"🌱 ☀️ 💧 🌍", opts:["Juice and toys","Sun, water and soil","Sand and ice","Milk and mud"], ans:"Sun, water and soil", exp:"Plants need sunlight ☀️, water 💧 and soil 🌍!" },
    { type:"mcq", q:"What is ice when it melts?", vis:"🧊 → ❓", opts:["Air","Steam","Water","Rock"], ans:"Water", exp:"Ice is frozen water — melts back to water! 💧" },
    { type:"mcq", q:"Which animal is a mammal?", vis:"🐶 🐍 🐠 🦎", opts:["Snake","Fish","Dog","Lizard"], ans:"Dog", exp:"Dogs are mammals — fur, feed babies milk! 🐶" },
    { type:"mcq", q:"Which part of the plant makes food using sunlight?", vis:"🌿 ☀️", opts:["Root","Stem","Leaf","Flower"], ans:"Leaf", exp:"Leaves use sunlight to make food! 🌿☀️" },
    { type:"mcq", q:"Which sense do we use to hear?", vis:"👂", opts:["Eyes","Nose","Ears","Tongue"], ans:"Ears", exp:"We use our EARS to hear! 👂" },
    { type:"mcq", q:"What does a caterpillar turn into?", vis:"🐛 → ?", opts:["Bird","Bee","Butterfly","Beetle"], ans:"Butterfly", exp:"Caterpillar → butterfly! 🐛→🦋" },
    { type:"mcq", q:"Where do fish live?", vis:"🐟", opts:["Trees","Underground","Water","Air"], ans:"Water", exp:"Fish live in water! 🐟💧" },
    { type:"mcq", q:"What shape is the Earth?", vis:"🌍", opts:["Flat","Square","Round (sphere)","Triangle"], ans:"Round (sphere)", exp:"Earth is shaped like a ball! 🌍" },
    { type:"mcq", q:"Which material is HARD?", vis:"🪨 vs 🧸", opts:["Teddy bear","Cotton wool","Rock","Sponge"], ans:"Rock", exp:"A rock is hard — can't squish it! 🪨" },
    { type:"mcq", q:"What do birds use to fly?", vis:"🐦", opts:["Legs","Fins","Wings","Arms"], ans:"Wings", exp:"Birds use their WINGS to fly! 🐦" },
    { type:"mcq", q:"What do we call animals that eat only plants?", vis:"🐰🌿", opts:["Carnivores","Omnivores","Herbivores","Predators"], ans:"Herbivores", exp:"Herbivores eat only plants! 🐰🌿" },
    { type:"mcq", q:"What is the job of the heart?", vis:"❤️", opts:["Breathe air","Digest food","Pump blood","Think thoughts"], ans:"Pump blood", exp:"Your heart pumps blood! ❤️" },
    { type:"mcq", q:"What happens to water when it gets very cold?", vis:"💧❄️ → ?", opts:["Disappears","Gets heavier","Turns to ice","Gets lighter"], ans:"Turns to ice", exp:"Water FREEZES into ice! 🧊" },
    { type:"mcq", q:"What colour is made by mixing red and blue?", vis:"🔴 + 🔵 = ?", opts:["Green","Orange","Yellow","Purple"], ans:"Purple", exp:"Red + Blue = Purple! 🎨" },
    { type:"mcq", q:"What do bees make?", vis:"🐝🍯", opts:["Milk","Honey","Butter","Sugar"], ans:"Honey", exp:"Bees make honey! 🐝🍯" },
    { type:"mcq", q:"What is a baby cat called?", vis:"🐱👶", opts:["Puppy","Cub","Kitten","Foal"], ans:"Kitten", exp:"Baby cat = KITTEN! 🐱" },
    { type:"mcq", q:"Which planet do we live on?", vis:"🌍", opts:["Mars","Venus","Earth","Jupiter"], ans:"Earth", exp:"We live on planet Earth! 🌍" },
    { type:"mcq", q:"What do we breathe in to stay alive?", vis:"💨", opts:["Carbon dioxide","Steam","Oxygen","Nitrogen"], ans:"Oxygen", exp:"We breathe OXYGEN! 💨" },
    { type:"mcq", q:"Which season is coldest in Australia?", vis:"❄️🇦🇺", opts:["Spring","Summer","Autumn","Winter"], ans:"Winter", exp:"Winter (June-Aug) is coldest! ❄️" },
    { type:"mcq", q:"Which animal lays eggs?", vis:"🐔🥚", opts:["Dog","Cat","Chicken","Horse"], ans:"Chicken", exp:"Chickens lay eggs! 🐔🥚" },
    { type:"mcq", q:"What is the job of the lungs?", vis:"🫁", opts:["Pump blood","Breathe air","Digest food","Move body"], ans:"Breathe air", exp:"Lungs breathe in oxygen and out carbon dioxide! 🫁" },
    { type:"mcq", q:"Which travels faster — light or sound?", vis:"💡 vs 🔊", opts:["Sound","Light","Same speed","Neither"], ans:"Light", exp:"Light is MUCH faster than sound! 💡" },
    { type:"mcq", q:"What keeps birds warm and helps them fly?", vis:"🐦", opts:["Scales","Fur","Feathers","Skin"], ans:"Feathers", exp:"Feathers keep birds warm AND help them fly! 🐦" },
    { type:"mcq", q:"What do fish use to breathe underwater?", vis:"🐟💧", opts:["Lungs","Gills","Nose","Skin"], ans:"Gills", exp:"Fish breathe through GILLS! 🐟" },
    { type:"mcq", q:"What colour do you get mixing red and yellow?", vis:"🔴 + 🟡 = ?", opts:["Purple","Orange","Green","Brown"], ans:"Orange", exp:"Red + Yellow = Orange! 🎨🍊" },
    { type:"mcq", q:"What does a thermometer measure?", vis:"🌡️", opts:["Wind","Rain","Temperature","Time"], ans:"Temperature", exp:"Thermometer measures HOT or COLD! 🌡️" },
    { type:"mcq", q:"What is a baby cow called?", vis:"🐄👶", opts:["Lamb","Calf","Foal","Kid"], ans:"Calf", exp:"Baby cow = CALF! 🐄" },
    { type:"mcq", q:"What is the hottest thing in our solar system?", vis:"🌞", opts:["Candle","Lightbulb","Fire","The Sun"], ans:"The Sun", exp:"The Sun is incredibly hot! 🌞" },
    { type:"mcq", q:"What gives light at night in the sky?", vis:"🌙⭐", opts:["Sun","Moon and stars","Clouds","Rain"], ans:"Moon and stars", exp:"Moon and stars give light at night! 🌙⭐" },
  ],
  history: [
    { type:"mcq", q:"Who lived in Australia BEFORE European settlers?", vis:"🇦🇺", opts:["Vikings","Aboriginal and Torres Strait Islander peoples","Romans","Chinese traders"], ans:"Aboriginal and Torres Strait Islander peoples", exp:"Aboriginal and Torres Strait Islander peoples have lived here for over 65,000 years! 🌏" },
    { type:"mcq", q:"What do we use to find out about the past?", vis:"📜📸🪙", opts:["Cartoons","Old photos and objects","Video games","Magazines"], ans:"Old photos and objects", exp:"Old photos, diaries and objects teach us history! 📜" },
    { type:"mcq", q:"What is a 'family tradition'?", vis:"👨‍👩‍👧‍👦", opts:["A new school rule","Something families do together regularly","A type of food","Music"], ans:"Something families do together regularly", exp:"Traditions are things families share through time! 🎉" },
    { type:"mcq", q:"Captain Arthur Phillip arrived in Australia in...?", vis:"⛵", opts:["1066","1788","1900","1950"], ans:"1788", exp:"First Fleet arrived 1788! ⛵" },
    { type:"mcq", q:"History is the study of...?", vis:"📚⏳", opts:["The future","The present","The past","Science"], ans:"The past", exp:"History = the past! ⏳" },
    { type:"mcq", q:"What is a MUSEUM?", vis:"🏛️", opts:["A shop","A place where old objects are kept for people to see","A library","A school"], ans:"A place where old objects are kept for people to see", exp:"Museums keep historical objects safe for everyone! 🏛️" },
    { type:"mcq", q:"What do we call stories passed down by speaking?", vis:"👴💬👧", opts:["Written records","Oral history","Newspapers","Films"], ans:"Oral history", exp:"Oral history = stories shared by SPEAKING across generations! 👴💬" },
    { type:"mcq", q:"What is ANZAC Day celebrated on?", vis:"🌺", opts:["25 January","26 January","25 April","1 January"], ans:"25 April", exp:"ANZAC Day = 25 April! We remember soldiers! 🌺" },
    { type:"mcq", q:"What is Australia Day celebrated on?", vis:"🇦🇺", opts:["1 January","26 January","25 April","25 December"], ans:"26 January", exp:"Australia Day = 26 January! 🇦🇺" },
    { type:"mcq", q:"What is the FIRST FLEET?", vis:"⛵⛵⛵", opts:["A sports team","11 ships bringing first European settlers to Australia in 1788","An Aboriginal ceremony","A fleet of planes"], ans:"11 ships bringing first European settlers to Australia in 1788", exp:"First Fleet = 11 ships, Sydney Cove, 1788! ⛵" },
    { type:"mcq", q:"What do we call the original inhabitants of a land?", vis:"🌏", opts:["Colonists","Tourists","Indigenous peoples","Immigrants"], ans:"Indigenous peoples", exp:"Indigenous peoples are the FIRST people of a land! 🌏" },
    { type:"mcq", q:"What is the DREAMING (Dreamtime)?", vis:"🌟", opts:["Folk tales","Aboriginal stories explaining how the world was created","Fairy tales","Legends from Europe"], ans:"Aboriginal stories explaining how the world was created", exp:"The Dreaming tells how the world was created — Aboriginal belief! 🌟" },
    { type:"mcq", q:"What is a TIMELINE used for?", vis:"📊⏳", opts:["Drawing pictures","Showing events in order they happened","Making art","Writing stories"], ans:"Showing events in order they happened", exp:"Timelines show historical events IN ORDER! 📊" },
    { type:"mcq", q:"What is a HERITAGE?", vis:"🏛️", opts:["A type of food","Traditions, history and values passed down through generations","A foreign country","A building"], ans:"Traditions, history and values passed down through generations", exp:"Heritage = what we inherit from the past! 🏛️" },
    { type:"mcq", q:"What is an ARTEFACT in history?", vis:"🏺", opts:["A type of art","An object made or used by people in the past","A written document","A painting"], ans:"An object made or used by people in the past", exp:"Artefact = old object from history! 🏺" },
    { type:"mcq", q:"What is a PRIMARY SOURCE?", vis:"📜", opts:["A school library","Evidence from the actual time in history","A textbook","A teacher's notes"], ans:"Evidence from the actual time in history", exp:"Primary source = REAL evidence from the time! 📜" },
    { type:"mcq", q:"What is a 'generation'?", vis:"👶→🧒→👨→👴", opts:["A type of machine","All people born around the same time","A history book","A hundred years"], ans:"All people born around the same time", exp:"Generation = all people born around the same time! 👨‍👩‍👧" },
    { type:"mcq", q:"When was the Sydney Opera House built?", vis:"🎭🦪", opts:["1788","1850","1973","2000"], ans:"1973", exp:"Sydney Opera House opened 1973! 🎭" },
    { type:"mcq", q:"What are the colours of the Aboriginal flag?", vis:"🚩", opts:["Red, white, blue","Black, red, yellow","Green, gold, black","Blue, white, green"], ans:"Black, red, yellow", exp:"Aboriginal flag: black (top), red (bottom), yellow sun! 🚩" },
    { type:"mcq", q:"What do we remember on Remembrance Day?", vis:"🌺", opts:["Australian Federation","End of World War I","Captain Cook's voyage","The Gold Rush"], ans:"End of World War I", exp:"Remembrance Day (11 November) marks end of WWI 1918! 🌺" },
    { type:"mcq", q:"Why is it important to learn history?", vis:"📚⏳", opts:["It's not important","To understand how the present came to be and learn from the past","To memorise dates","To pass exams"], ans:"To understand how the present came to be and learn from the past", exp:"History helps us understand TODAY and make better choices! 📚" },
    { type:"mcq", q:"What is 'Country' to Aboriginal Australians?", vis:"🌏🌿", opts:["Just the land","A deep connection to land, water, air and living things","A foreign nation","A type of music"], ans:"A deep connection to land, water, air and living things", exp:"'Country' = a deep spiritual connection to land and all life! 🌏" },
    { type:"mcq", q:"What is 'Reconciliation' in Australia?", vis:"🤝🇦🇺", opts:["A type of food","Building better relationships between Aboriginal and non-Aboriginal Australians","A sporting event","A school subject"], ans:"Building better relationships between Aboriginal and non-Aboriginal Australians", exp:"Reconciliation = working together toward healing and equal respect! 🤝" },
    { type:"mcq", q:"Who was Ned Kelly?", vis:"🪖🦘", opts:["An Aboriginal elder","A famous Australian bushranger (outlaw)","A gold miner","The first Prime Minister"], ans:"A famous Australian bushranger (outlaw)", exp:"Ned Kelly = famous Australian bushranger! 🪖" },
    { type:"mcq", q:"Which Aboriginal people are from the Sydney area?", vis:"🌊", opts:["Wiradjuri","Eora/Gadigal","Noongar","Yolŋu"], ans:"Eora/Gadigal", exp:"Eora/Gadigal are Traditional Custodians of Sydney! 🌊" },
    { type:"mcq", q:"What were convicts?", vis:"⛓️⛵", opts:["Sailors","Prisoners sent from Britain to Australia","Gold miners","Indigenous warriors"], ans:"Prisoners sent from Britain to Australia", exp:"Convicts = British prisoners transported to Australia from 1788! ⛓️" },
    { type:"mcq", q:"What is Australia's oldest city?", vis:"🌉", opts:["Melbourne","Canberra","Sydney","Brisbane"], ans:"Sydney", exp:"Sydney was established in 1788 — Australia's oldest European city! 🌉" },
    { type:"mcq", q:"What do we call people who first settled a new land?", vis:"⛵🌏", opts:["Tourists","Settlers/Colonists","Workers","Soldiers"], ans:"Settlers/Colonists", exp:"Settlers/Colonists = people who moved to a new land to live! ⛵" },
    { type:"mcq", q:"What is a SECONDARY SOURCE?", vis:"📚", opts:["A diary from the time","A textbook written later about history","A photograph from the event","An old coin"], ans:"A textbook written later about history", exp:"Secondary source = written AFTER the event using primary sources! 📚" },
    { type:"mcq", q:"What is Aboriginal rock art?", vis:"🎨🪨", opts:["Modern graffiti","Ancient artwork telling Aboriginal stories, some over 50,000 years old","European paintings","Children's drawings"], ans:"Ancient artwork telling Aboriginal stories, some over 50,000 years old", exp:"Aboriginal rock art is one of the world's oldest art traditions! 🎨🪨" },
  ],
  geography: [
    { type:"mcq", q:"What country do we live in?", vis:"🇦🇺", opts:["England","New Zealand","Australia","Canada"], ans:"Australia", exp:"We live in Australia — the land Down Under! 🦘" },
    { type:"mcq", q:"What is the largest ocean on Earth?", vis:"🌊", opts:["Atlantic","Indian","Pacific","Arctic"], ans:"Pacific", exp:"The Pacific Ocean is the biggest! 🌊" },
    { type:"mcq", q:"What do we call land surrounded by water?", vis:"🏝️", opts:["Lake","River","Island","Mountain"], ans:"Island", exp:"Island = land surrounded by water! 🏝️" },
    { type:"mcq", q:"What is the capital city of Australia?", vis:"🏛️🇦🇺", opts:["Sydney","Melbourne","Brisbane","Canberra"], ans:"Canberra", exp:"Canberra is Australia's capital! 🏛️" },
    { type:"mcq", q:"What is a MAP?", vis:"🗺️", opts:["A photo of a place","A drawing showing features of an area","A list of countries","A picture of mountains"], ans:"A drawing showing features of an area", exp:"A map shows what a place looks like from above! 🗺️" },
    { type:"mcq", q:"What does a COMPASS show?", vis:"🧭", opts:["Distance","Weather","N, S, E and W directions","Mountain height"], ans:"N, S, E and W directions", exp:"A compass shows North, South, East and West! 🧭" },
    { type:"mcq", q:"What is a CONTINENT?", vis:"🌍", opts:["A large ocean","A very large area of land","A small island","A type of country"], ans:"A very large area of land", exp:"A continent is a very large area of land! 🌍" },
    { type:"mcq", q:"Which continent do we live on?", vis:"🌏🦘", opts:["Asia","Europe","Africa","Australia/Oceania"], ans:"Australia/Oceania", exp:"We live on Australia/Oceania! 🦘" },
    { type:"mcq", q:"Which continent is covered in ICE?", vis:"❄️🌍", opts:["Australia","Europe","Antarctica","Africa"], ans:"Antarctica", exp:"Antarctica is covered in ice at the South Pole! ❄️" },
    { type:"mcq", q:"What is a DESERT?", vis:"🏜️", opts:["A wet rainforest","A very dry area with little rain","A type of ocean","A cold mountain"], ans:"A very dry area with little rain", exp:"Desert = very dry, very little rain! 🏜️" },
    { type:"mcq", q:"What is Uluru?", vis:"🪨🇦🇺", opts:["A mountain","A large sandstone rock in central Australia","An island","A river"], ans:"A large sandstone rock in central Australia", exp:"Uluru = massive sandstone rock sacred to the Anangu people! 🪨" },
    { type:"mcq", q:"What is the Great Barrier Reef?", vis:"🐠🌊", opts:["A wall in China","Australia's largest mountain","The world's largest coral reef off Queensland","A rainforest"], ans:"The world's largest coral reef off Queensland", exp:"Great Barrier Reef = world's largest coral reef! 🐠🌊" },
    { type:"mcq", q:"What do we call water flowing between two banks?", vis:"🌊🏞️", opts:["Lake","Ocean","River","Sea"], ans:"River", exp:"A river flows between two banks! 🌊" },
    { type:"mcq", q:"What ocean is EAST of Australia?", vis:"🇦🇺🌊", opts:["Indian Ocean","Arctic Ocean","Pacific Ocean","Atlantic Ocean"], ans:"Pacific Ocean", exp:"Pacific Ocean (and Tasman Sea) is east of Australia! 🌊" },
    { type:"mcq", q:"What ocean is WEST of Australia?", vis:"🇦🇺🌊", opts:["Pacific Ocean","Arctic Ocean","Indian Ocean","Atlantic Ocean"], ans:"Indian Ocean", exp:"The Indian Ocean is west of Australia! 🌊" },
    { type:"mcq", q:"What is the largest state in Australia (by size)?", vis:"🗺️🇦🇺", opts:["NSW","Victoria","Queensland","Western Australia"], ans:"Western Australia", exp:"WA is the biggest state — a third of the continent! 🗺️" },
    { type:"mcq", q:"What is NORTH on a map?", vis:"🧭⬆️", opts:["Right","Down","Up (top of map)","Left"], ans:"Up (top of map)", exp:"North = TOP of most maps! 🧭⬆️" },
    { type:"mcq", q:"What country is closest to Australia's north?", vis:"🗺️", opts:["New Zealand","Japan","Papua New Guinea","India"], ans:"Papua New Guinea", exp:"Papua New Guinea is just north of Australia! 🗺️" },
    { type:"mcq", q:"What is the capital of New South Wales?", vis:"🌉", opts:["Canberra","Melbourne","Sydney","Brisbane"], ans:"Sydney", exp:"Sydney is the capital of NSW! 🌉" },
    { type:"mcq", q:"What type of land is most of CENTRAL Australia?", vis:"🏜️🇦🇺", opts:["Rainforest","Snowy mountains","Dry desert and outback","Coastal beaches"], ans:"Dry desert and outback", exp:"Central Australia = dry outback and desert! 🏜️" },
    { type:"mcq", q:"What is the Southern Cross?", vis:"⭐⭐⭐⭐⭐", opts:["A flower","A constellation on the Australian flag","A mountain range","A river"], ans:"A constellation on the Australian flag", exp:"The Southern Cross = 5 stars visible from the Southern Hemisphere! ⭐" },
    { type:"mcq", q:"What are the 2 territories in Australia?", vis:"🗺️🇦🇺", opts:["Victoria and NSW","ACT and NT","QLD and SA","WA and TAS"], ans:"ACT and NT", exp:"Australia has 6 states and 2 territories — ACT and NT! 🗺️" },
    { type:"mcq", q:"What is a LAKE?", vis:"💧🏔️", opts:["An ocean","A river","A large body of water surrounded by land","A sea"], ans:"A large body of water surrounded by land", exp:"A lake is surrounded by land on all sides! 💧" },
    { type:"mcq", q:"What is the sea between Australia and New Zealand called?", vis:"🌊", opts:["Coral Sea","Indian Sea","Tasman Sea","Bass Strait"], ans:"Tasman Sea", exp:"The Tasman Sea lies between Australia and New Zealand! 🌊" },
    { type:"mcq", q:"Where does most of Australia's rain fall?", vis:"🌧️🇦🇺", opts:["In the centre","Evenly everywhere","Around the coast","In deserts"], ans:"Around the coast", exp:"Most rain falls on coastal areas! 🌧️" },
    { type:"mcq", q:"What does a MAP LEGEND (key) show?", vis:"🗺️🔑", opts:["The title","What symbols on the map mean","Who made it","The date"], ans:"What symbols on the map mean", exp:"Map legend = explains symbols and colours! 🔑" },
    { type:"mcq", q:"Which is the BIGGEST continent?", vis:"🌍", opts:["Australia","Europe","Africa","Asia"], ans:"Asia", exp:"Asia is the biggest continent! 🌏" },
    { type:"mcq", q:"What is NEW ZEALAND known for?", vis:"🥝🏔️", opts:["Hot deserts","Kiwi birds, mountains and the Haka","Rainforests and tigers","Kangaroos and koalas"], ans:"Kiwi birds, mountains and the Haka", exp:"NZ = kiwi birds, stunning mountains, Māori Haka! 🥝🏔️" },
    { type:"mcq", q:"What is Australia's smallest state?", vis:"🗺️🇦🇺", opts:["Victoria","Tasmania","South Australia","ACT"], ans:"Victoria", exp:"Victoria is Australia's smallest state on the mainland! 🗺️" },
    { type:"mcq", q:"What is a natural feature?", vis:"🌋🏘️🛣️🏫", opts:["Road","School","Mountain","House"], ans:"Mountain", exp:"Mountains are natural — made by nature, not people! 🌋" },
  ],
  religion: [
    { type:"mcq", q:"Who created the whole world and everything in it?", vis:"🌍✨", opts:["The Sun","Allah","A giant","Nature by itself"], ans:"Allah", exp:"Allah created everything! We say Alhamdulillah! 🌍" },
    { type:"mcq", q:"How many gods do Muslims believe in?", vis:"☝️", opts:["Many","Two","Three","One — Allah"], ans:"One — Allah", exp:"Muslims believe in ONE God — Allah. This is Tawheed! ☝️" },
    { type:"mcq", q:"What is the name of the holy book of Islam?", vis:"📖", opts:["Bible","Torah","Quran","Psalm"], ans:"Quran", exp:"The Quran is the holy book — the word of Allah! 📖" },
    { type:"mcq", q:"Who is the last Prophet of Allah?", vis:"🌙", opts:["Prophet Isa","Prophet Musa","Prophet Ibrahim","Prophet Muhammad ﷺ"], ans:"Prophet Muhammad ﷺ", exp:"Prophet Muhammad ﷺ is the final Prophet! 🌙" },
    { type:"mcq", q:"What does Bismillah mean?", vis:"بِسْمِ اللَّهِ", opts:["Goodbye to Allah","In the name of Allah","Thank you Allah","Hello Allah"], ans:"In the name of Allah", exp:"Bismillah = 'In the name of Allah'! We say it before everything! 🌟" },
    { type:"mcq", q:"What does Alhamdulillah mean?", vis:"الحمد لله", opts:["Excuse me","Goodbye","All praise is for Allah","Hello"], ans:"All praise is for Allah", exp:"Alhamdulillah = 'All praise is for Allah'! 🌟" },
    { type:"mcq", q:"How many times a day do Muslims pray?", vis:"🕌🕐", opts:["2","3","5","7"], ans:"5", exp:"Muslims pray 5 times: Fajr, Dhuhr, Asr, Maghrib, Isha! 🕌" },
    { type:"mcq", q:"What do Muslims face when they pray?", vis:"🧭🕌", opts:["The sun","East","The Kaaba in Mecca","North"], ans:"The Kaaba in Mecca", exp:"Muslims face the Kaaba in Mecca when praying! 🕌" },
    { type:"mcq", q:"What is the Kaaba?", vis:"🕋", opts:["A mosque in Egypt","The sacred cube-shaped building in Mecca","A holy river","A book"], ans:"The sacred cube-shaped building in Mecca", exp:"The Kaaba is the sacred black cube in Mecca! 🕋" },
    { type:"mcq", q:"Who revealed the Quran to Prophet Muhammad ﷺ?", vis:"📖🌟", opts:["Angel Jibreel (Gabriel) from Allah","A king","The Prophet wrote it himself","A wise man"], ans:"Angel Jibreel (Gabriel) from Allah", exp:"Angel Jibreel brought Allah's words to Prophet Muhammad ﷺ! 📖" },
    { type:"mcq", q:"What is the first Surah of the Quran?", vis:"📖", opts:["Al-Baqarah","Al-Ikhlas","Al-Fatiha","Al-Kawthar"], ans:"Al-Fatiha", exp:"Al-Fatiha ('The Opening') is first — recited in every prayer! 📖" },
    { type:"mcq", q:"What language was the Quran revealed in?", vis:"📖🌙", opts:["Persian","Turkish","Arabic","Urdu"], ans:"Arabic", exp:"The Quran was revealed in ARABIC! 📖" },
    { type:"mcq", q:"Where was Prophet Muhammad ﷺ born?", vis:"🌙🕌", opts:["Madinah","Jerusalem","Baghdad","Mecca"], ans:"Mecca", exp:"Prophet Muhammad ﷺ was born in Mecca! 🕌" },
    { type:"mcq", q:"What is the name of the Prophet's ﷺ beloved daughter?", vis:"🌹", opts:["Maryam","Zaynab","Khadijah","Fatimah al-Zahra"], ans:"Fatimah al-Zahra", exp:"Sayyida Fatimah al-Zahra ع is the beloved daughter of Prophet Muhammad ﷺ! 🌹" },
    { type:"mcq", q:"What does 'Ahlul Bayt' mean?", vis:"🏠🌹", opts:["The holy city","The People of the Household of the Prophet ﷺ","A prayer","A Surah"], ans:"The People of the Household of the Prophet ﷺ", exp:"Ahlul Bayt = the blessed family of Prophet Muhammad ﷺ! 🌹" },
    { type:"mcq", q:"Who is the first Imam in Shia Islam?", vis:"🌟", opts:["Imam Hassan ع","Imam Husayn ع","Imam Ali ع","Imam Sajjad ع"], ans:"Imam Ali ع", exp:"Imam Ali ibn Abi Talib ع is the first Imam! 🌟" },
    { type:"mcq", q:"Who is Imam Husayn ع?", vis:"💔🌹", opts:["Son of Imam Ali ع and Sayyida Fatimah ع, the third Imam","A companion of the Prophet","A king","A general"], ans:"Son of Imam Ali ع and Sayyida Fatimah ع, the third Imam", exp:"Imam Husayn ع is the grandson of Prophet Muhammad ﷺ! 🌹" },
    { type:"mcq", q:"What happened at Karbala?", vis:"💔", opts:["A great wedding","Imam Husayn ع was martyred fighting injustice","A festival","A school was built"], ans:"Imam Husayn ع was martyred fighting injustice", exp:"In Karbala, Imam Husayn ع sacrificed everything to stand against oppression! 💔" },
    { type:"mcq", q:"What is Ashura?", vis:"💔", opts:["A celebration","10th of Muharram — day Imam Husayn ع was martyred","A type of food","A holiday"], ans:"10th of Muharram — day Imam Husayn ع was martyred", exp:"Ashura = 10th Muharram — we mourn Imam Husayn ع! 💔" },
    { type:"mcq", q:"How many Imams do Shia Muslims follow?", vis:"🌟", opts:["5","10","12","14"], ans:"12", exp:"Shia Muslims follow 12 Imams from the Ahlul Bayt! 🌟" },
    { type:"mcq", q:"Who is Sayyida Zaynab ع?", vis:"🌹", opts:["The Prophet's wife","The sister of Imam Husayn ع who bravely carried his message after Karbala","An angel","The mother of Imam Husayn ع"], ans:"The sister of Imam Husayn ع who bravely carried his message after Karbala", exp:"Sayyida Zaynab ع is the brave granddaughter of the Prophet ﷺ! 🌹" },
    { type:"mcq", q:"What is Wudu?", vis:"💧", opts:["A type of prayer","Washing before prayer","A Surah","A type of fasting"], ans:"Washing before prayer", exp:"Wudu = ritual washing before prayer! 💧" },
    { type:"mcq", q:"What is Muharram?", vis:"🌙", opts:["Last month of Islamic year","Holy month of fasting","The first month of the Islamic year","A celebration"], ans:"The first month of the Islamic year", exp:"Muharram = first month of the Islamic calendar! 🌙" },
    { type:"mcq", q:"What is the Shahada?", vis:"☝️📖", opts:["A prayer position","The declaration of faith: no god but Allah, Muhammad ﷺ is His messenger","A Surah","Fasting"], ans:"The declaration of faith: no god but Allah, Muhammad ﷺ is His messenger", exp:"The Shahada is the declaration of faith — most important statement in Islam! ☝️" },
    { type:"mcq", q:"What do Muslims say to greet each other?", vis:"🌙✌️", opts:["Hello","Good morning","As-Salamu Alaykum","Bonjour"], ans:"As-Salamu Alaykum", exp:"As-Salamu Alaykum = 'Peace be upon you'! 🌙" },
    { type:"mcq", q:"What is Ramadan?", vis:"🌙", opts:["A celebration only","The blessed month of fasting when the Quran was first revealed","A pilgrim journey","A type of prayer"], ans:"The blessed month of fasting when the Quran was first revealed", exp:"Ramadan = blessed month of fasting and the Quran's revelation! 🌙" },
    { type:"mcq", q:"What is Zakat?", vis:"💰🤲", opts:["A type of prayer","Giving a portion of wealth to those in need","A type of fasting","Pilgrimage"], ans:"Giving a portion of wealth to those in need", exp:"Zakat = giving to those in need! 💰🤲" },
    { type:"mcq", q:"What is Hajj?", vis:"🕋", opts:["A type of prayer","Daily fasting","The pilgrimage to Mecca","Giving charity"], ans:"The pilgrimage to Mecca", exp:"Hajj = pilgrimage to Mecca every Muslim hopes to make! 🕋" },
    { type:"mcq", q:"What does MashaAllah mean?", vis:"✨", opts:["How lucky!","Allah has willed it — how wonderful!","I worked hard!","By chance!"], ans:"Allah has willed it — how wonderful!", exp:"MashaAllah = 'what Allah has willed' — said for wonderful things! ✨" },
    { type:"mcq", q:"What does InshAllah mean?", vis:"🤲", opts:["Goodbye","Alhamdulillah","If Allah wills","Bismillah"], ans:"If Allah wills", exp:"InshAllah = 'If Allah wills' — for things we hope will happen! 🤲" },
  ],
  spelling: [
    { type:"spell", q:"Look carefully, then spell this word:", vis:"CAT 🐱", word:"cat", hint:"A furry animal that meows", exp:"C-A-T! Cat! 🐱" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"DOG 🐶", word:"dog", hint:"A furry pet that barks", exp:"D-O-G! Dog! 🐶" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"SUN ☀️", word:"sun", hint:"The bright star in our sky", exp:"S-U-N! Sun! ☀️" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"BIG 🐘", word:"big", hint:"The opposite of small", exp:"B-I-G! Big! 🐘" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"RUN 🏃", word:"run", hint:"Moving fast on your feet", exp:"R-U-N! Run! 🏃" },
    { type:"def", q:"What word means: A four-legged animal that says MOO?", vis:"🐄", word:"cow", hint:"Lives on a farm, gives milk", exp:"COW! C-O-W! 🐄" },
    { type:"def", q:"What word means: The opposite of night?", vis:"☀️🌅", word:"day", hint:"When the sun is up", exp:"DAY! D-A-Y! ☀️" },
    { type:"def", q:"What word means: Something you sit on?", vis:"🪑", word:"chair", hint:"Has four legs and a back", exp:"CHAIR! C-H-A-I-R! 🪑" },
    { type:"def", q:"What word means: The colour of the sky?", vis:"🔵☀️", word:"blue", hint:"B-L-...", exp:"BLUE! B-L-U-E! 💙" },
    { type:"def", q:"What word means: A place where people buy food?", vis:"🛒🏪", word:"shop", hint:"SH- sound at start", exp:"SHOP! S-H-O-P! 🛒" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"RED 🔴", word:"red", hint:"The colour of apples", exp:"R-E-D! Red! 🔴" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"HAT 🎩", word:"hat", hint:"You wear it on your head", exp:"H-A-T! Hat! 🎩" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"FUN 🎉", word:"fun", hint:"Something enjoyable", exp:"F-U-N! Fun! 🎉" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"WET 💧", word:"wet", hint:"Not dry", exp:"W-E-T! Wet! 💧" },
    { type:"def", q:"What word means: What falls from clouds?", vis:"🌧️", word:"rain", hint:"R-A-...", exp:"RAIN! R-A-I-N! 🌧️" },
    { type:"def", q:"What word means: The planet we live on?", vis:"🌍", word:"earth", hint:"E-A-R-...", exp:"EARTH! E-A-R-T-H! 🌍" },
    { type:"def", q:"What word means: A baby sheep?", vis:"🐑👶", word:"lamb", hint:"L-A-...", exp:"LAMB! L-A-M-B! 🐑" },
    { type:"def", q:"What word means: The opposite of cold?", vis:"🔥", word:"hot", hint:"H-O-...", exp:"HOT! H-O-T! 🔥" },
    { type:"def", q:"What word means: A small flying insect that makes honey?", vis:"🐝🍯", word:"bee", hint:"B-E-...", exp:"BEE! B-E-E! 🐝" },
    { type:"def", q:"What word means: Something you read with pages?", vis:"📚", word:"book", hint:"B-O-O-...", exp:"BOOK! B-O-O-K! 📚" },
    { type:"def", q:"What word means: A yellow fruit monkeys love?", vis:"🍌🐒", word:"banana", hint:"BA-NA-...", exp:"BANANA! B-A-N-A-N-A! 🍌" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"PIG 🐷", word:"pig", hint:"A pink farm animal", exp:"P-I-G! Pig! 🐷" },
    { type:"spell", q:"Look carefully, then spell this word:", vis:"MAP 🗺️", word:"map", hint:"Shows where places are", exp:"M-A-P! Map! 🗺️" },
    { type:"def", q:"What word means: The opposite of fast?", vis:"🐢", word:"slow", hint:"SL-...", exp:"SLOW! S-L-O-W! 🐢" },
    { type:"def", q:"What word means: To look at and understand writing?", vis:"📖", word:"read", hint:"R-E-A-...", exp:"READ! R-E-A-D! 📖" },
    { type:"def", q:"What word means: The colour of grass?", vis:"🌿", word:"green", hint:"GR-E-E-...", exp:"GREEN! G-R-E-E-N! 🌿" },
    { type:"def", q:"What word means: When you close your eyes and rest?", vis:"😴", word:"sleep", hint:"SL-...", exp:"SLEEP! S-L-E-E-P! 😴" },
    { type:"def", q:"What word means: Frozen water that falls from the sky?", vis:"❄️", word:"snow", hint:"SN-...", exp:"SNOW! S-N-O-W! ❄️" },
    { type:"def", q:"What word means: A large grey animal with a trunk?", vis:"🐘", word:"elephant", hint:"EL-E-PHANT", exp:"ELEPHANT! E-L-E-P-H-A-N-T! 🐘" },
    { type:"def", q:"What word means: A flying insect with colourful wings?", vis:"🦋", word:"butterfly", hint:"BUT-TER-FLY", exp:"BUTTERFLY! B-U-T-T-E-R-F-L-Y! 🦋" },
  ],
  writing: [
    { type:"write", q:"Write 2-3 sentences about your FAVOURITE animal. What does it look like? What does it eat?", vis:"🦁🐬🐼", prompt:"My favourite animal is...", minWords:10, exp:"Great job! Did you describe what it looks like AND what it eats? 🌟" },
    { type:"write", q:"Imagine you found a magic door in your house! Write 2-3 sentences about where it led.", vis:"🚪✨", prompt:"One day I found a magic door...", minWords:10, exp:"Amazing imagination! The best stories have lots of descriptive words! 🌟" },
    { type:"write", q:"Write 2-3 sentences about your BEST day ever.", vis:"🎉🌟", prompt:"My best day ever was when...", minWords:10, exp:"Did you tell us WHAT happened and how you FELT? 🌟" },
    { type:"write", q:"If you could have ANY superpower, what would it be? Write 2-3 sentences.", vis:"🦸⚡", prompt:"If I had a superpower, I would choose...", minWords:10, exp:"Super creative! Explain WHY you chose that power! 🌟" },
    { type:"write", q:"Write about your FAMILY. Who is in it? Write 2-3 sentences.", vis:"👨‍👩‍👧‍👦", prompt:"My family has...", minWords:10, exp:"Did you tell us what makes your family special? 🌟" },
    { type:"write", q:"Describe a RAINBOW. What colours does it have? When do you see one?", vis:"🌈", prompt:"A rainbow has...", minWords:10, exp:"Colourful writing! 🌟" },
    { type:"write", q:"Write about your favourite FOOD. What does it taste like?", vis:"🍔🍕🍣", prompt:"My favourite food is...", minWords:10, exp:"Taste words like 'sweet', 'crunchy', 'warm' make writing great! 🌟" },
    { type:"write", q:"Tell a story about a TALKING animal in 2-3 sentences. What did it say?", vis:"🐸💬", prompt:"One day a frog said to me...", minWords:10, exp:"Did your animal say something surprising? 🌟" },
    { type:"write", q:"Write about your favourite SEASON. What do you like to do in it?", vis:"🌸☀️🍂❄️", prompt:"My favourite season is...", minWords:10, exp:"Did you say WHY it's your favourite? 🌟" },
    { type:"write", q:"Write 2-3 sentences about something you are GOOD at.", vis:"🏅", prompt:"Something I am really good at is...", minWords:10, exp:"Be proud of your talents! 🌟" },
    { type:"write", q:"Write a note to your future self. What do you hope for?", vis:"💌📅", prompt:"Dear future me...", minWords:10, exp:"What dreams do you have? 🌟" },
    { type:"write", q:"Write about your SCHOOL. What do you like about it?", vis:"🏫", prompt:"My school is...", minWords:10, exp:"Did you say what you enjoy most? 🌟" },
    { type:"write", q:"Write about your BEST FRIEND. Why are they special?", vis:"👫", prompt:"My best friend is...", minWords:10, exp:"Did you say WHY they're your best friend? 🌟" },
    { type:"write", q:"Write 2-3 sentences about what MAKES YOU HAPPY.", vis:"😊", prompt:"I feel happy when...", minWords:10, exp:"Feelings make writing powerful! 🌟" },
    { type:"write", q:"Write about a PLACE you love to visit.", vis:"🏖️🏔️🌳", prompt:"My favourite place to visit is...", minWords:10, exp:"Tell us what you SEE, HEAR and FEEL there! 🌟" },
    { type:"write", q:"Describe your BEDROOM. What colours? What's your favourite thing in it?", vis:"🛏️🎨", prompt:"My bedroom has...", minWords:10, exp:"Adjectives (describing words) make writing come alive! 🌟" },
    { type:"write", q:"Write about what you want to BE when you grow up.", vis:"👨‍🚀👩‍⚕️👨‍🍳", prompt:"When I grow up, I want to be...", minWords:10, exp:"Did you explain WHY you want that job? 🌟" },
    { type:"write", q:"Write about a DREAM you remember. What happened in it?", vis:"💭🌙", prompt:"I had a dream where...", minWords:10, exp:"Dreams make great stories! 🌟" },
    { type:"write", q:"Write about something SCARY that turned out to be okay.", vis:"😨→😊", prompt:"I was scared when...", minWords:10, exp:"Brave writing! 🌟" },
    { type:"write", q:"Write 2-3 sentences about your favourite thing to do on weekends.", vis:"🎮🏊⚽", prompt:"On weekends, I love to...", minWords:10, exp:"Did you explain what makes it so fun? 🌟" },
  ],
  thinking: [
    { type:"mcq", q:"If all cats have fur, and Felix is a cat — does Felix have fur?", vis:"🐱🤔", opts:["No","Yes","Maybe","Can't tell"], ans:"Yes", exp:"If ALL cats have fur AND Felix is a cat → Felix HAS fur! Logic! 🧠" },
    { type:"mcq", q:"Which one is DIFFERENT? 🍎🍊🍋🚗", vis:"🍎🍊🍋🚗", opts:["Apple","Orange","Lemon","Car"], ans:"Car", exp:"A car is the odd one out — the others are all fruits! 🚗≠🍎" },
    { type:"mcq", q:"Sam has 5 apples. Eats 2. Gets 3 more. How many?", vis:"🍎🍎🍎🍎🍎 -2 +3", opts:["4","5","6","7"], ans:"6", exp:"5 - 2 = 3, then 3 + 3 = 6! Two steps! 🧠" },
    { type:"mcq", q:"Which is the BEST reason to wash your hands?", vis:"🙌💧", opts:["They look dirty","To remove germs and stay healthy","It's fun","To make them cold"], ans:"To remove germs and stay healthy", exp:"Washing hands removes GERMS and stops sickness! 🙌" },
    { type:"mcq", q:"If today is Wednesday, what day is TOMORROW?", vis:"📅 Wed → ?", opts:["Tuesday","Wednesday","Thursday","Friday"], ans:"Thursday", exp:"After Wednesday comes THURSDAY! 📅" },
    { type:"mcq", q:"Which does NOT belong? 🐶🐱🐟✈️", vis:"🐶🐱🐟✈️", opts:["Dog","Cat","Fish","Aeroplane"], ans:"Aeroplane", exp:"Aeroplane doesn't belong — the others are animals! ✈️≠🐾" },
    { type:"mcq", q:"Mia says 'all birds can fly'. Is she RIGHT?", vis:"🐧🦅🦜", opts:["Yes, all birds fly","No — penguins can't fly","Yes always","It depends"], ans:"No — penguins can't fly", exp:"Mia is WRONG! Penguins, ostriches and emus can't fly! 🐧" },
    { type:"mcq", q:"If a bag holds 3 balls, how many in 2 bags?", vis:"👜×2 with 3 balls each", opts:["3","4","5","6"], ans:"6", exp:"3 balls × 2 bags = 6 balls! 🧠" },
    { type:"mcq", q:"Which reason is BEST for going to school?", vis:"🏫", opts:["Because we have to","To play all day","To learn and grow smarter","To eat lunch"], ans:"To learn and grow smarter", exp:"We go to school to LEARN! 🏫📚" },
    { type:"mcq", q:"Tom says 'it's always raining in winter'. TRUE?", vis:"❄️☀️", opts:["Yes, always","No — winter can have sunny days","Only some places","Only at night"], ans:"No — winter can have sunny days", exp:"Not ALWAYS! 'Always' and 'never' are very strong words — be careful! ☀️❄️" },
    { type:"mcq", q:"Which option MAKES SENSE? 'I was thirsty so I...'", vis:"💧🤔", opts:["Put on my shoes","Drank some water","Went to sleep","Ate an apple"], ans:"Drank some water", exp:"When thirsty, you DRINK! Cause and effect! 💧" },
    { type:"mcq", q:"You find a wallet. What is the RIGHT thing to do?", vis:"👛", opts:["Keep it","Hand to adult or police","Leave it","Take the money"], ans:"Hand to adult or police", exp:"Hand it in so the owner can get it back! That's integrity! 💛" },
    { type:"mcq", q:"If it takes 2 min to boil 1 egg, how long for 3 eggs in the SAME pot?", vis:"🥚🥚🥚 ⏱️", opts:["6 min","4 min","2 min","8 min"], ans:"2 min", exp:"All 3 cook at the SAME TIME — still 2 minutes! Think carefully! 🧠" },
    { type:"mcq", q:"Ali has 10 stickers. Gives half to Zahra. How many each?", vis:"🌟×10 ÷ 2", opts:["3 each","4 each","5 each","6 each"], ans:"5 each", exp:"10 ÷ 2 = 5 each! Fair share! 🌟" },
    { type:"mcq", q:"Should you believe something just because a friend said it?", vis:"🤔💭", opts:["Yes always","No — ask for evidence","Only sometimes","Yes, friends don't lie"], ans:"No — ask for evidence", exp:"We need EVIDENCE to believe things! Ask why and how they know! 🧠" },
    { type:"mcq", q:"3 red + 5 blue = how many cups total?", vis:"🔴🔴🔴 + 🔵🔵🔵🔵🔵", opts:["6","7","8","9"], ans:"8", exp:"3 + 5 = 8 cups! 🧠" },
    { type:"mcq", q:"What should you do if you feel unsafe?", vis:"🚨", opts:["Stay quiet","Run away alone","Tell a trusted adult","Ignore the feeling"], ans:"Tell a trusted adult", exp:"ALWAYS tell a trusted adult if unsafe! 🛡️" },
    { type:"mcq", q:"'Eating vegetables is bad for you.' Should you believe this?", vis:"🥦🤔", opts:["Yes immediately","No — ask for evidence","Only sometimes","Yes, sounds true"], ans:"No — ask for evidence", exp:"Ask for EVIDENCE! Vegetables are healthy — always question surprising claims! 🥦🧠" },
    { type:"mcq", q:"What comes next? 🔴🔴🔵🔴🔴🔵___", vis:"🔴🔴🔵🔴🔴🔵 ?", opts:["🔵","🔴","🟡","🟢"], ans:"🔴", exp:"Pattern: red, red, blue (repeating). Next = RED! 🧠" },
    { type:"mcq", q:"If you have a coin with heads one side, what's on the BACK?", vis:"🪙", opts:["Heads","Tails","Nothing","Another face"], ans:"Tails", exp:"Heads and tails are OPPOSITE sides of a coin! 🪙" },
  ],
};

const Y4 = {
  maths: [
    { type:"mcq", q:"7 × 8 = ?", vis:"7 × 8", opts:["54","56","58","64"], ans:"56", exp:"7 × 8 = 56. Try: 7×7=49, +7=56! 🧠" },
    { type:"mcq", q:"9 × 6 = ?", vis:"9 × 6", opts:["52","54","56","58"], ans:"54", exp:"9 × 6 = 54. Think: 10×6=60, minus 6=54! 🧠" },
    { type:"mcq", q:"8 × 8 = ?", vis:"8 × 8", opts:["62","64","66","68"], ans:"64", exp:"8 × 8 = 64! 🔢" },
    { type:"mcq", q:"48 ÷ 6 = ?", vis:"48 ÷ 6", opts:["6","7","8","9"], ans:"8", exp:"48 ÷ 6 = 8. Check: 6 × 8 = 48! ✅" },
    { type:"mcq", q:"56 ÷ 7 = ?", vis:"56 ÷ 7", opts:["6","7","8","9"], ans:"8", exp:"56 ÷ 7 = 8. Check: 7 × 8 = 56! ✅" },
    { type:"mcq", q:"What fraction is shaded? 🟦🟦⬜⬜", vis:"2 of 4 squares shaded", opts:["1/4","3/4","1/2","2/3"], ans:"1/2", exp:"2/4 = 1/2! Two out of four = one half! 🟦" },
    { type:"mcq", q:"Which fraction is LARGEST?", vis:"1/2  1/4  1/3  1/8", opts:["1/4","1/3","1/8","1/2"], ans:"1/2", exp:"Smaller denominator = LARGER fraction! 1/2 is biggest! 🍕" },
    { type:"mcq", q:"What is 1/4 of 48?", vis:"48 ÷ 4 = ?", opts:["8","12","16","24"], ans:"12", exp:"1/4 of 48 = 48 ÷ 4 = 12! 🍕" },
    { type:"mcq", q:"Round 3,847 to the nearest hundred.", vis:"3,847 → ?", opts:["3,800","3,900","4,000","3,850"], ans:"3,800", exp:"Tens digit is 4 (<5) → round DOWN to 3,800! 📉" },
    { type:"mcq", q:"Round 5,672 to the nearest thousand.", vis:"5,672 → ?", opts:["5,000","5,700","6,000","5,600"], ans:"6,000", exp:"Hundreds digit is 6 (≥5) → round UP to 6,000! 📈" },
    { type:"mcq", q:"Area of rectangle: 9cm × 4cm?", vis:"📐 L:9cm W:4cm", opts:["26cm²","36cm²","40cm²","13cm²"], ans:"36cm²", exp:"Area = L × W = 9 × 4 = 36 cm²! 📐" },
    { type:"mcq", q:"Perimeter of rectangle: 9cm × 4cm?", vis:"📐 L:9cm W:4cm", opts:["26cm","36cm","13cm","22cm"], ans:"26cm", exp:"Perimeter = 2×(9+4) = 2×13 = 26 cm! 📐" },
    { type:"mcq", q:"What is 10% of 350?", vis:"10% of 350", opts:["3.5","35","3,500","350"], ans:"35", exp:"10% = divide by 10! 350 ÷ 10 = 35! 🔢" },
    { type:"mcq", q:"What is 25% of 80?", vis:"25% of 80", opts:["15","20","25","30"], ans:"20", exp:"25% = 1/4! 80 ÷ 4 = 20! 🔢" },
    { type:"mcq", q:"Which is a PRIME number?", vis:"12  15  17  21", opts:["12","15","17","21"], ans:"17", exp:"17 is prime — only divisible by 1 and itself! 🔢" },
    { type:"mcq", q:"How many degrees in a right angle?", vis:"📐 ⬜", opts:["45°","60°","90°","180°"], ans:"90°", exp:"Right angle = 90°! Corner of a square! 📐" },
    { type:"mcq", q:"How many degrees in a straight line?", vis:"←——→", opts:["90°","120°","180°","360°"], ans:"180°", exp:"Straight line = 180°! Two right angles! 📐" },
    { type:"mcq", q:"Angles in a triangle add up to?", vis:"🔺 ?°+?°+?° = ?", opts:["90°","180°","270°","360°"], ans:"180°", exp:"Angles in any triangle = 180°! 🔺" },
    { type:"mcq", q:"Find the MEAN of: 4, 8, 6, 10, 2", vis:"sum ÷ 5", opts:["5","6","7","8"], ans:"6", exp:"(4+8+6+10+2) ÷ 5 = 30 ÷ 5 = 6! 📊" },
    { type:"mcq", q:"Find the MEDIAN of: 3, 7, 1, 9, 5", vis:"arrange: 1,3,5,7,9", opts:["3","5","7","9"], ans:"5", exp:"Arranged: 1,3,5,7,9 — middle = 5! 📊" },
    { type:"mcq", q:"What is -3 + 7?", vis:"-3 + 7 = ?", opts:["2","3","4","10"], ans:"4", exp:"-3 + 7 = 4! Count up 7 from -3 on a number line! 🔢" },
    { type:"mcq", q:"Which is colder: -8°C or -3°C?", vis:"-8°C  vs  -3°C", opts:["-3°C","-8°C","Same","Can't tell"], ans:"-8°C", exp:"-8°C is colder! Further left = colder! ❄️" },
    { type:"mcq", q:"1,245 + 2,368 = ?", vis:"1,245 + 2,368", opts:["3,513","3,603","3,613","3,623"], ans:"3,613", exp:"1,245 + 2,368 = 3,613! Add column by column! 🔢" },
    { type:"mcq", q:"Convert 1/2 to a decimal.", vis:"1/2 = 0.?", opts:["0.1","0.2","0.5","0.25"], ans:"0.5", exp:"1/2 = 0.5! Half of 1 is 0.5! 🔢" },
    { type:"mcq", q:"Convert 1/4 to a decimal.", vis:"1/4 = 0.??", opts:["0.2","0.25","0.4","0.5"], ans:"0.25", exp:"1/4 = 0.25! A quarter = 25 hundredths! 🔢" },
    { type:"mcq", q:"How many minutes in 2.5 hours?", vis:"2.5 × 60", opts:["120","140","150","160"], ans:"150", exp:"2.5 hrs = 2×60+30 = 150 minutes! ⏰" },
    { type:"mcq", q:"Area of triangle: base 8cm, height 5cm?", vis:"🔺 base 8cm height 5cm", opts:["13cm²","20cm²","40cm²","80cm²"], ans:"20cm²", exp:"½ × base × height = ½ × 8 × 5 = 20 cm²! 🔺" },
    { type:"mcq", q:"3 items at $4.50 each. Total?", vis:"3 × $4.50", opts:["$12.00","$13.50","$14.00","$15.00"], ans:"$13.50", exp:"3 × $4.50 = $13.50! 💰" },
    { type:"mcq", q:"72 ÷ 9 = ?", vis:"72 ÷ 9", opts:["7","8","9","10"], ans:"8", exp:"72 ÷ 9 = 8. Check: 9 × 8 = 72! ✅" },
    { type:"mcq", q:"Is 81 a perfect square?", vis:"81 = ? × ?", opts:["No","Yes — 9×9","Yes — 8×8","Yes — 7×7"], ans:"Yes — 9×9", exp:"81 = 9 × 9! Perfect square! 🔢" },
  ],
  english: [
    { type:"mcq", q:"Which uses an apostrophe correctly?", vis:"✏️", opts:["The dog's bone is buried.","The dogs' is barking.","The dog is' happy.","The dogs bone is lost."], ans:"The dog's bone is buried.", exp:"Dog's = belonging to the dog! Apostrophe shows possession! ✏️" },
    { type:"mcq", q:"Which is a synonym for 'happy'?", vis:"😊", opts:["Sad","Angry","Joyful","Tired"], ans:"Joyful", exp:"Joyful = same meaning as happy! 😄" },
    { type:"mcq", q:"Identify the ADJECTIVE: 'The fluffy cat sat on the warm mat.'", vis:"🐱", opts:["Cat","Sat","Fluffy","Mat"], ans:"Fluffy", exp:"'Fluffy' describes the cat — adjective! 🐱" },
    { type:"mcq", q:"Which is correctly spelled?", vis:"🔤", opts:["Becuase","Beacuse","Because","Becasue"], ans:"Because", exp:"B-E-C-A-U-S-E! Big Elephants Can Always Use Small Exits! 🐘" },
    { type:"mcq", q:"What type of text is a recipe?", vis:"🍳📋", opts:["Narrative","Persuasive","Procedural","Descriptive"], ans:"Procedural", exp:"Recipe = procedural — step-by-step instructions! 🍳" },
    { type:"mcq", q:"What is an ADVERB?", vis:"runs QUICKLY", opts:["A naming word","A describing word for nouns","A word that describes a verb","An action word"], ans:"A word that describes a verb", exp:"Adverb modifies a VERB! 'Quickly' tells us HOW! 🏃" },
    { type:"mcq", q:"Which sentence is in PAST tense?", vis:"🕰️", opts:["She walks to school.","She will walk.","She walked to school.","She is walking."], ans:"She walked to school.", exp:"'Walked' is past tense! ✅" },
    { type:"mcq", q:"What is a COMPOUND sentence?", vis:"📝", opts:["One clause only","Two clauses joined by a conjunction","A question","A command"], ans:"Two clauses joined by a conjunction", exp:"Compound = two ideas joined by 'and', 'but', 'so'! 📝" },
    { type:"mcq", q:"What is ALLITERATION?", vis:"🐍 Sally sells seashells", opts:["Rhyming at line ends","Repetition of the same starting sound","A type of metaphor","Words that sound like their meaning"], ans:"Repetition of the same starting sound", exp:"Alliteration: 'Peter Piper picked a peck' — all P! 📝" },
    { type:"mcq", q:"What is a SIMILE?", vis:"'as brave as a lion' 🦁", opts:["A direct comparison without 'like' or 'as'","A comparison using 'like' or 'as'","Words that rhyme","A type of paragraph"], ans:"A comparison using 'like' or 'as'", exp:"Simile uses 'like' or 'as': 'as fast as lightning'! 🦁" },
    { type:"mcq", q:"What is a METAPHOR?", vis:"'He is a shining star'", opts:["Comparison using 'like' or 'as'","Saying something IS something else directly","A type of rhyme","A word that sounds like its meaning"], ans:"Saying something IS something else directly", exp:"Metaphor: 'He IS a star' (not like a star)! ⭐" },
    { type:"mcq", q:"What is ONOMATOPOEIA?", vis:"💥 BANG! CRASH! BUZZ!", opts:["Comparing two unlike things","Rhyming at line ends","Words that sound like what they describe","A type of poem"], ans:"Words that sound like what they describe", exp:"BANG, CRASH, BUZZ — the word SOUNDS like what it means! 💥" },
    { type:"mcq", q:"What is an ANTONYM of 'ancient'?", vis:"⏳", opts:["Old","Historic","Modern","Past"], ans:"Modern", exp:"Ancient (very old) ↔ MODERN (current)! ⏳" },
    { type:"mcq", q:"What does 'reluctant' mean?", vis:"😬", opts:["Eager and excited","Unwilling or hesitant","Very happy","Confused"], ans:"Unwilling or hesitant", exp:"Reluctant = unwilling, hesitant! 😬" },
    { type:"mcq", q:"What is the PURPOSE of a persuasive text?", vis:"📢", opts:["To entertain","To give instructions","To convince the reader","To describe"], ans:"To convince the reader", exp:"Persuasive writing tries to CONVINCE you! 📢" },
    { type:"mcq", q:"What does SUMMARISE mean?", vis:"📖→📝", opts:["Copy the text","Write a longer version","Briefly describe key points in own words","Quote the author"], ans:"Briefly describe key points in own words", exp:"Summarise = short version of KEY POINTS in YOUR words! 📝" },
    { type:"mcq", q:"When you INFER something you are...?", vis:"📖🤔", opts:["Reading exactly what's written","Making a conclusion from clues","Summarising","Quoting"], ans:"Making a conclusion from clues", exp:"Inference = reading BETWEEN the lines! 🧠" },
    { type:"mcq", q:"What is the THEME of a story?", vis:"📖", opts:["The plot","The setting","The underlying message","The characters"], ans:"The underlying message", exp:"Theme = the BIG IDEA — friendship, courage, honesty! 📖" },
    { type:"mcq", q:"What type of noun is 'happiness'?", vis:"😊", opts:["Common noun","Proper noun","Collective noun","Abstract noun"], ans:"Abstract noun", exp:"Abstract nouns can't be seen or touched — happiness, love, courage! 😊" },
    { type:"mcq", q:"What is a COLLECTIVE noun for birds?", vis:"🐦🐦🐦", opts:["Pack","Flock","Herd","School"], ans:"Flock", exp:"A FLOCK of birds! 🐦" },
    { type:"mcq", q:"Which sentence uses the PASSIVE voice?", vis:"📝", opts:["The dog chased the cat.","The cat was chased by the dog.","She ran quickly.","He kicked the ball."], ans:"The cat was chased by the dog.", exp:"Passive: subject RECEIVES the action! 📝" },
    { type:"mcq", q:"Which is spelt correctly?", vis:"🔤", opts:["Definitly","Deffinitely","Definitely","Definatly"], ans:"Definitely", exp:"DEFINITELY! D-E-F-I-N-I-T-E-L-Y! 📝" },
    { type:"mcq", q:"Which is spelt correctly?", vis:"🔤", opts:["Recieve","Receive","Recive","Receeve"], ans:"Receive", exp:"RECEIVE! i before e except after c! 📝" },
    { type:"mcq", q:"What is a PREPOSITION?", vis:"🗺️", opts:["Run","Blue","Quickly","Under"], ans:"Under", exp:"'Under' is a preposition — shows position/relationship! 🗺️" },
    { type:"mcq", q:"What does 'abundant' mean?", vis:"🌊", opts:["Rare and scarce","Very large","Present in large quantities","Quite small"], ans:"Present in large quantities", exp:"Abundant = lots and lots! 'Abundant rainfall!' 🌊" },
    { type:"mcq", q:"What is an IDIOM?", vis:"💬", opts:["A type of poem","A phrase whose meaning differs from literal words","A punctuation type","A grammar rule"], ans:"A phrase whose meaning differs from literal words", exp:"'It's raining cats and dogs' = heavy rain, not actual cats! 😄" },
    { type:"mcq", q:"What makes a GOOD narrative opening?", vis:"📖", opts:["Start with 'Once upon a time'","Introduce all characters first","Hook the reader with action, dialogue or mystery","List all characters"], ans:"Hook the reader with action, dialogue or mystery", exp:"Great openings HOOK the reader immediately! 📖" },
    { type:"mcq", q:"What is a CLAUSE?", vis:"📝", opts:["A single word","A group of words with a subject and verb","A type of punctuation","A paragraph"], ans:"A group of words with a subject and verb", exp:"Clause = subject + verb! 'The dog ran' is a clause! 📝" },
    { type:"mcq", q:"Which uses a colon correctly?", vis:":", opts:["I like: running","There are three colours: red, blue and green.","She: ran fast.","He went: to the shops."], ans:"There are three colours: red, blue and green.", exp:"A colon introduces a list! 📝" },
    { type:"mcq", q:"What is a SUBORDINATE CLAUSE?", vis:"📝", opts:["The main idea","A clause that cannot stand alone","A type of noun","A punctuation mark"], ans:"A clause that cannot stand alone", exp:"'Although it was raining' can't stand alone — needs a main clause! 📝" },
  ],
  science: [
    { type:"mcq", q:"What is the role of the Sun in the water cycle?", vis:"☀️💧☁️", opts:["Makes rain fall","Freezes water","Heats water causing evaporation","Creates rivers"], ans:"Heats water causing evaporation", exp:"Sun → evaporation → water vapour → clouds → rain! ☀️" },
    { type:"mcq", q:"Which is a PRODUCER in a food chain?", vis:"🌿🐛🐦🦊", opts:["Fox","Bird","Caterpillar","Plant"], ans:"Plant", exp:"Plants are PRODUCERS — make food from sunlight! 🌿" },
    { type:"mcq", q:"What are the 3 states of matter?", vis:"🧊💧💨", opts:["Hot, warm, cold","Solid, liquid, gas","Small, medium, large","Hard, soft, squishy"], ans:"Solid, liquid, gas", exp:"3 states: solid 🧊, liquid 💧, gas 💨!" },
    { type:"mcq", q:"What do we call the change from caterpillar to butterfly?", vis:"🐛→🦋", opts:["Hibernation","Metamorphosis","Germination","Evaporation"], ans:"Metamorphosis", exp:"Metamorphosis = the transformation! 🐛→🦋" },
    { type:"mcq", q:"Which planet is closest to the Sun?", vis:"☀️🪐", opts:["Earth","Venus","Mercury","Mars"], ans:"Mercury", exp:"Mercury = closest to the Sun! ☀️" },
    { type:"mcq", q:"What process do plants use to make food?", vis:"🌿☀️", opts:["Respiration","Digestion","Photosynthesis","Evaporation"], ans:"Photosynthesis", exp:"Photosynthesis: sunlight + water + CO₂ → glucose! 🌿☀️" },
    { type:"mcq", q:"What gas do plants release during photosynthesis?", vis:"🌿💨", opts:["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"], ans:"Oxygen", exp:"Plants release OXYGEN during photosynthesis! 🌿💨" },
    { type:"mcq", q:"What is CONDENSATION?", vis:"☁️→💧", opts:["Evaporation","Condensation","Precipitation","Transpiration"], ans:"Condensation", exp:"Condensation: water vapour cools → liquid — how clouds form! ☁️" },
    { type:"mcq", q:"What is an ECOSYSTEM?", vis:"🌿🐠🌊🔀", opts:["A type of weather","A community of living things and their physical environment","A type of rock","A type of energy"], ans:"A community of living things and their physical environment", exp:"Ecosystem = all living things AND their environment! 🌿🐠🌊" },
    { type:"mcq", q:"What is ADAPTATION in animals?", vis:"🐫🏜️", opts:["Animals moving to cities","Features that help an animal survive in its environment","Animals learning tricks","Humans training animals"], ans:"Features that help an animal survive in its environment", exp:"Adaptations help survival — camel's hump in desert! 🐫" },
    { type:"mcq", q:"What causes earthquakes?", vis:"🌍💥", opts:["Too much rain","Volcanic eruptions only","Movement of tectonic plates","Wind and storms"], ans:"Movement of tectonic plates", exp:"Earthquakes = tectonic plates moving and grinding! 🌍" },
    { type:"mcq", q:"What is GRAVITY?", vis:"🍎⬇️", opts:["A type of magnet","Force attracting objects toward each other","A type of energy","A kind of light"], ans:"Force attracting objects toward each other", exp:"Gravity pulls everything toward Earth's centre! Newton's apple! 🍎⬇️" },
    { type:"mcq", q:"What is a RENEWABLE energy source?", vis:"☀️💨", opts:["Coal","Oil","Natural gas","Solar power"], ans:"Solar power", exp:"Solar power is renewable — the Sun won't run out! ☀️" },
    { type:"mcq", q:"What is the WATER CYCLE order?", vis:"☀️💧☁️🌧️", opts:["Rain→evaporation→cloud","Evaporation→condensation→precipitation→collection","Cloud→rain→sun","Condensation→evaporation→rain"], ans:"Evaporation→condensation→precipitation→collection", exp:"Evaporation → Condensation → Precipitation → Collection! ☀️" },
    { type:"mcq", q:"What type of rock forms from cooled lava?", vis:"🌋🪨", opts:["Sedimentary","Metamorphic","Igneous","Fossilised"], ans:"Igneous", exp:"IGNEOUS rock forms when lava cools! Igneous = from fire! 🌋" },
    { type:"mcq", q:"What gas makes up most of Earth's atmosphere?", vis:"💨🌍", opts:["Oxygen (21%)","Carbon dioxide","Nitrogen (78%)","Hydrogen"], ans:"Nitrogen (78%)", exp:"Nitrogen = 78% of our atmosphere! Oxygen ≈ 21%! 💨" },
    { type:"mcq", q:"What do we call preserved remains of ancient organisms?", vis:"🦕🪨", opts:["Minerals","Fossils","Crystals","Specimens"], ans:"Fossils", exp:"FOSSILS = preserved remains in rock! 🦕🪨" },
    { type:"mcq", q:"How many bones in an adult human body?", vis:"💀", opts:["106","206","306","406"], ans:"206", exp:"Adult humans have 206 bones! 💀" },
    { type:"mcq", q:"What is the largest organ of the human body?", vis:"🧴", opts:["Brain","Heart","Liver","Skin"], ans:"Skin", exp:"SKIN is the largest organ — covers our whole body! 🧴" },
    { type:"mcq", q:"What blood cells fight infection?", vis:"🔬🩸", opts:["Red blood cells","Platelets","White blood cells","Plasma"], ans:"White blood cells", exp:"WHITE blood cells are our immune system soldiers! 🔬" },
    { type:"mcq", q:"What is DNA?", vis:"🧬", opts:["A type of protein","Molecule carrying genetic instructions for living organisms","A type of cell membrane","An enzyme"], ans:"Molecule carrying genetic instructions for living organisms", exp:"DNA = the genetic code — instruction manual for every living thing! 🧬" },
    { type:"mcq", q:"What is PHOTOSYNTHESIS equation?", vis:"🌿☀️💧", opts:["CO₂ + water → glucose + oxygen","Glucose + oxygen → CO₂ + water","Water + oxygen → glucose","Sunlight → food"], ans:"CO₂ + water → glucose + oxygen", exp:"CO₂ + H₂O + sunlight → glucose + O₂! 🌿" },
    { type:"mcq", q:"What is FRICTION?", vis:"🏃🛤️", opts:["A type of gravity","Force that opposes motion between surfaces","A type of magnetic force","Weight of an object"], ans:"Force that opposes motion between surfaces", exp:"Friction slows things down — acts AGAINST motion! 🏃" },
    { type:"mcq", q:"What do we call animals active at NIGHT?", vis:"🦉🌙", opts:["Diurnal","Nocturnal","Crepuscular","Dormant"], ans:"Nocturnal", exp:"NOCTURNAL animals are active at night — owls and bats! 🦉🌙" },
    { type:"mcq", q:"What is a FOOD WEB?", vis:"🌿🐛🐦🦊🔀", opts:["A single food chain","Multiple interconnected food chains in an ecosystem","A spider's web made of food","A fishing net"], ans:"Multiple interconnected food chains in an ecosystem", exp:"Food web = many interconnected food chains! 🔀" },
    { type:"mcq", q:"What is the NUCLEUS of a cell?", vis:"🔬", opts:["Where energy is made","Control centre containing DNA","Where photosynthesis occurs","The outer boundary"], ans:"Control centre containing DNA", exp:"Nucleus = CONTROL CENTRE with DNA! 🔬" },
    { type:"mcq", q:"What layer of the Earth do we live on?", vis:"🌍🔬", opts:["Core","Mantle","Inner crust","Crust"], ans:"Crust", exp:"We live on the CRUST — thin outer layer! 🌍" },
    { type:"mcq", q:"What is the function of CHLOROPHYLL?", vis:"🌿💚", opts:["Absorb water","Absorb sunlight for photosynthesis","Transport nutrients","Repel insects"], ans:"Absorb sunlight for photosynthesis", exp:"Chlorophyll captures sunlight for photosynthesis! 🌿" },
    { type:"mcq", q:"What is the speed of light approximately?", vis:"💡", opts:["300 km/s","3,000 km/s","300,000 km/s","3,000,000 km/s"], ans:"300,000 km/s", exp:"Light travels at ~300,000 km/s! Incredibly fast! 💡" },
    { type:"mcq", q:"What is the difference between mass and weight?", vis:"⚖️🌍", opts:["They are the same","Mass is amount of matter; weight is force of gravity","Weight is constant; mass changes","Mass is in Newtons"], ans:"Mass is amount of matter; weight is force of gravity", exp:"Mass doesn't change; weight depends on gravity! You'd weigh less on Moon! ⚖️🌙" },
  ],
  history: [
    { type:"mcq", q:"What was the Gold Rush in Australia?", vis:"⛏️🪙", opts:["A running race","Gold discovered in 1851 bringing thousands seeking fortune","A food market","A war"], ans:"Gold discovered in 1851 bringing thousands seeking fortune", exp:"Gold found in NSW and VIC in 1851 transformed Australia! ⛏️" },
    { type:"mcq", q:"When did Australia become a Federation?", vis:"🇦🇺📅", opts:["1788","1851","1901","1945"], ans:"1901", exp:"Australia became the Commonwealth on 1 January 1901! 🎉" },
    { type:"mcq", q:"What were the Stolen Generations?", vis:"💔", opts:["A stolen treasure ship","Aboriginal children removed from families by the government","Lost explorers","Children who lost schoolbooks"], ans:"Aboriginal children removed from families by the government", exp:"A deeply painful chapter of Australian history. 💔" },
    { type:"mcq", q:"Which explorer mapped Australia's eastern coastline?", vis:"⛵🗺️", opts:["Captain James Cook","Christopher Columbus","Ferdinand Magellan","Vasco da Gama"], ans:"Captain James Cook", exp:"Captain Cook mapped eastern Australia in 1770 on the Endeavour! ⛵" },
    { type:"mcq", q:"What were convicts?", vis:"⛓️⛵", opts:["Sailors","Prisoners transported from Britain to Australia","Gold miners","Indigenous warriors"], ans:"Prisoners transported from Britain to Australia", exp:"Convicts = British prisoners transported to Australia from 1788! ⛓️" },
    { type:"mcq", q:"What was the Eureka Stockade (1854)?", vis:"⛏️🚩", opts:["An Aboriginal ceremony","A rebellion by gold miners against unjust laws","A type of gold mine","A cricket match"], ans:"A rebellion by gold miners against unjust laws", exp:"Miners at Ballarat rebelled against unfair licence fees — key in Australian democracy! 🚩" },
    { type:"mcq", q:"Who was Australia's first Prime Minister?", vis:"🏛️🇦🇺", opts:["Robert Menzies","Edmund Barton","John Howard","Alfred Deakin"], ans:"Edmund Barton", exp:"Edmund Barton was PM from 1901! 🏛️" },
    { type:"mcq", q:"In which year did Australian women gain the federal vote?", vis:"🗳️👩", opts:["1788","1856","1902","1945"], ans:"1902", exp:"Australian women gained federal voting rights in 1902! 🗳️" },
    { type:"mcq", q:"What is ANZAC stand for?", vis:"🌺", opts:["Australian National Zone And Corps","Australian and New Zealand Army Corps","Army Nurses Zeal And Courage","Allied Nations Zone And Command"], ans:"Australian and New Zealand Army Corps", exp:"ANZAC = Australian and New Zealand Army Corps! 🌺" },
    { type:"mcq", q:"Where did the ANZACs famously land in WWI?", vis:"🌺⛵", opts:["France","Egypt","Gallipoli (Turkey)","England"], ans:"Gallipoli (Turkey)", exp:"ANZACs landed at Gallipoli in 1915! 🌺" },
    { type:"mcq", q:"What was the 1967 Referendum about?", vis:"🗳️", opts:["Changing the capital","Counting Aboriginal Australians in census and allowing federal laws for them","Joining the UN","Changing the flag"], ans:"Counting Aboriginal Australians in census and allowing federal laws for them", exp:"1967 Referendum: 90.77% voted YES to include Aboriginal Australians! 🗳️" },
    { type:"mcq", q:"What happened on 13 February 2008?", vis:"🤝💔", opts:["Australian Federation","End of WWII","PM Kevin Rudd's formal Apology to the Stolen Generations","Gold Rush"], ans:"PM Kevin Rudd's formal Apology to the Stolen Generations", exp:"On 13 Feb 2008, PM Rudd formally apologised to Aboriginal peoples! 🤝" },
    { type:"mcq", q:"What is 'terra nullius' and why is it significant?", vis:"📜🌏", opts:["Latin for 'great land'","Legal fiction that Australia was 'nobody's land', ignoring Aboriginal peoples","A type of gold","A ship's name"], ans:"Legal fiction that Australia was 'nobody's land', ignoring Aboriginal peoples", exp:"Terra nullius ignored 65,000+ years of Aboriginal occupation! 📜" },
    { type:"mcq", q:"When was the Sydney Harbour Bridge opened?", vis:"🌉", opts:["1901","1920","1932","1945"], ans:"1932", exp:"Sydney Harbour Bridge opened 19 March 1932! 🌉" },
    { type:"mcq", q:"What is the Mabo Decision (1992)?", vis:"⚖️🌏", opts:["A cricket ruling","A High Court ruling recognising Aboriginal land rights, overturning terra nullius","An immigration decision","An environmental ruling"], ans:"A High Court ruling recognising Aboriginal land rights, overturning terra nullius", exp:"Mabo (1992) legally recognised Aboriginal land rights — historic! ⚖️" },
    { type:"mcq", q:"What was the White Australia Policy?", vis:"🇦🇺", opts:["A law about white buildings","Immigration laws severely restricting non-European migration","A beach policy","A cricket policy"], ans:"Immigration laws severely restricting non-European migration", exp:"White Australia Policy (1901–1970s) was deeply unjust and is now abolished! 🇦🇺" },
    { type:"mcq", q:"What were 'Diggers'?", vis:"⛏️🌺", opts:["Gold miners only","Australian and NZ soldiers, especially from WWI and WWII","People who built roads","Farmers"], ans:"Australian and NZ soldiers, especially from WWI and WWII", exp:"'Diggers' = affectionate name for Australian and NZ soldiers! 🌺" },
    { type:"mcq", q:"What was the significance of Gough Whitlam's government?", vis:"🏛️", opts:["He built Sydney Opera House","Introduced major reforms including free university and land rights legislation","He discovered gold","He federated Australia"], ans:"Introduced major reforms including free university and land rights legislation", exp:"Whitlam transformed Australia — Medicare foundations, free uni, land rights! 🏛️" },
    { type:"mcq", q:"What is the 26 January 1788 significance?", vis:"⛵🇦🇺", opts:["Australian Federation","End of WWI","First Fleet arrival at Sydney Cove","Gold discovery"], ans:"First Fleet arrival at Sydney Cove", exp:"26 January 1788: First Fleet landed at Sydney Cove — now Australia Day! ⛵" },
    { type:"mcq", q:"What were 'squatters' in colonial Australia?", vis:"🐑🌾", opts:["People who sat on ground","People who occupied and farmed large areas of land (often Aboriginal land)","Escaped convicts","Gold miners"], ans:"People who occupied and farmed large areas of land (often Aboriginal land)", exp:"Squatters occupied Crown land (often Aboriginal land) for farming and became powerful! 🐑" },
    { type:"mcq", q:"What was post-WWII immigration to Australia?", vis:"🛳️🇦🇺", opts:["Australia turned immigrants away","Australia ran 'populate or perish' programs bringing millions from Europe","Immigration stopped after WWII","Only British were allowed"], ans:"Australia ran 'populate or perish' programs bringing millions from Europe", exp:"Post-WWII Australia actively encouraged massive European immigration! 🛳️" },
    { type:"mcq", q:"What is 'oral history'?", vis:"👴💬👧", opts:["Written records","Stories passed down by speaking across generations","Newspaper articles","Film documentaries"], ans:"Stories passed down by speaking across generations", exp:"Oral history = knowledge shared by SPEAKING — no writing needed! 👴💬" },
    { type:"mcq", q:"What is a PRIMARY SOURCE?", vis:"📜", opts:["A textbook","Evidence from the actual time in history","A documentary","A teacher's notes"], ans:"Evidence from the actual time in history", exp:"Primary source = REAL evidence from the time! Diaries, photos, objects! 📜" },
    { type:"mcq", q:"What impact did the Great Depression have on Australia?", vis:"📉💔", opts:["Australia grew rich","Widespread unemployment, poverty and hardship","A time of gold discovery","A period of great immigration"], ans:"Widespread unemployment, poverty and hardship", exp:"The Great Depression caused enormous suffering — unemployment hit ~32% in Australia! 📉" },
    { type:"mcq", q:"What was Australia's role in Vietnam War?", vis:"✈️🇦🇺", opts:["Australia didn't participate","Australia sent troops and it divided public opinion, sparking protests","Australia won alone","It led to federation"], ans:"Australia sent troops and it divided public opinion, sparking protests", exp:"Australia's Vietnam involvement (1962-1972) caused major domestic division! ✈️" },
    { type:"mcq", q:"What is a SECONDARY SOURCE?", vis:"📚", opts:["A diary from the time","A textbook written after the event","A photo from the event","An old coin"], ans:"A textbook written after the event", exp:"Secondary source = written AFTER using primary sources as evidence! 📚" },
    { type:"mcq", q:"What is the significance of the Dreaming in Aboriginal culture?", vis:"🌟🎨", opts:["Just old stories","The spiritual framework explaining creation, law and relationship with Country","Ancient entertainment","A type of art"], ans:"The spiritual framework explaining creation, law and relationship with Country", exp:"The Dreaming is the foundation of Aboriginal law, spirituality and connection to Country! 🌟" },
    { type:"mcq", q:"When did women in some Australian colonies get the vote?", vis:"🗳️👩", opts:["Never before 1902","South Australia was first in 1894","Only in 1902","After WWII"], ans:"South Australia was first in 1894", exp:"South Australia gave women the vote in 1894 — first in the world for national elections! 🗳️" },
    { type:"mcq", q:"What is a TIMELINE?", vis:"📊⏳", opts:["A type of clock","A visual representation of events in chronological order","A type of map","A graph of numbers"], ans:"A visual representation of events in chronological order", exp:"A timeline shows WHEN things happened in ORDER! 📊" },
    { type:"mcq", q:"Who was Ned Kelly?", vis:"🪖🦘", opts:["An Aboriginal elder","A famous bushranger (outlaw)","A gold miner","The first PM"], ans:"A famous bushranger (outlaw)", exp:"Ned Kelly = controversial Australian bushranger of the 1870s-80s! 🪖" },
  ],
  geography: [
    { type:"mcq", q:"What are the 7 continents?", vis:"🌍🌎🌏", opts:["Africa, Asia, Europe, N.America, S.America, Antarctica, Australia","Africa, Asia, India, N.America, S.America, Antarctica, Europe","Africa, China, Europe, N.America, S.America, Antarctica, Australia","Africa, Asia, Europe, N.America, S.America, Russia, Australia"], ans:"Africa, Asia, Europe, N.America, S.America, Antarctica, Australia", exp:"7 continents: Africa, Asia, Europe, N.America, S.America, Antarctica, Australia/Oceania! 🌍" },
    { type:"mcq", q:"Which is the longest river in Australia?", vis:"🌊🇦🇺", opts:["The Nile","The Murray River","The Amazon","The Darling River"], ans:"The Murray River", exp:"Murray River = Australia's longest and most important river! 🌊" },
    { type:"mcq", q:"What is the climate of Australia's tropical north?", vis:"🌴☀️🌧️", opts:["Cold and snowy","Hot and dry all year","Wet and dry seasons","Mild and rainy"], ans:"Wet and dry seasons", exp:"Northern Australia: Wet (monsoon) and Dry seasons! 🌧️☀️" },
    { type:"mcq", q:"What is LATITUDE?", vis:"🌐", opts:["Distance east to west","Distance north-south from the equator","Mountain height","Ocean depth"], ans:"Distance north-south from the equator", exp:"Latitude = how far north or south from the Equator! 🌐" },
    { type:"mcq", q:"What is LONGITUDE?", vis:"🌐", opts:["Distance north-south from equator","Distance east-west from the Prime Meridian","Height above sea level","Size of a country"], ans:"Distance east-west from the Prime Meridian", exp:"Longitude = east-west from the Prime Meridian (0°) in Greenwich! 🌐" },
    { type:"mcq", q:"What is the EQUATOR?", vis:"🌍——", opts:["0° longitude line","Imaginary line of 0° latitude dividing Earth into N and S hemispheres","The Earth's axis","The Prime Meridian"], ans:"Imaginary line of 0° latitude dividing Earth into N and S hemispheres", exp:"Equator divides Earth into NORTH and SOUTH hemispheres! 🌍" },
    { type:"mcq", q:"What causes SEASONS on Earth?", vis:"🌍🌞", opts:["Earth's distance from the Sun","Earth's tilt on its axis as it orbits the Sun","The Moon's orbit","Ocean currents"], ans:"Earth's tilt on its axis as it orbits the Sun", exp:"Earth's 23.5° tilt means different hemispheres get more sunlight at different times! 🌍" },
    { type:"mcq", q:"What is a BIOME?", vis:"🌍🌿", opts:["A type of rock","A large region with similar climate, plants and animals","A type of ocean","A city region"], ans:"A large region with similar climate, plants and animals", exp:"Biomes = major ecological zones: rainforest, desert, grassland, tundra! 🌿" },
    { type:"mcq", q:"What is DEFORESTATION?", vis:"🌳→🪵", opts:["Planting more trees","Large-scale clearing of forests","A type of rainfall","A conservation method"], ans:"Large-scale clearing of forests", exp:"Deforestation = clearing forests — a major environmental concern! 🌳" },
    { type:"mcq", q:"What is the difference between weather and climate?", vis:"☀️🌧️📅", opts:["They are the same","Weather is long-term; climate is day-to-day","Weather = day-to-day conditions; climate = long-term average","Climate is only about rain"], ans:"Weather = day-to-day conditions; climate = long-term average", exp:"Weather = today! Climate = long-term pattern! ☀️" },
    { type:"mcq", q:"What is the GREENHOUSE EFFECT?", vis:"🌍🔆", opts:["Growing plants in greenhouses","Certain gases trap heat in Earth's atmosphere, warming the planet","A type of farming","A cooling process"], ans:"Certain gases trap heat in Earth's atmosphere, warming the planet", exp:"Greenhouse gases trap heat — too much = global warming! 🌍" },
    { type:"mcq", q:"What is the Ring of Fire?", vis:"🌋🔥", opts:["A type of volcano","A region around the Pacific Ocean with many volcanoes and earthquakes","A desert region","A type of climate"], ans:"A region around the Pacific Ocean with many volcanoes and earthquakes", exp:"Ring of Fire = horseshoe around Pacific with 75% of Earth's volcanoes! 🌋" },
    { type:"mcq", q:"What is the Murray-Darling Basin?", vis:"🌊🇦🇺", opts:["A mountain range","Australia's most important river system vital for farming","A coastal bay","A desert region"], ans:"Australia's most important river system vital for farming", exp:"Murray-Darling Basin covers 14% of Australia and produces enormous amounts of food! 🌊🌾" },
    { type:"mcq", q:"What is the GREAT DIVIDING RANGE?", vis:"🏔️🇦🇺", opts:["A mountain range running along Australia's east coast","A type of fence","A river system","A desert"], ans:"A mountain range running along Australia's east coast", exp:"Great Dividing Range runs 3,500km along Australia's east coast! 🏔️" },
    { type:"mcq", q:"What is GLOBALISATION?", vis:"🌍🔗", opts:["Making things smaller","Increasing interconnection of world economies, cultures and populations","A type of trade barrier","Spreading local culture"], ans:"Increasing interconnection of world economies, cultures and populations", exp:"Globalisation = world increasingly connected through trade, technology and culture! 🌍" },
    { type:"mcq", q:"What is a PENINSULA?", vis:"🗺️", opts:["Land completely surrounded by water","Strip of land almost surrounded by water, connected to mainland","A large island","A very long river"], ans:"Strip of land almost surrounded by water, connected to mainland", exp:"Peninsula sticks into water but stays connected! Like Cape York, QLD! 🗺️" },
    { type:"mcq", q:"What is the International Date Line?", vis:"🌍📅", opts:["The Equator","The Prime Meridian","Roughly 180° — where the calendar date changes","The Tropic of Cancer"], ans:"Roughly 180° — where the calendar date changes", exp:"International Date Line ≈ 180° — where the date changes east to west! 📅" },
    { type:"mcq", q:"What is URBANISATION?", vis:"🌾→🏙️", opts:["Building in countryside","Movement of people from rural areas to cities","Making cities greener","Building roads"], ans:"Movement of people from rural areas to cities", exp:"Urbanisation = people moving FROM countryside TO cities! 🏙️" },
    { type:"mcq", q:"What is Australia's most populated city?", vis:"🏙️🇦🇺", opts:["Canberra","Melbourne","Brisbane","Sydney"], ans:"Sydney", exp:"Sydney is Australia's most populated city — over 5 million! 🌉" },
    { type:"mcq", q:"What is a WATERSHED?", vis:"🏔️💧🌊", opts:["A water storage facility","Area of land that drains into a particular river system","A type of dam","A water treatment plant"], ans:"Area of land that drains into a particular river system", exp:"A watershed = whole area draining into one river! 💧" },
    { type:"mcq", q:"Why do seasons differ between hemispheres?", vis:"🌍🌞❄️☀️", opts:["Different distances from Sun","Earth's tilt means when one hemisphere faces Sun, the other faces away","Different ocean temperatures","Wind patterns"], ans:"Earth's tilt means when one hemisphere faces Sun, the other faces away", exp:"When Australia faces the Sun (summer), Northern Hemisphere tilts away (winter)! 🌍" },
    { type:"mcq", q:"What is the Prime Meridian?", vis:"🌐0°", opts:["The equator","The line of 0° longitude through Greenwich, England","The Tropic of Cancer","The Date Line"], ans:"The line of 0° longitude through Greenwich, England", exp:"Prime Meridian = 0° longitude through Greenwich, England! 🌐" },
    { type:"mcq", q:"What are the Tropics of Cancer and Capricorn?", vis:"🌍🌞", opts:["Mountain ranges","Lines of latitude marking outer limits where sun is directly overhead","Types of ocean currents","Continent borders"], ans:"Lines of latitude marking outer limits where sun is directly overhead", exp:"Tropic of Cancer (23.5°N) and Capricorn (23.5°S) = the tropical zone! 🌞" },
    { type:"mcq", q:"What is the capital of Victoria?", vis:"🏛️🦘", opts:["Sydney","Adelaide","Melbourne","Brisbane"], ans:"Melbourne", exp:"Melbourne is VIC's capital and Australia's 2nd largest city! 🏙️" },
    { type:"mcq", q:"What makes the Great Barrier Reef special?", vis:"🐠🌊", opts:["It's Australia's largest mountain","It's the world's largest coral reef system","It's Australia's longest river","It's a famous rock formation"], ans:"It's the world's largest coral reef system", exp:"Great Barrier Reef = world's largest coral reef, UNESCO World Heritage! 🐠🌊" },
    { type:"mcq", q:"Where does Australia get most of its rainfall?", vis:"🌧️🇦🇺", opts:["Central desert","Evenly everywhere","Coastal regions","Only in winter"], ans:"Coastal regions", exp:"Coastal regions get the most rain; the interior is very dry! 🌧️" },
    { type:"mcq", q:"What is the climate of central Australia?", vis:"🏜️☀️", opts:["Tropical and wet","Temperate and mild","Arid (dry) with extreme temperatures","Cold and snowy"], ans:"Arid (dry) with extreme temperatures", exp:"Central Australia is ARID — very hot days, cold nights, minimal rain! 🏜️" },
    { type:"mcq", q:"What country borders Papua New Guinea to the south?", vis:"🗺️", opts:["New Zealand","Indonesia","Australia","Philippines"], ans:"Australia", exp:"Australia is directly south of Papua New Guinea! 🇦🇺" },
    { type:"mcq", q:"What is Australia's total area approximately?", vis:"🗺️🇦🇺", opts:["2 million km²","5 million km²","7.7 million km²","10 million km²"], ans:"7.7 million km²", exp:"Australia covers about 7.7 million km² — 6th largest country! 🇦🇺" },
    { type:"mcq", q:"What do we call the line dividing East and West on a globe?", vis:"🌐", opts:["The Equator","The Prime Meridian","The Tropic of Cancer","The Antarctic Circle"], ans:"The Prime Meridian", exp:"The Prime Meridian (0° longitude) divides East and West! 🌐" },
  ],
  religion: [
    { type:"mcq", q:"What are the 14 Masoomeen (infallibles)?", vis:"🌟", opts:["Prophet Muhammad ﷺ only","Prophet Muhammad ﷺ, Sayyida Fatimah ع, and the 12 Imams","All the Prophets","The 12 Imams only"], ans:"Prophet Muhammad ﷺ, Sayyida Fatimah ع, and the 12 Imams", exp:"14 Masoomeen = The Prophet ﷺ, Sayyida Fatimah al-Zahra ع, and the 12 Imams! 🌟" },
    { type:"mcq", q:"Who is the 12th Imam in occultation?", vis:"🌟🕌", opts:["Imam Ali ع","Imam Hassan ع","Imam Husayn ع","Imam Muhammad al-Mahdi (عج)"], ans:"Imam Muhammad al-Mahdi (عج)", exp:"The 12th Imam al-Mahdi (may Allah hasten his reappearance) is in occultation and will return to fill the world with justice! 🌟" },
    { type:"mcq", q:"What is the event of Ghadir Khumm?", vis:"🌟🕌", opts:["Birth of Imam Ali ع","Prophet ﷺ publicly declared Imam Ali ع as his successor","The battle of Karbala","Night of Quran's revelation"], ans:"Prophet ﷺ publicly declared Imam Ali ع as his successor", exp:"At Ghadir Khumm: 'Whoever I am their master, Ali is their master!' 🌟" },
    { type:"mcq", q:"What does 'Tawheed' mean?", vis:"☝️", opts:["Prayer","The Oneness of Allah — monotheism","Fasting","Pilgrimage"], ans:"The Oneness of Allah — monotheism", exp:"Tawheed = Allah is ONE! The fundamental belief! ☝️" },
    { type:"mcq", q:"What is 'Adl (Divine Justice)' in Shia belief?", vis:"⚖️", opts:["A type of prayer","The belief that Allah is completely just and never does wrong","Fasting","Giving charity"], ans:"The belief that Allah is completely just and never does wrong", exp:"'Adl = Allah is perfectly JUST — He never oppresses or wrongs anyone! ⚖️" },
    { type:"mcq", q:"What are the 5 Usool ud-Deen (roots of religion)?", vis:"🌱", opts:["Tawheed, Salah, Sawm, Hajj, Zakat","Tawheed, 'Adl, Nubuwwah, Imamah, Qiyamah","Imamah, Zakat, Hajj, Salah, Sawm","Quran, Hadith, Fiqh, Tawheed, Salah"], ans:"Tawheed, 'Adl, Nubuwwah, Imamah, Qiyamah", exp:"5 Usool: Tawheed (Oneness), 'Adl (Justice), Nubuwwah (Prophethood), Imamah (Leadership), Qiyamah (Resurrection)! 🌱" },
    { type:"mcq", q:"What is 'Nubuwwah'?", vis:"🌙", opts:["Belief in Allah's oneness","Belief in divine justice","Belief in Prophethood — Allah sent Prophets to guide humanity","Belief in Day of Judgement"], ans:"Belief in Prophethood — Allah sent Prophets to guide humanity", exp:"Nubuwwah = Prophethood! 124,000 Prophets sent, ending with Muhammad ﷺ! 🌙" },
    { type:"mcq", q:"What is 'Imamah' in Shia Islam?", vis:"🌟", opts:["A type of prayer","Divine appointment of Imams to guide Muslims after the Prophet ﷺ","A type of fasting","A pilgrimage"], ans:"Divine appointment of Imams to guide Muslims after the Prophet ﷺ", exp:"Imamah = Imams are divinely appointed to lead the Ummah! 🌟" },
    { type:"mcq", q:"What is 'Qiyamah'?", vis:"⚖️🌟", opts:["Daily prayer","The Day of Resurrection and Judgement","Monthly fasting","Pilgrimage to Mecca"], ans:"The Day of Resurrection and Judgement", exp:"Qiyamah = the Day of Resurrection — all humanity judged by Allah! ⚖️" },
    { type:"mcq", q:"What happened at Karbala and why does it matter?", vis:"💔🌹", opts:["He won a great battle","Imam Husayn ع was martyred on 10 Muharram 61AH, refusing to pledge to oppression","He discovered gold","He built a mosque"], ans:"Imam Husayn ع was martyred on 10 Muharram 61AH, refusing to pledge to oppression", exp:"'Every day is Ashura, every land is Karbala!' Imam Husayn ع chose death over submission to Yazid's tyranny! 💔" },
    { type:"mcq", q:"Who is Sayyida Fatimah al-Zahra ع?", vis:"🌹", opts:["A companion of the Prophet","Daughter of Prophet ﷺ and Sayyida Khadijah, wife of Imam Ali ع, mother of Hassan and Husayn ع","A queen of Arabia","A 2nd century scholar"], ans:"Daughter of Prophet ﷺ and Sayyida Khadijah, wife of Imam Ali ع, mother of Hassan and Husayn ع", exp:"Sayyida Fatimah al-Zahra ع = 'Leader of the Women of the Worlds'! 🌹" },
    { type:"mcq", q:"What is Arbaeen?", vis:"💔🚶", opts:["A celebration","40 days after Ashura, largest peaceful gathering on Earth","A type of prayer","A food festival"], ans:"40 days after Ashura, largest peaceful gathering on Earth", exp:"Arbaeen = 40 days after Ashura — millions walk to Karbala! World's largest peaceful gathering! 💔" },
    { type:"mcq", q:"What was Imam Husayn's ع famous saying?", vis:"💔🦁", opts:["Seek wealth above all","هَیهاتَ مِنَّا الذِّلَّة — 'Never will we accept humiliation'","Always obey rulers","Avoid all conflict"], ans:"هَیهاتَ مِنَّا الذِّلَّة — 'Never will we accept humiliation'", exp:"'Hayhata minnal thillah' — Imam Husayn ع chose death over submission to injustice! 💔🦁" },
    { type:"mcq", q:"Who were the 14 Masoomeen? Name the sequence.", vis:"🌟", opts:["Prophet, 12 Imams only","Prophet ﷺ, Fatimah al-Zahra ع, then: Ali, Hassan, Husayn, Sajjad, Baqir, Sadiq, Kadhim, Ridha, Jawad, Hadi, Askari, Mahdi (عج)","12 Imams only","Any 14 pious people"], ans:"Prophet ﷺ, Fatimah al-Zahra ع, then: Ali, Hassan, Husayn, Sajjad, Baqir, Sadiq, Kadhim, Ridha, Jawad, Hadi, Askari, Mahdi (عج)", exp:"14 Masoomeen in order: Prophet ﷺ, Sayyida Fatimah ع, and 12 Imams ending with Imam al-Mahdi (عج)! 🌟" },
    { type:"mcq", q:"What is Khums?", vis:"💰🤲", opts:["A type of prayer","A 20% obligation on annual savings given to Imam's cause and the poor","A type of fasting","Pilgrimage to Mecca"], ans:"A 20% obligation on annual savings given to Imam's cause and the poor", exp:"Khums = one-fifth (20%) of annual surplus — key financial duty in Shia Islam! 💰" },
    { type:"mcq", q:"Who is Imam Jafar al-Sadiq ع?", vis:"🌟", opts:["The 4th Imam","The 5th Imam","The 6th Imam — greatest scholar of Islamic jurisprudence","The 7th Imam"], ans:"The 6th Imam — greatest scholar of Islamic jurisprudence", exp:"Imam Jafar al-Sadiq ع (6th Imam) established the Jafari school — thousands learned from him! 🌟" },
    { type:"mcq", q:"What is 'Tawalla and Tabarra'?", vis:"🌹💔", opts:["Two types of prayer","Loving Ahlul Bayt (Tawalla) and disavowing their enemies (Tabarra)","Two branches of Hajj","Two types of fasting"], ans:"Loving Ahlul Bayt (Tawalla) and disavowing their enemies (Tabarra)", exp:"Tawalla = love Ahlul Bayt. Tabarra = disavow those who oppressed them. Both are branches of religion! 🌹" },
    { type:"mcq", q:"Who was Hurr ibn Yazid al-Riyahi?", vis:"🦅💔", opts:["A general who fought Imam Husayn ع throughout","Soldier who blocked Imam Husayn ع but repented and joined him, dying a martyr","A companion of the Prophet","The ruler of Kufa"], ans:"Soldier who blocked Imam Husayn ع but repented and joined him, dying a martyr", exp:"Hurr chose truth — he repented, joined Imam Husayn ع and was martyred! A story of redemption! 🦅" },
    { type:"mcq", q:"What is Nahjul Balagha?", vis:"📖🌟", opts:["A poetry collection","A book of sermons, letters and sayings of Imam Ali ع — one of the greatest works of Arabic literature","A history of Islam","A Hadith collection from the Prophet ﷺ"], ans:"A book of sermons, letters and sayings of Imam Ali ع — one of the greatest works of Arabic literature", exp:"Nahjul Balagha (Peak of Eloquence) = Imam Ali's ع timeless wisdom! 📖🌟" },
    { type:"mcq", q:"What is 'Sabr' and why is it important?", vis:"🌸", opts:["A type of prayer","Patience and steadfastness in difficulty — Allah loves those who are patient","A festival","A type of fasting"], ans:"Patience and steadfastness in difficulty — Allah loves those who are patient", exp:"Sabr = patience — mentioned 90+ times in the Quran! 'Indeed Allah is with the patient.' 🌸" },
    { type:"mcq", q:"What is the Islamic concept of 'Amanah'?", vis:"🤝", opts:["A type of prayer","Trustworthiness — fulfilling responsibilities and not betraying trust","A type of fasting","A pilgrim's ritual"], ans:"Trustworthiness — fulfilling responsibilities and not betraying trust", exp:"Amanah = trustworthiness! The Prophet ﷺ was called Al-Amin (the trustworthy)! 🤝" },
    { type:"mcq", q:"What is Imam Ali al-Ridha ع known for?", vis:"🌟", opts:["The 6th Imam","The 7th Imam","The 8th Imam, known for great knowledge and wisdom","The 9th Imam"], ans:"The 8th Imam, known for great knowledge and wisdom", exp:"Imam Ali al-Ridha ع is the 8th Imam, buried in Mashhad, Iran — visited by millions! 🌟" },
    { type:"mcq", q:"What are the Furoo ud-Deen (branches of practice)?", vis:"🌿", opts:["Tawheed, 'Adl, Nubuwwah","Salah, Sawm, Hajj (and more)","Imamah, Qiyamah, 'Adl","Tawheed, Salah, Imamah"], ans:"Salah, Sawm, Hajj (and more)", exp:"Furoo include: Salah, Sawm, Hajj, Zakat, Khums, Jihad, Amr bil Ma'ruf, Nahy anil Munkar, Tawalla, Tabarra! 🌿" },
    { type:"mcq", q:"What is the Ziyarah of Imam Husayn ع?", vis:"🕌💔", opts:["A pilgrimage to Mecca","A pilgrimage to the shrine of Imam Husayn ع in Karbala, Iraq","A trip to Madinah only","A walk around a mosque"], ans:"A pilgrimage to the shrine of Imam Husayn ع in Karbala, Iraq", exp:"Visiting Imam Husayn's ع shrine in Karbala = one of the most rewarding acts of worship! 🕌" },
    { type:"mcq", q:"What is the Day of Qiyamah in Islamic belief?", vis:"⚖️🌟", opts:["The day Muslims fast","Day when all humanity is resurrected and judged by Allah","A yearly celebration","Day of Imam Husayn's martyrdom"], ans:"Day when all humanity is resurrected and judged by Allah", exp:"On Qiyamah, every soul stands before Allah — every deed matters! ⚖️" },
    { type:"mcq", q:"Who is Imam Hassan ع?", vis:"🌹", opts:["Brother of Imam Ali ع","Son of Imam Ali ع and the second Imam","A companion of the Prophet","The Prophet's uncle"], ans:"Son of Imam Ali ع and the second Imam", exp:"Imam Hassan ع = 2nd Imam and beloved grandson of Prophet Muhammad ﷺ! 🌹" },
    { type:"mcq", q:"What is the significance of Ghadir Eid?", vis:"🌟🎊", opts:["An ordinary day","The celebration of Eid al-Ghadir — marking the Prophet's ﷺ appointment of Imam Ali ع","A sad occasion","A fasting day"], ans:"The celebration of Eid al-Ghadir — marking the Prophet's ﷺ appointment of Imam Ali ع", exp:"Eid al-Ghadir (18 Dhul Hijjah) celebrates the Prophet's ﷺ declaration of Imam Ali ع as successor — one of the greatest Eids! 🌟🎊" },
    { type:"mcq", q:"What did the Prophet ﷺ say about seeking knowledge?", vis:"📖🌟", opts:["Seek wealth above all","Seek knowledge from the cradle to the grave","Knowledge is only for men","Only religious scholars need knowledge"], ans:"Seek knowledge from the cradle to the grave", exp:"'Seek knowledge from the cradle to the grave' — Islam commands ALL Muslims to seek knowledge throughout life! 📖🌟" },
    { type:"mcq", q:"What is Imam Ali's ع famous saying about the value of a person?", vis:"📖🌟", opts:["A person's value is in their wealth","The value of a man is what he knows","Only noble birth gives value","Power determines value"], ans:"The value of a man is what he knows", exp:"Imam Ali ع: 'The value of a man is what he knows' — knowledge and wisdom are the true measure! 📖🌟" },
    { type:"mcq", q:"What is Sayyida Zaynab's ع significance after Karbala?", vis:"🌹🦁", opts:["She stayed silent","She bravely continued Imam Husayn's message, confronting Yazid and preserving Karbala's truth","She fled and hid","She returned to Mecca"], ans:"She bravely continued Imam Husayn's message, confronting Yazid and preserving Karbala's truth", exp:"Sayyida Zaynab ع is the 'Heroine of Karbala' — her bravery ensured Imam Husayn's sacrifice was never forgotten! 🌹🦁" },
  ],
  spelling: [
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"DEFINITELY", word:"definitely", hint:"De-fin-ite-ly — 10 letters", exp:"DEFINITELY! D-E-F-I-N-I-T-E-L-Y! 📝" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"SEPARATE", word:"separate", hint:"There's a RAT in sepaRATE!", exp:"SEPARATE! S-E-P-A-R-A-T-E! 🐀" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"NECESSARY", word:"necessary", hint:"1 collar (C), 2 socks (SS)", exp:"NECESSARY! N-E-C-E-S-S-A-R-Y! 📝" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"RECEIVE", word:"receive", hint:"i before e, EXCEPT after c", exp:"RECEIVE! R-E-C-E-I-V-E! 📝" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"OCCURRED", word:"occurred", hint:"Double C, double R", exp:"OCCURRED! O-C-C-U-R-R-E-D! 📝" },
    { type:"def", q:"What word means: The study of the past?", vis:"⏳📜", word:"history", hint:"HIS-TO-RY", exp:"HISTORY! H-I-S-T-O-R-Y! 📜" },
    { type:"def", q:"What word means: The process of plants making food?", vis:"🌿☀️", word:"photosynthesis", hint:"PHOTO-SYN-THE-SIS", exp:"PHOTOSYNTHESIS! P-H-O-T-O-S-Y-N-T-H-E-S-I-S! 🌿" },
    { type:"def", q:"What word means: Very large, enormous?", vis:"🐘🏔️", word:"enormous", hint:"E-NOR-MOUS", exp:"ENORMOUS! E-N-O-R-M-O-U-S! 🐘" },
    { type:"def", q:"What word means: Not willing to do something?", vis:"😬", word:"reluctant", hint:"RE-LUC-TANT", exp:"RELUCTANT! R-E-L-U-C-T-A-N-T! 😬" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"BEAUTIFUL", word:"beautiful", hint:"BEA-U-TI-FUL", exp:"BEAUTIFUL! B-E-A-U-T-I-F-U-L! 😍" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"PARLIAMENT", word:"parliament", hint:"PARLI-A-MENT", exp:"PARLIAMENT! P-A-R-L-I-A-M-E-N-T! 🏛️" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"ENVIRONMENT", word:"environment", hint:"EN-VI-RON-MENT", exp:"ENVIRONMENT! E-N-V-I-R-O-N-M-E-N-T! 🌿" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"MATHEMATICS", word:"mathematics", hint:"MATH-E-MAT-ICS", exp:"MATHEMATICS! M-A-T-H-E-M-A-T-I-C-S! 🔢" },
    { type:"def", q:"What word means: The process of water turning to vapour?", vis:"☀️💧→💨", word:"evaporation", hint:"E-VAP-O-RA-TION", exp:"EVAPORATION! E-V-A-P-O-R-A-T-I-O-N! ☀️" },
    { type:"def", q:"What word means: The study of living things?", vis:"🔬🌿", word:"biology", hint:"BIO-LO-GY", exp:"BIOLOGY! B-I-O-L-O-G-Y! 🔬" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"CIVILISATION", word:"civilisation", hint:"CIV-I-LI-SA-TION", exp:"CIVILISATION! C-I-V-I-L-I-S-A-T-I-O-N! 🏛️" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"GEOGRAPHICAL", word:"geographical", hint:"GEO-GRAPH-I-CAL", exp:"GEOGRAPHICAL! G-E-O-G-R-A-P-H-I-C-A-L! 🗺️" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"HYPOTHESIS", word:"hypothesis", hint:"HY-POTH-E-SIS", exp:"HYPOTHESIS! H-Y-P-O-T-H-E-S-I-S! 🔬" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"INDEPENDENCE", word:"independence", hint:"IN-DE-PEN-DENCE", exp:"INDEPENDENCE! I-N-D-E-P-E-N-D-E-N-C-E! 🗽" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"PERCENTAGE", word:"percentage", hint:"PER-CENT-AGE", exp:"PERCENTAGE! P-E-R-C-E-N-T-A-G-E! 🔢" },
    { type:"def", q:"What word means: A prediction you test in science?", vis:"🔬❓", word:"hypothesis", hint:"HY-POTH-E-SIS", exp:"HYPOTHESIS! H-Y-P-O-T-H-E-S-I-S! 🔬" },
    { type:"def", q:"What word means: Something from a long time ago?", vis:"🏛️⏳", word:"ancient", hint:"AN-CIENT", exp:"ANCIENT! A-N-C-I-E-N-T! 🏛️" },
    { type:"def", q:"What word means: The people who live in a place?", vis:"👥🏘️", word:"population", hint:"POP-U-LA-TION", exp:"POPULATION! P-O-P-U-L-A-T-I-O-N! 👥" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"ACCELERATION", word:"acceleration", hint:"AC-CEL-ER-A-TION", exp:"ACCELERATION! A-C-C-E-L-E-R-A-T-I-O-N! 🚀" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"MISCHIEVOUS", word:"mischievous", hint:"MIS-CHIE-VOUS", exp:"MISCHIEVOUS! M-I-S-C-H-I-E-V-O-U-S! 😈" },
    { type:"spell", q:"Look at the word, cover it, then spell it:", vis:"ACCOMMODATE", word:"accommodate", hint:"Double C, double M!", exp:"ACCOMMODATE! A-C-C-O-M-M-O-D-A-T-E! 🏨" },
    { type:"def", q:"What word means: Present in very large amounts?", vis:"🌊🌊🌊", word:"abundant", hint:"A-BUN-DANT", exp:"ABUNDANT! A-B-U-N-D-A-N-T! 🌊" },
    { type:"def", q:"What word means: The act of working together?", vis:"🤝👥", word:"collaboration", hint:"COL-LAB-O-RA-TION", exp:"COLLABORATION! C-O-L-L-A-B-O-R-A-T-I-O-N! 🤝" },
    { type:"def", q:"What word means: A piece of land with water on 3 sides?", vis:"🗺️🌊", word:"peninsula", hint:"PEN-IN-SU-LA", exp:"PENINSULA! P-E-N-I-N-S-U-L-A! 🗺️" },
    { type:"def", q:"What word means: The movement of people to a new country?", vis:"✈️🌍", word:"immigration", hint:"IM-MI-GRA-TION", exp:"IMMIGRATION! I-M-M-I-G-R-A-T-I-O-N! ✈️" },
  ],
  writing: [
    { type:"write", q:"Write a paragraph arguing FOR or AGAINST: 'Students should have homework every night.' Use at least 2 reasons.", vis:"📝⚖️", prompt:"I believe that homework every night...", minWords:40, exp:"Did you: state your position, give 2+ reasons, and conclude strongly? 🌟" },
    { type:"write", q:"Describe a SETTING for a story — a mysterious ancient temple. Use at least 4 descriptive techniques.", vis:"🏛️🌿🌙", prompt:"The ancient temple loomed before us...", minWords:50, exp:"Count your techniques: adjectives? similes? atmosphere? sensory details? 🌟" },
    { type:"write", q:"Write a PERSUASIVE paragraph: 'Social media should be banned for under-13s.'", vis:"📱🚫", prompt:"Social media for children under 13 should...", minWords:50, exp:"Did you use: strong position, evidence, counter-argument, conclusion? 🌟" },
    { type:"write", q:"Write the OPENING paragraph of a story that begins in the middle of action.", vis:"💥📖", prompt:"The alarm blared and...", minWords:40, exp:"A great opening hooks readers immediately — action, mystery or dialogue! 🌟" },
    { type:"write", q:"Write a SHORT INFORMATION REPORT paragraph about Australia's Great Barrier Reef. Include 3 facts.", vis:"🐠🌊📄", prompt:"The Great Barrier Reef is...", minWords:50, exp:"Facts, formal language, no personal opinion — that's information writing! 🌟" },
    { type:"write", q:"Write a paragraph from the perspective of Imam Husayn ع on the night before Ashura.", vis:"💔🌙", prompt:"On the night of the 9th of Muharram, I...", minWords:40, exp:"Did you capture his courage, faith and sacrifice? 🌟" },
    { type:"write", q:"Describe the WATER CYCLE in your own words, as if explaining to a Year 1 student.", vis:"☀️💧☁️🌧️", prompt:"Imagine the water in a puddle on a hot day...", minWords:40, exp:"Did you use simple language, step-by-step order, and examples? 🌟" },
    { type:"write", q:"Write a DIARY ENTRY from an ANZAC soldier at Gallipoli. Use first person and historical detail.", vis:"🌺✍️", prompt:"Dear Diary, 25 April 1915...", minWords:50, exp:"First person, emotion, historical setting — all key! 🌟" },
    { type:"write", q:"Write about why it is important to remember the events of Karbala.", vis:"💔📝", prompt:"The events of Karbala are important to remember because...", minWords:50, exp:"Justice, sacrifice, truth over oppression — eternal lessons! 🌟" },
    { type:"write", q:"Write a COMPARE AND CONTRAST paragraph: city life vs country life.", vis:"🏙️🌾", prompt:"City life and country life are different in many ways...", minWords:50, exp:"Did you use: however, whereas, on the other hand? 🌟" },
    { type:"write", q:"Write a short MYTH explaining a natural phenomenon (e.g. why the sky is blue).", vis:"🌋🌈", prompt:"Long ago, before the beginning of time...", minWords:40, exp:"Myths use a grand setting, supernatural elements, and explain something real! 🌟" },
    { type:"write", q:"Write a LETTER to your local council arguing for a new playground.", vis:"📬🏗️", prompt:"Dear Council Members...", minWords:50, exp:"Did you: address formally, state request, give reasons, thank them? 🌟" },
    { type:"write", q:"Write about a time you showed COURAGE or SABR (patience).", vis:"🦁💪", prompt:"A time I showed real courage or patience was...", minWords:40, exp:"Honest, detailed and reflective — the best personal writing! 🌟" },
    { type:"write", q:"Write a NEWS REPORT about a fictional event — include: headline, who, what, where, when, why.", vis:"📰🎤", prompt:"BREAKING NEWS: ...", minWords:50, exp:"Did you include the 5 Ws: Who, What, Where, When, Why? 🌟" },
    { type:"write", q:"Write about the IMPORTANCE OF EDUCATION from an Islamic perspective.", vis:"📖🌟", prompt:"In Islam, education is considered...", minWords:50, exp:"'Seek knowledge from the cradle to the grave' — did you connect Islam's view to your writing? 🌟" },
    { type:"write", q:"Write a DESCRIPTIVE paragraph about a place in nature. Use all 5 senses.", vis:"🌿🏔️🌊", prompt:"The moment I stepped into...", minWords:50, exp:"Sight, sound, smell, touch and taste — all 5 senses make writing vivid! 🌟" },
    { type:"write", q:"Write about CLIMATE CHANGE: what it is, causes, and what YOU can do.", vis:"🌍🌡️♻️", prompt:"Climate change is one of the most serious challenges facing our world today...", minWords:50, exp:"Did you explain the science, causes, solutions, and your personal role? 🌟" },
    { type:"write", q:"Write a NARRATIVE paragraph where the main character faces a moral dilemma.", vis:"⚖️💭", prompt:"Layla stared at the wallet on the ground...", minWords:50, exp:"Great stories put characters in tough situations that reveal their character! 🌟" },
    { type:"write", q:"Write a paragraph from Sayyida Zaynab's ع speech to Yazid's court.", vis:"🌹🦁", prompt:"O Yazid! Do you think...", minWords:40, exp:"Courageous and powerful — did your writing capture Sayyida Zaynab's spirit? 🌟" },
    { type:"write", q:"Write a BOOK REVIEW of your favourite book. Include plot summary, opinion, recommendation.", vis:"📚⭐", prompt:"The book I am reviewing is...", minWords:50, exp:"Did you include: title, author, brief plot, opinion with reasons, recommendation? 🌟" },
  ],
  thinking: [
    { type:"mcq", q:"All mammals are warm-blooded. A whale is a mammal. Therefore...?", vis:"🐋🤔", opts:["Whales are cold-blooded","Whales are warm-blooded","Not all whales are mammals","Can't determine"], ans:"Whales are warm-blooded", exp:"Valid deduction! ALL mammals → warm-blooded AND whale IS mammal → whale IS warm-blooded! 🐋🧠" },
    { type:"mcq", q:"'Correlation is not causation' means...?", vis:"📊🤔", opts:["Two things together means one causes the other","Two things happening together doesn't mean one causes the other","Statistics are always accurate","Data proves everything"], ans:"Two things happening together doesn't mean one causes the other", exp:"Ice cream sales and drowning both rise in summer — ice cream doesn't cause drowning! 🍦🧠" },
    { type:"mcq", q:"A shop reduces a $40 item by 25%. New price?", vis:"$40 - 25%", opts:["$25","$28","$30","$32"], ans:"$30", exp:"25% of $40 = $10. $40 - $10 = $30! 🛒🧠" },
    { type:"mcq", q:"Which argument has a FLAW? 'My friend said vaccines cause illness, so they must.'", vis:"💉🤔", opts:["Based on scientific evidence","Relies on one person's opinion with no evidence","A well-reasoned argument","Uses statistics correctly"], ans:"Relies on one person's opinion with no evidence", exp:"This is the 'appeal to authority' fallacy — one person's say-so is NOT evidence! 🧠" },
    { type:"mcq", q:"If a train travels 120km in 2 hours, how far in 5 hours?", vis:"🚂 120km/2hr × 5hr", opts:["250km","280km","300km","320km"], ans:"300km", exp:"Speed = 60km/h. Distance = 60 × 5 = 300km! 🚂🧠" },
    { type:"mcq", q:"'Everyone does it, so it must be okay.' This is an example of...?", vis:"🤔👥", opts:["Good logic","Ad hominem fallacy","Bandwagon fallacy","Sound reasoning"], ans:"Bandwagon fallacy", exp:"Bandwagon fallacy = 'everyone does it so it's right'. Majorities can be WRONG! 🧠" },
    { type:"mcq", q:"Area 48cm², width 6cm. What is the length?", vis:"📐 A=48 W=6 L=?", opts:["6cm","7cm","8cm","9cm"], ans:"8cm", exp:"A = L × W → L = 48 ÷ 6 = 8cm! 📐🧠" },
    { type:"mcq", q:"Which is the STRONGEST evidence for a claim?", vis:"🔬", opts:["Personal experience","What a celebrity says","A peer-reviewed study with large sample","What you read on social media"], ans:"A peer-reviewed study with large sample", exp:"Peer-reviewed studies with large samples = STRONGEST evidence! 🔬🧠" },
    { type:"mcq", q:"'You're wrong because you're only a child.' This is...?", vis:"🧒🤔", opts:["Good reasoning","Ad hominem — attacking the person not the argument","A valid point","Correct logic"], ans:"Ad hominem — attacking the person not the argument", exp:"Ad hominem attacks the PERSON not the argument! A child can be right! 🧠" },
    { type:"mcq", q:"15% of 200 students play tennis. How many?", vis:"15% × 200", opts:["25","30","35","40"], ans:"30", exp:"15% of 200 = 0.15 × 200 = 30 students! 🎾🧠" },
    { type:"mcq", q:"A scientist says 'Plants grow faster with music.' What next?", vis:"🌿🎵🔬", opts:["Publish immediately","Test with a controlled experiment","Tell everyone","Assume it's true"], ans:"Test with a controlled experiment", exp:"Good science = TEST IT! Compare plants with AND without music! 🔬🧠" },
    { type:"mcq", q:"You read 'Coffee cures cancer.' What should you do?", vis:"☕📰🤔", opts:["Share immediately","Believe completely","Check who wrote it, look for evidence, consult other sources","Ignore completely"], ans:"Check who wrote it, look for evidence, consult other sources", exp:"Critical thinking = CHECK sources, look for evidence, cross-reference! 🧠" },
    { type:"mcq", q:"Three people share a pizza equally, then split 1/2 another pizza equally. Extra per person?", vis:"🍕÷3 + 🍕½÷3", opts:["1/6","1/4","1/3","1/8"], ans:"1/6", exp:"Half pizza ÷ 3 = 1/6 each extra! 🍕🧠" },
    { type:"mcq", q:"Imam Ali ع said: 'The value of a man is what he knows.' What does this teach?", vis:"📖🌟", opts:["Only rich people have value","Knowledge and wisdom give true worth","Fame is most important","Physical strength matters most"], ans:"Knowledge and wisdom give true worth", exp:"TRUE value comes from knowledge, wisdom and character — not wealth or fame! 📖🌟" },
    { type:"mcq", q:"A car at 80km/h. How long to travel 200km?", vis:"🚗 200km ÷ 80km/h", opts:["2h","2h 30min","3h","3h 30min"], ans:"2h 30min", exp:"Time = 200 ÷ 80 = 2.5 hours = 2h 30min! 🚗🧠" },
    { type:"mcq", q:"'If it's natural, it's safe.' Always true?", vis:"🍄🌿🤔", opts:["Yes — nature is always safe","No — many natural things are dangerous (poisonous mushrooms, snake venom)","Only sometimes","Only for plants"], ans:"No — many natural things are dangerous (poisonous mushrooms, snake venom)", exp:"'Natural' ≠ 'safe'! Arsenic, poison ivy and many natural things are harmful! 🍄🧠" },
    { type:"mcq", q:"$50 budget. Item A: $18, Item B: $27. Can you buy both?", vis:"$50 - $18 - $27 = ?", opts:["No, not enough","Yes, with $5 spare","Yes, with $15 spare","Can't tell"], ans:"Yes, with $5 spare", exp:"$18 + $27 = $45. $50 - $45 = $5 remaining! 💰🧠" },
    { type:"mcq", q:"What is the difference between FACT and OPINION?", vis:"🤔📊", opts:["They are the same","A fact can be proven; an opinion is a personal view","Facts are always correct; opinions always wrong","Opinions come from scientists"], ans:"A fact can be proven; an opinion is a personal view", exp:"FACT: verifiable. OPINION: personal view. Very different! 🧠" },
    { type:"mcq", q:"'We should care for our environment for future generations.' This uses...?", vis:"🌍🌱", opts:["Ad hominem","Emotional appeal without reason","An ethical argument about duty to future generations","A bandwagon fallacy"], ans:"An ethical argument about duty to future generations", exp:"An ETHICAL argument — moral duty to preserve Earth for those who come after us! 🌍🧠" },
    { type:"mcq", q:"If 3 printers print 3 pages each in 3 minutes — how long for 1 printer to print 1 page?", vis:"🖨️×3 = 3 pages/3min → 1 printer = ?", opts:["1 minute","3 minutes","9 minutes","27 minutes"], ans:"3 minutes", exp:"Each printer prints 1 page per 3 minutes — so 1 printer still takes 3 minutes for 1 page! Tricky! 🧠" },
  ],
};

// ─── SUBJECTS ─────────────────────────────────────────────────────────────────

const SUBJECTS = [
  { id:"maths",    label:"Maths",           emoji:"🔢", color:"#6C63FF", char:"🦁" },
  { id:"english",  label:"English",         emoji:"📖", color:"#FF6B6B", char:"🦉" },
  { id:"science",  label:"Science",         emoji:"🔬", color:"#26C6DA", char:"🐬" },
  { id:"history",  label:"History",         emoji:"🏛️",  color:"#FFA726", char:"🦊" },
  { id:"geography",label:"Geography",       emoji:"🌏", color:"#66BB6A", char:"🐧" },
  { id:"religion", label:"Religion",        emoji:"🕌", color:"#9C27B0", char:"🌟" },
  { id:"spelling", label:"Spelling",        emoji:"🔤", color:"#E91E8C", char:"🦋" },
  { id:"writing",  label:"Writing",         emoji:"✍️",  color:"#795548", char:"🐨" },
  { id:"thinking", label:"Rational Thinking",emoji:"🧠",color:"#00897B", char:"🚀" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQuestions(bank, n = 5) {
  return shuffle(bank).slice(0, n);
}

// ─── ANIMATIONS ───────────────────────────────────────────────────────────────

const CSS = `
  @keyframes fall { to { transform: translateY(100vh) rotate(720deg); opacity:0; } }
  @keyframes pop  { 0%{transform:scale(0.5);opacity:0} 60%{transform:scale(1.2)} 100%{transform:scale(1);opacity:1} }
  @keyframes wiggle { 0%,100%{transform:rotate(0deg)} 25%{transform:rotate(-12deg)} 75%{transform:rotate(12deg)} }
  @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
  @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes pulse  { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
  @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes shimmer{ 0%{background-position:-400px 0} 100%{background-position:400px 0} }
  .pop    { animation: pop 0.4s ease forwards; }
  .wiggle { animation: wiggle 0.5s ease; }
  .bounce { animation: bounce 1s ease infinite; }
  .fadein { animation: fadeIn 0.4s ease forwards; }
  .pulse  { animation: pulse 2s ease infinite; }
`;

function Confetti() {
  const pieces = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: ["#6C63FF","#FF6B6B","#26C6DA","#FFA726","#66BB6A","#FFD600","#9C27B0","#E91E8C"][i % 8],
    delay: `${Math.random() * 0.6}s`,
    size: `${8 + Math.random() * 12}px`,
    shape: Math.random() > 0.5 ? "50%" : "3px",
  }));
  return (
    <div style={{ position:"fixed", top:0, left:0, width:"100%", pointerEvents:"none", zIndex:9999 }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position:"absolute", left:p.left, top:"-20px",
          width:p.size, height:p.size, background:p.color,
          borderRadius:p.shape,
          animation:`fall 1.8s ${p.delay} ease-in forwards`,
        }} />
      ))}
    </div>
  );
}

function CharacterBubble({ char, mood, message, color }) {
  const anim = mood === "correct" ? "wiggle" : mood === "thinking" ? "bounce" : "pulse";
  return (
    <div className="fadein" style={{ display:"flex", alignItems:"flex-end", gap:"10px", margin:"12px 0" }}>
      <div style={{
        fontSize:"2.8rem", lineHeight:1,
        animation: `${anim} ${mood==="thinking"?"1s":"0.5s"} ease ${mood==="thinking"?"infinite":"forwards"}`,
        display:"inline-block",
      }}>
        {char}
      </div>
      <div style={{
        background: color + "22",
        border: `2px solid ${color}`,
        borderRadius:"18px 18px 18px 4px",
        padding:"10px 14px",
        fontSize:"0.88rem",
        color:"#2d1b69",
        fontWeight:600,
        maxWidth:"240px",
        lineHeight:1.5,
      }}>
        {message}
      </div>
    </div>
  );
}

function ProgressBar({ current, total, color }) {
  return (
    <div style={{ background:"#e8e4f5", borderRadius:"99px", height:"10px", width:"100%", overflow:"hidden" }}>
      <div style={{
        height:"100%", width:`${(current / total) * 100}%`,
        background:color, borderRadius:"99px", transition:"width 0.5s ease",
      }} />
    </div>
  );
}

// ─── SPELLING QUESTION ────────────────────────────────────────────────────────

function SpellingQuestion({ q, color, char, onAnswer }) {
  const [phase, setPhase] = useState("show"); // show | type | result
  const [input, setInput] = useState("");
  const [correct, setCorrect] = useState(null);
  const inputRef = useRef();

  const isSpell = q.type === "spell";

  const handleReveal = () => {
    setPhase("type");
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleCheck = () => {
    const isRight = input.trim().toLowerCase() === q.word.toLowerCase();
    setCorrect(isRight);
    setPhase("result");
    onAnswer(isRight);
  };

  return (
    <div className="fadein">
      {/* Visual */}
      <div style={{
        background:"#f8f7ff", borderRadius:"14px", padding:"16px",
        textAlign:"center", fontSize:"clamp(1.2rem,4vw,1.8rem)",
        marginBottom:"12px", color:"#2d1b69", fontWeight:700,
        letterSpacing:phase==="show"?"4px":"2px",
        filter: phase==="type" && isSpell ? "blur(6px)" : "none",
        transition:"filter 0.4s",
        userSelect:"none",
      }}>
        {q.vis}
      </div>

      <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem", marginBottom:"8px" }}>
        {q.q}
      </p>

      {phase === "show" && (
        <div style={{ textAlign:"center", marginTop:"8px" }}>
          <p style={{ color:"#888", fontSize:"0.85rem", marginBottom:"10px" }}>
            💡 Hint: {q.hint}
          </p>
          <button
            onClick={handleReveal}
            style={{
              background:color, color:"#fff", border:"none",
              borderRadius:"14px", padding:"12px 28px",
              fontWeight:800, fontSize:"1rem", cursor:"pointer",
            }}
          >
            {isSpell ? "I've studied it — hide and spell it! 🙈" : "I know the word — let me type it! ✍️"}
          </button>
        </div>
      )}

      {phase === "type" && (
        <div style={{ display:"flex", flexDirection:"column", gap:"10px", marginTop:"8px" }}>
          <CharacterBubble char={char} mood="thinking" message={isSpell ? "Word is hidden — spell it from memory! 🧠" : "What's the word? Type it in! ✍️"} color={color} />
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && input.trim() && handleCheck()}
            placeholder="Type your answer here..."
            style={{
              border:`2.5px solid ${color}`, borderRadius:"12px",
              padding:"12px 16px", fontSize:"1.1rem", fontWeight:700,
              outline:"none", textAlign:"center", letterSpacing:"2px",
            }}
            autoComplete="off" autoCorrect="off" spellCheck="false"
          />
          <button
            onClick={handleCheck}
            disabled={!input.trim()}
            style={{
              background:input.trim()?color:"#ccc", color:"#fff", border:"none",
              borderRadius:"12px", padding:"12px", fontWeight:800,
              fontSize:"1rem", cursor:input.trim()?"pointer":"default",
            }}
          >
            Check my spelling ✅
          </button>
        </div>
      )}

      {phase === "result" && (
        <div className="fadein">
          <div style={{
            background:correct?"#e8fdf0":"#ffeaea",
            border:`2px solid ${correct?"#26C87A":"#FF6B6B"}`,
            borderRadius:"14px", padding:"14px 16px", marginTop:"8px",
          }}>
            <strong>{correct ? "🎉 Perfect spelling! " : `❌ Not quite! The word is: `}</strong>
            {!correct && <span style={{ fontWeight:900, color:color, letterSpacing:"3px" }}>{q.word.toUpperCase()}</span>}
            <br />
            <span style={{ fontSize:"0.9rem", color:"#555" }}>{q.exp}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── WRITING QUESTION ─────────────────────────────────────────────────────────

function WritingQuestion({ q, color, char, year, onAnswer }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("write"); // write | loading | result
  const [feedback, setFeedback] = useState("");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  const handleSubmit = async () => {
    if (wordCount < q.minWords) return;
    setPhase("loading");

    const systemPrompt = year === 1
      ? `You are an encouraging, warm primary school teacher giving feedback to a Year 1 student (age 6-7) in Australia. Keep feedback to 2-3 short sentences. Be very positive and specific. Start with something they did well, then give one simple improvement tip. Use simple language and emojis.`
      : `You are an encouraging but constructively critical primary school teacher giving feedback to a Year 4 student (age 9-10) in Australia. Give feedback in 3-4 sentences. Identify one specific strength and two specific areas to improve (e.g. use of descriptive language, structure, evidence). Be warm but academically rigorous. Use relevant literacy terminology.`;

    const userPrompt = `The writing prompt was: "${q.q}"\n\nThe student wrote:\n"${text}"\n\nPlease give brief, specific feedback on this piece of writing.`;

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          messages:[{ role:"user", content: `${systemPrompt}\n\n${userPrompt}` }],
        }),
      });
      const data = await resp.json();
      const fb = data.content?.find(b => b.type === "text")?.text || q.exp;
      setFeedback(fb);
    } catch {
      setFeedback(q.exp);
    }
    setPhase("result");
    onAnswer(true);
  };

  return (
    <div className="fadein">
      <div style={{
        background:"#f8f7ff", borderRadius:"14px", padding:"14px",
        textAlign:"center", fontSize:"2rem", marginBottom:"12px",
      }}>
        {q.vis}
      </div>
      <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem", marginBottom:"8px" }}>
        {q.q}
      </p>

      {phase === "write" && (
        <>
          <CharacterBubble char={char} mood="thinking" message={`Start with: "${q.prompt}"`} color={color} />
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder={q.prompt}
            rows={year === 1 ? 4 : 7}
            style={{
              width:"100%", border:`2.5px solid ${color}`,
              borderRadius:"12px", padding:"12px",
              fontSize:"0.95rem", lineHeight:1.6, resize:"vertical",
              outline:"none", boxSizing:"border-box", marginTop:"8px",
            }}
          />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:"8px" }}>
            <span style={{ color: wordCount >= q.minWords ? "#26C87A" : "#aaa", fontSize:"0.85rem", fontWeight:700 }}>
              {wordCount}/{q.minWords} words minimum {wordCount >= q.minWords ? "✅" : ""}
            </span>
            <button
              onClick={handleSubmit}
              disabled={wordCount < q.minWords}
              style={{
                background:wordCount>=q.minWords?color:"#ccc",
                color:"#fff", border:"none", borderRadius:"12px",
                padding:"10px 20px", fontWeight:800, cursor:wordCount>=q.minWords?"pointer":"default",
              }}
            >
              Get Feedback 🤖
            </button>
          </div>
        </>
      )}

      {phase === "loading" && (
        <div style={{ textAlign:"center", padding:"24px" }}>
          <div style={{ fontSize:"2.5rem", animation:"spin 1s linear infinite", display:"inline-block" }}>⚙️</div>
          <p style={{ color:"#6C63FF", fontWeight:700, marginTop:"8px" }}>Reading your writing... 🤖</p>
        </div>
      )}

      {phase === "result" && (
        <div className="fadein">
          <div style={{ background:"#f0f9ff", border:"2px solid #26C6DA", borderRadius:"14px", padding:"16px", marginTop:"8px" }}>
            <div style={{ fontWeight:800, color:"#26C6DA", marginBottom:"8px" }}>📝 Teacher Feedback:</div>
            <div style={{ fontSize:"0.92rem", color:"#333", lineHeight:1.7, whiteSpace:"pre-wrap" }}>{feedback}</div>
          </div>
          <div style={{ background:"#f8f7ff", borderRadius:"12px", padding:"12px", marginTop:"10px" }}>
            <strong style={{ color:"#888", fontSize:"0.8rem" }}>Your writing:</strong>
            <p style={{ fontSize:"0.85rem", color:"#555", lineHeight:1.6, marginTop:"4px" }}>{text}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MCQ QUESTION ─────────────────────────────────────────────────────────────

function MCQQuestion({ q, color, char, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const isCorrect = selected === q.ans;

  const handle = (opt) => {
    if (revealed) return;
    setSelected(opt);
    setRevealed(true);
    onAnswer(opt === q.ans);
  };

  return (
    <div className="fadein">
      <div style={{
        background:"#f8f7ff", borderRadius:"14px", padding:"14px 12px",
        textAlign:"center", fontSize:"clamp(1.1rem,3vw,1.6rem)",
        marginBottom:"14px", color:"#2d1b69", fontWeight:700,
        letterSpacing:"3px", lineHeight:1.5,
      }}>
        {q.vis}
      </div>

      {!revealed
        ? <CharacterBubble char={char} mood="thinking" message="Take your time and think carefully! 🤔" color={color} />
        : <CharacterBubble char={char} mood={isCorrect?"correct":"wrong"} message={isCorrect ? "Amazing! You got it! 🎉" : "Good try! Read the explanation! 📖"} color={color} />
      }

      <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem", margin:"10px 0 14px", lineHeight:1.5 }}>
        {q.q}
      </p>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
        {q.opts.map((opt, i) => {
          let bg="#f5f4ff", border="2px solid #e0dcff", col="#3d2b8a";
          if (revealed) {
            if (opt===q.ans) { bg="#e8fdf0"; border="2.5px solid #26C87A"; col="#15793d"; }
            else if (opt===selected) { bg="#ffeaea"; border="2.5px solid #FF6B6B"; col="#b91c1c"; }
          }
          return (
            <button key={i} onClick={() => handle(opt)} style={{
              background:bg, border, borderRadius:"14px",
              padding:"13px 10px", fontWeight:700, fontSize:"0.88rem",
              color:col, cursor:revealed?"default":"pointer",
              transition:"all 0.18s", textAlign:"center", lineHeight:1.4,
            }}>
              {!revealed && <span style={{ color:color, marginRight:"5px" }}>{"ABCD"[i]}.</span>}
              {revealed && opt===q.ans && "✅ "}
              {revealed && opt===selected && opt!==q.ans && "❌ "}
              {opt}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="fadein" style={{
          marginTop:"14px", background:isCorrect?"#e8fdf0":"#fff8e8",
          border:`2px solid ${isCorrect?"#26C87A":"#FFA726"}`,
          borderRadius:"14px", padding:"13px 15px",
          fontSize:"0.9rem", color:"#333", lineHeight:1.6,
        }}>
          <strong>{isCorrect ? "🎉 Correct! " : "💡 Not quite — "}</strong>{q.exp}
        </div>
      )}
    </div>
  );
}

// ─── QUIZ SCREEN ──────────────────────────────────────────────────────────────

function QuizScreen({ year, subjectId, onBack, onFinish }) {
  const subject = SUBJECTS.find(s => s.id === subjectId);
  const bank = (year === 1 ? Y1 : Y4)[subjectId];
  const [questions] = useState(() => pickQuestions(bank, 5));
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [done, setDone] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);

  const q = questions[idx];

  const handleAnswer = (isCorrect) => {
    setAnswered(true);
    setLastCorrect(isCorrect);
    if (isCorrect) {
      setCorrectCount(c => c + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1800);
    }
  };

  const handleNext = () => {
    if (idx < questions.length - 1) {
      setIdx(i => i + 1);
      setAnswered(false);
      setLastCorrect(false);
    } else {
      setDone(true);
    }
  };

  if (done) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const emoji = pct===100?"🏆":pct>=80?"🌟":pct>=60?"💪":"📖";
    const msg   = pct===100?"PERFECT SCORE!":pct>=80?"Excellent work!":pct>=60?"Good effort!":"Keep practising!";
    return (
      <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f0edff 0%,#e8f5ff 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
        {showConfetti && <Confetti />}
        <div className="pop" style={{ background:"#fff", borderRadius:"28px", padding:"36px 28px", maxWidth:"400px", width:"100%", textAlign:"center", boxShadow:"0 8px 40px rgba(108,99,255,0.15)" }}>
          <div style={{ fontSize:"4rem" }}>{emoji}</div>
          <h2 style={{ color:"#2d1b69", fontWeight:900, fontSize:"1.8rem", margin:"10px 0 4px" }}>{msg}</h2>
          <p style={{ color:"#888" }}>You got <strong style={{ color:subject.color }}>{correctCount}/{questions.length}</strong> correct</p>
          <div style={{ fontSize:"1.8rem", margin:"10px 0" }}>{"⭐".repeat(correctCount)}</div>
          <div style={{ background:"#f5f4ff", borderRadius:"14px", padding:"12px", margin:"14px 0", color:subject.color, fontWeight:700, fontSize:"1.1rem" }}>
            {correctCount} ⭐ stars earned!
          </div>
          <div style={{ fontSize:"3rem", animation:"bounce 1s ease infinite" }}>{subject.char}</div>
          <div style={{ display:"flex", gap:"10px", marginTop:"16px" }}>
            <button onClick={() => { setIdx(0); setAnswered(false); setCorrectCount(0); setDone(false); setLastCorrect(false); }} style={{ flex:1, background:subject.color, color:"#fff", border:"none", borderRadius:"14px", padding:"13px", fontWeight:800, cursor:"pointer" }}>
              Try Again 🔁
            </button>
            <button onClick={() => onFinish(correctCount)} style={{ flex:1, background:"#f0edff", color:"#6C63FF", border:"none", borderRadius:"14px", padding:"13px", fontWeight:800, cursor:"pointer" }}>
              Subjects 📚
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f0edff 0%,#e8f5ff 100%)", padding:"20px 16px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      {showConfetti && <Confetti />}
      <style>{CSS}</style>
      <div style={{ maxWidth:"580px", margin:"0 auto" }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"14px" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:subject.color, fontWeight:700, fontSize:"0.9rem" }}>
            ← Subjects
          </button>
          <div style={{ fontWeight:800, color:subject.color, fontSize:"1rem" }}>{subject.emoji} {subject.label}</div>
          <div style={{ fontWeight:700, color:"#888", fontSize:"0.85rem" }}>{idx+1}/5</div>
        </div>
        <ProgressBar current={idx} total={5} color={subject.color} />
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.75rem", color:"#aaa", marginTop:"3px" }}>
          <span>Year {year}</span>
          <span>Score: {correctCount} ⭐</span>
        </div>

        {/* Question Card */}
        <div style={{ background:"#fff", borderRadius:"22px", padding:"22px 18px", marginTop:"14px", boxShadow:"0 4px 24px rgba(108,99,255,0.10)" }}>
          {q.type === "mcq" && (
            <MCQQuestion key={idx} q={q} color={subject.color} char={subject.char} onAnswer={handleAnswer} />
          )}
          {(q.type === "spell" || q.type === "def") && (
            <SpellingQuestion key={idx} q={q} color={subject.color} char={subject.char} onAnswer={handleAnswer} />
          )}
          {q.type === "write" && (
            <WritingQuestion key={idx} q={q} color={subject.color} char={subject.char} year={year} onAnswer={handleAnswer} />
          )}
        </div>

        {/* Next button */}
        {answered && (
          <div className="fadein" style={{ display:"flex", justifyContent:"flex-end", marginTop:"14px" }}>
            <button onClick={handleNext} style={{
              background:subject.color, color:"#fff", border:"none",
              borderRadius:"14px", padding:"12px 28px", fontWeight:800,
              fontSize:"1rem", cursor:"pointer",
              boxShadow:`0 4px 16px ${subject.color}55`,
            }}>
              {idx < questions.length - 1 ? "Next Question →" : "See Results 🏆"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SUBJECT SELECT ───────────────────────────────────────────────────────────

function SubjectScreen({ year, scores, gameStars, onSelect, onGames, onBack }) {
  const quizTotal = Object.values(scores[year]||{}).reduce((a,b)=>a+b,0);
  const gameTotal = Object.values(gameStars[year]||{}).reduce((a,b)=>a+b,0);
  const total = quizTotal + gameTotal;
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f0edff 0%,#e8f5ff 100%)", padding:"24px 16px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      <style>{CSS}</style>
      <div style={{ maxWidth:"680px", margin:"0 auto" }}>
        <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:"#6C63FF", fontWeight:700, marginBottom:"14px" }}>
          ← Back
        </button>
        <div style={{ textAlign:"center", marginBottom:"20px" }}>
          <div style={{ fontSize:"2.8rem" }}>{year===1?"🐣":"🚀"}</div>
          <h2 style={{ fontSize:"1.8rem", fontWeight:900, color:"#2d1b69", margin:"4px 0 0" }}>Year {year} Workbook</h2>
          <p style={{ color:"#888", marginTop:"4px" }}>Total stars: <strong style={{ color:"#FFA726" }}>{total} ⭐</strong></p>
        </div>
        {/* Games Hub Button */}
        <button onClick={onGames} style={{
          width:"100%", background:"linear-gradient(135deg,#1a1a2e,#16213e)",
          border:"2px solid #6C63FF44", borderRadius:"18px", padding:"16px 20px",
          cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between",
          marginBottom:"20px", boxShadow:"0 4px 20px rgba(108,99,255,0.15)",
          transition:"transform 0.15s, box-shadow 0.15s",
        }}
        onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.02)";e.currentTarget.style.boxShadow="0 8px 28px rgba(108,99,255,0.25)";e.currentTarget.style.borderColor="#6C63FF";}}
        onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 4px 20px rgba(108,99,255,0.15)";e.currentTarget.style.borderColor="#6C63FF44";}}>
          <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
            <span style={{ fontSize:"2rem" }}>🎮</span>
            <div style={{ textAlign:"left" }}>
              <div style={{ fontWeight:900, color:"#fff", fontSize:"1rem" }}>Game Hub</div>
              <div style={{ color:"#9090cc", fontSize:"0.78rem" }}>9 interactive games · {gameTotal} ⭐ earned</div>
            </div>
          </div>
          <span style={{ color:"#6C63FF", fontSize:"1.2rem", fontWeight:900 }}>→</span>
        </button>
        <p style={{ color:"#aaa", fontSize:"0.82rem", marginBottom:"12px", textAlign:"center" }}>📚 Or pick a subject to quiz:</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"14px" }}>
          {SUBJECTS.map(s => {
            const earned = scores[year]?.[s.id] || 0;
            const attempted = scores[year]?.[s.id] !== undefined;
            return (
              <button key={s.id} onClick={() => onSelect(s.id)} style={{
                background:"#fff", border:`2.5px solid ${s.color}`, borderRadius:"20px",
                padding:"20px 14px", cursor:"pointer", display:"flex",
                flexDirection:"column", alignItems:"center", gap:"8px",
                boxShadow:"0 2px 12px rgba(0,0,0,0.07)", transition:"transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.04)";e.currentTarget.style.boxShadow="0 6px 24px rgba(0,0,0,0.13)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.07)";}}>
                <div style={{ fontSize:"2rem", animation:"bounce 2s ease infinite" }}>{s.char}</div>
                <span style={{ fontSize:"1.5rem" }}>{s.emoji}</span>
                <span style={{ fontWeight:800, color:s.color, fontSize:"0.85rem", textAlign:"center" }}>{s.label}</span>
                {attempted && (
                  <div style={{ fontSize:"0.75rem", color:"#888" }}>
                    Total: {earned} ⭐
                  </div>
                )}
                {!attempted && <div style={{ fontSize:"0.75rem", color:"#ccc" }}>Not started</div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────

function HomeScreen({ onSelect }) {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f0edff 0%,#e8f5ff 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 16px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      <style>{CSS}</style>
      <div style={{ fontSize:"3.5rem", animation:"bounce 1.5s ease infinite" }}>📚</div>
      <h1 style={{ fontSize:"clamp(1.8rem,5vw,2.8rem)", fontWeight:900, color:"#2d1b69", margin:"8px 0 0", textAlign:"center", letterSpacing:"-1px" }}>
        Learning Workbook
      </h1>
      <p style={{ color:"#6b6b8d", marginTop:"6px", fontSize:"0.95rem", textAlign:"center" }}>
        NSW Curriculum · Maths · English · Science · History · Geography · Religion · Spelling · Writing · Rational Thinking
      </p>
      <div style={{ display:"flex", gap:"20px", marginTop:"32px", flexWrap:"wrap", justifyContent:"center" }}>
        {[
          { year:1, emoji:"🐣", desc:"Year 1 — Learning the foundations!", color:"#FF6B6B", bg:"#fff5f5", chars:"🦁🦉🐬🦊🐧🌟🦋🐨🚀" },
          { year:4, emoji:"🚀", desc:"Year 4 — Ready to explore!", color:"#6C63FF", bg:"#f5f4ff", chars:"🦁🦉🐬🦊🐧🌟🦋🐨🚀" },
        ].map(({ year, emoji, desc, color, bg, chars }) => (
          <button key={year} onClick={() => onSelect(year)} style={{
            background:bg, border:`3px solid ${color}`, borderRadius:"24px",
            padding:"28px 36px", cursor:"pointer", display:"flex",
            flexDirection:"column", alignItems:"center", gap:"10px",
            boxShadow:"0 4px 20px rgba(0,0,0,0.08)", minWidth:"180px",
            transition:"transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.05)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.14)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.08)";}}>
            <span style={{ fontSize:"3rem", animation:"bounce 1.5s ease infinite" }}>{emoji}</span>
            <span style={{ fontSize:"1.6rem", fontWeight:900, color }}>{year === 1 ? "Haydar 🌟" : "Zahra 🌟"}</span>
            <span style={{ fontSize:"0.75rem", color:"#888", textAlign:"center", maxWidth:"140px" }}>{desc}</span>
            <div style={{ fontSize:"1.2rem", letterSpacing:"2px" }}>{chars}</div>
          </button>
        ))}
      </div>
      <p style={{ color:"#bbb", fontSize:"0.78rem", marginTop:"24px", textAlign:"center" }}>
        250+ questions per subject · AI writing feedback · NSW Curriculum
      </p>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────


// ─── GAMES DATA ───────────────────────────────────────────────────────────────

const GAME_DATA = {
  // MATHS: Number Blitz — timed arithmetic
  maths_y1: [
    { q:"2 + 3", a:"5" }, { q:"4 + 1", a:"5" }, { q:"6 - 2", a:"4" }, { q:"3 + 3", a:"6" },
    { q:"7 - 3", a:"4" }, { q:"5 + 2", a:"7" }, { q:"8 - 4", a:"4" }, { q:"4 + 4", a:"8" },
    { q:"9 - 3", a:"6" }, { q:"5 + 5", a:"10" }, { q:"10 - 4", a:"6" }, { q:"3 + 6", a:"9" },
    { q:"8 - 5", a:"3" }, { q:"2 + 7", a:"9" }, { q:"6 + 3", a:"9" }, { q:"10 - 6", a:"4" },
    { q:"1 + 8", a:"9" }, { q:"7 - 5", a:"2" }, { q:"4 + 6", a:"10" }, { q:"9 - 7", a:"2" },
  ],
  maths_y4: [
    { q:"7 × 8", a:"56" }, { q:"9 × 6", a:"54" }, { q:"48 ÷ 6", a:"8" }, { q:"8 × 8", a:"64" },
    { q:"63 ÷ 7", a:"9" }, { q:"6 × 7", a:"42" }, { q:"72 ÷ 9", a:"8" }, { q:"9 × 9", a:"81" },
    { q:"56 ÷ 8", a:"7" }, { q:"7 × 7", a:"49" }, { q:"36 ÷ 4", a:"9" }, { q:"8 × 6", a:"48" },
    { q:"45 ÷ 5", a:"9" }, { q:"12 × 4", a:"48" }, { q:"84 ÷ 7", a:"12" }, { q:"6 × 9", a:"54" },
    { q:"96 ÷ 8", a:"12" }, { q:"11 × 7", a:"77" }, { q:"132 ÷ 11", a:"12" }, { q:"13 × 4", a:"52" },
  ],

  // ENGLISH: Sentence Scramble — arrange words into correct order
  english_y1: [
    { words:["the","cat","is","big"], sentence:"the cat is big" },
    { words:["I","like","dogs"], sentence:"I like dogs" },
    { words:["she","runs","fast"], sentence:"she runs fast" },
    { words:["the","sun","is","hot"], sentence:"the sun is hot" },
    { words:["he","can","jump"], sentence:"he can jump" },
    { words:["we","eat","lunch"], sentence:"we eat lunch" },
    { words:["the","dog","is","happy"], sentence:"the dog is happy" },
    { words:["birds","can","fly"], sentence:"birds can fly" },
    { words:["fish","live","in","water"], sentence:"fish live in water" },
    { words:["I","love","school"], sentence:"I love school" },
  ],
  english_y4: [
    { words:["The","fluffy","cat","sat","on","the","warm","mat"], sentence:"The fluffy cat sat on the warm mat" },
    { words:["She","quickly","ran","to","the","library"], sentence:"She quickly ran to the library" },
    { words:["The","ancient","temple","stood","in","the","jungle"], sentence:"The ancient temple stood in the jungle" },
    { words:["He","nervously","opened","the","mysterious","letter"], sentence:"He nervously opened the mysterious letter" },
    { words:["The","enormous","elephant","splashed","in","the","muddy","river"], sentence:"The enormous elephant splashed in the muddy river" },
    { words:["Suddenly","the","lights","went","out"], sentence:"Suddenly the lights went out" },
    { words:["The","brave","knight","crossed","the","dark","forest"], sentence:"The brave knight crossed the dark forest" },
    { words:["She","reluctantly","agreed","to","help"], sentence:"She reluctantly agreed to help" },
  ],

  // SCIENCE: Sort It! — categorise items
  science_y1: {
    categories: ["Living 🌿", "Non-Living 🪨"],
    rounds: [
      { items:[{t:"Dog 🐶",c:0},{t:"Rock 🪨",c:1},{t:"Tree 🌳",c:0},{t:"Car 🚗",c:1},{t:"Fish 🐟",c:0},{t:"Book 📚",c:1}] },
      { items:[{t:"Flower 🌸",c:0},{t:"Chair 🪑",c:1},{t:"Bird 🐦",c:0},{t:"Pen ✏️",c:1},{t:"Frog 🐸",c:0},{t:"Phone 📱",c:1}] },
      { items:[{t:"Cat 🐱",c:0},{t:"Brick 🧱",c:1},{t:"Grass 🌱",c:0},{t:"Cup ☕",c:1},{t:"Bee 🐝",c:0},{t:"Cloud ☁️",c:1}] },
    ],
  },
  science_y4: {
    categories: ["Solid 🧊", "Liquid 💧", "Gas 💨"],
    rounds: [
      { items:[{t:"Ice 🧊",c:0},{t:"Water 💧",c:1},{t:"Steam 💨",c:2},{t:"Rock 🪨",c:0},{t:"Juice 🧃",c:1},{t:"Oxygen 💨",c:2}] },
      { items:[{t:"Wood 🪵",c:0},{t:"Milk 🥛",c:1},{t:"Air 💨",c:2},{t:"Iron 🔩",c:0},{t:"Oil 🫙",c:1},{t:"Smoke 💨",c:2}] },
      { items:[{t:"Glass 🪟",c:0},{t:"Honey 🍯",c:1},{t:"Carbon Dioxide",c:2},{t:"Sand 🏖️",c:0},{t:"Blood 🩸",c:1},{t:"Helium 🎈",c:2}] },
    ],
  },

  // HISTORY: Timeline — arrange events in order
  history_y1: [
    {
      events:[
        { label:"You were born 👶", year:0 },
        { label:"You started school 🏫", year:5 },
        { label:"First Fleet arrived ⛵", year:1788 },
        { label:"Australia Day 🇦🇺", year:1788 },
      ]
    },
    {
      events:[
        { label:"Aboriginal people arrive 🌏", year:-65000 },
        { label:"First Fleet lands ⛵", year:1788 },
        { label:"Gold Rush ⛏️", year:1851 },
        { label:"Australia Federation 🎉", year:1901 },
      ]
    },
  ],
  history_y4: [
    {
      events:[
        { label:"First Fleet arrives 1788 ⛵", year:1788 },
        { label:"Gold Rush in Victoria 1851 ⛏️", year:1851 },
        { label:"Australian Federation 1901 🎉", year:1901 },
        { label:"ANZACs at Gallipoli 1915 🌺", year:1915 },
        { label:"Women's right to vote 1902 🗳️", year:1902 },
      ]
    },
    {
      events:[
        { label:"Eureka Stockade 1854 🚩", year:1854 },
        { label:"Federation 1901 🇦🇺", year:1901 },
        { label:"WWI ends 1918 🌺", year:1918 },
        { label:"Sydney Harbour Bridge 1932 🌉", year:1932 },
        { label:"1967 Referendum 🗳️", year:1967 },
      ]
    },
  ],

  // GEOGRAPHY: Where Is It?
  geography_y1: [
    { q:"Which ocean is EAST of Australia?", opts:["Indian Ocean","Pacific Ocean","Atlantic Ocean","Arctic Ocean"], a:"Pacific Ocean" },
    { q:"What is the capital of Australia?", opts:["Sydney","Melbourne","Brisbane","Canberra"], a:"Canberra" },
    { q:"Which continent do we live on?", opts:["Asia","Europe","Africa","Australia"], a:"Australia" },
    { q:"Which ocean is WEST of Australia?", opts:["Pacific Ocean","Indian Ocean","Atlantic Ocean","Southern Ocean"], a:"Indian Ocean" },
    { q:"What country is south-east of Australia?", opts:["Indonesia","Japan","New Zealand","India"], a:"New Zealand" },
    { q:"Which is Australia's largest state?", opts:["NSW","QLD","SA","Western Australia"], a:"Western Australia" },
    { q:"What is the capital of NSW?", opts:["Canberra","Melbourne","Sydney","Brisbane"], a:"Sydney" },
    { q:"Where is Uluru located?", opts:["NSW","QLD","Northern Territory","WA"], a:"Northern Territory" },
  ],
  geography_y4: [
    { q:"What is the longest river in Australia?", opts:["The Nile","Murray River","Amazon","Darling River"], a:"Murray River" },
    { q:"What is the EQUATOR?", opts:["0° longitude","0° latitude dividing North/South hemispheres","The Prime Meridian","Tropic of Cancer"], a:"0° latitude dividing North/South hemispheres" },
    { q:"Which continent is covered entirely in ice?", opts:["Australia","Europe","Antarctica","Africa"], a:"Antarctica" },
    { q:"What is the Prime Meridian?", opts:["0° latitude","0° longitude through Greenwich","The equator","Tropic of Capricorn"], a:"0° longitude through Greenwich" },
    { q:"Where is the Great Barrier Reef?", opts:["Western Australia","New South Wales","Queensland coast","Victoria"], a:"Queensland coast" },
    { q:"What is the capital of Victoria?", opts:["Sydney","Adelaide","Melbourne","Brisbane"], a:"Melbourne" },
    { q:"Which ocean lies SOUTH of Australia?", opts:["Indian Ocean","Pacific Ocean","Atlantic Ocean","Southern Ocean"], a:"Southern Ocean" },
    { q:"What is LATITUDE?", opts:["Distance east-west","Distance north-south from equator","Height of mountain","Ocean depth"], a:"Distance north-south from equator" },
  ],

  // RELIGION: True or False lightning
  religion_y1: [
    { s:"Allah created the whole world.", a:true },
    { s:"Muslims believe in two gods.", a:false },
    { s:"The Quran is the holy book of Islam.", a:true },
    { s:"Prophet Muhammad ﷺ is the last Prophet.", a:true },
    { s:"Muslims pray 3 times a day.", a:false },
    { s:"Bismillah means 'In the name of Allah'.", a:true },
    { s:"Imam Ali ع is the first Imam.", a:true },
    { s:"Imam Husayn ع was martyred at Karbala.", a:true },
    { s:"Alhamdulillah means 'Hello Allah'.", a:false },
    { s:"Shia Muslims follow 12 Imams.", a:true },
    { s:"The Quran was revealed in Turkish.", a:false },
    { s:"Sayyida Fatimah ع is the daughter of Prophet Muhammad ﷺ.", a:true },
    { s:"Ashura is on the 10th of Muharram.", a:true },
    { s:"Muslims face Madinah when they pray.", a:false },
    { s:"Wudu is washing before prayer.", a:true },
  ],
  religion_y4: [
    { s:"There are 5 roots of religion (Usool ud-Deen) in Shia Islam.", a:true },
    { s:"Tawheed means the Oneness of Allah.", a:true },
    { s:"Imam Jafar al-Sadiq ع is the 5th Imam.", a:false },
    { s:"The 12th Imam is currently in occultation.", a:true },
    { s:"Khums means giving 10% of savings.", a:false },
    { s:"Ghadir Khumm is where the Prophet ﷺ declared Imam Ali ع as successor.", a:true },
    { s:"Arbaeen is 40 days after Ashura.", a:true },
    { s:"Sayyida Zaynab ع is the sister of Imam Husayn ع.", a:true },
    { s:"The 14 Masoomeen include Prophet Muhammad ﷺ, Sayyida Fatimah ع and the 12 Imams.", a:true },
    { s:"'Adl means Divine Injustice.", a:false },
    { s:"Imam Husayn ع said 'Never will we accept humiliation'.", a:true },
    { s:"Eid al-Ghadir is on 18th Dhul Hijjah.", a:true },
    { s:"The Quran has 100 Surahs.", a:false },
    { s:"Nubuwwah means belief in Prophethood.", a:true },
    { s:"Imam al-Mahdi (عج) will return to fill the world with justice.", a:true },
  ],

  // SPELLING BEE
  spelling_y1: [
    "cat","dog","sun","hat","run","big","fun","red","map","hot",
    "pig","cup","bus","jam","bed","sit","top","wet","hop","mud",
    "bee","cow","day","sky","fox","box","mix","zip","pop","lip",
  ],
  spelling_y4: [
    "separate","necessary","because","receive","definitely","beautiful",
    "environment","parliament","occurred","ancient","population","geography",
    "photosynthesis","independent","collaboration","acceleration","mediterranean",
    "hypothesis","enormous","reluctant","abundant","metamorphosis","evaporation",
    "civilisation","approximately","mathematics","percentage","independence","accommodate","mischievous",
  ],

  // RATIONAL THINKING: Odd One Out + Pattern
  thinking_y1: [
    { type:"oddone", q:"Which does NOT belong?", items:["🍎","🍊","🍋","🚗"], odd:"🚗", exp:"🚗 A car is not a fruit!" },
    { type:"oddone", q:"Which does NOT belong?", items:["🐶","🐱","🐟","✈️"], odd:"✈️", exp:"✈️ An aeroplane is not an animal!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Red 🔴","Blue 🔵","Green 🟢","Jump 🏃"], odd:"Jump 🏃", exp:"Jump is an action, not a colour!" },
    { type:"oddone", q:"Which does NOT belong?", items:["1","2","3","A"], odd:"A", exp:"A is a letter, not a number!" },
    { type:"oddone", q:"Which does NOT belong?", items:["🌧️ Rain","❄️ Snow","☀️ Sun","📚 Book"], odd:"📚 Book", exp:"A book is not a type of weather!" },
    { type:"pattern", q:"What comes next?", seq:["🔴","🔵","🔴","🔵","🔴"], next:"🔵", opts:["🔴","🔵","🟡","🟢"], exp:"The pattern is red, blue, red, blue... next is BLUE!" },
    { type:"pattern", q:"What comes next?", seq:["1","2","3","4","5"], next:"6", opts:["5","6","7","8"], exp:"Count up by 1 each time! Next is 6!" },
    { type:"pattern", q:"What comes next?", seq:["2","4","6","8"], next:"10", opts:["9","10","11","12"], exp:"Count by 2s! Next is 10!" },
    { type:"pattern", q:"What comes next?", seq:["⭐","🌙","⭐","🌙","⭐"], next:"🌙", opts:["⭐","🌙","☀️","🌟"], exp:"Star, moon, star, moon... next is MOON!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Square","Circle","Triangle","Running"], odd:"Running", exp:"Running is an action — the others are shapes!" },
  ],
  thinking_y4: [
    { type:"oddone", q:"Which does NOT belong?", items:["Metaphor","Simile","Alliteration","Photosynthesis"], odd:"Photosynthesis", exp:"Photosynthesis is science — the others are all literary devices!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Mercury","Venus","Earth","Moon"], odd:"Moon", exp:"The Moon is a natural satellite, not a planet!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Prime","Even","Odd","Multiply"], odd:"Multiply", exp:"Multiply is an operation — prime, even, and odd describe types of numbers!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Evaporation","Condensation","Precipitation","Federation"], odd:"Federation", exp:"Federation is history — the others are stages of the water cycle!" },
    { type:"pattern", q:"What comes next?", seq:["3","6","9","12"], next:"15", opts:["13","14","15","16"], exp:"Count by 3s! 3, 6, 9, 12, 15!" },
    { type:"pattern", q:"What comes next?", seq:["1","4","9","16"], next:"25", opts:["20","24","25","36"], exp:"These are perfect squares! 1², 2², 3², 4², 5² = 25!" },
    { type:"pattern", q:"What comes next?", seq:["2","4","8","16"], next:"32", opts:["24","28","32","64"], exp:"Each number DOUBLES! 2×2=4, 4×2=8, 8×2=16, 16×2=32!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Tawheed","Adl","Nubuwwah","Zakat"], odd:"Zakat", exp:"Zakat is a branch (Furoo) — the others are roots (Usool) of religion!" },
    { type:"oddone", q:"Which does NOT belong?", items:["Noun","Verb","Adjective","Evaporation"], odd:"Evaporation", exp:"Evaporation is science — the others are all parts of speech!" },
    { type:"pattern", q:"What comes next?", seq:["100","90","80","70"], next:"60", opts:["50","55","60","65"], exp:"Count DOWN by 10! 100, 90, 80, 70, 60!" },
  ],
};

// ─── GAME COMPONENTS ──────────────────────────────────────────────────────────

// MATHS BLITZ
function MathsBlitzGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.maths_y1 : GAME_DATA.maths_y4;
  const [questions] = useState(() => [...data].sort(() => Math.random() - 0.5).slice(0, 10));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [phase, setPhase] = useState("play"); // play | done
  const [feedback, setFeedback] = useState(null);
  const inputRef = useRef();

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { setPhase("done"); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => { inputRef.current?.focus(); }, [idx]);

  const submit = () => {
    const correct = input.trim() === questions[idx].a;
    setFeedback(correct);
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null);
      setInput("");
      if (idx + 1 >= questions.length) setPhase("done");
      else setIdx(i => i + 1);
    }, 600);
  };

  if (phase === "done") return (
    <GameResult score={score} total={questions.length} color={color} onComplete={onComplete}
      message={score >= 8 ? "Maths genius! 🏆" : score >= 5 ? "Great work! 🌟" : "Keep practising! 💪"} />
  );

  const timerColor = timeLeft <= 10 ? "#FF6B6B" : color;
  return (
    <div style={{ textAlign:"center" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"16px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1.1rem" }}>⭐ {score}</span>
        <span style={{ fontWeight:800, color:timerColor, fontSize:"1.1rem" }}>⏱️ {timeLeft}s</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{questions.length}</span>
      </div>
      <div style={{ background:feedback===true?"#e8fdf0":feedback===false?"#ffeaea":"#f8f7ff", borderRadius:"20px", padding:"28px 20px", marginBottom:"16px", fontSize:"2.2rem", fontWeight:900, color:"#2d1b69", transition:"background 0.3s" }}>
        {questions[idx].q} = ?
      </div>
      <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && input.trim() && submit()}
        placeholder="Type your answer..."
        style={{ width:"100%", border:`2.5px solid ${color}`, borderRadius:"12px", padding:"14px", fontSize:"1.3rem", fontWeight:800, textAlign:"center", outline:"none", marginBottom:"12px" }}
        autoComplete="off" inputMode="numeric" />
      <button onClick={submit} disabled={!input.trim()} style={{ background:input.trim()?color:"#ccc", color:"#fff", border:"none", borderRadius:"12px", padding:"12px 32px", fontWeight:800, fontSize:"1rem", cursor:input.trim()?"pointer":"default", width:"100%" }}>
        Submit ✅
      </button>
    </div>
  );
}

// SENTENCE SCRAMBLE
function SentenceScrambleGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.english_y1 : GAME_DATA.english_y4;
  const [rounds] = useState(() => [...data].sort(() => Math.random() - 0.5).slice(0, 6));
  const [idx, setIdx] = useState(0);
  const [arranged, setArranged] = useState([]);
  const [remaining, setRemaining] = useState([]);
  const [score, setScore] = useState(0);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  useEffect(() => {
    const r = rounds[idx];
    setRemaining([...r.words].sort(() => Math.random() - 0.5));
    setArranged([]);
    setChecked(false);
  }, [idx]);

  const addWord = (w, i) => {
    if (checked) return;
    setArranged(a => [...a, w]);
    setRemaining(r => r.filter((_, ri) => ri !== i));
  };

  const removeWord = (w, i) => {
    if (checked) return;
    setRemaining(r => [...r, w]);
    setArranged(a => a.filter((_, ai) => ai !== i));
  };

  const check = () => {
    const attempt = arranged.join(" ").toLowerCase();
    const isCorrect = attempt === rounds[idx].sentence.toLowerCase();
    setCorrect(isCorrect);
    setChecked(true);
    if (isCorrect) setScore(s => s + 1);
  };

  const next = () => {
    if (idx + 1 >= rounds.length) onComplete(score);
    else setIdx(i => i + 1);
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"14px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{rounds.length}</span>
      </div>
      <p style={{ fontWeight:700, color:"#2d1b69", marginBottom:"12px", fontSize:"0.95rem" }}>🔀 Arrange the words into a correct sentence:</p>

      {/* Arranged area */}
      <div style={{ minHeight:"52px", background: checked ? (correct?"#e8fdf0":"#ffeaea") : "#f0edff", borderRadius:"14px", padding:"10px 12px", marginBottom:"12px", display:"flex", flexWrap:"wrap", gap:"8px", border:`2px solid ${checked?(correct?"#26C87A":"#FF6B6B"):color}` }}>
        {arranged.length === 0 && <span style={{ color:"#bbb", fontSize:"0.85rem", alignSelf:"center" }}>Tap words below to add them here...</span>}
        {arranged.map((w, i) => (
          <button key={i} onClick={() => removeWord(w, i)} style={{ background:color, color:"#fff", border:"none", borderRadius:"8px", padding:"6px 12px", fontWeight:700, fontSize:"0.9rem", cursor:"pointer" }}>{w}</button>
        ))}
      </div>

      {/* Word bank */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:"8px", marginBottom:"14px" }}>
        {remaining.map((w, i) => (
          <button key={i} onClick={() => addWord(w, i)} style={{ background:"#fff", border:`2px solid ${color}`, borderRadius:"8px", padding:"6px 12px", fontWeight:700, fontSize:"0.9rem", color, cursor:"pointer" }}>{w}</button>
        ))}
      </div>

      {!checked ? (
        <button onClick={check} disabled={arranged.length === 0} style={{ background:arranged.length>0?color:"#ccc", color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:arranged.length>0?"pointer":"default" }}>Check ✅</button>
      ) : (
        <div>
          <div style={{ background:correct?"#e8fdf0":"#fff8e8", border:`2px solid ${correct?"#26C87A":"#FFA726"}`, borderRadius:"12px", padding:"12px", marginBottom:"10px", fontSize:"0.9rem" }}>
            {correct ? "🎉 Perfect!" : `💡 Correct: "${rounds[idx].sentence}"`}
          </div>
          <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>
            {idx + 1 >= rounds.length ? "See Results 🏆" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}

// SCIENCE SORT IT
function ScienceSortGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.science_y1 : GAME_DATA.science_y4;
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [placed, setPlaced] = useState({});
  const [checked, setChecked] = useState(false);

  const round = data.rounds[roundIdx];
  const cats = data.categories;

  const placeItem = (itemIdx, catIdx) => {
    if (checked) return;
    setPlaced(p => ({ ...p, [itemIdx]: catIdx }));
  };

  const check = () => {
    let correct = 0;
    round.items.forEach((item, i) => { if (placed[i] === item.c) correct++; });
    setScore(s => s + (correct === round.items.length ? 1 : 0));
    setChecked(true);
  };

  const next = () => {
    if (roundIdx + 1 >= data.rounds.length) onComplete(score);
    else { setRoundIdx(r => r + 1); setPlaced({}); setChecked(false); }
  };

  const unplaced = round.items.filter((_, i) => placed[i] === undefined);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>Round {roundIdx + 1}/{data.rounds.length}</span>
      </div>
      <p style={{ fontWeight:700, color:"#2d1b69", marginBottom:"12px", fontSize:"0.95rem" }}>🗂️ Sort each item into the correct category:</p>

      {/* Categories */}
      <div style={{ display:"grid", gridTemplateColumns:`repeat(${cats.length},1fr)`, gap:"10px", marginBottom:"14px" }}>
        {cats.map((cat, ci) => (
          <div key={ci} style={{ background:"#f8f7ff", border:`2px solid ${color}`, borderRadius:"14px", padding:"10px 8px", minHeight:"100px" }}>
            <div style={{ fontWeight:800, color, fontSize:"0.8rem", textAlign:"center", marginBottom:"8px" }}>{cat}</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
              {round.items.map((item, ii) => placed[ii] === ci && (
                <div key={ii} onClick={() => !checked && placeItem(ii, undefined)} style={{
                  background: checked ? (item.c === ci ? "#e8fdf0" : "#ffeaea") : color,
                  color:"#fff", borderRadius:"8px", padding:"5px 8px", fontSize:"0.8rem", fontWeight:700, cursor:"pointer", textAlign:"center"
                }}>{item.t}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Unplaced items */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:"8px", marginBottom:"14px", minHeight:"40px" }}>
        {unplaced.map((item, i) => {
          const origIdx = round.items.indexOf(item);
          return (
            <div key={i} style={{ display:"flex", gap:"4px" }}>
              {cats.map((cat, ci) => (
                <button key={ci} onClick={() => placeItem(origIdx, ci)} style={{ background:"#fff", border:`2px solid ${color}`, borderRadius:"8px", padding:"5px 8px", fontSize:"0.75rem", fontWeight:700, color, cursor:"pointer" }}>
                  {item.t} → {cat.split(" ")[0]}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {!checked ? (
        <button onClick={check} disabled={Object.keys(placed).length < round.items.length} style={{ background:Object.keys(placed).length >= round.items.length?color:"#ccc", color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>Check ✅</button>
      ) : (
        <div>
          <div style={{ background:"#f8f7ff", borderRadius:"12px", padding:"10px", marginBottom:"10px", fontSize:"0.85rem", color:"#555" }}>
            {round.items.filter((_,i) => placed[i] === round.items[i].c).length}/{round.items.length} correct!
          </div>
          <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>
            {roundIdx + 1 >= data.rounds.length ? "See Results 🏆" : "Next Round →"}
          </button>
        </div>
      )}
    </div>
  );
}

// HISTORY TIMELINE
function HistoryTimelineGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.history_y1 : GAME_DATA.history_y4;
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [order, setOrder] = useState([]);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const events = [...data[roundIdx].events].sort(() => Math.random() - 0.5);
    setOrder(events);
    setChecked(false);
  }, [roundIdx]);

  const moveUp = (i) => {
    if (i === 0 || checked) return;
    const newOrder = [...order];
    [newOrder[i-1], newOrder[i]] = [newOrder[i], newOrder[i-1]];
    setOrder(newOrder);
  };

  const moveDown = (i) => {
    if (i === order.length - 1 || checked) return;
    const newOrder = [...order];
    [newOrder[i], newOrder[i+1]] = [newOrder[i+1], newOrder[i]];
    setOrder(newOrder);
  };

  const check = () => {
    const sorted = [...data[roundIdx].events].sort((a,b) => a.year - b.year);
    const isCorrect = order.every((e, i) => e.label === sorted[i].label);
    if (isCorrect) setScore(s => s + 1);
    setChecked(true);
  };

  const next = () => {
    if (roundIdx + 1 >= data.length) onComplete(score);
    else setRoundIdx(r => r + 1);
  };

  const correctOrder = [...data[roundIdx].events].sort((a,b) => a.year - b.year);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>Round {roundIdx + 1}/{data.length}</span>
      </div>
      <p style={{ fontWeight:700, color:"#2d1b69", marginBottom:"14px", fontSize:"0.95rem" }}>📅 Arrange these events from EARLIEST to LATEST using the arrows:</p>

      <div style={{ display:"flex", flexDirection:"column", gap:"8px", marginBottom:"14px" }}>
        {order.map((event, i) => {
          const isCorrect = checked && event.label === correctOrder[i].label;
          const isWrong = checked && event.label !== correctOrder[i].label;
          return (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:"8px", background: isCorrect?"#e8fdf0":isWrong?"#ffeaea":"#f8f7ff", borderRadius:"12px", padding:"10px 12px", border:`2px solid ${isCorrect?"#26C87A":isWrong?"#FF6B6B":color+"44"}` }}>
              <span style={{ fontWeight:800, color:"#bbb", fontSize:"0.9rem", minWidth:"20px" }}>{i + 1}.</span>
              <span style={{ flex:1, fontWeight:600, color:"#2d1b69", fontSize:"0.9rem" }}>{event.label}</span>
              {!checked && (
                <div style={{ display:"flex", flexDirection:"column", gap:"3px" }}>
                  <button onClick={() => moveUp(i)} style={{ background:color, color:"#fff", border:"none", borderRadius:"6px", padding:"2px 8px", cursor:"pointer", fontSize:"0.75rem" }}>▲</button>
                  <button onClick={() => moveDown(i)} style={{ background:color, color:"#fff", border:"none", borderRadius:"6px", padding:"2px 8px", cursor:"pointer", fontSize:"0.75rem" }}>▼</button>
                </div>
              )}
              {isCorrect && <span>✅</span>}
              {isWrong && <span>❌</span>}
            </div>
          );
        })}
      </div>

      {checked && (
        <div style={{ background:"#f8f7ff", borderRadius:"12px", padding:"10px", marginBottom:"10px", fontSize:"0.85rem" }}>
          <strong>Correct order: </strong>{correctOrder.map(e => e.label).join(" → ")}
        </div>
      )}

      {!checked ? (
        <button onClick={check} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>Check Order ✅</button>
      ) : (
        <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>
          {roundIdx + 1 >= data.length ? "See Results 🏆" : "Next Round →"}
        </button>
      )}
    </div>
  );
}

// GEOGRAPHY QUIZ
function GeographyQuizGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.geography_y1 : GAME_DATA.geography_y4;
  const [questions] = useState(() => [...data].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const q = questions[idx];
  const handle = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.a) setScore(s => s + 1);
  };
  const next = () => {
    if (idx + 1 >= questions.length) onComplete(score);
    else { setIdx(i => i + 1); setSelected(null); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{questions.length}</span>
      </div>
      <div style={{ background:"#f8f7ff", borderRadius:"14px", padding:"20px", textAlign:"center", marginBottom:"14px" }}>
        <div style={{ fontSize:"2.5rem", marginBottom:"8px" }}>🌏</div>
        <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem" }}>{q.q}</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"12px" }}>
        {q.opts.map((opt, i) => {
          let bg="#f5f4ff", border=`2px solid #e0dcff`, col="#3d2b8a";
          if (selected) {
            if (opt === q.a) { bg="#e8fdf0"; border="2.5px solid #26C87A"; col="#15793d"; }
            else if (opt === selected) { bg="#ffeaea"; border="2.5px solid #FF6B6B"; col="#b91c1c"; }
          }
          return (
            <button key={i} onClick={() => handle(opt)} style={{ background:bg, border, borderRadius:"12px", padding:"12px 8px", fontWeight:700, fontSize:"0.85rem", color:col, cursor:selected?"default":"pointer" }}>
              {selected && opt === q.a && "✅ "}{selected && opt === selected && opt !== q.a && "❌ "}{opt}
            </button>
          );
        })}
      </div>
      {selected && (
        <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>
          {idx + 1 >= questions.length ? "See Results 🏆" : "Next →"}
        </button>
      )}
    </div>
  );
}

// RELIGION TRUE OR FALSE
function ReligionTrueOrFalseGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.religion_y1 : GAME_DATA.religion_y4;
  const [questions] = useState(() => [...data].sort(() => Math.random() - 0.5).slice(0, 10));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);

  const q = questions[idx];
  const handle = (answer) => {
    if (answered !== null) return;
    const correct = answer === q.a;
    setAnswered(correct);
    if (correct) setScore(s => s + 1);
  };
  const next = () => {
    if (idx + 1 >= questions.length) onComplete(score);
    else { setIdx(i => i + 1); setAnswered(null); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{questions.length}</span>
      </div>
      <div style={{ background: answered === null ? "#f8f7ff" : answered ? "#e8fdf0" : "#ffeaea", borderRadius:"18px", padding:"28px 20px", textAlign:"center", marginBottom:"20px", border:`2px solid ${answered === null ? color+"33" : answered ? "#26C87A" : "#FF6B6B"}`, transition:"all 0.3s" }}>
        <div style={{ fontSize:"2rem", marginBottom:"10px" }}>🕌</div>
        <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem", lineHeight:1.5 }}>{q.s}</p>
        {answered !== null && (
          <div style={{ marginTop:"10px", fontWeight:800, fontSize:"1.1rem", color:answered?"#26C87A":"#FF6B6B" }}>
            {answered ? "✅ Correct!" : `❌ The answer is: ${q.a ? "TRUE" : "FALSE"}`}
          </div>
        )}
      </div>
      {answered === null ? (
        <div style={{ display:"flex", gap:"12px" }}>
          <button onClick={() => handle(true)} style={{ flex:1, background:"#e8fdf0", border:"2.5px solid #26C87A", borderRadius:"14px", padding:"16px", fontWeight:900, fontSize:"1.1rem", color:"#15793d", cursor:"pointer" }}>✅ TRUE</button>
          <button onClick={() => handle(false)} style={{ flex:1, background:"#ffeaea", border:"2.5px solid #FF6B6B", borderRadius:"14px", padding:"16px", fontWeight:900, fontSize:"1.1rem", color:"#b91c1c", cursor:"pointer" }}>❌ FALSE</button>
        </div>
      ) : (
        <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"14px", fontWeight:800, width:"100%", cursor:"pointer", fontSize:"1rem" }}>
          {idx + 1 >= questions.length ? "See Results 🏆" : "Next →"}
        </button>
      )}
    </div>
  );
}

// SPELLING BEE
function SpellingBeeGame({ year, color, onComplete }) {
  const wordList = year === 1 ? GAME_DATA.spelling_y1 : GAME_DATA.spelling_y4;
  const [words] = useState(() => [...wordList].sort(() => Math.random() - 0.5).slice(0, 8));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("show"); // show | type | result
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(null);
  const inputRef = useRef();

  const startTyping = () => { setPhase("type"); setTimeout(() => inputRef.current?.focus(), 100); };

  const check = () => {
    const isCorrect = input.trim().toLowerCase() === words[idx].toLowerCase();
    setCorrect(isCorrect);
    if (isCorrect) setScore(s => s + 1);
    setPhase("result");
  };

  const next = () => {
    if (idx + 1 >= words.length) onComplete(score);
    else { setIdx(i => i + 1); setPhase("show"); setInput(""); setCorrect(null); }
  };

  return (
    <div style={{ textAlign:"center" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"14px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ fontSize:"1.8rem" }}>🐝</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{words.length}</span>
      </div>

      <div style={{ background:"#f8f7ff", borderRadius:"18px", padding:"24px 20px", marginBottom:"16px" }}>
        {phase === "show" && (
          <>
            <div style={{ fontSize:"2rem", fontWeight:900, color:"#2d1b69", letterSpacing:"6px", marginBottom:"12px" }}>
              {words[idx].toUpperCase()}
            </div>
            <p style={{ color:"#888", fontSize:"0.85rem" }}>Study this word carefully!</p>
          </>
        )}
        {phase === "type" && (
          <>
            <div style={{ fontSize:"1.5rem", marginBottom:"8px" }}>🙈</div>
            <p style={{ color:"#888", fontSize:"0.9rem", marginBottom:"12px" }}>Word is hidden — spell it from memory!</p>
            <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && input.trim() && check()}
              placeholder="Type the word..."
              style={{ width:"100%", border:`2.5px solid ${color}`, borderRadius:"12px", padding:"12px", fontSize:"1.1rem", fontWeight:800, textAlign:"center", outline:"none", letterSpacing:"3px" }}
              autoComplete="off" autoCorrect="off" spellCheck="false" />
          </>
        )}
        {phase === "result" && (
          <>
            <div style={{ fontSize:"2rem", marginBottom:"8px" }}>{correct ? "🎉" : "😅"}</div>
            <div style={{ fontWeight:900, fontSize:"1.2rem", color:correct?"#26C87A":"#FF6B6B" }}>
              {correct ? "Perfect!" : `The word is: ${words[idx].toUpperCase()}`}
            </div>
            {!correct && <div style={{ color:"#888", fontSize:"0.85rem", marginTop:"6px", letterSpacing:"3px" }}>{words[idx].split("").join(" - ")}</div>}
          </>
        )}
      </div>

      {phase === "show" && <button onClick={startTyping} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"13px 28px", fontWeight:800, cursor:"pointer", width:"100%" }}>I've got it — hide it! 🙈</button>}
      {phase === "type" && <button onClick={check} disabled={!input.trim()} style={{ background:input.trim()?color:"#ccc", color:"#fff", border:"none", borderRadius:"12px", padding:"13px", fontWeight:800, cursor:input.trim()?"pointer":"default", width:"100%" }}>Check spelling ✅</button>}
      {phase === "result" && <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"13px", fontWeight:800, cursor:"pointer", width:"100%" }}>
        {idx + 1 >= words.length ? "See Results 🏆" : "Next Word →"}
      </button>}
    </div>
  );
}

// RATIONAL THINKING: Odd One Out + Pattern
function ThinkingGame({ year, color, onComplete }) {
  const data = year === 1 ? GAME_DATA.thinking_y1 : GAME_DATA.thinking_y4;
  const [questions] = useState(() => [...data].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const q = questions[idx];
  const opts = q.type === "oddone" ? q.items : q.opts;
  const correctAns = q.type === "oddone" ? q.odd : q.next;

  const handle = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === correctAns) setScore(s => s + 1);
  };
  const next = () => {
    if (idx + 1 >= questions.length) onComplete(score);
    else { setIdx(i => i + 1); setSelected(null); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
        <span style={{ fontWeight:800, color, fontSize:"1rem" }}>⭐ {score}</span>
        <span style={{ color:"#888", fontSize:"0.9rem" }}>{idx + 1}/{questions.length}</span>
      </div>
      <div style={{ background:"#f8f7ff", borderRadius:"14px", padding:"18px", marginBottom:"14px", textAlign:"center" }}>
        <div style={{ fontSize:"1.5rem", marginBottom:"8px" }}>🧠</div>
        <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"1rem" }}>{q.q}</p>
        {q.type === "pattern" && (
          <div style={{ fontSize:"1.4rem", marginTop:"8px", letterSpacing:"4px" }}>{q.seq.join("  ")}  <span style={{ color:color, fontWeight:900 }}>?</span></div>
        )}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:`repeat(${opts.length <= 4 ? 2 : 3},1fr)`, gap:"10px", marginBottom:"12px" }}>
        {opts.map((opt, i) => {
          let bg="#f5f4ff", border=`2px solid #e0dcff`, col="#3d2b8a";
          if (selected) {
            if (opt === correctAns) { bg="#e8fdf0"; border="2.5px solid #26C87A"; col="#15793d"; }
            else if (opt === selected) { bg="#ffeaea"; border="2.5px solid #FF6B6B"; col="#b91c1c"; }
          }
          return (
            <button key={i} onClick={() => handle(opt)} style={{ background:bg, border, borderRadius:"12px", padding:"12px 8px", fontWeight:700, fontSize:"0.88rem", color:col, cursor:selected?"default":"pointer" }}>
              {selected && opt === correctAns && "✅ "}{selected && opt === selected && opt !== correctAns && "❌ "}{opt}
            </button>
          );
        })}
      </div>
      {selected && (
        <div>
          <div style={{ background:"#f8f7ff", borderRadius:"12px", padding:"10px", marginBottom:"10px", fontSize:"0.88rem", color:"#555" }}>
            💡 {q.exp}
          </div>
          <button onClick={next} style={{ background:color, color:"#fff", border:"none", borderRadius:"12px", padding:"12px", fontWeight:800, width:"100%", cursor:"pointer" }}>
            {idx + 1 >= questions.length ? "See Results 🏆" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}

// WRITING STORY STARTER (quick — no AI, just a fun prompt + self-rate)
function WritingGameComponent({ year, color, onComplete }) {
  const prompts_y1 = [
    { p:"One day a dragon knocked on my door and said...", emoji:"🐉" },
    { p:"If I could fly, I would go to...", emoji:"✈️" },
    { p:"The funniest thing that ever happened to me was...", emoji:"😂" },
    { p:"If I had a robot, I would make it...", emoji:"🤖" },
    { p:"My dream superpower would be ___ because...", emoji:"🦸" },
  ];
  const prompts_y4 = [
    { p:"Write the opening of a story that begins: 'Nobody believed her when she said she'd found a door in the library that led to...'", emoji:"📚" },
    { p:"Describe a world where gravity works backwards. What would school be like?", emoji:"🌍" },
    { p:"Write a persuasive paragraph: 'Schools should have a 4-day week because...'", emoji:"📝" },
    { p:"You receive a mysterious letter with no return address. It says: 'Meet me at...'", emoji:"💌" },
    { p:"Describe the moment Imam Husayn ع stood at Karbala and spoke to his companions.", emoji:"💔" },
  ];
  const prompts = year === 1 ? prompts_y1 : prompts_y4;
  const [prompt] = useState(() => prompts[Math.floor(Math.random() * prompts.length)]);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("write"); // write | rate
  const [rating, setRating] = useState(null);
  const minWords = year === 1 ? 8 : 30;
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <div style={{ background:"#f8f7ff", borderRadius:"14px", padding:"18px", marginBottom:"14px", textAlign:"center" }}>
        <div style={{ fontSize:"2.5rem", marginBottom:"8px" }}>{prompt.emoji}</div>
        <p style={{ fontWeight:700, color:"#2d1b69", fontSize:"0.95rem", lineHeight:1.6 }}>{prompt.p}</p>
      </div>
      {phase === "write" && (
        <>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Start writing here..."
            rows={year === 1 ? 4 : 6}
            style={{ width:"100%", border:`2.5px solid ${color}`, borderRadius:"12px", padding:"12px", fontSize:"0.95rem", lineHeight:1.6, resize:"vertical", outline:"none", boxSizing:"border-box", marginBottom:"8px" }} />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
            <span style={{ color:wordCount>=minWords?"#26C87A":"#aaa", fontSize:"0.85rem", fontWeight:700 }}>
              {wordCount}/{minWords} words {wordCount>=minWords?"✅":""}
            </span>
          </div>
          <button onClick={() => setPhase("rate")} disabled={wordCount < minWords} style={{ background:wordCount>=minWords?color:"#ccc", color:"#fff", border:"none", borderRadius:"12px", padding:"13px", fontWeight:800, width:"100%", cursor:wordCount>=minWords?"pointer":"default" }}>
            Done! Rate my writing 🌟
          </button>
        </>
      )}
      {phase === "rate" && (
        <div style={{ textAlign:"center" }}>
          <p style={{ fontWeight:700, color:"#2d1b69", marginBottom:"14px" }}>How do you feel about your writing?</p>
          <div style={{ display:"flex", gap:"10px", justifyContent:"center", marginBottom:"14px" }}>
            {[{e:"😅",l:"Needs work",v:1},{e:"🙂",l:"Pretty good",v:2},{e:"😄",l:"I'm proud!",v:3}].map(r => (
              <button key={r.v} onClick={() => { setRating(r.v); setTimeout(() => onComplete(r.v), 400); }}
                style={{ background:rating===r.v?color:"#f8f7ff", border:`2px solid ${rating===r.v?color:"#e0dcff"}`, borderRadius:"14px", padding:"14px 12px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:"6px", minWidth:"80px" }}>
                <span style={{ fontSize:"2rem" }}>{r.e}</span>
                <span style={{ fontSize:"0.75rem", fontWeight:700, color:rating===r.v?"#fff":"#888" }}>{r.l}</span>
              </button>
            ))}
          </div>
          <p style={{ color:"#888", fontSize:"0.8rem" }}>⭐ You'll earn stars based on your self-rating!</p>
        </div>
      )}
    </div>
  );
}

// ─── GAME RESULT SCREEN ───────────────────────────────────────────────────────
function GameResult({ score, total, color, message, onComplete }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div style={{ textAlign:"center" }}>
      <div style={{ fontSize:"3.5rem", marginBottom:"8px" }}>{pct >= 80 ? "🏆" : pct >= 60 ? "🌟" : "💪"}</div>
      <h3 style={{ color:"#2d1b69", fontWeight:900, fontSize:"1.4rem", margin:"0 0 6px" }}>{message}</h3>
      <p style={{ color:"#888", marginBottom:"12px" }}>You scored <strong style={{ color }}>{score}/{total}</strong></p>
      <div style={{ display:"flex", justifyContent:"center", gap:"4px", fontSize:"1.6rem", marginBottom:"16px" }}>
        {"⭐".repeat(Math.min(score, 10))}
      </div>
      <div style={{ background:"#f5f4ff", borderRadius:"14px", padding:"12px", marginBottom:"16px", color, fontWeight:700, fontSize:"1rem" }}>
        {score} ⭐ stars earned!
      </div>
      <button onClick={() => onComplete(score)} style={{ background:color, color:"#fff", border:"none", borderRadius:"14px", padding:"14px 28px", fontWeight:800, fontSize:"1rem", cursor:"pointer" }}>
        Back to Games 🎮
      </button>
    </div>
  );
}

// ─── GAME HUB SCREEN ──────────────────────────────────────────────────────────
const GAMES_META = [
  { id:"maths",    label:"Number Blitz",        emoji:"⚡", desc:"Timed arithmetic challenge",        color:"#6C63FF", type:"arcade" },
  { id:"english",  label:"Sentence Scramble",   emoji:"🔀", desc:"Arrange words into sentences",     color:"#FF6B6B", type:"puzzle" },
  { id:"science",  label:"Sort It!",            emoji:"🗂️",  desc:"Sort items into categories",       color:"#26C6DA", type:"puzzle" },
  { id:"history",  label:"Timeline Challenge",  emoji:"📅", desc:"Arrange events in order",          color:"#FFA726", type:"puzzle" },
  { id:"geography",label:"Where Is It?",        emoji:"🌍", desc:"Geography knowledge quiz",         color:"#66BB6A", type:"arcade" },
  { id:"religion", label:"True or False",       emoji:"⚡", desc:"Lightning round Islamic knowledge",color:"#9C27B0", type:"arcade" },
  { id:"spelling", label:"Spelling Bee",        emoji:"🐝", desc:"Spell words from memory",          color:"#E91E8C", type:"arcade" },
  { id:"writing",  label:"Story Starter",       emoji:"✍️",  desc:"Quick creative writing prompt",   color:"#795548", type:"creative" },
  { id:"thinking", label:"Odd One Out",         emoji:"🧠", desc:"Logic puzzles and patterns",       color:"#00897B", type:"puzzle" },
];

function GameHubScreen({ year, onPlayGame, onBack, gameStars }) {
  const total = Object.values(gameStars[year] || {}).reduce((a,b)=>a+b,0);
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)", padding:"20px 16px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}} @keyframes fadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ maxWidth:"640px", margin:"0 auto" }}>
        <button onClick={onBack} style={{ background:"none", border:"2px solid #6C63FF44", borderRadius:"10px", cursor:"pointer", color:"#6C63FF", fontWeight:700, marginBottom:"16px", padding:"6px 14px", fontSize:"0.9rem" }}>
          ← Back
        </button>
        <div style={{ textAlign:"center", marginBottom:"24px" }}>
          <div style={{ fontSize:"3rem", animation:"bounce 1.5s ease infinite" }}>🎮</div>
          <h2 style={{ fontSize:"1.8rem", fontWeight:900, color:"#fff", margin:"6px 0 0" }}>Game Hub</h2>
          <p style={{ color:"#9090cc", marginTop:"4px", fontSize:"0.9rem" }}>Year {year} · 9 Games · {total} ⭐ total earned</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))", gap:"14px" }}>
          {GAMES_META.map((g, i) => {
            const earned = gameStars[year]?.[g.id] || 0;
            const played = gameStars[year]?.[g.id] !== undefined;
            return (
              <button key={g.id} onClick={() => onPlayGame(g.id)}
                className="fadein"
                style={{
                  background:"#16213e", border:`2px solid ${g.color}44`,
                  borderRadius:"18px", padding:"18px 12px", cursor:"pointer",
                  display:"flex", flexDirection:"column", alignItems:"center", gap:"8px",
                  boxShadow:`0 4px 20px ${g.color}22`, transition:"transform 0.15s, box-shadow 0.15s",
                  animationDelay:`${i * 0.05}s`, animationFillMode:"both",
                }}
                onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.05)";e.currentTarget.style.boxShadow=`0 8px 28px ${g.color}44`;e.currentTarget.style.borderColor=g.color;}}
                onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow=`0 4px 20px ${g.color}22`;e.currentTarget.style.borderColor=g.color+"44";}}>
                <span style={{ fontSize:"2rem" }}>{g.emoji}</span>
                <span style={{ fontWeight:800, color:g.color, fontSize:"0.88rem", textAlign:"center", lineHeight:1.3 }}>{g.label}</span>
                <span style={{ fontSize:"0.72rem", color:"#6060aa", textAlign:"center" }}>{g.desc}</span>
                <span style={{ fontSize:"0.7rem", background:g.color+"22", color:g.color, borderRadius:"8px", padding:"3px 8px", fontWeight:700 }}>
                  {g.type === "arcade" ? "⚡ Arcade" : g.type === "puzzle" ? "🧩 Puzzle" : "✍️ Creative"}
                </span>
                {played && <span style={{ fontSize:"0.75rem", color:"#FFD600", fontWeight:700 }}>⭐ {earned} stars</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── SINGLE GAME SCREEN ───────────────────────────────────────────────────────
function GamePlayScreen({ year, gameId, onBack, onFinish }) {
  const game = GAMES_META.find(g => g.id === gameId);
  const [done, setDone] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleComplete = (score) => {
    setFinalScore(score);
    setDone(true);
    onFinish(gameId, score);
  };

  const renderGame = () => {
    const props = { year, color:game.color, onComplete:handleComplete };
    switch(gameId) {
      case "maths":    return <MathsBlitzGame {...props} />;
      case "english":  return <SentenceScrambleGame {...props} />;
      case "science":  return <ScienceSortGame {...props} />;
      case "history":  return <HistoryTimelineGame {...props} />;
      case "geography":return <GeographyQuizGame {...props} />;
      case "religion": return <ReligionTrueOrFalseGame {...props} />;
      case "spelling": return <SpellingBeeGame {...props} />;
      case "writing":  return <WritingGameComponent {...props} />;
      case "thinking": return <ThinkingGame {...props} />;
      default:         return <p>Game not found</p>;
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)", padding:"20px 16px", fontFamily:"'Segoe UI', system-ui, sans-serif" }}>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}} @keyframes fadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}} @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} @keyframes pop{0%{transform:scale(0.5);opacity:0}60%{transform:scale(1.2)}100%{transform:scale(1);opacity:1}} .fadein{animation:fadeIn 0.4s ease forwards}`}</style>
      <div style={{ maxWidth:"560px", margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"16px" }}>
          <button onClick={onBack} style={{ background:"none", border:"2px solid #6C63FF44", borderRadius:"10px", cursor:"pointer", color:"#6C63FF", fontWeight:700, padding:"6px 14px", fontSize:"0.9rem" }}>← Games</button>
          <div style={{ fontWeight:800, color:game.color, fontSize:"1rem" }}>{game.emoji} {game.label}</div>
          <div style={{ fontSize:"0.75rem", color:"#6060aa", background:"#ffffff11", borderRadius:"8px", padding:"4px 8px" }}>Year {year}</div>
        </div>
        <div style={{ background:"#0f1729", borderRadius:"22px", padding:"22px 18px", boxShadow:`0 4px 32px ${game.color}22` }}>
          {done ? (
            <GameResult score={finalScore} total={10} color={game.color}
              message={finalScore >= 8 ? "Outstanding! 🏆" : finalScore >= 5 ? "Well done! 🌟" : "Keep going! 💪"}
              onComplete={onBack} />
          ) : renderGame()}
        </div>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("home");   // home | subjects | quiz | gamehub | gameplay
  const [year, setYear] = useState(null);
  const [subject, setSubject] = useState(null);
  const [activeGame, setActiveGame] = useState(null);
  const [scores, setScores] = useState({ 1:{}, 4:{} });
  const [gameStars, setGameStars] = useState({ 1:{}, 4:{} });

  // ADDITIVE star accumulation — never replaces, always adds
  const handleFinish = (correct) => {
    setScores(prev => ({
      ...prev,
      [year]: { ...prev[year], [subject]: (prev[year]?.[subject] || 0) + correct }
    }));
    setScreen("subjects");
  };

  const handleGameFinish = (gameId, score) => {
    setGameStars(prev => ({
      ...prev,
      [year]: { ...prev[year], [gameId]: (prev[year]?.[gameId] || 0) + score }
    }));
  };

  if (screen === "home") return (
    <HomeScreen onSelect={y => { setYear(y); setScreen("subjects"); }} />
  );

  if (screen === "subjects") return (
    <SubjectScreen
      year={year}
      scores={scores}
      gameStars={gameStars}
      onSelect={s => { setSubject(s); setScreen("quiz"); }}
      onGames={() => setScreen("gamehub")}
      onBack={() => setScreen("home")}
    />
  );

  if (screen === "quiz") return (
    <QuizScreen
      year={year}
      subjectId={subject}
      onBack={() => setScreen("subjects")}
      onFinish={handleFinish}
    />
  );

  if (screen === "gamehub") return (
    <GameHubScreen
      year={year}
      gameStars={gameStars}
      onPlayGame={g => { setActiveGame(g); setScreen("gameplay"); }}
      onBack={() => setScreen("subjects")}
    />
  );

  if (screen === "gameplay") return (
    <GamePlayScreen
      year={year}
      gameId={activeGame}
      onBack={() => setScreen("gamehub")}
      onFinish={handleGameFinish}
    />
  );
}
