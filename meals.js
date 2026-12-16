/* =========================================================================
   Little Plates — meal suggestions library
   Edit here to add meals or change stage guidance. Loaded before index.html's main script.

   RECIPES fields
     id     unique, stable (renaming the id loses nothing; it is not stored in tries)
     name   shown to the parent
     slot   'first' (single first tastes, around 6 months only) | 'breakfast' | 'main' | 'pudding' | 'snack'
     from   earliest stage id the meal suits (6, 7, 10 or 12); it stays available at later stages
     to     optional last stage id (used so single first tastes drop out after 6 months)
     foods  ingredient names. Each MUST match a food in the index.html catalogue (CORE/EXTRA),
            so allergens and iron are worked out from the catalogue and logging the meal tracks every food.
     how    short preparation note (the app's own wording)
     src    key into SOURCES

   Allergens are never typed here: they come from the catalogue tags, so one change fixes every meal.
   ========================================================================= */

const SOURCES = {
  fsnt7:  { label:'First Steps Nutrition Trust, Eating well: the first year (7–9 months menus)',
            url:'https://www.firststepsnutrition.org/eating-well-infants-new-mums' },
  fsnt7v: { label:'Vegetarian version of a meal in First Steps Nutrition Trust, Eating well: the first year (7–9 months)',
            url:'https://www.firststepsnutrition.org/eating-well-infants-new-mums' },
  fsnt10: { label:'First Steps Nutrition Trust, Eating well: the first year (10–12 months menus)',
            url:'https://www.firststepsnutrition.org/eating-well-infants-new-mums' },
  nhs6:   { label:'NHS Start for Life: foods to try from around 6 months',
            url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby' },
  nhs12:  { label:'NHS Start for Life: healthy snacks from 12 months',
            url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby/over-12-months/' },
  app:    { label:'Little Plates combination of foods on the NHS around-6-months list',
            url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby' },
};

/* Stage guidance. Wording summarises NHS Start for Life; the portion line summarises First Steps Nutrition Trust. */
const STAGES = [
  { id:6,  label:'Around 6 months', short:'6 mo', mains:1, puddings:false, snacks:false,
    meals:'A small amount of solid food once a day, at a time that suits you both. Milk is still the main source of nutrition, so offer milk feeds after solids.',
    texture:'Smooth, mashed or soft finger foods. Move on to lumpier textures from around 6 to 7 months.',
    url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby' },
  { id:7,  label:'7 to 9 months', short:'7–9 mo', mains:3, puddings:false, snacks:false,
    meals:'Gradually move towards 3 meals a day: breakfast, lunch and tea. No snacks needed under 12 months; offer an extra milk feed if hungry. Formula-fed babies may need around 600ml a day, as a guide only.',
    texture:'Mashed or lumpy food, plus soft finger foods.',
    url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby/7-to-9-months/' },
  { id:10, label:'10 to 12 months', short:'10–12 mo', mains:3, puddings:true, snacks:false,
    meals:'3 meals a day. Lunch and tea can include a pudding, such as fruit or unsweetened yoghurt. Formula-fed babies may need around 400ml a day, as a guide only.',
    texture:'Mashed, lumpy and chopped food, with bigger soft chunks and more finger foods.',
    url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby/10-to-12-months/' },
  { id:12, label:'12 months and over', short:'12 mo+', mains:3, puddings:true, snacks:true,
    meals:'3 meals a day plus 2 healthy snacks. Whole or semi-skimmed pasteurised cows\' milk or water as the main drink.',
    texture:'Chopped and finger foods. Cook vegetables until soft where needed.',
    url:'https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby/over-12-months/' },
];
const PORTION_NOTE = 'There are no set portion sizes. Offer a small amount, give more if your baby finishes it, and let them eat to appetite. Intake varies from day to day.';
const PORTION_SRC  = { label:'First Steps Nutrition Trust', url:'https://www.firststepsnutrition.org/eating-well-infants-new-mums' };

/* Good vitamin C sources (First Steps Nutrition Trust table). Paired with iron-rich foods to help absorption. */
const VITAMIN_C = new Set(['Orange','Clementine','Kiwi','Broccoli','Pepper','Tomato','Spinach','Sweet potato','Strawberry','Raspberry',
  'Blueberry','Mango','Pineapple','Melon','Papaya','Kale','Cauliflower','Cabbage','Peas','Blackberry','Brussels sprouts','Watermelon']);

/* Safety notes for foods added to the catalogue for these meals (merged into TIPS). */
const MEAL_TIPS = {
  'Raisins':'Chop or soak to soften. Whole dried fruit is chewy and sticky.',
  'Sultanas':'Chop or soak to soften. Whole dried fruit is chewy and sticky.',
  'Soya milk (in cooking)':'Use unsweetened, calcium-fortified. Fine in cooking; not as a main drink before 12 months.',
  'Soya yoghurt':'Choose unsweetened, calcium-fortified.',
  'Wheat biscuit cereal':'Choose a low-sugar, low-salt cereal and soften it with milk.',
  'Shredded wheat':'Soften well with milk so there are no hard strands.',
  'Gram flour':'Chickpea flour. Cook through.',
  'Soya mince':'Use plain soya mince with no added salt or stock.',
  'Coconut milk (in cooking)':'Use unsweetened. Not as a drink.',
  'Rhubarb':'Only the cooked stalks. Never the leaves.',
  'Okra':'Cook until soft.',
};

const RECIPES = [
  /* ---- First tastes: around 6 months only. Single foods from the NHS list, vegetables first. ---- */
  { id:'f-broccoli',    name:'Soft broccoli florets',        slot:'first', from:6, to:6, foods:['Broccoli'],       src:'nhs6', how:'Steam until very soft. Blend, mash, or offer a whole floret with the stalk as a handle.' },
  { id:'f-cauliflower', name:'Cauliflower mash',             slot:'first', from:6, to:6, foods:['Cauliflower'],    src:'nhs6', how:'Steam until soft, then blend or mash with a little of your baby\'s usual milk.' },
  { id:'f-spinach',     name:'Spinach and potato mash',      slot:'first', from:6, to:6, foods:['Spinach','Potato'], src:'nhs6', how:'Boil potato until soft, wilt spinach in for the last minute, then mash or blend. No salt.' },
  { id:'f-courgette',   name:'Courgette fingers',            slot:'first', from:6, to:6, foods:['Courgette'],      src:'nhs6', how:'Steam finger-length pieces until soft enough to squash between finger and thumb, or mash.' },
  { id:'f-carrot',      name:'Soft carrot sticks',           slot:'first', from:6, to:6, foods:['Carrot'],         src:'nhs6', how:'Steam until very soft. Offer as sticks or mash.' },
  { id:'f-parsnip',     name:'Parsnip mash',                 slot:'first', from:6, to:6, foods:['Parsnip'],        src:'nhs6', how:'Boil or steam until soft, then mash or blend.' },
  { id:'f-greenbean',   name:'Soft green beans',             slot:'first', from:6, to:6, foods:['Green bean'],     src:'nhs6', how:'Steam whole until soft, or blend.' },
  { id:'f-squash',      name:'Butternut squash wedges',      slot:'first', from:6, to:6, foods:['Butternut squash'], src:'nhs6', how:'Roast or steam until soft. Offer as wedges or mash.' },
  { id:'f-sweetpotato', name:'Sweet potato wedges',          slot:'first', from:6, to:6, foods:['Sweet potato'],   src:'nhs6', how:'Bake or steam until soft. Offer as wedges or mash.' },
  { id:'f-peas',        name:'Squashed peas',                slot:'first', from:6, to:6, foods:['Peas'],           src:'nhs6', how:'Cook, then squash or blend.' },
  { id:'f-avocado',     name:'Mashed avocado',               slot:'first', from:6, to:6, foods:['Avocado'],        src:'nhs6', how:'Mash ripe avocado, or offer soft slices.' },
  { id:'f-banana',      name:'Banana',                       slot:'first', from:6, to:6, foods:['Banana'],         src:'nhs6', how:'Mash, or offer a thick finger-length piece.' },
  { id:'f-pear',        name:'Stewed pear',                  slot:'first', from:6, to:6, foods:['Pear'],           src:'nhs6', how:'Stew or steam until soft. Mash or offer soft slices.' },
  { id:'f-apple',       name:'Stewed apple',                 slot:'first', from:6, to:6, foods:['Apple'],          src:'nhs6', how:'Peel, stew until soft, then mash or blend. Raw apple is a choking risk.' },
  { id:'f-mango',       name:'Mango',                        slot:'first', from:6, to:6, foods:['Mango'],          src:'nhs6', how:'Mash ripe mango, or offer soft strips.' },

  /* ---- Simple combinations from around 6 months. The single-allergen ones are used to introduce allergens. ---- */
  { id:'s-porridge-pear',   name:'Porridge with stewed pear',          slot:'breakfast', from:6, foods:['Oats','Pear'],                src:'app', how:'Cook oats in water or your baby\'s usual milk. Stir in mashed stewed pear.' },
  { id:'s-porridge-banana', name:'Porridge with mashed banana',        slot:'breakfast', from:6, foods:['Oats','Banana'],              src:'app', how:'Cook oats in water or your baby\'s usual milk. Stir in mashed banana.' },
  { id:'s-yog-banana',      name:'Plain yoghurt with mashed banana',   slot:'breakfast', from:6, foods:['Yoghurt','Banana'],           src:'app', how:'Full-fat, unsweetened yoghurt with mashed banana stirred through.' },
  { id:'s-egg-pear',        name:'Egg fingers with soft pear',         slot:'breakfast', from:6, foods:['Egg','Pear'],                 src:'app', how:'Hard-boil an egg and cut into fingers, or mash. Serve with soft pear.' },
  { id:'s-almond-pear',     name:'Stewed pear with ground almonds',    slot:'breakfast', from:6, foods:['Pear','Ground almonds'],      src:'app', how:'Stir a little finely ground almond into mashed stewed pear.' },
  { id:'s-lentil-carrot',   name:'Red lentil and carrot mash',         slot:'main',      from:6, foods:['Red lentils','Carrot'],       src:'app', how:'Simmer red lentils with diced carrot in unsalted water until soft. Mash or blend.' },
  { id:'s-potato-broccoli', name:'Mashed potato with broccoli',        slot:'main',      from:6, foods:['Potato','Broccoli'],          src:'app', how:'Boil potato and broccoli until soft, then mash together.' },
  { id:'s-kale-potato',     name:'Kale and potato mash',               slot:'main',      from:6, foods:['Kale','Potato'],              src:'app', how:'Boil potato; add finely chopped kale for the last few minutes. Mash or blend smooth.' },
  { id:'s-chickpea-courg',  name:'Chickpea and courgette mash',        slot:'main',      from:6, foods:['Chickpeas','Courgette'],      src:'app', how:'Use no-salt tinned chickpeas. Blend with soft steamed courgette.' },
  { id:'s-quinoa-avocado',  name:'Quinoa with mashed avocado',         slot:'main',      from:6, foods:['Quinoa','Avocado'],           src:'app', how:'Cook quinoa until very soft and stir into mashed avocado.' },
  { id:'s-tofu-sweetpot',   name:'Mashed tofu with sweet potato',      slot:'main',      from:6, foods:['Tofu','Sweet potato'],        src:'app', how:'Mash soft tofu into baked or steamed sweet potato.' },
  { id:'s-pasta-squash',    name:'Soft pasta with squash sauce',       slot:'main',      from:6, foods:['Pasta','Butternut squash'],   src:'app', how:'Cook pasta until soft. Blend roasted squash with a little cooking water as a sauce.' },
  { id:'s-pb-sweetpot',     name:'Sweet potato with smooth peanut butter', slot:'main',  from:6, foods:['Sweet potato','Peanut butter'], src:'app', how:'Stir a small amount of smooth, no-added-salt peanut butter into mashed sweet potato.' },
  { id:'s-tahini-squash',   name:'Squash mash with tahini',            slot:'main',      from:6, foods:['Butternut squash','Tahini'],  src:'app', how:'Stir a little tahini into mashed roasted squash.' },
  { id:'s-celeriac-potato', name:'Celeriac and potato mash',           slot:'main',      from:6, foods:['Celeriac','Potato'],          src:'app', how:'Boil celeriac and potato until soft, then mash.' },

  /* ---- 7 to 9 months: First Steps Nutrition Trust menus (vegetarian meals only) ---- */
  { id:'p-apple-porridge',  name:'Apple porridge with soya milk',      slot:'breakfast', from:7, foods:['Oats','Apple','Soya milk (in cooking)'], src:'fsnt7', how:'Cook oats in unsweetened soya milk with grated apple until soft.' },
  { id:'p-egg-beans',       name:'Creamy egg purée with white beans',  slot:'breakfast', from:7, foods:['Egg','Cannellini beans'],    src:'fsnt7', how:'Mash hard-boiled egg with no-salt cannellini beans and a little milk.' },
  { id:'p-greek-berries',   name:'Greek yoghurt with mixed berries',   slot:'breakfast', from:7, foods:['Greek yoghurt','Blueberry','Raspberry','Strawberry'], src:'fsnt7', how:'Plain full-fat Greek yoghurt with berries mashed or squashed flat.' },
  { id:'p-rice-banana',     name:'Ground rice with banana',            slot:'breakfast', from:7, foods:['Rice','Banana'],             src:'fsnt7', how:'Cook ground rice in your baby\'s usual milk and stir in mashed banana.' },
  { id:'p-pear-prune',      name:'Pear and prune compôte with soya yoghurt', slot:'breakfast', from:7, foods:['Pear','Prune','Soya yoghurt'], src:'fsnt7', how:'Stew pear with chopped prunes until soft; mash and serve with unsweetened soya yoghurt.' },
  { id:'p-porridge-mango',  name:'Porridge with mango',                slot:'breakfast', from:7, foods:['Oats','Mango'],              src:'fsnt7', how:'Cook oats in milk or water and top with mashed mango.' },
  { id:'p-egg-raspberry',   name:'Scrambled egg with mashed raspberries', slot:'breakfast', from:7, foods:['Egg','Raspberry'],        src:'fsnt7', how:'Scramble egg until set, with no salt. Serve with mashed raspberries.' },
  { id:'p-wheatbisk',       name:'Wheat biscuit cereal with soya milk and sultanas', slot:'breakfast', from:7, foods:['Wheat biscuit cereal','Soya milk (in cooking)','Sultanas'], src:'fsnt7', how:'Soften the cereal with warm soya milk. Chop the sultanas.' },
  { id:'p-yog-mandarin',    name:'Yoghurt with mandarins',             slot:'breakfast', from:7, foods:['Yoghurt','Clementine'],      src:'fsnt7', how:'Plain full-fat yoghurt with segments chopped small, pith and pips removed.' },
  { id:'p-avo-pea-potato',  name:'Avocado and peas with mashed potato', slot:'main',     from:7, foods:['Avocado','Peas','Potato'],   src:'fsnt7', how:'Mash potato with squashed peas and ripe avocado.' },
  { id:'p-chickpea-dahl',   name:'Chickpea and spinach dahl',          slot:'main',      from:7, foods:['Chickpeas','Spinach','Onion','Turmeric'], src:'fsnt7', how:'Soften onion, add no-salt chickpeas, turmeric and water; simmer, stir in spinach and mash roughly.' },
  { id:'p-cheesy-broccoli', name:'Cheesy broccoli and potato',         slot:'main',      from:7, foods:['Cheese','Broccoli','Potato'], src:'fsnt7', how:'Mash boiled potato and broccoli with grated pasteurised cheese.' },
  { id:'p-kidney-stew',     name:'Kidney bean, apple and root vegetable stew', slot:'main', from:7, foods:['Kidney beans','Apple','Carrot','Parsnip','Swede'], src:'fsnt7', how:'Simmer diced roots and apple with tinned kidney beans in unsalted water until soft; mash roughly.' },
  { id:'p-pink-risotto',    name:'Pink risotto',                       slot:'main',      from:7, foods:['Rice','Beetroot','Onion'],   src:'fsnt7', how:'Cook rice slowly with softened onion, grated beetroot and unsalted water until creamy.' },
  { id:'p-potato-mint',     name:'Potato, mint and soya yoghurt mash with butternut squash', slot:'main', from:7, foods:['Potato','Mint','Soya yoghurt','Butternut squash'], src:'fsnt7', how:'Mash potato and squash with unsweetened soya yoghurt and a little chopped mint.' },
  { id:'p-rice-lentil-cauli', name:'Rice with red lentils and cauliflower', slot:'main', from:7, foods:['Rice','Red lentils','Cauliflower'], src:'fsnt7', how:'Cook rice and red lentils together until soft; stir in mashed cauliflower.' },
  { id:'p-egg-spinach',     name:'Scrambled egg with creamed spinach', slot:'main',      from:7, foods:['Egg','Spinach','Milk (in cooking)'], src:'fsnt7', how:'Wilt spinach in a little milk and chop finely. Serve with well-set scrambled egg.' },
  { id:'p-lentil-bolognese', name:'Lentil spaghetti bolognese',        slot:'main',      from:7, foods:['Pasta','Green lentils','Tomato','Onion','Carrot'], src:'fsnt7v', how:'Simmer lentils with onion, carrot and tinned tomatoes, no stock. Serve with soft, chopped spaghetti.' },

  /* ---- 10 to 12 months: First Steps Nutrition Trust menus (vegetarian meals only) ---- */
  { id:'t-eggy-bread',      name:'Eggy bread fingers with strawberries', slot:'breakfast', from:10, foods:['Bread','Egg','Milk (in cooking)','Strawberry'], src:'fsnt10', how:'Dip bread in beaten egg and milk, cook through and cut into fingers. Serve with chopped strawberries.' },
  { id:'t-gram-omelette',   name:'Gram flour omelette with baked beans and mushrooms', slot:'breakfast', from:10, foods:['Gram flour','Haricot beans','Mushroom'], src:'fsnt10', how:'Whisk gram flour with water, cook as a thin omelette and cut into strips. Use reduced-salt baked beans.' },
  { id:'t-oats-strawberry', name:'Oat cereal with milk, strawberries and kiwi', slot:'breakfast', from:10, foods:['Oats','Milk (in cooking)','Strawberry','Kiwi'], src:'fsnt10', how:'Oat cereal with milk; chopped strawberries, and kiwi as a finger food.' },
  { id:'t-porridge-fig',    name:'Soya milk porridge with apple and fig compôte', slot:'breakfast', from:10, foods:['Oats','Soya milk (in cooking)','Apple','Fig'], src:'fsnt10', how:'Cook oats in soya milk; stew apple and chopped fig until soft and stir through. Apple fingers on the side, softened.' },
  { id:'t-porridge-dates',  name:'Porridge with yoghurt and dates',    slot:'breakfast', from:10, foods:['Oats','Yoghurt','Date'],    src:'fsnt10', how:'Top porridge with plain yoghurt and finely chopped, stoned dates.' },
  { id:'t-egg-tomato',      name:'Scrambled egg with tomatoes and toast', slot:'breakfast', from:10, foods:['Egg','Tomato','Bread','Butter'], src:'fsnt10', how:'Scramble egg with chopped tinned tomatoes until set. Toast slices with butter.' },
  { id:'t-shredded',        name:'Shredded wheat with soya milk, raisins and banana', slot:'breakfast', from:10, foods:['Shredded wheat','Soya milk (in cooking)','Raisins','Banana'], src:'fsnt10', how:'Soften shredded wheat in soya milk; chopped raisins on top, sliced banana on the side.' },
  { id:'t-wheatbisk-mandarin', name:'Wheat biscuits with milk and mandarins', slot:'breakfast', from:10, foods:['Wheat biscuit cereal','Milk (in cooking)','Clementine'], src:'fsnt10', how:'Soften the cereal in full-fat milk; serve with chopped mandarin segments.' },
  { id:'t-squash-coconut',  name:'Butternut squash and coconut stew with potato', slot:'main', from:10, foods:['Butternut squash','Coconut milk (in cooking)','Onion','Potato'], src:'fsnt10', how:'Simmer squash and onion in unsweetened coconut milk until soft. Serve with boiled potato.' },
  { id:'t-egg-fried-rice',  name:'Egg-fried rice with broccoli',       slot:'main',      from:10, foods:['Rice','Egg','Peas','Broccoli'], src:'fsnt10', how:'Stir-fry cooked rice with peas and beaten egg until set. No soy sauce (salty). Broccoli florets on the side.' },
  { id:'t-lentil-soup',     name:'Lentil and carrot soup with pitta',  slot:'main',      from:10, foods:['Red lentils','Carrot','Onion','Bread'], src:'fsnt10', how:'Simmer lentils, carrot and onion in unsalted water; blend thick. Pitta fingers for dipping.' },
  { id:'t-soya-pasta',      name:'Pasta with savoury soya mince',      slot:'main',      from:10, foods:['Pasta','Soya mince','Tomato','Onion','Green bean'], src:'fsnt10', how:'Cook soya mince with onion and tinned tomatoes, no stock. Serve with pasta and soft green beans.' },
  { id:'t-pb-sandwich',     name:'Peanut butter and banana sandwiches', slot:'main',     from:10, foods:['Bread','Peanut butter','Banana','Carrot'], src:'fsnt10', how:'Thinly spread smooth peanut butter, add mashed banana, cut into fingers. Steamed carrot sticks on the side.' },
  { id:'t-potato-pea-tofu', name:'Potato, pea and cauliflower mash with tofu', slot:'main', from:10, foods:['Potato','Peas','Cauliflower','Tofu'], src:'fsnt10', how:'Mash the vegetables together. Pan-fry firm tofu cubes in a little oil until golden.' },
  { id:'t-tofu-pepper-rice', name:'Tofu, red pepper and rice with sweetcorn', slot:'main', from:10, foods:['Tofu','Pepper','Rice','Sweetcorn'], src:'fsnt10', how:'Stir-fry tofu and soft pepper strips; serve with rice. Squash sweetcorn lightly.' },
  { id:'t-biryani',         name:'Vegetable biryani with okra',        slot:'main',      from:10, foods:['Rice','Peas','Carrot','Cauliflower','Onion','Cumin','Okra'], src:'fsnt10', how:'Cook rice with softened onion, mild cumin and diced vegetables, no salt. Soft okra on the side.' },
  { id:'d-apricot-custard', name:'Apricot egg custard with melon',     slot:'pudding',   from:10, foods:['Egg','Milk (in cooking)','Apricot','Melon'], src:'fsnt10', how:'Bake egg and milk custard over chopped apricot, with no added sugar. Melon fingers alongside.' },
  { id:'d-baked-apple',     name:'Baked apple with Greek yoghurt',     slot:'pudding',   from:10, foods:['Apple','Greek yoghurt','Strawberry'], src:'fsnt10', how:'Bake apple until very soft. Serve with plain Greek yoghurt and chopped strawberries.' },
  { id:'d-cottage-fruit',   name:'Cottage cheese and fruit platter',   slot:'pudding',   from:10, foods:['Cottage cheese','Peach','Pear','Melon'], src:'fsnt10', how:'Cottage cheese with soft fruit fingers.' },
  { id:'d-rice-rhubarb',    name:'Ground rice pudding with rhubarb and plum', slot:'pudding', from:10, foods:['Rice','Milk (in cooking)','Rhubarb','Plum'], src:'fsnt10', how:'Cook ground rice in milk. Stew rhubarb stalks and plum until soft and stir through, with no sugar.' },
  { id:'d-mango-fool',      name:'Mango fool with watermelon',         slot:'pudding',   from:10, foods:['Mango','Yoghurt','Watermelon'], src:'fsnt10', how:'Fold mashed mango into plain yoghurt. Seedless watermelon sticks alongside.' },
  { id:'d-semolina-prune',  name:'Soya milk semolina with prune purée', slot:'pudding',  from:10, foods:['Semolina','Soya milk (in cooking)','Prune','Pineapple'], src:'fsnt10', how:'Cook semolina in soya milk; swirl in blended stewed prunes. Soft pineapple pieces on the side.' },
  { id:'d-yog-dates',       name:'Yoghurt with dates and pear',        slot:'pudding',   from:10, foods:['Yoghurt','Date','Pear'],    src:'fsnt10', how:'Plain yoghurt with finely chopped stoned dates. Soft pear slices alongside.' },

  /* ---- 12 months and over: NHS snack examples ---- */
  { id:'n-fruit',     name:'Fruit pieces',           slot:'snack', from:12, foods:['Banana','Melon'],              src:'nhs12', how:'Soft fruit cut into finger-sized pieces.' },
  { id:'n-veg-sticks',name:'Soft vegetable sticks',  slot:'snack', from:12, foods:['Carrot','Cucumber','Pepper'],   src:'nhs12', how:'Cucumber and pepper sticks; steam carrot until soft.' },
  { id:'n-toast',     name:'Toast fingers with butter', slot:'snack', from:12, foods:['Bread','Butter'],            src:'nhs12', how:'Toast cut into fingers, thinly buttered.' },
  { id:'n-yoghurt',   name:'Plain yoghurt',          slot:'snack', from:12, foods:['Yoghurt'],                     src:'nhs12', how:'Full-fat, unsweetened. Add mashed fruit if you like.' },
  { id:'n-pitta-hummus', name:'Pitta fingers with hummus', slot:'snack', from:12, foods:['Bread','Hummus'],         src:'app', how:'Pitta cut into fingers with low-salt hummus to dip.' },
];
