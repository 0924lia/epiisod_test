import type { ArticleSection } from './posts';

const s = (title: string, ...paragraphs: string[]): ArticleSection => ({ title, paragraphs });

/** Each post's article, by its title: five sections of two paragraphs. (The study-spot guide lives with its post.) */
export const ARTICLES: Record<string, ArticleSection[]> = {
  'What to pack for your first semester': [
    s(
      'Start with what’s already there',
      'Your room comes furnished, with a bed, desk, storage and a kitchen you share or have to yourself. Before you start packing, check the list of what’s included in your room type, so the space in your suitcase goes on the things that make it feel like yours rather than things you’ll find waiting for you.',
      'If you’re not sure about something – a kettle, a lamp, a mirror – ask the team before you arrive. It’s much easier than carrying it across the world and finding there’s already one on the shelf.',
    ),
    s(
      'The essentials list',
      'Bedding and towels, a few warm layers for cooler evenings, adaptors for your devices, any medication with a copy of the prescription, and copies of your passport, visa and enrolment letter. Add a small first-aid kit and a reusable water bottle and you’ve covered the basics.',
      'Keep your documents in your hand luggage, along with a change of clothes. Almost everything else can be replaced in a day; those can take weeks to sort out from a new city.',
    ),
    s(
      'Buy it when you land',
      'Cleaning supplies, a laundry basket, kitchen basics and toiletries are easy to pick up in your first week, and usually cheaper than the space they’d take in your bag. Leaving them out frees up weight for the things you can’t replace.',
      'A first shopping trip is also one of the best ways to learn your new neighbourhood. Go with someone from your floor and you’ll have found the supermarket, the pharmacy and a good coffee by lunchtime.',
    ),
    s(
      'A little piece of home',
      'Photos, a favourite mug, a blanket from your bed at home, a small plant you can replace locally. They take up almost no room and make a big difference on the first few nights, when everything else is new.',
      'Residents often say it’s the small, familiar things that help a room feel like theirs. Pick two or three that mean something and let the rest come together over the semester.',
    ),
    s(
      'Packing day tips',
      'Weigh your bags the night before, wear your bulkiest shoes and jacket on the plane, and label everything clearly. Roll your clothes rather than folding them, and use the gaps inside shoes for socks and chargers.',
      'Then leave a little space. Between gifts, souvenirs and everything you pick up along the way, you’ll be bringing more home than you took.',
    ),
  ],

  'Weekend walks within an hour of home': [
    s(
      'Why a weekend walk',
      'A few hours outside is one of the cheapest and quickest ways to reset after a long week of classes. Fresh air, a bit of movement and a view that isn’t your laptop screen do wonders for your focus on Monday morning.',
      'Sydney makes it easy. Coast, bushland and harbour are all within reach by train or bus, so you don’t need a car or any special gear – just a free morning and comfortable shoes.',
    ),
    s(
      'Coastal paths',
      'Cliff-top walks link beach to beach along much of the coast, with places to swim, eat and stop for the view along the way. Most are well signposted and easy to join or leave at any point, so you can make them as short or as long as you like.',
      'Start early in summer to beat the heat and the crowds, and bring your swimmers. There’s nothing better than finishing a walk with a dip in an ocean pool.',
    ),
    s(
      'Bushland loops',
      'Shaded tracks, creeks, waterfalls and lookouts are often only a short walk from a train station. They’re cooler than the coast on hot days, quieter on weekends and a good chance to spot some local wildlife.',
      'Pick a loop so you finish where you started, and check online that the track is open before you go. Some close after heavy rain or during fire season.',
    ),
    s(
      'What to bring',
      'Water, sunscreen, a hat, a charged phone and a snack cover almost every walk. Good shoes matter more than fancy gear, and a light jacket is worth carrying even on a warm day, as the weather can turn quickly by the water.',
      'If you head out alone, tell someone where you’re going and when you expect to be back. Download a map too, as signal can drop in the valleys.',
    ),
    s(
      'Make it a group thing',
      'Keep an eye on the building’s events calendar for organised walks, or post in your floor’s group chat and see who’s keen. A weekend walk is one of the easiest invitations to say yes to.',
      'Plenty of friendships in the building started on a trail. There’s something about a long walk and a shared view that makes conversation easy.',
    ),
  ],

  'Staying in touch when they move away': [
    s(
      'The first few weeks',
      'Expect the first weeks to be busy and a little bumpy. Your student is settling into a new room, meeting new people and finding a routine in a new city, all at the same time. A shorter call than you’d like is usually a good sign that they’re out living it.',
      'Try not to read too much into one quiet day or one tired message. Settling in has its ups and downs, and most students find their feet within a month.',
    ),
    s(
      'Find a rhythm that works',
      'Agree on a regular time to talk, with the time difference in mind. For most families, a weekly video call and a few messages in between works better than daily check-ins, which can start to feel like homework for a busy student.',
      'Let the rhythm change through the semester. Exam weeks might mean shorter calls; holidays might mean longer ones. What matters is that you both know when you’ll next catch up.',
    ),
    s(
      'Care packages and little surprises',
      'Snacks from home, a handwritten note, a photo for their wall or something small for their room. Care packages don’t need to be big to mean a lot, and they’re especially welcome around exams and birthdays.',
      'If shipping is expensive, a local food delivery or a voucher for a café near the building can have the same effect. It’s the thought that arrives with it.',
    ),
    s(
      'Knowing when to step back',
      'It’s natural to want to help, but letting them solve small problems on their own builds confidence quickly. A question about laundry or a bus route is a chance for them to figure it out – and to tell you proudly that they did.',
      'For bigger things, the community team at EPIISOD is on site to help and can point your student to the right support, so they’re never handling it alone.',
    ),
    s(
      'When to worry',
      'Changes in mood, sleep or contact that last more than a couple of weeks are worth a gentle, open conversation. Ask how they’re really doing, and listen more than you advise.',
      'University wellbeing services and our community team are there for students who need more support. Encourage them to reach out early – it’s always easier to help sooner rather than later.',
    ),
  ],

  'A parent’s guide to the first week': [
    s(
      'Move-in day',
      'Arrival is straightforward. Your student checks in at reception, collects their key card and gets a quick tour of the building and their room. Bring photo ID and the booking confirmation, and allow an hour or two to unpack and get settled.',
      'If you’re coming along, it’s a good chance to see the space, meet the team and help with the first shop. Then leave time for them to explore the building on their own.',
    ),
    s(
      'Meet the community team',
      'The community team runs the welcome events, answers questions and helps with everything from a broken lamp to a homesick evening. They’re the people your student will see most in the building, and they know it inside out.',
      'Encourage your student to introduce themselves in the first few days. A familiar face at reception makes the building feel like home much sooner.',
    ),
    s(
      'Getting set up',
      'A local SIM card, a bank account, a transport card and a first grocery shop are the usual first-week jobs. None of them are hard, but they’re easier with a list and a free afternoon.',
      'It helps to go through the list together before the trip, so your student knows what documents to bring and where to start. Most of it can be done within a short walk of the building.',
    ),
    s(
      'Who to call if something’s wrong',
      'Reception and the community team are the first stop for anything to do with the building, from a maintenance issue to a question about a neighbour. They’ll either fix it or know who can.',
      'After hours, there’s an on-call number for anything urgent. Save it in your phone as well as your student’s, so you always know who to contact if you can’t reach them.',
    ),
    s(
      'Saying goodbye',
      'Keep it short and warm. Long goodbyes tend to be harder on everyone, and your student will have a welcome event or a floor dinner to get to soon after.',
      'Most students settle quickly once the first week’s events begin. You’ll hear all about it on the next call – and probably more than you expected.',
    ),
  ],

  'Making friends in a new city': [
    s(
      'Say yes early',
      'The first few weeks are when almost everyone is looking for friends. Say yes to the welcome events, the floor dinners and the invitations that feel a little outside your comfort zone – everyone else is feeling the same way.',
      'You won’t click with everyone you meet, and that’s fine. The point is to meet enough people to find the few who feel like your people.',
    ),
    s(
      'The shared kitchen is your friend',
      'Cook at busy times, offer to share what you’ve made, and ask what someone else is cooking. The kitchen is the one place in the building where people linger, and a conversation starts easily over a pot of pasta.',
      'Some of the closest friendships in the building started with a borrowed pan or a question about a recipe. Leave your door open while you cook and see who drops by.',
    ),
    s(
      'Join one thing',
      'A club, a sports team, a volunteering group or a weekly class – pick one and go regularly. It doesn’t matter what it is, as long as you’ll see the same faces every week.',
      'Repeated, easy contact is how acquaintances become friends. After a few weeks of the same Tuesday session, you’ll have people to grab dinner with afterwards.',
    ),
    s(
      'Be the one who invites',
      'Most people are quietly waiting for someone else to suggest a plan. A movie night in the lounge, a walk to the markets or a trip to the beach is all it takes.',
      'Post it in your floor’s group chat and keep it low-key. Even if only two people come, that’s two people you know a little better than you did yesterday.',
    ),
    s(
      'Give it time',
      'Close friendships take a while to form, and that’s completely normal. The friends you have in week three may not be the ones you have in week twelve, and that’s part of the experience.',
      'Keep showing up, keep saying yes, and by the end of the semester you’ll have people in the building who feel like home.',
    ),
  ],

  'Picnic spots our residents love': [
    s(
      'Why picnics',
      'Cheap, easy and great for groups, a picnic turns a sunny afternoon into an event. There are no bookings, no dress code and no bill to split at the end – just a blanket, some food and good company.',
      'They’re also one of the easiest things to organise for a group that doesn’t know each other well yet. Everyone brings something, and the conversation takes care of itself.',
    ),
    s(
      'Parks close to home',
      'There’s green space within a short walk of the building, with shade, open grass and room for a game. It’s perfect for a quick lunch between classes or a slow Sunday afternoon with a book.',
      'Go on a weekday and you’ll often have a whole patch of lawn to yourself. Weekends are busier, but the atmosphere is part of the fun.',
    ),
    s(
      'Worth the trip',
      'For something special, head to a harbour-side lawn or one of the city’s botanic gardens. The views are worth the train ride, and there’s plenty to explore before or after you eat.',
      'Go late in the afternoon and stay for the sunset. Pack an extra layer – it cools down quickly once the sun goes down near the water.',
    ),
    s(
      'The picnic kit',
      'A blanket, a bag for rubbish, a frisbee or a small speaker, and food that travels well: wraps, fruit, dips, crackers and something sweet. A cooler bag keeps drinks cold on hot days.',
      'Ask everyone to bring one thing and you’ll end up with a feast for very little. It’s also a nice way to try food from your friends’ home countries.',
    ),
    s(
      'Leave it as you found it',
      'Take all your rubbish with you, keep the music low enough for the families nearby and check the park’s rules before bringing a portable barbecue. Good picnic manners keep these spaces open for everyone.',
      'Then start planning the next one. Residents often make it a monthly tradition, trying a new spot each time.',
    ),
  ],

  'How to beat the mid-semester slump': [
    s(
      'It happens to everyone',
      'Around week six, the deadlines start to pile up, the novelty of the semester has worn off and the motivation quietly drains away. It’s one of the most common parts of student life, and almost everyone feels it at some point.',
      'Knowing it’s normal helps. The slump passes, and a few small changes can make it shorter and a lot easier to get through.',
    ),
    s(
      'Sleep first',
      'A regular bedtime does more for your marks than an all-nighter ever will. Aim for the same sleep and wake times every day, even on weekends, and keep your phone out of bed.',
      'If you’re struggling to switch off, try ending your study an hour before bed and doing something calm instead. Your brain needs a gap between the essay and sleep.',
    ),
    s(
      'Break it down',
      'Big assignments feel impossible; small tasks don’t. Write down the next three steps for each piece of work – find five sources, write the introduction, draft one section – and do the first one today.',
      'Ticking things off builds momentum. Once you’ve started, it’s much easier to keep going than it was to begin.',
    ),
    s(
      'Move and get outside',
      'A walk, a gym session, a swim or a yoga class clears your head faster than another coffee. Even twenty minutes outside in daylight can lift your mood and your focus for the rest of the day.',
      'Put it in your calendar like a class, so it doesn’t get pushed aside when things get busy. That’s exactly when you need it most.',
    ),
    s(
      'Ask for help',
      'Tutors, study groups, your university’s learning and wellbeing services and our community team are all there for exactly this. An extension, a study plan or just a conversation can change how the rest of the semester feels.',
      'Asking early is a skill, not a weakness. The students who do best are often the ones who reach out before things get on top of them.',
    ),
  ],

  'Is it safe to explore on my own?': [
    s(
      'Sydney is a safe city – with common sense',
      'Most students explore the city on their own without any trouble at all. Like any big city, a little awareness and planning go a long way, and they give everyone at home peace of mind too.',
      'The tips below are simple habits rather than rules. Once they’re second nature, you can focus on enjoying everything the city has to offer.',
    ),
    s(
      'Plan your route home',
      'Know how you’ll get back before you head out, especially at night. Check when the last train or bus runs, and keep enough battery on your phone for the journey home.',
      'Stick to well-lit, busy routes after dark, and sit near the driver or in a busy carriage. If plans change, a rideshare is always a good backup.',
    ),
    s(
      'Share your location',
      'Let a friend know where you’re going and roughly when you’ll be back. Sharing your location with a trusted person for the evening is a simple habit that takes seconds to set up.',
      'It’s not about worrying – it just means someone can help quickly if your phone dies or plans change. Many residents do this for each other on nights out.',
    ),
    s(
      'Apps that help',
      'A transport app for real-time timetables, a rideshare app for late nights and the emergency number saved in your phone will cover most situations. Many universities also have a free safety app worth downloading.',
      'Take a few minutes in your first week to set them up. You’ll be glad they’re there the first time a train is cancelled late at night.',
    ),
    s(
      'At home',
      'The building has secure access and staff on hand, so home is always a safe place to come back to. Get to know the team and your neighbours – a familiar face is a good thing to have nearby.',
      'If anything ever feels wrong, inside the building or out, talk to the community team. That’s exactly what they’re there for.',
    ),
  ],

  'Graduation season: what comes next': [
    s(
      'You made it',
      'Finishing a degree is a big deal. Years of lectures, late nights and deadlines are behind you, and whatever comes next, that’s worth celebrating properly.',
      'Take a moment before the planning starts. Have dinner with your friends, call home and enjoy the feeling of being done.',
    ),
    s(
      'Before the ceremony',
      'Check your graduation date as soon as it’s released, order your gown and book tickets for anyone coming to watch. Family travelling from overseas will need time to arrange flights and leave from work.',
      'It’s also worth booking a photographer or a restaurant early – graduation weeks are busy across the whole city.',
    ),
    s(
      'Staying on or moving out',
      'If you’re staying in the city for work or further study, talk to the team about extending your stay. It’s often much easier than finding somewhere new while you start a job.',
      'If you’re moving out, check your end date, plan how you’ll ship or sell your things, and book your check-out inspection. A little planning makes the last week far less stressful.',
    ),
    s(
      'Make the most of the last months',
      'Visit the places that have been on your list since first year, take the photos and spend time with the people who made your time here. These are the weeks you’ll remember most.',
      'Write down your favourite spots and moments. It’s a lovely thing to look back on – and to share with the next student who moves into your room.',
    ),
    s(
      'Keep in touch',
      'Swap details with the friends you’ve made, join your university’s alumni groups and follow EPIISOD to stay connected with the community you’ve been part of.',
      'Many residents stay friends for years after they leave. Your EPIISOD community doesn’t end at check-out.',
    ),
  ],

  'Road trips on a student budget': [
    s(
      'Why a road trip',
      'A weekend away with friends is one of the best ways to see more of the country than the city, and it’s often cheaper than you’d expect once the costs are shared. Coastal towns, national parks and wine regions are all within a few hours’ drive.',
      'It’s also a great way to get to know people. Few things bring a group together like a long drive, a shared playlist and a wrong turn or two.',
    ),
    s(
      'Split everything',
      'Share the car hire, fuel, tolls and accommodation between four or five people, and the cost per person drops quickly. A shared expenses app keeps track of who paid for what, so nobody has to do the maths at the end.',
      'Agree on a rough budget before you book. It avoids awkward conversations later and makes it easier to plan the trip together.',
    ),
    s(
      'Pack your own food',
      'A cooler bag with sandwiches, fruit, drinks and snacks saves a surprising amount, especially on the drive there and back. Stop at a supermarket on the way and stock up for breakfasts too.',
      'Plan one nice meal out and keep the rest simple. You’ll remember the sunset picnic more than any restaurant anyway.',
    ),
    s(
      'Where to stay',
      'Campsites, cabins and hostels are far cheaper than hotels, especially outside school holidays. A cabin split between friends can cost less per night than a takeaway dinner.',
      'Book early for long weekends and public holidays, when the popular spots fill up fast. Midweek trips during the break are often the best value of all.',
    ),
    s(
      'Before you go',
      'Check the licence rules for international drivers, make sure the hire includes insurance and plan rest stops on longer drives. Tired driving is one of the biggest risks on country roads.',
      'Share your route with someone at home, download offline maps and keep some water in the car. Then enjoy the drive – the getting there is half the fun.',
    ),
  ],

  'Working from anywhere: our best remote study tips': [
    s(
      'Make any place a study space',
      'A train seat, a park bench, a quiet library corner or a café by the water. With a little planning, the time in between classes and commitments can become some of your most productive hours of the week.',
      'The trick is to be ready. If you know what you’ll work on and have what you need, twenty spare minutes is enough to make real progress.',
    ),
    s(
      'Download before you leave',
      'Readings, lecture recordings and notes, saved offline the night before. You won’t waste the first ten minutes of every session looking for Wi-Fi that isn’t there.',
      'Keep a folder on your laptop or tablet for “on the go” work, and add to it through the week. It becomes a ready-made to-do list.',
    ),
    s(
      'The kit',
      'Charger, power bank, earphones, a notebook and a pen. Keep them in your bag permanently so you’re always ready, rather than packing them each morning.',
      'Noise-cancelling headphones are worth it if you can stretch to them. They turn a busy train carriage into a quiet room.',
    ),
    s(
      'Choose the right task',
      'Use moving time for reading, planning, flashcards and reviewing notes – tasks that don’t need a big screen or a steady connection. Save essay writing and group calls for a desk.',
      'Matching the task to the place means you finish more and feel less frustrated. It also makes your desk time more focused.',
    ),
    s(
      'Know when to stop',
      'Working from anywhere can quickly turn into working everywhere. Set an end time for the day and stick to it, even when there’s more you could do.',
      'Then put the laptop away and enjoy the view. Rest is part of studying well, not a break from it.',
    ),
  ],

  'Cheap eats near Macquarie Park': [
    s(
      'Eating well on a budget',
      'You don’t need to spend much to eat well. The area around the building has plenty of good, affordable food, from quick lunches to proper sit-down dinners, if you know where to look.',
      'Ask the residents who’ve been here longest – everyone has a favourite, and they’re usually happy to share it.',
    ),
    s(
      'Lunch deals',
      'Many places offer weekday lunch specials, often a main and a drink for a set price. They’re not always advertised online, so look for the board by the door or simply ask.',
      'Lunch is often the cheapest way to try a restaurant you’ve had your eye on. The same dish can cost noticeably more at dinner.',
    ),
    s(
      'Dumplings, noodles and bánh mì',
      'Quick, filling and great value, these are the go-to meals for many residents. The small, family-run spots that are busy at lunchtime are almost always worth the queue.',
      'Order a few dishes to share with friends and you’ll eat better – and cheaper – than ordering one each.',
    ),
    s(
      'Food courts',
      'Shopping centre food courts have huge variety at low prices, and they’re ideal when a group all wants something different. Most are open late and have plenty of seating.',
      'They’re also a good place to explore cuisines you haven’t tried before, without committing to a whole restaurant meal.',
    ),
    s(
      'Cook a few nights a week',
      'Eating out is fun; cooking at home is what keeps the budget in check. A few simple meals a week in the shared kitchen leaves more for the nights out that matter.',
      'Mix the two and you’ll eat well all semester – and probably pick up a few recipes from your neighbours along the way.',
    ),
  ],

  'Budgeting for a semester away': [
    s(
      'Start with the big costs',
      'Rent, tuition and flights come first, and they’re usually known well in advance. With an EPIISOD stay, utilities and Wi-Fi are included in the rent, which makes the monthly picture much simpler to plan.',
      'Write these down together before the semester starts. Once the big costs are clear, the rest of the budget is much easier to work out.',
    ),
    s(
      'The weekly costs',
      'Groceries, transport and a phone plan are the steady weekly costs. Work out a realistic weekly amount together, based on local prices rather than prices at home.',
      'Transferring the money weekly or fortnightly, rather than all at once, helps your student learn to pace their spending.',
    ),
    s(
      'Leave room for fun',
      'A budget with nothing set aside for weekends won’t last long. Include a small amount for eating out, outings with friends and the occasional trip away.',
      'These experiences are a big part of studying abroad. Planning for them means your student can say yes without guilt.',
    ),
    s(
      'An emergency buffer',
      'A small fund for the unexpected – a doctor’s visit, a replacement laptop charger, a last-minute flight home – saves a lot of stress when something comes up.',
      'Agree on what counts as an emergency, so the buffer is still there when it’s really needed.',
    ),
    s(
      'Check in monthly',
      'A quick monthly chat about how the budget is going helps your student build good money habits, and lets you adjust early if prices are higher than expected.',
      'Keep it relaxed rather than an audit. The goal is a student who feels confident managing their own money by the end of the year.',
    ),
  ],

  'Sydney’s free things to do this summer': [
    s(
      'A summer for free',
      'Long days and warm nights mean there’s always something happening in the city over summer, and a surprising amount of it costs nothing at all. You just need to know where to look.',
      'Make a list with your friends at the start of the season and work through it. It’s a great way to see the city without spending much.',
    ),
    s(
      'Beaches and pools',
      'The beaches are free and so are many of the ocean pools along the coast. Spend a day swimming, reading on the sand and walking between bays.',
      'Always swim between the flags, slip on the sunscreen and drink plenty of water. The Australian sun is stronger than most people expect.',
    ),
    s(
      'Markets and festivals',
      'Weekend markets, street festivals and outdoor concerts run all summer, many of them free to attend. Wander, listen to live music and soak up the atmosphere.',
      'Check local event listings before each weekend – there’s often something on within a short trip of the building.',
    ),
    s(
      'Galleries and museums',
      'Many of the city’s galleries and museums are free to enter, with permanent collections and changing exhibitions to explore. They’re also air-conditioned, which makes them perfect for the hottest afternoons.',
      'Look out for free late-night openings, often with music and talks. They’re a great alternative to a night out.',
    ),
    s(
      'Sunsets and views',
      'Find a harbour lookout or a high point in a park, bring a friend and watch the sun go down over the city. It’s one of the best things to do in Sydney, and it’s completely free.',
      'Bring a snack and a blanket and make an evening of it. The best views in the city don’t cost a thing.',
    ),
  ],

  'Cooking for one (without the leftovers)': [
    s(
      'Shop small',
      'Buying for a whole week often means throwing half of it away. Instead, shop for three or four meals at a time, and top up midweek with fresh things as you need them.',
      'Smaller, more frequent shops mean less waste and fresher food. They also make it easier to cook what you actually feel like eating.',
    ),
    s(
      'Five easy dinners',
      'A stir-fry, pasta with a simple sauce, fried rice, a tray of roast vegetables, and eggs any way you like them. Learn these five and you can cook a good dinner most nights with whatever’s in the fridge.',
      'Each one works with almost any vegetables and protein, so they’re perfect for using up what you have.',
    ),
    s(
      'Use what you buy twice',
      'Plan meals that share ingredients, so nothing goes to waste. Half a cabbage can be a stir-fry on Monday and a slaw on Wednesday; a bag of spinach can go into pasta and an omelette.',
      'A quick look at the fridge before you shop helps too. Build the next few meals around what’s already there.',
    ),
    s(
      'Freeze the extra',
      'Cook a little more than you need and freeze a portion for a busy night. Soups, curries, sauces and fried rice all freeze well.',
      'Label the container with what it is and the date. On a long day, it’s a gift to your future self.',
    ),
    s(
      'Share the kitchen',
      'Cook with a neighbour and split the shopping. It’s cheaper, there’s less waste and dinner is always better with company.',
      'Some floors take turns cooking for each other once a week. It’s a great way to try new food and get to know the people you live with.',
    ),
  ],

  'What a visit looks like for families': [
    s(
      'Plan around their timetable',
      'Ask for exam and assignment dates before you book. A visit in a quieter week means more time together and a more relaxed student.',
      'Semester breaks are ideal, but they’re also when flights and hotels are busiest. Book early if you can.',
    ),
    s(
      'Where to stay',
      'There are hotels and short-stay apartments close to the building, so you can see your student easily without needing a car. Look for somewhere near public transport.',
      'Book early if your visit falls on graduation or a long weekend, when nearby rooms fill up quickly.',
    ),
    s(
      'Visiting the building',
      'Guests are welcome through the visitor process at reception. Your student can show you their room, the kitchen, the lounges and the study spaces they use every day.',
      'It’s a lovely way to see their new life up close – and to meet the community team who look after them.',
    ),
    s(
      'A proper meal',
      'Let your student choose the restaurant. They’ll have a list of places they’ve been wanting to try but haven’t quite been able to afford.',
      'It’s a treat for them, and a window into the city they now call home. You might even find a new favourite yourself.',
    ),
    s(
      'Seeing the city',
      'Take a ferry across the harbour, walk the coast and visit the places your student talks about on your calls. Let them be the guide for a day.',
      'Seeing the city through their eyes makes every call afterwards a little easier to picture.',
    ),
  ],

  'Settling in when you feel homesick': [
    s(
      'It’s normal',
      'Almost everyone feels homesick at some point, often a few weeks in, once the excitement of arriving fades and everyday life sets in. It isn’t a sign that you made the wrong choice.',
      'It’s a sign that you have people and places you love. Being kind to yourself while it passes is the first step.',
    ),
    s(
      'Keep a routine',
      'Regular meals, sleep and classes give your days shape and make a new place feel familiar faster. Routine is one of the quickest ways to start feeling at home.',
      'Add small rituals that are just yours – a morning walk, a favourite café, a weekly call home at the same time.',
    ),
    s(
      'A taste of home',
      'Cook a familiar recipe, find a shop that sells the snacks you miss, or call home while you eat dinner. Small comforts can make a big difference on a hard day.',
      'Sharing a dish from home with your neighbours is a lovely way to feel connected – and to start new friendships.',
    ),
    s(
      'Get out of your room',
      'Sit in the lounge, go to a building event or take a walk around the neighbourhood. Being around people, even quietly, helps more than staying in.',
      'You don’t need to be the life of the party. Just being present is enough to start feeling part of things.',
    ),
    s(
      'Talk to someone',
      'Our community team, your university’s counselling service and the friends you’re making are all there to listen. You don’t have to wait until it feels big to reach out.',
      'Talking about it usually makes it lighter, and you’ll often find others feel exactly the same way.',
    ),
  ],

  'Keeping your room secure': [
    s(
      'Access to the building',
      'Entry to the building is by key card, and only residents and registered guests can get in. It keeps the building calm and secure for everyone who lives there.',
      'Never lend your card to anyone, and don’t hold the door open for people you don’t recognise. If someone needs to get in, reception can help.',
    ),
    s(
      'Visitors',
      'Guests sign in at reception and stay with their host while they’re in the building. It means everyone knows who’s in the building if there’s ever an emergency.',
      'If you’re having friends over for the evening, sign them in on the way up. It only takes a minute.',
    ),
    s(
      'Parcels',
      'Deliveries go to the parcel room, and you’ll get a notification when something arrives for you. It means nothing is left sitting in a corridor.',
      'Collect your parcels promptly, especially before holidays, so the room doesn’t overflow and nothing goes missing.',
    ),
    s(
      'Simple habits',
      'Lock your door, even for a quick trip to the kitchen or the laundry. Keep valuables out of sight, and don’t leave laptops unattended in shared spaces.',
      'Contents insurance for your laptop and phone is worth considering. It’s usually inexpensive and gives real peace of mind.',
    ),
    s(
      'If something goes missing',
      'Tell reception straight away. The team can help check access records, look at what happened and point you to the right next steps.',
      'If it’s something valuable, report it to the police as well – you’ll need a reference number for any insurance claim.',
    ),
  ],

  'Exam season survival kit': [
    s(
      'Make a plan',
      'List every exam, its date and what it covers, then work backwards to a revision timetable. Seeing everything on paper makes it feel far more manageable than it does in your head.',
      'Build in rest days and buffer time. Plans that leave no room for a bad day rarely survive the first week.',
    ),
    s(
      'Book your study space',
      'Study rooms fill up fast in exam season. Book ahead where you can, or claim a quiet corner of the lounge early in the day before it gets busy.',
      'Changing where you study now and then can help too. A new spot can reset your focus when a long day starts to drag.',
    ),
    s(
      'Study in short blocks',
      'Forty-five minutes of focused work followed by a ten-minute break is far more effective than four hours straight. Put your phone in another room while you work.',
      'Use the breaks properly: get up, stretch, drink some water, step outside. You’ll come back sharper.',
    ),
    s(
      'Snacks and sleep',
      'Keep healthy snacks on hand – fruit, nuts, yoghurt – and drink plenty of water. Big sugary snacks give a quick boost and a bigger slump.',
      'Protect your sleep, especially the night before an exam. A rested brain remembers far more than a tired one.',
    ),
    s(
      'After the last exam',
      'Celebrate! Get together with your friends, eat something good and enjoy the feeling of being finished.',
      'Then rest properly before the next semester. Sleep in, get outside and do something completely unrelated to study – you’ve earned it.',
    ),
  ],
};
