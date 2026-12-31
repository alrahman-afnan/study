function start() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").style.display = "block";
}

var data = [
// 0: Articles
{ text: `Though Bangladesh is struggling to achieve (a) ___ status of a middle-income country, it is still beset with many problems. Unemployment problem is one of (b) ___ big challenges in Bangladesh. Hundreds and thousands of highly educated people are unemployed. (c) ___ government job is like (d) ___ golden deer to the educated youth. Nearly one hundred candidates apply for (e) ___ single post. (f) ___ mentioned problem is becoming acute day by day. Some pragmatic steps need to be taken in this regard. Firstly, (g) ___ government should emphasize on technical education. Secondly, (h) ___ educated people should not only run after government jobs. Thirdly, (i) ___ job seekers need to be engaged in self-motivated jobs. We think unemployment problem will be addressed as early as possible to boost (j) ___ overall development of Bangladesh.`,
  ans: ["the","the","a","a","a","the","the","×/x/the","×/x/the","the"] },
// 1: Modifier
{ text: `Newspapers play a (a) ___ (pre-modify the noun) role in modern civilization. They publish news and views of home and abroad. (b) ___ (pre-modify the noun) knowledge alone is not enough in this competitive world. A newspaper helps a man (c) ___ (post-modify the verb with an infinitive) his general knowledge. Apart from reading (d) ___ (pre-modify the noun with an adjective) books, one should read newspapers daily. Newspapers help one (e) ___ (use an infinitive phrase) of the world. Students can collect a lot of information (f) ___ (post-modify the noun using a present participle phrase). There are (g) ___ (pre-modify the noun) kinds of newspapers. One should select the newspaper (h) ___ (post-modify the verb). (i) ___ (use a quantifier) newspapers present genuine news. On the other hand, some newspapers present news (j) ___ (use an adverb to post-modify the verb).`,
  ans: ["vital/significant","bookish/academic","to enrich/to increase","academic/text","to know the news","covering various topics","different/various","carefully","many/most","falsely/wrongly"] },
// 2: Punctuation
{ text: `Jerry: I can chop some wood today.
Writer: But Ive a boy coming from the orphanage.
Jerry: Im the boy
Writer: You But youre very small.
Jerry: Size doesnt matter in chopping wood. Ive been chopping wood at the orphanage for a long time.
Writer: very well theres the axe. Go ahead and see what you can do.`,
  model: `Jerry: I can chop some wood today.
Writer: But I've a boy coming from the orphanage.
Jerry: I'm the boy.
Writer: You? But you're very small.
Jerry: Size doesn't matter in chopping wood. I've been chopping wood at the orphanage for a long time.
Writer: Very well, there's the axe. Go ahead and see what you can do.` },
// 3: Pronoun Reference
{ text: `Books are the medium through which human beings talk with enlightened minds, the great men of the world. We consider it to be our best friends. It introduces them to the life and the world. Books are the mirrors of past, present and even future. They are having an active voice. We can know about the thoughts and deeds of their ancestors through it.`,
  model: `We consider them to be our best friends. They introduce us to life and the world. Books have an active voice. We can know about the thoughts and deeds of our ancestors through them.` },
// 4: Connectors
{ text: `Trees are a vital part of the environment. (a) ___, they have a great impact on the climate. (b) ___, we are not careful about them. (c) ___, we destroy trees at random. (d) ___, our country may face the consequences of the greenhouse effect. (e) ___ ours is an agricultural country, our economy depends on agriculture. (f) ___, our agriculture is dependent on rain. (g) ___, trees help maintain climatic balance. (h) ___, they keep the soil strong. (i) ___, they save us from floods and many other natural calamities. (j) ___, we must protect trees to ensure a healthy environment.`,
  ans: ["in fact/moreover","but/however/unfortunately","rather","as a result/consequently","as/since/because","again/moreover","besides","moreover/also","furthermore/besides","therefore/so/hence"] }
];
var t;

function open_(k) {
  t = k;
  var d = data[k], h = "<div class='pass'>" + d.text + "</div>";
  if (d.ans) {
    d.ans.forEach(function (a, i) {
      h += "<input id='a" + i + "' placeholder='(" + "abcdefghij"[i] + ")'><p id='r" + i + "'></p>";
    });
  } else {
    h += "<textarea rows='8' placeholder='write your ans'></textarea>";
  }
  h += "<button onclick='check()'>Answer</button><div id='model'></div>";
  var box = document.getElementById("box");
  box.innerHTML = h;
  box.scrollIntoView();
}

function check() {
  var d = data[t];
  if (!d.ans) {
    document.getElementById("model").innerHTML = "<div class='pass'>" + d.model + "</div>";
    return;
  }
  d.ans.forEach(function (a, i) {
    var mine = document.getElementById("a" + i).value.trim().toLowerCase();
    var ok = a.split("/").indexOf(mine) > -1;
    document.getElementById("r" + i).innerHTML = ok ? "✅ right" : "answer: " + a;
  });
}
function menu(show) {
  document.querySelectorAll("#main > h2, #main > button")
    .forEach(function (el) {
      el.style.display = show ? "block" : "none";
    });
}

function back() {
  document.getElementById("box").innerHTML = "";
  menu(true);
  window.scrollTo(0, 0);
}

var oldOpen = open_;
open_ = function (k) {
  menu(false);
  oldOpen(k);
  var names = ["Articles", "Modifier", "Punctuation",
    "Pronoun Reference", "Sentence Connectors"];
  document.getElementById("box").insertAdjacentHTML("afterbegin",
    "<button onclick='back()'>⬅ Back</button><h2>" + names[k] + "</h2>");
  window.scrollTo(0, 0);
};
var shown = false;
var oldCheck = check;
check = function () {
  if (shown) {
    document.querySelectorAll("#model, #box p[id]")
      .forEach(function (el) { el.innerHTML = ""; });
  } else {
    oldCheck();
  }
  shown = !shown;
};

var openAgain = open_;
open_ = function (k) {
  openAgain(k);
  shown = false;
  document.getElementById("box").insertAdjacentHTML("beforeend",
    "<button onclick='back()'>⬅ Back</button>");
};
var toggle = check;
check = function () {
  toggle();
  document.querySelector("button[onclick='check()']").innerHTML =
    shown ? "Hide ans 🙈" : "Show ans 👀";
};
var oldStart = start;
start = function () {
  oldStart();
  var name = document.getElementById("uname").value.trim();
  document.getElementById("hello").textContent =
    name ? "👋 Hello, " + name + "!" : "";
};
function dark() {
  var on = document.body.classList.toggle("dark");
  document.getElementById("mode").textContent = on ? "☀️" : "🌙";
}

var sec = 0;
setInterval(function () {
  if (document.getElementById("welcome").style.display != "none") return;
  sec++;
  document.getElementById("clock").textContent =
    "⏱ " + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}, 1000);function dark() {
  var on = document.body.classList.toggle("dark");
  document.getElementById("mode").textContent = on ? "☀️" : "🌙";
}
var boards = {}, baseOpen = open_;

function addBoard(k, name, item) {
  if (!boards[k]) boards[k] = { "All Board 2026": data[k] };
  boards[k][name] = item;
}

open_ = function (k) {
  if (!boards[k]) { baseOpen(k); return; }
  menu(false);
  var box = document.getElementById("box");
  box.innerHTML = "<button onclick='back()'>⬅ Back</button>";
  Object.keys(boards[k]).forEach(function (b) {
    var btn = document.createElement("button");
    btn.textContent = b;
    btn.onclick = function () {
      data[k] = boards[k][b];
      saved = {};
      baseOpen(k);
      document.querySelector("#box > .pass").dataset.board = b;
    };
    box.appendChild(btn);
  });
};

addBoard(2, "Dhaka Board 2025", {
text: `Kamal: Wheres your pen?
Rony: It's gone.
Kamal: Gone
Rony: Yes it was on the desk a few minutes ago Now there is no sign of it.
Kamal: I left it on the desk.
Rony: Its my favourite pen. What can I do
Kamal: Lets complain to the Principal.
Rony: For what
Kamal: For your pen
Rony: Youre mad I'll complain to the Principal for a pen`,
model: `Kamal: Where's your pen?
Rony: It's gone.
Kamal: Gone?
Rony: Yes, it was on the desk a few minutes ago. Now there is no sign of it.
Kamal: I left it on the desk.
Rony: It's my favourite pen. What can I do?
Kamal: Let's complain to the Principal.
Rony: For what?
Kamal: For your pen.
Rony: You're mad! I'll complain to the Principal for a pen!`
});

addBoard(2, "Mymensingh Board 2025", {
text: `Journalist: Hello Mrs Sharif. Im going to ask you a few questions today about how things used to be in the past. Firstly how long have you been living in Dhaka
Mrs Sharif: Since my childhood For more than forty-five years.
Journalist: Thats a pretty long time indeed. could you please tell us how people used to get water for their everyday use when you were a child
Mrs Sharif: Well we used to have water supplied by the Dhaka WASA in those days also but many houses had wells too. Besides there used to be many ponds in the neighbourhood where people used to bathe wash clothes and take water from, for their household use. there didnt use to be so many people in dhaka in those days so there wasnt a very big demand for the supply of water`,
model: `Journalist: Hello, Mrs Sharif. I'm going to ask you a few questions today about how things used to be in the past. Firstly, how long have you been living in Dhaka?
Mrs Sharif: Since my childhood. For more than forty-five years.
Journalist: That's a pretty long time indeed. Could you please tell us how people used to get water for their everyday use when you were a child?
Mrs Sharif: Well, we used to have water supplied by the Dhaka WASA in those days also, but many houses had wells too. Besides, there used to be many ponds in the neighbourhood where people used to bathe, wash clothes and take water from, for their household use. There didn't use to be so many people in Dhaka in those days, so there wasn't a very big demand for the supply of water.`
});
addBoard(1, "Dhaka Board 2025", {
text: `The necessity of learning English is the demand of today's world. But many people in (a) ___ (Pre-modify the noun with a possessive) country do not realize it. As we are living in a (b) ___ (Pre-modify the noun with an adjective) village, it has become essential (c) ___ (Post-modify the adjective with an infinitive phrase). So, if we know English (d) ___ (Post-modify the verb with an adverb), we can communicate with people all over the world. Surely, English has become an important element of our (e) ___ (Use an adjective to pre-modify the noun) development. This language ensures an (f) ___ (Use an adjective to pre-modify the noun) access to all the information in the world computers. (g) ___ (Use a participle phrase to pre-modify the clause), we can progress personally and professionally. If we fail to have a good command over the language, we will lag behind (h) ___ (Post-modify the verb using an adverbial). With (i) ___ (Use a demonstrative to pre-modify the noun) language, we can get access to art, literature and culture from various countries. So, it is clear that English is (j) ___ (Use an adverb to pre-modify the verb) spoken all over the world.`,
ans: ["our","global","to learn English","well","overall","easy","knowing English","in this competitive world","this","widely"]
});

addBoard(1, "Mymensingh Board 2025", {
text: `Al Mahmud, (a) ___ (use an appositive), was born in Brahmanbaria in 1936. He is renowned for (b) ___ (use participle to pre-modify the noun) rural life and culture. He emerged as a (c) ___ (pre-modify the noun) poet in the 1960s and played a (d) ___ (pre-modify the noun) role in modernizing Bengali poetry. His celebrated works, which include 'Lok Lokantor', 'Kaler Kolosh' and 'Sonali Kabin', show (e) ___ (post modify the verb) his mastery in vivid imagery and symbolism. (f) ___ (use possessive) poetry often explores themes of love and loss, struggle and socio-political conditions of Bangladesh. Despite a number of controversies for this political ideology, his literary contributions remained unparalleled. His influence on (g) ___ (use a noun adjective to pre-modify the noun) poetry continues (h) ___ (use an infinitive to post-modify the verb) the later generations of poets. This (i) ___ (pre-modify the noun) genius passed away (j) ___ (use a prepositional phrase to post-modify the verb) of 82 in 2019.`,
ans: ["a famous poet","depicting","prominent","significant","clearly","His","Bangla","to inspire","great","at the age"]
});

addBoard(4, "Dhaka Board 2025", {
text: `A thing of beauty is a joy forever. (a) ___, a flower is a symbol of beauty and purity. (b) ___ flower cultivation was rare in our country. (c) ___ the scenario has been changed. (d) ___ people cultivate flowers not only for enjoying their beauty but also for earning money. (e) ___, in big cities and towns, many flower shops have flourished and different types of flowers are sold there. (f) ___, the demand of flowers is increasing day by day. (g) ___, they are of great use to us. (h) ___ flowers play an important role in making our mood cheerful and happy. (i) ___, they are used for decorating homes. (j) ___, flowers are regarded as a symbol of mourning and tribute to someone. (k) ___, in many popular and social events, flowers are needed for stage or spot decoration. (l) ___, we express our love and affection towards anyone with flowers. (m) ___, flowers are a great source of honey, perfume, medicine and even food. (n) ___, the use of flowers in our daily life has become wide in different ways.`,
ans: ["in fact/indeed","once/previously","but now","now","as a result","consequently","besides","in fact","moreover","again","similarly","also","furthermore","thus/so"]
});

addBoard(4, "Mymensingh Board 2025", {
text: `Mobile phone has added a new dimension to our daily life. It has brought the world closer to us. (a) ___, it has made the worldwide communication easier. (b) ___, we can talk to others, chat with friends and send e-mails. (c) ___, using social media has become handy with this device. (d) ___, we can capture our special moments. (e) ___, many other apps help us learn new things. (f) ___, mobile phone can show us the whole world through the internet. (g) ___, it has been a part and parcel in our life. We cannot go for a single day without using it. (h) ___, it is not free from defects. It has some negative sides also. (i) ___, excessive use of mobile phone may damage our hearing power. (j) ___, it is a means of wasting time. (k) ___, many crimes are being done with the use of mobiles. (l) ___, harmful radiation from it may cause cancer to the users. (m) ___, we are not aware of these bad effects. (n) ___, we will fall in health hazard.`,
ans: ["indeed","besides","moreover","again","in addition","furthermore","in fact","however","for example","moreover","again","besides","unfortunately/but","as a result"]
});
addBoard(1, "Cumilla Board 2025", {
text: `Long ago there lived (a) ___ (use article to pre-modify the noun) merchant. He used to deal in salt. He had a donkey to carry the load. He used to sell (b) ___ (use possessive to pre-modify the noun) salt loaded on the donkey. He had to cross a stream (c) ___ (use an infinitive) to other village. Once his donkey fell (d) ___ (post modify the verb with prepositional phrase) and (e) ___ (use quantifier to pre-modify the noun) of the salt was dissolved in water. The donkey (f) ___ (use an adverb to pre-modify the verb) crossed the stream due to the light weight of salt (g) ___ (post modify the verb with prepositional phrase). The donkey was happy. The merchant next day loaded the donkey with a lot of cotton. The donkey once again repeated the (h) ___ (use adjective to pre-modify the noun) trick. He fell into the stream. (i) ___ (use a demonstrative to pre-modify the noun) time his load became very heavy. The donkey carried the heavy load. It was very tiring for him to move on. The donkey now realized his mistake. He stopped falling down into (j) ___ (use determiner to pre-modify the noun) stream. The merchant had taught the donkey a good lesson.`,
ans: ["a","his","to go","into the stream","most","easily","in the stream","same","this","the"]
});

addBoard(4, "Cumilla Board 2025", {
text: `Unemployment is a great curse. (a) ___ all the countries of the world suffer from the curse. (b) ___ nowhere in the world this problem is so acute as in our country. (c) ___ there are many reasons behind it. (d) ___, our country is industrially backward. (e) ___ our traditional education system is not service-oriented. (f) ___ our students and youths have false sense of dignity. (g) ___ they run after job only. (h) ___, unemployment problem should be removed at any cost. (i) ___ we want to remove it truly. Our education system should be changed. (j) ___ more mills and factories should be established. (k) ___ the educated youth should change their attitude to life. (l) ___ they can work in agriculture field, cultivate fish, grow vegetables, etc. (m) ___ they can start small business. (n) ___ self employment is a possible solution to this great problem.`,
ans: ["almost","but","in fact","firstly","secondly","moreover","as a result/so","so/therefore","if","besides","moreover/again","for example","also/besides","thus/so"]
});

addBoard(2, "Cumilla Board 2025", {
text: `Son: Have you finished your cooking mother My time is up if I do not start now I will be again late today.
Mother: I will need only ten minutes more by this time you dress up yourself.
Son: I have already done it now I am waiting for food.
Mother: I am coming my child dont worry I will give you a drop if necessary.
Son: In that case, I have no problem to wait. Please ask your driver to make the car ready.
Mother: Ok. No problem. I myself will drop you at your college.
Son: Thats like a good mother.`,
model: `Son: Have you finished your cooking, mother? My time is up. If I do not start now, I will be again late today.
Mother: I will need only ten minutes more. By this time you dress up yourself.
Son: I have already done it. Now I am waiting for food.
Mother: I am coming, my child. Don't worry. I will give you a drop if necessary.
Son: In that case, I have no problem to wait. Please ask your driver to make the car ready.
Mother: Ok. No problem. I myself will drop you at your college.
Son: That's like a good mother!`
});
addBoard(1, "Rajshahi Board 2025", {
text: `Bangladesh is criss-crossed with hundreds of rivers. (a) ___ (use a demonstrative to pre-modify the noun) rivers are the gifts of Almighty Allah. They play a very important role in our (b) ___ (pre-modify the noun) economy. There are hundreds of big and small rivers in (c) ___ (use possessive to pre-modify the noun) country. The big rivers flow (d) ___ (use adverbial phrase to post-modify the verb) but small ones flow only during the rainy season. Our rivers are of great use and important to us. They are (e) ___ (pre-modify the verb) related to our economy and prosperity of our country. These rivers are sources of communication, wealth and property, energy and fish. All the rivers play a (f) ___ (pre-modify the noun) role in our (g) ___ (use a noun adjective to pre-modify the noun) system. We use boats, launches, steamers (h) ___ (use infinitive to pre-modify the noun) goods through riverway which is cheaper and easier than carrying by land in our country. Moreover, people (i) ___ (use present participle to post-modify the noun) by the riverside can earn their livelihood by catching fish. The silt (j) ___ (use past participle to post-modify the noun) by the river water increase the fertility of our agricultural land.`,
ans: ["these","agricultural","our","throughout the year","closely","vital","transport","to carry","living","carried"]
});

addBoard(4, "Rajshahi Board 2025", {
text: `There is a proverb (a) ___ every man is for himself. (b) ___ it does not mean that he will be selfish (c) ___ only works for himself destroying the rights of others. (d) ___ it means that he will protect his own right, without harming others. He will show love and respect (e) ___ for his relatives (f) ___ for other fellow beings. (g) ___ sometimes we find some people (h) ___ think of themselves only (i) ___ snatch away other's part. (j) ___ educational institutions don't mould our children's mind with moral lessons. (k) ___ they are busy with how they can produce huge number of citizens with certificates. (l) ___ these men are in their professions, they start thinking of them merely (m) ___ indulge in personal gaining. (n) ___ our education needs to make us learn how to be a man for men.`,
ans: ["that","but","and","rather","not only","but also","but","who","and","besides","rather","when","and","so/therefore"]
});

addBoard(2, "Rajshahi Board 2025", {
text: `Mahin: What are you doing Fahim
Fahim: I am reading a letter.
Mahin: Letter From Whom
Fahim: Its from my penfriend Shes an Australian Her name is Lucy.
Mahin: How old is she?
Fahim: Sixteen the same as us. She lives in Sydney.
Mahin: Sydney What's that
Fahim: Its a city in the south-east of Australia.
Mahin: How do you know about it
Fahim: Lucy has sent me picture of it.
Mahin: Can you show me the picture?
Fahim: Yes here it is. You see it looks very beautiful, doesn't it
Mahin: Oh yes.`,
model: `Mahin: What are you doing, Fahim?
Fahim: I am reading a letter.
Mahin: Letter? From whom?
Fahim: It's from my penfriend. She's an Australian. Her name is Lucy.
Mahin: How old is she?
Fahim: Sixteen, the same as us. She lives in Sydney.
Mahin: Sydney! What's that?
Fahim: It's a city in the south-east of Australia.
Mahin: How do you know about it?
Fahim: Lucy has sent me picture of it.
Mahin: Can you show me the picture?
Fahim: Yes, here it is. You see, it looks very beautiful, doesn't it?
Mahin: Oh, yes.`
});
addBoard(1, "Dinajpur Board 2025", {
text: `It was a hot (a) ___ (use a noun adjective to pre-modify the noun) day. A (b) ___ (pre-modify the noun) crow flew all over the fields looking for water. For a long time, she could not find any water. She felt (c) ___ (use an intensifier to pre-modify the adjective) weak, almost giving up hope. Suddenly, she saw a water jug below her. She flew (d) ___ (post modify the verb) to see if there was any water inside. Yes, she could see some water inside the jug. The crow tried (e) ___ (use an infinitive phrase to post modify the verb). Sadly, she found that the neck of the jug was too narrow. Then she tried to push the jug down for the water to flow out. But she found (f) ___ (use a demonstrative to pre-modify the noun) jug too heavy. The crow thought (g) ___ (use a phrase to post modify the verb) what to do. (h) ___ (use a participle to pre-modify the verb) she saw some pebbles nearby. She (i) ___ (pre-modify the verb) had a good idea. She started picking up the pebbles one by one, dropping each into the jug. As more and more pebbles filled in the jug, the water level kept rising. Soon it was high (j) ___ (post-modify the adjective) for the crow to drink. The crow quenched its thirst and flew away.`,
ans: ["summer","thirsty","very/extremely","down","to drink the water","that","for a while","looking around","suddenly","enough"]
});

addBoard(4, "Dinajpur Board 2025", {
text: `Happiness is a relative term. (a) ___ it depends upon some factors. Contentment is the key to happiness. (b) ___ contentment varies from person to person. (c) ___, a beggar may be contented with only ten taka. (d) ___, a wealthy person may be unsatisfied even after getting one million taka. It is said (e) ___ contentment brings happiness. (f) ___ we must learn to be contented with (g) ___ we have. This learning is the simplest way to remain happy. (h) ___, we must remember that our life is short and, in this short life, we cannot get everything what we want. If we want everything, we will not get happiness. (i) ___ we will get frustrated and we will plunge into the world of sadness. (j) ___, it is always better to be contented with what we have than to live in eternal sadness. (k) ___, we should bear in mind that great men of the world didn't long for much wealth (l) ___ they remained happy with a little. (m) ___, man can mould his own life worthy (n) ___ he values the necessity of life morally.`,
ans: ["in fact/indeed","but","for example/for instance","on the other hand","that","so/therefore","what","moreover","rather","so/therefore","besides","rather/but","thus","if"]
});

addBoard(2, "Dinajpur Board 2025", {
text: `Dhakas infrastructure doesnt match the scale of its population. Just 7 percent of the city is covered by roads compared with around 25 percent of paris and Vienna dhaka also suffers from the absence of a planned road network there are 650 major intersections but only 60 traffic lights, many of which dont work that means the police force isn't enforcing driving or parking rules theyre in the intersections directing traffic`,
model: `Dhaka's infrastructure doesn't match the scale of its population. Just 7 percent of the city is covered by roads, compared with around 25 percent of Paris and Vienna. Dhaka also suffers from the absence of a planned road network. There are 650 major intersections, but only 60 traffic lights, many of which don't work. That means the police force isn't enforcing driving or parking rules; they're in the intersections, directing traffic.`
});
addBoard(1, "Jashore Board 2025", {
text: `A day in which it rains (a) ___ (post modify the verb) all day long, is called a rainy day. The sky remains overcast with (b) ___ (pre-modify the noun) clouds. People cannot go out without (c) ___ (pre-modify the noun with a determiner) umbrella. It affects our (d) ___ (pre modify the noun) activities. Even the school and colleges are shut down. But many people like (e) ___ (post modify the verb with an infinitive phrase) in the rain. They go to an (f) ___ (pre modify the noun) space and enjoy the rain. The working class people suffer a lot (g) ___ (post modify the verb). They do not work and spend (h) ___ (pre modify the noun) day which brings misfortune to them. They cannot earn (i) ___ (post modify the verb with an infinitive) their family. So, a (j) ___ (pre modify the noun) day is a curse to the poor.`,
ans: ["continuously","dark","an","daily","to get wet","open","financially","the whole","to support","rainy"]
});

addBoard(4, "Jashore Board 2025", {
text: `Most of the people of Bangladesh are not able to realise the importance of water. (a) ___ millions of liters are wasted every year. (b) ___ facing pure water crisis, (c) ___ Government campaign may help to reduce unnecessary water consumption. (d) ___ water is a very important resource for various reasons. (e) ___ we need to drink clean water to survive. (f) ___ we need to keep ourselves clean, (g) ___ without water, we cannot grow crops. (h) ___ we cannot provide animals with food. (i) ___ Government should do more to make people recognize this. (j) ___ the human population is growing, the climate is changing too. (k) ___ there may not be enough water for everyone in future. (l) ___ water treatment processes cost a lot and use a large amount of electricity. (m) ___ reduced water consumption would save money and electricity for the future. It will reduce green house gas emissions. (n) ___ we should encourage people to change wasteful habits now before it is too late.`,
ans: ["as a result/consequently","though/despite","but","in fact","firstly","secondly","besides","so/therefore","so/therefore","as/since","so/as a result","moreover","so/therefore","so/therefore"]
});

addBoard(2, "Jashore Board 2025", {
text: `My dear friends said the piper I know a charm by which I can rid you of these rats but you must pay me one thousand guilders for this service One thousand guilders cried the men then the Mayor said ok well give you one thousand guilders when will you start work now said the piper.`,
model: `"My dear friends," said the piper, "I know a charm by which I can rid you of these rats, but you must pay me one thousand guilders for this service." "One thousand guilders!" cried the men. Then the Mayor said, "Ok, we'll give you one thousand guilders. When will you start work?" "Now," said the piper.`
});
addBoard(1, "Chattogram Board 2025", {
text: `Once a wolf went to a stream to quench (a) ___ (use possessive to pre-modify the noun) thirst with water. While he was drinking water, he saw (b) ___ (use article to pre-modify the noun) lamb that was also drinking water over there. At the sight of the lamb, his mouth began (c) ___ (use an infinitive phrase to post modify the verb). He turned to the lamb and said, "How dare you make the water muddy? Can't you see that I am drinking water from the (d) ___ (use an adjective to pre-modify the noun) stream?" The lamb got so (e) ___ (use an adverb to pre-modify the adjective) frightened that it could not speak for a while. Then it replied, "Sir, I beg (f) ___ (use possessive to pre-modify the noun) pardon. The water is running down (g) ___ (post modify the verb with prepositional phrase) to me. How can I make it muddy?" The wolf said, "But you bleated me and called me names (h) ___ (post modify the verb with an adverb)." The lamb replied, "Sir, I was not even born then. How could I abuse you last year?" The wolf (i) ___ (use a relative pronoun to post modify the noun) was determined to eat (j) ___ (use a demonstrative to pre-modify the noun) poor lamb, said to it, "Then it must have been your father, or mother or brother. You must suffer for your race."`,
ans: ["his","a","to water","same","much","your","from you","yesterday/badly","who","that/the"]
});

addBoard(4, "Chattogram Board 2025", {
text: `Everybody wants to be happy in life. Happiness is a relative term. (a) ___, it depends upon some factors. (b) ___, contentment is the key to happiness. (c) ___, contentment varies from person to person. (d) ___, a beggar may be contented with only ten taka (e) ___, a wealthy person may be dissatisfied even after getting one million taka. (f) ___, it is said that contentment brings happiness. (g) ___, we must learn to be contented with what we have. (h) ___, this learning is the simplest way to remain happy. (i) ___, we must remember that our life is short (j) ___ in this short life, we cannot get everything (k) ___ we want. (l) ___ we want everything, we will not get happiness. (m) ___, we will get frustrated and we will plunge into the world of sadness. (n) ___, it is always better to be contented with what we have than to live in eternal sadness.`,
ans: ["in fact/indeed","moreover/besides","but","for example/for instance","whereas/on the other hand","that is why/so","so/therefore","indeed/in fact","besides/moreover","and","that","if","consequently/as a result","so/therefore"]
});

addBoard(2, "Chattogram Board 2025", {
text: `Sajib: Have you heard the latest news
Rakib: No whats happened
Sojib: Well it seems Rana and Robi have broken off their friendship
Rakib: Really I must say it doesn't surprise me
Sojib: Why do you think so?
Rakib: Rana was very selfish. They were bound to break off today or tomorrow
Sojib: Yes the sooner the better
Rakib: But Robi is a good boy. Hes a pretty tough character.
Sojib: I'm just surprised at the beginning of their friendship. How could they stay together? Two opposite characters.
Rakib: Friendship never follows a rule.`,
model: `Sajib: Have you heard the latest news?
Rakib: No, what's happened?
Sojib: Well, it seems Rana and Robi have broken off their friendship.
Rakib: Really? I must say it doesn't surprise me.
Sojib: Why do you think so?
Rakib: Rana was very selfish. They were bound to break off today or tomorrow.
Sojib: Yes, the sooner, the better.
Rakib: But Robi is a good boy. He's a pretty tough character.
Sojib: I'm just surprised at the beginning of their friendship. How could they stay together? Two opposite characters!
Rakib: Friendship never follows a rule.`
});
addBoard(1, "Sylhet Board 2025", {
text: `Weather affects our life (a) ___ (post-modify the verb). We put on (b) ___ (pre-modify the noun) clothes when it is cold. We go out with an umbrella in the (c) ___ (pre-modify the noun) season. During the summer, we use fans (d) ___ (post-modify the verb with an infinitive phrase). However, sunshine and rain are (e) ___ (pre-modify the adjective with an intensifier) essential for us. Winter is also helpful for us. Vegetables grow (f) ___ (post-modify the verb with an adverbial phrase) in winter. (g) ___ (pre-modify the noun) rainfall helps to grow bumper crops. All the seasons have more or (h) ___ (pre-modify the noun) advantages. And they have (i) ___ (pre-modify the noun with a determiner) great influence on the environment. But the weather pattern is changing (j) ___ (post-modify the verb) because of global warming.`,
ans: ["greatly","warm","rainy","to cool ourselves","very/extremely","in plenty","sufficient/timely","less","a","rapidly"]
});

addBoard(4, "Sylhet Board 2025", {
text: `In life we want to be perfect. (a) ___, to attain perfection is impossible (b) ___ man is basically imperfect. (c) ___, we should try to be great. (d) ___ it is not easy to be great because we have to attain certain virtues. (e) ___, we should be truthful (f) ___ truthfulness gives rise to many other virtues. (g) ___ we have to be honest (h) ___ honest people are valued everywhere. (i) ___ dishonest people are hated by all. (j) ___ we can conclude that to be great is more important than to be perfect. (k) ___ the idea of perfection varies from person to person. (l) ___, one's idea of perfection changes, (m) ___ learning how to be perfect is basically a lifelong deal. (n) ___, the road to perfection is something that we learn and understand along this journey of life.`,
ans: ["in fact/indeed","as/because","however/nevertheless","but/again","firstly","as/because","besides","as/because","on the other hand","so/therefore","moreover","again","so","thus/therefore"]
});

addBoard(2, "Sylhet Board 2025", {
text: `Sammam: May I come in sir
Mr. Ahmed: Yes of course any problem
Sammam: I dont know, sir. I am told to meet you in the teachers common room
Mr. Ahmed: oh I forget that, why did you do so badly in science in your last examination
Sammam: sir I should have informed you earlier My father was very sick and I had to accompany him almost the whole night before the exam. so I couldnt revise the lessons.
Mr. Ahmed: oh its a pity!`,
model: `Sammam: May I come in, sir?
Mr. Ahmed: Yes, of course. Any problem?
Sammam: I don't know, sir. I am told to meet you in the teachers' common room.
Mr. Ahmed: Oh, I forget that. Why did you do so badly in science in your last examination?
Sammam: Sir, I should have informed you earlier. My father was very sick and I had to accompany him almost the whole night before the exam. So I couldn't revise the lessons.
Mr. Ahmed: Oh, it's a pity!`
});
addBoard(1, "Barishal Board 2025", {
text: `Yesterday a beggar came to our house. He stood at the gate wearing a (a) ___ (pre-modify the noun) dress. He was (b) ___ (pre-modify the adjective) weak and could not speak clearly. He told me that he had been starving for two days and requested me (c) ___ (use an infinitive phrase to post-modify the verb). I felt pity for the (d) ___ (pre-modify the noun) man. I told him (e) ___ (use an infinitive phrase to post-modify the verb) and gave him (f) ___ (use a quantifier to pre-modify the noun) food. He began to eat instantly. He was eating (g) ___ (post-modify the verb with an adverbial phrase). I noticed that the clothes he wore, were not only dirty but also torn. So, I gave him some clothes too. He became extremely happy getting (h) ___ (pre-modify the noun with a demonstrative) clothes. He was (i) ___ (pre-modify the adjective with an intensifier) happy that tears of joy came out of his eyes. He then thanked me and blessed me (j) ___ (use a prepositional phrase).`,
ans: ["dirty/torn","very","to give him food","poor","to sit down","some","with great satisfaction","these","so","from his heart"]
});

addBoard(4, "Barishal Board 2025", {
text: `A journey is always a source of pleasure. (a) ___ a journey by boat is more interesting than any other journey. (b) ___ Bangladesh is a land of rivers, it is very easy to enjoy a journey by boat here. During last autumn, our college was closed. (c) ___, it was a suitable time for me to make a journey by boat. (d) ___ I proposed to some of my friends to join me and they at once accepted my proposal. (e) ___, we made a plan. (f) ___, we hired a boat and started journey at 11 am. We were very fortunate indeed as the boatman was very expert. (g) ___, the weather was calm and quiet. (h) ___, gentle breeze was slightly pushing the sail. (i) ___, we had no trouble during the journey. (j) ___, we had a lot of enjoyment. (k) ___, the boat was dancing on the small waves and it thrilled us a lot. (l) ___, we also enjoyed a 'Bhatiali' song sung by the boatman. (m) ___, we were delighted at the sights on either bank of the river. (n) ___, when the sun was setting, the scene enchanted us very much.`,
ans: ["but","as/since","so","then","then/accordingly","after that","moreover/besides","besides","so/therefore","rather","sometimes","besides/moreover","again","finally/at last"]
});

addBoard(2, "Barishal Board 2025", {
text: `Rifah: Hello, Maria! Why are you looking so sad
Maria: The news of the death of all members of a family made me sad.
Rifah: How pathetic Really its very sad that theres not a single day youll find without news of road accident.
Maria: Can you tell me the reasons of so many road accidents
Rifah: Reckless driving violation of traffic signals overloaded vehicles and lack of traffic police are the main causes of road accident I think
Maria: What can be done to reduce road accident Do you have any idea
Rifah: Drivers should be given proper training. Unfit and unlicensed vehicles should be banned. Besides people should be made aware of traffic rules and signals.
Maria: Thank you for the discussion.
Rifah: Youre welcome.`,
model: `Rifah: Hello, Maria! Why are you looking so sad?
Maria: The news of the death of all members of a family made me sad.
Rifah: How pathetic! Really, it's very sad that there's not a single day you'll find without news of road accident.
Maria: Can you tell me the reasons of so many road accidents?
Rifah: Reckless driving, violation of traffic signals, overloaded vehicles and lack of traffic police are the main causes of road accident, I think.
Maria: What can be done to reduce road accident? Do you have any idea?
Rifah: Drivers should be given proper training. Unfit and unlicensed vehicles should be banned. Besides, people should be made aware of traffic rules and signals.
Maria: Thank you for the discussion.
Rifah: You're welcome.`
});
addBoard(1, "Cumilla Board 2024", {
text: `Man has (a) ___ (use determiner to pre-modify the noun phrase) inborn curiosity to know the unknown and (b) ___ (use an infinitive phrase). He likes to see new places and wants to know about (c) ___ (pre-modify the noun) nations, their cultures, manners and religions. Bookish knowledge is (d) ___ (use adjective phrase). In order to have practical knowledge one has to go for travelling. (e) ___ (use an adverbial phrase) people had to suffer much for travelling as they did not have (f) ___ (pre-modify the noun) transports. Nowadays travelling has become much easier and comfortable for the invention of aeroplane, buses, ships, speedy trains etc. Travelling plays a (g) ___ (use an intensifier to pre-modify the adjective) important role in acquiring knowledge. So, the students go for (h) ___ (pre-modify the noun with a noun adjective) tour which also helps to remove (i) ___ (pre-modify the noun with a possessive) boredom of study. In fact, everyone should travel to develop practical knowledge which cannot be acquired by sitting (j) ___ (post-modify the verb).`,
ans: ["an","to see the unseen","different/various","not enough for practical learning","in the past","convenient/fast/efficient","very","study","their","idly/lazily"]
});

addBoard(4, "Cumilla Board 2024", {
text: `Junk food is very popular nowadays. (a) ___ the children are very much fond of junk food. (b) ___ do we know what junk food actually is? Junk food is such kind of processed food (c) ___ has been produced for its pungent taste rather than for its health value. (d) ___ it contains high calories, salt, added sugar, saturated fat etc. (e) ___ its nutritional value is very low. (f) ___ its appearance is very appealing and mouth watering. (g) ___ it can attract anybody. (h) ___ it is harmful for health. (i) ___ it consists of harmful substances, it may lead to a higher risk of obesity, cardiovascular diseases and other chronic health problems. (j) ___ it can also affect brain. (k) ___ addiction to it may even result in the rejection of healthier foods such as fruits, vegetables, salads etc. (l) ___, the sugar used in junk food can damage our teeth and skin. (m) ___, we should avoid having junk food. (n) ___ we should remember that health is the root of all happiness.`,
ans: ["especially","but","that/which","on one hand","on the other hand","but","thus","however","since","furthermore","additionally","moreover","therefore","ultimately"]
});

addBoard(2, "Cumilla Board 2024", {
text: `Yasha: What happened to you!Meem Youre not looking normal.
Meem: you are right my friend. Im really very upset today.
Yasha: But why Wont you say me the reason
Meem: Why not A road accident took the life of our Chairman yesterday He was a well known person in our village. How pathetic it is for his family
Yasha: Oh Thats very shocking.
Meem: Its very sad that such accidents are occuring frequently in our country.`,
model: `Yasha: What happened to you, Meem? You're not looking normal.
Meem: You are right, my friend. I'm really very upset today.
Yasha: But why? Won't you say me the reason?
Meem: Why not? A road accident took the life of our Chairman yesterday. He was a well known person in our village. How pathetic it is for his family!
Yasha: Oh! That's very shocking.
Meem: It's very sad that such accidents are occuring frequently in our country.`
});
addBoard(1, "Chattogram Board 2024", {
text: `Long ago, there was an (a) ___ (pre-modify the noun) king in England. He was tired of ruling and needed rest. He had (b) ___ (pre-modify the noun) daughters: Goneril, Regan and Cordelia. He made up his mind (c) ___ (post-modify the verb with an infinitive phrase) among his daughters. But, at first, he wanted (d) ___ (post-modify the verb with an infinitive phrase) how much they loved him. Firstly, the king asked his (e) ___ (pre-modify the noun) daughter how much she loved him. Goneril declared that she loved him (f) ___ (use an intensifier to post-modify the verb) than she could say. Lear, the king, was (g) ___ (pre-modify the adjective) satisfied. He gave her one-third of the kingdom. Then he asked his (h) ___ (pre-modify the noun) daughter Regan. She replied that her love for him would never change. She was able (i) ___ (post-modify the adjective with an infinitive) him. So, the king gave another-third of his kingdom. Then, it was the turn of Cordelia, the (j) ___ (pre-modify the noun) daughter of the king.`,
ans: ["elderly/old","three","to divide his kingdom","to know/to test/to assess/to evaluate","eldest","more","very","second","to please/to satisfy","youngest"]
});

addBoard(4, "Chattogram Board 2024", {
text: `Self-confidence is essential to attain success in life. (a) ___ a person having self-confidence has won half of the battle. Self-confidence enables a man to prosper by creating some other virtues requisite for success. (b) ___ when a self-confident man fails to attain success, he becomes determined to reach his goal. This determination gives rise to some other virtues in him. (c) ___, he becomes diligent. He does not yield to failure. (d) ___ he endeavours more in the process. (e) ___ he becomes more sincere in his work. (f) ___ he becomes successful. (g) ___ a man devoid of self-confidence stumbles at every step, (h) ___ he loses vitality to go ahead. (i) ___ he does not try once more. (j) ___ he is heard to curse his fortune. (k) ___ the brave who have self-confidence can have their names enlisted in the list of the greatest men on earth. (l) ___ this process has been going on since prehistoric time. (m) ___ we must follow the track of the greatest people. (n) ___ we have to be failure in life and lament.`,
ans: ["in fact/actually","thus/hence","firstly","rather","secondly","finally","on the other hand/on the contrary","naturally/usually","even","as a result/often","actually/in fact","and","so/hence","otherwise"]
});

addBoard(2, "Chattogram Board 2024", {
text: `Have you seen your mother Jerry I see her every summer She sends for me I wanted to cry out Why are you not with her How can she let you go away again He said She comes up here from Mannville whenever she can She doesnt have a job now.`,
model: `"Have you seen your mother, Jerry?" "I see her every summer. She sends for me." I wanted to cry out. "Why are you not with her? How can she let you go away again?" He said, "She comes up here from Mannville whenever she can. She does not have a job now."`
});
addBoard(1, "Jashore Board 2024", {
text: `Kazi Nazrul Islam is one of (a) ___ (use determiner to pre modify the noun) best poets Bengal has (b) ___ (use an adverb to pre modify the verb) produced. A (c) ___ (use an adjective to pre modify the noun) writer, he contributed to many branches of Bangla literature. However, it is his poems and songs that earned him the (d) ___ (pre modify the noun) reputation. Through his writings, Nazrul aimed (e) ___ (use an infinitive to post modify the verb) the society because he was (f) ___ (pre modify the verb) troubled by old values and religious superstitions. It is (g) ___ (use an intensifier to pre modify the adjective) important to note that while Nazrul fought against religious bigotry, he composed (h) ___ (use a determiner to pre modify the noun) songs that (i) ___ (pre modify the verb) glorified religion. Sadly, a/an (j) ___ (pre modify the noun) disease untimely ended his literary career in his early forties.`,
ans: ["the","ever","versatile/great","ultimate/huge/great","to reform","greatly","very","many/a lot of/lots of","really/greatly","incurable"]
});

addBoard(4, "Jashore Board 2024", {
text: `The internet has transformed the way we live. (a) ___, it has become an integral part of our life. On the one hand, this technology has brought us many benefits. (b) ___, it has many negative sides. (c) ___ the internet, our communication systems have become much faster and more efficient. (d) ___, we can make bank transactions and pay our bills from home now. (e) ___, the internet allows us to access health information easily and, (f) ___, saves many lives. (g) ___, our learning opportunities have greatly increased, thanks to digital technologies. (h) ___, the internet is not an unmixed blessing. (i) ___, its harmful effects far outweigh its benefits. (j) ___, we should take precautions about using this technology. (k) ___, we must be careful not to become addicted to internet browsing. Second, we should keep an eye on our younger family members, (l) ___ there are potential dangers in the virtual world. (m) ___, online gambling and cyberbullying are very common on the internet nowadays. (n) ___, it can be said that the internet technology is doing us more harm than good.`,
ans: ["in fact/actually","on the other hand","because of","firstly","secondly","thus","thirdly","however","unfortunately/sometimes","so","firstly","because/as/since","thirdly/moreover","so/to conclude/in conclusion"]
});

addBoard(2, "Jashore Board 2024", {
text: `Jerry: I can chop some wood today
Writer: But Ive a boy coming from the orphanage.
Jerry: Im the boy
Writer: You But youre small
Jerry: Size doesnt matter chopping wood, some of the big boys dont chop well Ive been chopping wood for a long time.
Writer: Very well theres the axe go ahead see what you can do`,
model: `Jerry: I can chop some wood today.
Writer: But I've a boy coming from the orphanage.
Jerry: I'm the boy.
Writer: You? But you're small.
Jerry: Size doesn't matter chopping wood, some of the big boys don't chop well. I've been chopping wood for a long time.
Writer: Very well. There's the axe. Go ahead. See what you can do.`
});
addBoard(1, "Mymensingh Board 2024", {
text: `A library is a (a) ___ (pre-modify the noun) house of knowledge. The students (b) ___ (use a participle) in all classes visit it in their leisure period. Usually a college library is housed in two rooms. (c) ___ (pre-modify the noun) almirahs are placed in one room. The other room is the (d) ___ (use a participle to modify the noun) room where magazines, Journals and newspapers are placed. Hundreds of books are arranged (e) ___ (post-modify the verb). So any type of book can be traced in no time. The books cater to the needs and interests (f) ___ (use a prepositional phrase). Generally there are two seperate sections in the library. One of them contains reference books like (g) ___ (use nouns) etc. The other section contains books (h) ___ (use a prepositional phrase). Every student has a (i) ___ (use a noun adjective to modify noun) card. The reading room is always crowded (j) ___ (post modify the verb) in the afternoon.`,
ans: ["store","studying/enrolled","some","reading","alphabetically/systematically","of the students and the teachers","norton anthology","of different subjects","library","especially/with people"]
});

addBoard(4, "Mymensingh Board 2024", {
text: `Honesty is a noble virtue. The man (a) ___ possesses this uncommon quality is the happiest man in the world. Truely speaking a man should have trustworthiness (b) ___ nobody believes a liar. A liar may prosper for the time being, (c) ___ ultimately he goes to the dogs. (d) ___ we should be honest in our life. It is believed that honesty is the best policy. (e) ___ dishonesty is the sign of down fall. God helps those who are honest. (f) ___ dishonest people are cursed. Childhood is the best time (g) ___ children should be taught honesty. It is seen that children follow their parents. (h) ___, parents should be honest (i) ___ they should be allowed to mix with those friends who are really honest. (j) ___ parents should tell stories of honest people to children. (k) ___, they can tell the story of honest people from history. (l) ___ parents should teach children how to distinguish between the right and the wrong. (m) ___, children build up their character. (n) ___ parents can show the path of honesty to children.`,
ans: ["who","because/since/as","but","that's why/so","on the other hand","but/however","when","for this reason/that's why","and","besides/additionally","for example/for instance/to illustrate","also","accordingly","thus"]
});

addBoard(2, "Mymensingh Board 2024", {
text: `Rahim: We are about to finish our HSC examination are you thinking about your future
Karim: Yes, What about you
Rahim: I want to pursue higher education. What are your plans
Karim: I rather follow some vocation course to make my career.
Rahim: Really have you thought of any particular vacation
Karim: Yes I would like to join the fashion design course. This career has a prospect these days.
Rahim: It is suitable for boys.
Karim: Why not Boys are as good as girl in many profession now a days. Whats your future plan
Rahim: I would like to go for teaching.
Karim: Its good profession for a studious boy like you.`,
model: `Rahim: We are about to finish our HSC examination. Are you thinking about your future?
Karim: Yes, What about you?
Rahim: I want to pursue higher education. What are your plans?
Karim: I rather follow some vocation course to make my career.
Rahim: Really? Have you thought of any particular vocation?
Karim: Yes, I would like to join the fashion design course. This career has a prospect these days.
Rahim: It is suitable for boys.
Karim: Why not? Boys are as good as girl in many profession now a days. What's your future plan?
Rahim: I would like to go for teaching.
Karim: It's good profession for a studious boy like you.`
});
addBoard(1, "Dhaka Board 2024", {
text: `Once there lived a (a) ___ (pre-modify the noun) fox in a jungle. One day, while he was walking (b) ___ (post modify the verb with a prepositional phrase), he fell into a trap and lost his tail. He felt very unhappy and sad. But the fox was (c) ___ (pre-modify the adjective) cunning too. He hit upon a plan and invited all the foxes (d) ___ (use an infinitive phrase). When all the foxes arrived, the fox, (e) ___ (use an appositive), said, "My dear friends, I have discovered a new thing. It is that (f) ___ (use a possessive to pre-modify the noun) tails are quite useless. They look (g) ___ (pre-modify the adjective) ugly and dirty too. So, we all should cut off our tails, shouldn't we?" Most of them agreed with the cunning fox (h) ___ (post-modify the verb with an infinitive) their tails. But an old and (i) ___ (pre-modify the noun) fox said to the cunning fox, "My friend, your plan is nice but evil. Actually you want to cut off our tails because you have lost (j) ___ (pre-modify the noun with a determiner) tail of your own."`,
ans: ["clever/cunning","through the jungle","very","to come to a meeting","without a tail","our","very","to cut off","wise","your"]
});

addBoard(4, "Dhaka Board 2024", {
text: `Teaching is a noble profession. (a) ___ to be a teacher, one must possess some noble qualities too. (b) ___, he should be a student. (c) ___ teaching is related to knowledge, he can't acquire knowledge (d) ___ he is a student. (e) ___ a teacher thinks (f) ___ he knows everything, he can't be a good teacher. (g) ___ thirst for knowledge is the second best quality of a teacher. (h) ___, a teacher should be a psychologist. Different students have different ways of learning. (i) ___ the teacher needs to teach his students by studying their psychology. Fourthly a teacher should have good delivery power. (j) ___ his voice should be clear (k) ___ artistic. (l) ___ a teacher should be an actor (m) ___ he needs to behave according to the classroom situation. And (n) ___, a teacher must be a good human being.`,
ans: ["in order","firstly","since","unless","if","that","secondly","thirdly","therefore","furthermore","and","moreover","because","finally"]
});

addBoard(2, "Dhaka Board 2024", {
text: `Sumi said to Rumi what will you do after hsc exam ill take preparation for varsity admission whats about you said Rumi`,
model: `Sumi said to Rumi, "What will you do after HSC exam?" "I'll take preparation for varsity admission." "What's about you?" said Rumi.`
});
addBoard(1, "Rajshahi Board 2024", {
text: `Trees, (a) ___ (use an appositive), are essential for maintaining eco-system. Without trees, the balance of eco-system will be (b) ___ (post modify the verb) lost. Trees provide us with (c) ___ (pre-modify the noun) elements without which we cannot live on this earth. It is a matter of (d) ___ (pre-modify the noun) concern that we are felling trees (e) ___ (post modify the verb). As a dire consequence, the global temperature is rising (f) ___ (post modify the verb). The existence of flora and fauna is at an (g) ___ (use a pre-modifier) risk. Polar ice caps are melting and (h) ___ (use a noun adjective) level is rising. (i) ___ (use a present participle phrase), we can avoid such a catastrophe. If we want to keep our (j) ___ (use a noun adjective) earth safe and sound, we have to plant trees and protect our forests.`,
ans: ["our friend/the lungs of the earth","greatly/irreparably","essential/important","great","indiscriminately/rapidly","alarmingly","unavoidable/inevitable","sea","by taking immediate steps","planet"]
});

addBoard(4, "Rajshahi Board 2024", {
text: `Mobile phone is a miracle of modern science. It has brought about a revolutionary development in the arena of communication. (a) ___ it has eliminated distance (b) ___ promoted human relationship. (c) ___ it helps to promote business. (d) ___ gearing the pace of business, it ensures the smooth growth of economy. (e) ___ it can solve many problems of mathematics. (f) ___ it has become a daily necessity. (g) ___ it is not free from demerits. (h) ___ it becomes detrimental to the reckless users. (i) ___ the use of mobile phone by the teenagers has to be regulated. (j) ___ they will go to ruin. (k) ___ if we want to save our young generation, we have to be more vigilant. (l) ___ parents, teachers and neighbors can play positive role in this regard. (m) ___ the people who are addicted to wanton mobile phone have to be more cautious. (n) ___ they maintain abstinence, it will positively influence their offspring.`,
ans: ["firstly","and","secondly","for/with a view to/by","additionally","therefore","however","because/as","thus","otherwise","and","furthermore/moreover","moreover/besides","if"]
});

addBoard(2, "Rajshahi Board 2024", {
text: `Jerry: You look like my mother
Writer: Do you meet your mother frequently when have you met her does she visit you
Jerry: she often visits me She sends gifts for me Did you see the skates I put on yesterday
Writer: Why do you not live with her doesn't your heart bleed for her
Jerry: Im fated to live alone`,
model: `Jerry: You look like my mother!
Writer: Do you meet your mother frequently? When have you met her? Does she visit you?
Jerry: She often visits me. She sends gifts for me. Did you see the skates I put on yesterday?
Writer: Why do you not live with her? Doesn't your heart bleed for her?
Jerry: I'm fated to live alone.`
});
addBoard(1, "Barishal Board 2024", {
text: `Books are (a) ___ (use intensifier) essential for us. They help us (b) ___ (post-modify the verb with an infinitive) knowledge. (c) ___ (pre-modify the noun with present participle) books, we can know everything. They show us the (d) ___ (pre-modify the noun) way. Books can be our (e) ___ (pre-modify the noun) friends. They help us (f) ___ (post modify the verb with infinitive) our mind. They improve our (g) ___ (pre-modify the noun) 'power'. They give us solace to our (h) ___ (pre-modify the noun) mind. Besides, reading (i) ___ (pre-modify the noun) books; students should read other books. If they read other books, they will be able to know everything (j) ___ (post modify the verb).`,
ans: ["very/really","to gain/to pursue","reading","proper/right","best/real","to enrich/to enlighten","thinking/mental/cognitive","restless/troubled/weary","academic","clearly/thoroughly/around the world"]
});

addBoard(4, "Barishal Board 2024", {
text: `Time and tide wait for none. (a) ___, no one can stop the onward march of time. (b) ___, it is very important to value our time. (c) ___, if time once has gone, we cannot regain it. (d) ___; we should not waste a single moment in vain. (e) ___, we should make proper use of every single moment of our life. (f) ___, the students should understand the value of time. (g) ___, it is a matter of great regret that some of the students pass away their valuable time in Facebook. (h) ___, they kill their time, (i) ___ they cannot prepare their lessons well. (j) ___, they always have a poor preparation for the examination. (k) ___ they cannot do well in the examination. (l) ___, they do not stop wasting time. (m) ___, they continue to waste their time using different social media sites (n) ___ it is too late for them.`,
ans: ["actually","therefore","indeed/in fact","hence","moreover","especially/mainly","however/but","when/as","then/so","as a result/as a consequence/consequently","finally/at last/at the end","still/nevertheless","instead/rather","until"]
});

addBoard(2, "Barishal Board 2024", {
text: `Son: Did you keep a diary during the Liberation War
Father: Yes I did.
Son: Can I have a look at it.
Father: Im afraid, Ive lost it.
Son: Can you remember anything about it
Father: Yes I remember one event there were lots of sounds and bangs outside one night. You wanted to look out but we didnt let you.
Father: Because it was very dangerous. You were only four years old.
Son: I cant remember anything.
Father: Its natural. No one can remember all from early childhood`,
model: `Son: Did you keep a diary during the Liberation War?
Father: Yes, I did.
Son: Can I have a look at it?
Father: I'm afraid, I've lost it.
Son: Can you remember anything about it?
Father: Yes, I remember one event. There were lots of sounds and bangs outside one night. You wanted to look out, but we didn't let you.
Father: Because, it was very dangerous. You were only four years old then.
Son: I can't remember anything.
Father: It's natural. No one can remember all from early childhood.`
});
addBoard(1, "Dinajpur Board 2024", {
text: `Rainy season is the proper time for (a) ___ (use a noun adjective to pre modify the noun) plantation. It is the time when (b) ___ (use article to pre modify the noun) environment is the most suitable one for the (c) ___ (use an adjective to pre modify the noun) growth of trees. We should plant trees according to (d) ___ (use possessive to pre modify the noun) suitability of the land. There are (e) ___ (use quantifier to pre modify the noun) fallow lands around us. We can plant saplings on (f) ___ (use a demonstrative) lands. Sea-beaches, low-lying areas, road sides etc. can be brought under the scheme of tree plantation. We can easily engage landless people (g) ___ (use an infinitive phrase to post modify the verb) the saplings and ensure their safe growth. The success of tree plantation programme requires (h) ___ (use article to pre modify the noun phrase) united effort. The Government, the NGOs and the educated section of the society should work (i) ___ (post modify the verb with adverbial) in this regard. Everybody should come forward spontaneously to contribute to (j) ___ (use a demonstrative to pre modify the noun phrase) noble campaign.`,
ans: ["tree","the","proper","their","some/many","these","to plant","a","together","this"]
});

addBoard(4, "Dinajpur Board 2024", {
text: `My name is Amerigo. I am 13 years old (a) ___ live on the street alone. My mother does not live with me. (b) ___, she does not want me. (c) ___, she told me to go away. (d) ___, my mother is separated from my father. (e) ___ she is married to another man. Probably she is happy with him. (f) ___, my father lives very far away. (g) ___, I cannot go there. (h) ___ I want to go to him, he doesn't take me either. I begged him to send to me some money (i) ___ I could buy a bus ticket. I am still waiting (j) ___ he hasn't answered. (k) ___, the streets are now my home. I used to do some works (l) ___, collecting trash, selling ice-cream of a owner etc. I sold ice-cream of the owner but he gave me nothing in return. (m) ___, I had to starve sometimes. (n) ___, my life is very hard without my parents.`,
ans: ["and","because/besides","moreover","unfortunately/actually","now","on the other hand","that's why/so","even if","so that","but","for this reason/as a result","such as","as a result","thus/so"]
});

addBoard(2, "Dinajpur Board 2024", {
text: `Student: May I come in, sir
Headmaster: Yes come in.
Student: Good morning sir.
Headmaster: Good morning. What do you want
Student: Sir I want a transfer certificate.
Headmaster: A transfer certificate Why do you need a transfer certificate Its the middle of the session.
Student: My father has been transferred from Dhaka to Khulna.
Headmaster: oh I see. Cant you stay here for the rest of the session
Student: Sorry sir, I cant. My father is unable to afford me here.
Headmaster: Don't you have any relative here?
Student: No, I havent.
Headmaster: Where is your application?
Student: Here it is, sir.
Headmaster: Have you cleared your tuition fees?
Student: Yes, sir. Here is the receipt.
Headmaster: Meet the head clerk.
Student: Thank you, sir.`,
model: `Student: May I come in, sir?
Headmaster: Yes, come in.
Student: Good morning, sir.
Headmaster: Good morning. What do you want?
Student: Sir, I want a transfer certificate.
Headmaster: A transfer certificate! Why do you need a transfer certificate? It's the middle of the session.
Student: My father has been transferred from Dhaka to Khulna.
Headmaster: Oh, I see. Can't you stay here for the rest of the session?
Student: Sorry, sir, I can't. My father is unable to afford me here.
Headmaster: Don't you have any relative here?
Student: No, I haven't.
Headmaster: Where is your application?
Student: Here it is, sir.
Headmaster: Have you cleared your tuition fees?
Student: Yes, sir. Here is the receipt.
Headmaster: Meet the head clerk.
Student: Thank you, sir.`
});
[1, 2, 4].forEach(function (k) {
  addBoard(k, "Sylhet Board 2024", boards[k]["Dhaka Board 2024"]);
});
addBoard(1, "Dhaka Board 2023", {
text: `Cricket is an (a) ___ (pre-modify the noun) game. It is not a game of (b) ___ (use possessive to pre-modify the noun) country. A (c) ___ (use a noun adjective to pre-modify the noun) match is played between two teams. (d) ___ (use a distributive pronoun to pre-modify the noun) team consists of eleven players. A cricket field must be (e) ___ (post modify the noun). It requires two wooden bats, a ball & two sets of stamps. (f) ___ (use a numeral adjective to pre-modify the noun) umpires conduct the game. Sometimes, a third umpire is required (g) ___ (use an infinitive to post-modify the verb) an acute confusion. (h) ___ (use a participle to pre-modify the noun) the opportunity, the batter hits the ball away at a good distance and runs to the opposite wicket. If (i) ___ (use an indefinite pronoun to pre-modify the noun) batter is out, next batter comes in his place. Both teams try (j) ___ (use an adverbial phrase to post modify) to out all batters of the opposite.`,
ans: ["international/elite","our","cricket","each","well-maintained","two","to resolve/clear","having/taking","any","hard enough"]
});

addBoard(4, "Dhaka Board 2023", {
text: `Happiness is a relative term. (a) ___, it depends upon some factors. (b) ___, contentment is the key to happiness. (c) ___ contentment varies from person to person. (d) ___, a beggar may be contented with only ten taka. (e) ___, a wealthy person may be dissatisfied even after getting one million taka. (f) ___, it is said that contentment brings happiness. (g) ___, we must learn to be contented with what we have. (h) ___, this learning is the simpliest way to remain happy. (i) ___, we must remember that our life is short. (j) ___, in this short life we cannot get everything (k) ___ we want. (l) ___ we want everything, we will not get happiness. (m) ___, we will get frustrated and we will plunge into the world of sadness. (n) ___, it is always better to be contented with what we have than to live in eternal sadness.`,
ans: ["as/in fact","moreover/furthermore/also","however","for example/for instance","meanwhile/on the other hand","consequently/as a result","therefore","actually/in fact","additionally","however","even if/that","if","rather","therefore"]
});

addBoard(2, "Dhaka Board 2023", {
text: `Lion: How dare you wake me up
Mouse: Im sorry sir I did not mean to wake you I was just playing
Lion: Now Im going to kill you.
Mouse: Oh please sir. Have mercy on me one day, I can be your help.
Lion: What rubbish How can a little mouse help a big lion`,
model: `Lion: How dare you wake me up?
Mouse: I'm sorry, Sir. I did not mean to wake you. I was just playing.
Lion: Now, I'm going to kill you.
Mouse: Oh, please, Sir. Have mercy on me! One day, I can be your help.
Lion: What rubbish! How can a little mouse help a big lion?`
});

addBoard(1, "Jashore Board 2023", {
text: `Language plays a (a) ___ (pre-modify the adjective with an intensifier) important role in our life. We use language from the time we wake up (b) ___ (post-modify the verb) till we go to bed at night. We use language not only in our (c) ___ (pre-modify the noun) hours, but also in our dreams. We use language (d) ___ (post-modify the verb with an infinitive) what we feel and to say what we like or dislike. We also use language (e) ___ (post modify the verb with an infinitive) information. Language is (f) ___ (pre-modify the adjective) present in our life. It is an (g) ___ (pre-modify the noun) part of our life. As an (h) ___ (pre-modify the noun) nation we also have a language. But we had to struggle (i) ___ (use adverb to post-modify the verb) to establish the right to our language. Many (j) ___ (pre-modify the noun with an adjective) sons of our country sacrificed their lives for our mother-tongue.`,
ans: ["very","in the morning","conscious/active","to express","to share/to gather","always","integral/inevitable","independent","a lot/hard/enormously","brave/courageous"]
});

addBoard(4, "Jashore Board 2023", {
text: `Leisure is the moment (a) ___ a man is totally free from his work. In leisure, a man is (b) ___ free from work but also from worries and tension. (c) ___, it is a time, (d) ___ a man is his own master and the mind is relaxed (e) ___ the body is at rest. (f) ___ our life is full of duties. By performing our duties one after another, it seems (g) ___ our life is an exhausting business. This is the tragedy of our life that we cannot avoid our work and worries. (h) ___, leisure helps us to break this chain and enable us to refresh ourselves and revive our spirit. Leisure breaks the monotony of existence with a touch of variety. (i) ___ we look into developed countries, we will see that people love to spend their leisure in different ways. (j) ___, they never idle away their leisure time. (k) ___, it is seen that some people love to go for travelling, some enjoy sight-seeing in different places. (l) ___, some people spend their free time playing different types of games. (m) ___ leisure is always a source of joy. (n) ___, everybody should try to find leisure to enjoy it to make the life happy and peaceful.`,
ans: ["when","not only","basically","when","as well as","however","that","hence/in this regard","if","moreover/in fact","for example/often","besides","undoubtedly","so"]
});

addBoard(2, "Jashore Board 2023", {
text: `Rodela: Hello Rahela what are you doing
Rahela: Im reading a newspaper
Rodela: Do you read them regularly
Rahela: Yes everyday before breakfast Dont you
Rodela: No I don't. Whats the use of it
Rahela: Newspaper is an indispensible part of our life It helps us in many ways.`,
model: `Rodela: Hello Rahela. What are you doing?
Rahela: I'm reading a newspaper.
Rodela: Do you read them regularly?
Rahela: Yes, everyday before breakfast. Don't you?
Rodela: No, I don't. What's the use of it?
Rahela: Newspaper is an indispensible part of our life. It helps us in many ways.`
});
addBoard(1, "Mymensingh Board 2023", {
text: `The purpose of education is to bring about (a) ___ (use an adjective to pre-modify the noun) changes in (b) ___ (use a possessive to pre-modify the noun) behaviour. It also brings changes in our lives and society (c) ___ (use a relative clause to post-modify the noun). If it fails to do so, it can't be called education. Education is not only receiving certificates and getting grades. It is (d) ___ (use an intensifier to pre-modify the adjective) more than that, we can apply our (e) ___ (use a part participle to pre-modify the noun) knowledge in our engagement with the world that lies (f) ___ (use an adverb to post-modify the verb). We can do that in (g) ___ (use an adjective to pre-modify the noun) ways. One way is civic engagement which is (h) ___ (use an adverb to pre-modify the verb 'appreciated') appreciated all over the world. Civic engagement means working to make difference in civic life (i) ___ (use a prepositional phrase to post-modify the noun 'life'). A person (j) ___ (use a past participle to post modify the noun) civically is concerned about civic issues like injustice, discrimination and other forms of social ills.`,
ans: ["positive/effective","our","in which we live/where we live","much/far","acquired","around","many/different","greatly","of a person","behaved"]
});

addBoard(4, "Mymensingh Board 2023", {
text: `Time, by its very nature, is fleeting. (a) ___, time once gone is gone forever. (b) ___ the sincere people realize the value of time. (c) ___, not everyone is aware of the value of time. (d) ___, it is seen that many of us waste time. (e) ___, we realize the significance of lost time when it is too late. (f) ___, we suffer in life. (g) ___, all of us should make the best use of time. (h) ___, proper time management is the key to success in student life. (i) ___, we find that an ideal student is the one who makes the best use of time. (j) ___, a lazy student fails to make the grade as he kills time. (k) ___, the teachers advise their students not to waste time. (l) ___, they warn the students against their addiction to social networking sites and gaming. (m) ___, students should follow the advice of their teachers. (n) ___, they will suffer in the long run.`,
ans: ["that's why","only","but/however","sometimes/often","unfortunately","as a result/therefore","so","in fact/undoubtedly","for example/for instance","on the other hand/meanwhile","so/as a result/that's why","besides/moreover","therefore/hence","otherwise"]
});

addBoard(2, "Mymensingh Board 2023", {
text: `Son: Did you keep a diary during the Liberation War
Father: Yes I did
Son: Can I have a look at it
Father: Im afraid Ive lost it.
Son: Do you remember anything about it
Father: Yes I remember one event there were lots of sounds and bangs outside one night you wanted to look out but we didnt let you.
Son: Why
Father: Because it was very dangerous. You were only four years old then.`,
model: `Son: Did you keep a diary during the Liberation War?
Father: Yes, I did.
Son: Can I have a look at it?
Father: I'm afraid I've lost it.
Son: Do you remember anything about it?
Father: Yes, I remember one event. There were lots of sounds and bangs outside one night. You wanted to look out but we didn't let you.
Son: Why?
Father: Because it was very dangerous. You were only four years old then.`
});

addBoard(1, "Cumilla Board 2023", {
text: `Amerigo, (a) ___ (use noun in apposition) lives alone. His parents now live separate and none of them wants (b) ___ (use infinitive to post modify the verb) his responsibility. (c) ___ (use possessive to pre-modify the noun) mother told him to go away because she is married to another man. (d) ___ (use determiner to premodify the noun) streets are now his home. He wanted (e) ___ (use adjective to premodify the noun) money from his father to buy a (f) ___ (use noun adjective to premodify the noun) ticket. But his father did not answer. He earns his living by working hard. (g) ___ (use adverbial to premodify the verb) he finds work. Some of (h) ___ (use demonstrative to premodify the noun) works are very risky for him. Once he sold ice-cream (i) ___ (use prepositional phrase to post modify the verb). But he got (j) ___ (use quantifier to premodify the noun) money in return from the owner of the ice-cream shop.`,
ans: ["a helpless boy","to take","his","the","some","bus","somehow","these","on the street","little/no"]
});

addBoard(4, "Cumilla Board 2023", {
text: `Health (a) ___ is the root of all happiness, can be enjoyed taking adequate care of body and mind. People (b) ___ are always under mental stress and suffer from anxieties can not enjoy a good health. (c) ___ to enjoy good health, it is also necessary to keep our mind sound. They are doctors (d) ___ say that simple and carefree life is more conducive to health. Many people, (e) ___, are not aware of health rules. They (f) ___ take physical exercise (g) ___ take proper food. (h) ___, a huge number of people of our country live below poverty line. (i) ___ they can not afford to eat good food. (j) ___ they can not enjoy good health. (k) ___ awareness about health rules (l) ___ following them are very important in maintaining good health. (m) ___ only healthy people can contribute to the national development. (n) ___ we must be careful of our health.`,
ans: ["which","who","so","who","however","neither","nor","in fact/moreover","therefore/hence/so","as a result/so","indeed/for this reason","and","because","so/therefore/hence"]
});

addBoard(2, "Cumilla Board 2023", {
text: `Laila: I cant see anything. Where am I?
Aunt: Youre safe in your Aunts house. Whats the matter?
Laila: I'm afraid I can hear a sound.
Aunt: But I cant.
Laila: Listen again can you hear it now?
Aunt: Yes I can.
Laila: Is it a ghost?
Aunt: No, its only an owl.
Laila: Owl But it makes a horrible sound.
Aunt: It's a bird only dear.
Laila: Could you sleep with me?
Aunt: Okay Now go to sleep Laila. You're very tired After your long journey.
Laila: You're right.`,
model: `Laila: I can't see anything. Where am I?
Aunt: You're safe in your Aunt's house. What's the matter?
Laila: I'm afraid. I can hear a sound.
Aunt: But I can't.
Laila: Listen again. Can you hear it now?
Aunt: Yes, I can.
Laila: Is it a ghost?
Aunt: No, it's only an owl.
Laila: Owl! But it makes a horrible sound.
Aunt: It's a bird only dear.
Laila: Could you sleep with me?
Aunt: Okay. Now go to sleep, Laila. You're very tired after your long journey.
Laila: You're right.`
});

addBoard(1, "Rajshahi Board 2023", {
text: `People around were just watching as the (a) ___ (pre-modify the noun) boy started (b) ___ (post-modify the verb) into the (c) ___ (pre-modify the noun) canal. Then the traffic constable came. (d) ___ (pre-modify the noun with a present participle) no time, he jumped into the canal. The (e) ___ (pre-modify the noun with an adjective) constable did not think of his (f) ___ (pre-modify the noun) life. He was (g) ___ (use an intensifier to pre-modify the adjective) kind that he risked his life. People (h) ___ (post-modify the noun) by the canal praised him (i) ___ (post-modify the verb with an adverb). This type of person is a model (j) ___ (post-modify the noun).`,
ans: ["young","drowning","deep","wasting","police","own","so","standing/sitting","enormously/greatly/cheerfully/a lot","for the society/of dedication and sacrifice"]
});

addBoard(4, "Rajshahi Board 2023", {
text: `The greatness of a book depends (a) ___ on the acceptability among the readers. (b) ___ we read a book (c) ___ once, we can discover many things in it. (d) ___ basing on one reading, we cannot judge the standard of a book. (e) ___ a book is praised (f) ___, we have no doubt about the greatness of the book. (g) ___ the first reading, we may not understand a book. But if it is read more than once, we will see (h) ___ it was read (i) ___ praised. So, the great books are those (j) ___ have passed the test of time. (k) ___ the appeal of a great book doesn't decrease. (l) ___, the greatness of the book is newly felt (m) ___ time passes. (n) ___, a great book is widely read and reread by people all over the world.`,
ans: ["only/mainly/actually/generally","if/when","just/only/for","but","if/when","highly","only through/during","why","and","which","in fact","rather","when","therefore/so"]
});

addBoard(2, "Rajshahi Board 2023", {
text: `Raja: What are you doing Rana
Rana: I am reading a letter
Raja: Letter? From whom
Rana: It's from my pen friend. Shes an Australian. Her names Lucy.
Raja: How old is she
Rana: Sixteen The same as us. She lives in Sydney.
Raja: Sydney what's that
Rana: Its a city in the south-east of Australia.
Raja: How do you know about it
Rana: Lucy has sent me a picture of it.
Raja: Can you show me the picture
Rana: Yes, here it is. You see, it looks very nice, doesn't it`,
model: `Raja: What are you doing, Rana?
Rana: I am reading a letter.
Raja: Letter? From whom?
Rana: It's from my pen friend. She's an Australian. Her name's Lucy.
Raja: How old is she?
Rana: Sixteen. The same as us. She lives in Sydney.
Raja: Sydney! What's that?
Rana: It's a city in the south-east of Australia.
Raja: How do you know about it?
Rana: Lucy has sent me a picture of it.
Raja: Can you show me the picture?
Rana: Yes, here it is. You see, it looks very nice, doesn't it?`
});
addBoard(1, "Sylhet Board 2023", {
text: `Drug addiction among the young generation has become a (a) ___ (pre modify the noun) concern. Drug is mainly used as medicine (b) ___ (use an infinitive to post modify the verb) diseases and an excess of taking drug for no disease is called drug addiction. It has grasped the young generation (c) ___ (post modify the verb). They take drugs to forget (d) ___ (use possessive to pre modify the noun) sadness. (e) ___ (pre modify the noun) people take drugs (f) ___ (use adverb to post modify). Drug addiction causes (g) ___ (pre modify the noun) harm to human body. (h) ___ (use a participle) them aware, we can remove this curse from our society. All concerned should take initiatives (i) ___ (use an infinitive to post modify the verb) it. The criminals should be punished with an (j) ___ (use a noun adjective) hand.`,
ans: ["major","to cure","heavily","their","young","widely/recklessly","severe","making","to prevent","iron"]
});

addBoard(4, "Sylhet Board 2023", {
text: `Bangladesh is a free and sovereign country. (a) ___ it was a part of Pakistan from 1947 to 1971. In 1971 it became independent (b) ___ started its journey as a free nation. (c) ___ the journey was not smooth at all. On 7 March, 1971 (d) ___ Bangabandhu delivered his speech, the common mass got united (e) ___ started their preparation for a war. The Pakistani forces started mass killing (f) ___ killed about 30 lakh innocent people. They thought (g) ___ they could suppress the Bangalees within a few days. (h) ___ the brave sons of our land proved them wrong. (i) ___ the freedom fighters didn't have modern weapons in their hand, they were the real patriots and courageous. (j) ___, after few months they became successful in their mission. (k) ___ the long waited date came (l) ___ the Bangalees got their victory on 16 December, 1971. (m) ___ we are the citizens of a free land (n) ___ marching forward to the way of lasting development very quickly.`,
ans: ["previously","and","but","when","and","and","that","but/fortunately","though/although","as a result","at last/finally/eventually","and","at present/now","and"]
});

addBoard(2, "Sylhet Board 2023", {
text: `Ratan said to his father I want to go outside for sometime. Why is it not the suitable time for going out. I need to meet my friend Shimul. Now it is 8 PM. You should not waste time doing this type of activities father replied. Ill come back before 9 O clock said Ratan. "This is the last time I think," father said.`,
model: `Ratan said to his father, "I want to go outside for sometime. Why is it not the suitable time for going out? I need to meet my friend, Shimul." "Now, it is 8 PM. You should not waste time doing this type of activities," father replied. "I'll come back before 9 O'clock," said Ratan. "This is the last time I think," father said.`
});

addBoard(1, "Dinajpur Board 2023", {
text: `An (a) ___ (pre-modify the noun) student is he, who has (b) ___ (use a quantifier to pre-modify the noun) good qualities. He studies (c) ___ (post modify the verb). He knows that the (d) ___ (pre-modify the noun) duty of a student is to study. So, he never neglects (e) ___ (use a possessive) duty. He even makes the proper use of (f) ___ (use a determiner to pre-modify the noun) moment. Sabuj, (g) ___ (post modify the noun with an appositive) of our class is an example of a good student. Sabuj is (h) ___ (pre-modify the adjective) helpful to us. I try (i) ___ (modify the verb with an infinitive) a boy like Sabuj. I want to be one of the (j) ___ (pre-modify the noun) stars in the class.`,
ans: ["ideal","many","regularly","main","his","every","a student","very","to be","brightest"]
});

addBoard(4, "Dinajpur Board 2023", {
text: `A cyclone is a devastating storm in Bangladesh that moves at a high speed. (a) ___ it causes immense harm to people and property. (b) ___ the inhabitants of coastal regions are the main victims of cyclone. (c) ___ the cyclone of Bangladesh originates from the Bay of Bengal. (d) ___ it is accompanied by thunders and heavy showers. (e) ___ unbearable heat is felt for a few days. (f) ___ one day the sky becomes terribly dark and strong winds begin to blow. (g) ___ a terrible situation is created that lasts for hours. (h) ___ it causes a great havoc causing death to people and other animals. (i) ___ dwelling houses are blown away. (j) ___ the cyclone is followed by scarcity of food and outbreak of various diseases. (k) ___ the great loss caused by cyclone can be reduced. (l) ___ prior warning can be given to people using modern technology of weather forecast. (m) ___ people and domestic animals of the cyclone-prone areas can be shifted to cyclone shelters. (n) ___ a quick relief work and medical facilities should be ensured.`,
ans: ["moreover","specifically/specially","actually/mainly","moreover/also","beforehand","suddenly/later","then/ultimately","eventually","as a result","subsequently","however","firstly/for example","secondly/besides/additionally","finally/moreover"]
});

addBoard(2, "Dinajpur Board 2023", {
text: `He said i can chop some wood today. you but youre small said I. Size dont matter chopping wood some of the big boys dont chop good. ive been chopping wood at the orphanage a long time.`,
model: `He said, "I can chop some wood today." "You? But you're small," said I. "Size don't matter, chopping wood. Some of the big boys don't chop good. I've been chopping wood at the orphanage a long time."`
});

addBoard(1, "Barishal Board 2023", {
text: `Kazi Nazrul Islam is called the Shelley of Bangla literature. He was a (a) ___ (premodify the noun) poet. He wrote (b) ___ (post modify the verb) in almost all branches of Bangla literature. Nazrul, (c) ___ (post modify the noun with appositive), won the attention of everybody in his early childhood. He wrote ceaselessly until the death of (d) ___ (use possessive to premodify the noun) poetic flair. He composed (e) ___ (premodify the noun) songs (f) ___ (post modify the noun with an adjective clause). His literary works have enriched (g) ___ (premodify the noun with noun adjective) literature. His poems and songs played a great role (h) ___ (post modify the verb with an infinitive phrase) in our war of liberation. He (i) ___ (premodify the verb) sang the songs of equality in his poetry. He is (j) ___ (premodify the noun with determiner) pride, no doubt.`,
ans: ["revolutionary/rebel","relentlessly/tirelessly","an orphan child/a prodigy","his","many","which are loved by all/which are appreciated by all","bengali/bangla","to encourage people","always","our"]
});

addBoard(4, "Barishal Board 2023", {
text: `Scientists have always wondered (a) ___ there is life anywhere out in the space. They have joined together in a major project called the communication with Extra Terrestrial Intelligence (b) ___ seeks to establish contact with any other living beings in the universe. (c) ___, they are beaming out radio signals into the space. It was thought (d) ___ there exists life on Mars. (e) ___ two viking spacecrafts (f) ___ landed on Mars in 1976 did not provide much evidence of life there. The pictures sent by them showed (g) ___ the Mars has a sky; (h) ___, the sky is red instead of a blue one like ours. Its gravity is about half (i) ___ strong (j) ___ that of Earth. (k) ___, the atmosphere is also much thinner than our planet. It has deserts, high mountains, canals, volcanoes, craters etc. as well as summer (l) ___ winter. (m) ___, there are no trees, (n) ___ life forms.`,
ans: ["whether/if","which","so","that","but","that/which","that","however","as","as","besides","and","moreover","let alone"]
});

addBoard(2, "Barishal Board 2023", {
text: `Ishtiak: Excuse me where is the nearest hospital
Fuad: Its about 2km from here You will have to hire a taxi You can also go there by bus
Ishtiak: I see is there a bus station near here
Fuad: Yes there is a bus stop at the corner
Ishtiak: Thank you
Fuad: Dont mention it`,
model: `Ishtiak: Excuse me, where is the nearest hospital?
Fuad: It's about 2km from here. You will have to hire a taxi. You can also go there by bus.
Ishtiak: I see. Is there a bus station near here?
Fuad: Yes, there is a bus stop at the corner.
Ishtiak: Thank you.
Fuad: Don't mention it.`
});

addBoard(1, "Chattogram Board 2023", {
text: `We know that (a) ___ (use quantifier to pre modify the noun) species are important for maintaining (b) ___ (pre modify the noun) balance. If one is lost, the whole natural environment changes (c) ___ (post modify the verb). In order to protect the environment from being spoilt, we should protect (d) ___ (use possessive to pre modify the noun) wild life. (e) ___ (use determiner to pre modify the noun phrase) good news is that many countries are taking action (f) ___ (use infinitive phrase to post modify the verb). George Laycock, (g) ___ (use appositive to post modify the noun) writes, "Mankind must develop a concern for wild creatures and determine that (h) ___ (use demonstrative to pre modify the noun) wild species will not perish (i) ___ (use prepositional phrase as post modifier). We have to save wild animals (j) ___ (use relative clause as post modifier).`,
ans: ["all","natural/ecological","drastically","our","the","to protect wildlife","a naturalist","these","from the earth","which are in danger"]
});

addBoard(4, "Chattogram Board 2023", {
text: `Early rising is one of the best habits (a) ___ a man can possess. (b) ___, the benefits of early rising are many. (c) ___, if we get up early, we get enough time to work. (d) ___, we can enjoy the fresh air of the morning which refreshes our body and mind. (e) ___, we can take some exercises or a walk. (f) ___, in the morning nature smiles with colourful flowers and chirping of birds. (g) ___, early rising takes us to close contact with wonderful world of nature. (h) ___, if we do not get up early in the morning, we will suffer a lot. (i) ___, we do not have enough time to do our work. (j) ___, we can not finish our work in time. (k) ___, late rising from bed tells upon our health. (l) ___, we can never enjoy the freshness of nature. (m) ___, early rising keeps us safe and sound both physically and mentally. (n) ___, we should make a habit of early rising.`,
ans: ["that","in fact","firstly","secondly","besides","moreover","thus","on the other hand","as a result","so","moreover","besides","in fact","therefore/so"]
});

addBoard(2, "Chattogram Board 2023", {
text: `Student: May I come in Sir
Principal: Yes come in. What is your problem
Student: I want to change my 4th subject Sir.
Principal: Why
Student: Sir Mathematics is now my 4th subject but it seems to me very difficult. So I want to take biology instead of Mathematics.
Principal: Do you think Biology is an easy subject
Student: Not easy, Sir but easier than mathematics.
Principal: Ok Write an application. Remember your application must be endorsed by your guardian. Otherwise it will not be accepted.`,
model: `Student: May I come in, Sir?
Principal: Yes, come in. What is your problem?
Student: I want to change my 4th subject, Sir.
Principal: Why?
Student: Sir, Mathematics is now my 4th subject, but it seems to me very difficult. So, I want to take Biology instead of Mathematics.
Principal: Do you think Biology is an easy subject?
Student: Not easy, Sir, but easier than Mathematics.
Principal: Ok. Write an application. Remember your application must be endorsed by your guardian. Otherwise, it will not be accepted.`
});
[0, 3].forEach(function (k) {
  boards[k] = { "All Board 2026": data[k] };
});

var openNote = open_;
open_ = function (k) {
  openNote(k);
  if (k == 0 || k == 3) {
    document.getElementById("box").insertAdjacentHTML("beforeend",
"<div class='note-red'>This topic was not in the syllabus in " +
"2023, 2024 and 2025, so those questions are not added here.</div>");
  }
};
// সাল অনুযায়ী বোর্ড সাজানো
var openSort = open_;
open_ = function (k) {
  openSort(k);
  var box = document.getElementById("box");
  var all = Array.from(box.querySelectorAll("button"))
    .filter(function (b) { return /20\d\d$/.test(b.textContent); });
  var note = box.querySelector(".note-red");
  ["2026", "2025", "2024", "2023"].forEach(function (y) {
    var list = all.filter(function (b) { return b.textContent.endsWith(y); });
    if (!list.length) return;
    var h = document.createElement("h3");
    h.textContent = "📅 " + y;
    box.appendChild(h);
    list.forEach(function (b) {
      b.className = "y" + y;
      box.appendChild(b);
    });
  });
  if (note) box.appendChild(note);
};

// ওপরে ওঠা, লেখা বড়-ছোট আর ফুটার
document.body.insertAdjacentHTML("beforeend",
  "<div id='tools'><span onclick='zoomText(0.1)'>A+</span>" +
  "<span onclick='zoomText(-0.1)'>A−</span>" +
  "<span onclick='window.scrollTo({top:0,behavior:\"smooth\"})'>⬆</span></div>");

document.getElementById("main").insertAdjacentHTML("beforeend",
  "<footer>Made by <b>Al Rahman Afnan</b><br>Keep practicing, success will follow! 🌟</footer>");

var size = 1;
function zoomText(step) {
  size = Math.min(1.5, Math.max(0.8, size + step));
  document.getElementById("box").style.zoom = size;
}
var tools = document.getElementById("tools");
var qbox = document.getElementById("box");

function showTools() {
  tools.style.display = qbox.querySelector(".pass") ? "flex" : "none";
}

new MutationObserver(showTools).observe(qbox, { childList: true });
showTools();
// লোডিং অ্যানিমেশন
document.body.insertAdjacentHTML("beforeend",
  "<div id='loader'><div class='logo'>A</div><p>Loading...</p></div>");
setTimeout(function () {
  document.getElementById("loader").remove();
  typeText();
}, 1800);

// টাইপিং লেখা
function typeText() {
  var tag = document.querySelector("#welcome .info");
  if (!tag) return;
  var text = "Practice today, shine tomorrow! ✨";
  var chars = Array.from(text), i = 0;
  tag.textContent = "";
  var t = setInterval(function () {
    tag.textContent += chars[i++];
    if (i >= chars.length) clearInterval(t);
  }, 70);
}

// ক্লিকের শব্দ
var audio;
document.addEventListener("click", function (e) {
  if (!e.target.closest("button, #mode, #tools span")) return;
  audio = audio || new AudioContext();
  var o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = 880;
  g.gain.setValueAtTime(0.08, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.15);
  o.connect(g);
  g.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.15);
});
var startVoice = start;
start = function () {
  startVoice();
  var name = document.getElementById("uname").value.trim() || "friend";
  var words = "Hello " + name + "! Welcome to your practice zone. " +
    "Choose a topic and start practicing. Best of luck!";
  if (!window.speechSynthesis) {
    alert("Voice works in Chrome, not in this preview.");
    return;
  }
  speechSynthesis.cancel();
  var voice = new SpeechSynthesisUtterance(words);
  voice.lang = "en-US";
  voice.rate = 0.95;
  speechSynthesis.speak(voice);
};
function season(month) {
  // 0 = জানুয়ারি ... 11 = ডিসেম্বর
  if (month == 11 || month == 0) return { name: "winter", icons: ["❄","❅","•"] };
  if (month <= 2) return { name: "spring", icons: ["🌸","🌼","🦋"] };
  if (month <= 4) return { name: "summer", icons: ["✨","🍃"] };
  if (month <= 8) return { name: "rainy", icons: ["💧"] };
  return { name: "autumn", icons: ["🍂","🍁","🤍"] };
}

var s = season(new Date().getMonth());
document.body.insertAdjacentHTML("beforeend",
  "<div id='ground' class='" + s.name + "'></div>");
if (s.name == "summer")
  document.body.insertAdjacentHTML("beforeend", "<div id='sun'>☀️</div>");

setInterval(function () {
  var p = document.createElement("span");
  p.className = "drop";
  p.textContent = s.icons[Math.floor(Math.random() * s.icons.length)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = 10 + Math.random() * 14 + "px";
  document.body.appendChild(p);
  var time = s.name == "rainy" ? 1200 : 6000 + Math.random() * 4000;
  p.animate(
    [{ transform: "translate(0,0) rotate(0deg)" },
     { transform: "translate(" + (s.name == "rainy" ? -20 : 60) +
       "px,105vh) rotate(" + (s.name == "rainy" ? 0 : 360) + "deg)" }],
    { duration: time });
  setTimeout(function () { p.remove(); }, time);
}, s.name == "rainy" ? 80 : 350);
var seasonLines = {
  winter: "❄️ Misty mornings and fresh minds: winter is a lovely time to practice.",
  spring: "🌸 Spring brings new flowers. Let it bring you new skills too.",
  summer: "☀️ Warm days, sweet mangoes and a little practice every day.",
  rainy: "🌧️ Let the rain fall outside while your grammar grows inside.",
  autumn: "🍂 White kash flowers and clear skies: a perfect time to revise."
};

var line = document.createElement("p");
line.className = "season-line";
line.textContent = seasonLines[s.name];
document.querySelector("#welcome .info").after(line);
function clean(t, strict) {
  t = t.replace(/['']/g, "'").replace(/[""]/g, '"')
    .replace(/\s+/g, " ").trim();
  return strict ? t : t.toLowerCase().replace(/[.,!?]+$/, "");
}

var tuneBox;
function tune(ok) {
  tuneBox = tuneBox || new AudioContext();
  (ok ? [523, 659, 784, 1047] : [300, 200]).forEach(function (f, n) {
    var o = tuneBox.createOscillator(), g = tuneBox.createGain();
    var t = tuneBox.currentTime + n * 0.15;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.15, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.connect(g);
    g.connect(tuneBox.destination);
    o.start(t);
    o.stop(t + 0.2);
  });
}

answer = function (i) {
  var r = document.getElementById("r" + i);
  if (r.innerHTML) { r.innerHTML = ""; return; }

  var ta = document.querySelector('#box textarea[data-key$="-' + i + '"]');
  var k = Number(ta.dataset.key.split("-")[0]);
  var right = String(list[i]).trim();
  var written = k == 2 || k == 3;
  var mine = clean(ta.value, k == 2);

  if (mine) {
    var ok;
    if (k == 2) {
      var noName = right.replace(/^[^:"]{1,20}:\s*/, "");
      ok = mine == clean(right, true) || mine == clean(noName, true);
    } else if (k == 3) {
      ok = mine == clean(right);
    } else {
      ok = right.split("/").some(function (a) { return clean(a) == mine; });
    }
    var mark = document.createElement("span");
    mark.className = ok ? "right" : "wrong";
    mark.textContent = ok ? "✔ Right" : "✘ Wrong";
    r.appendChild(mark);
    if (written) tune(ok);
  }

  var show = document.createElement("div");
  show.textContent = "Answer: " + right;
  r.appendChild(show);
};
tune = function (ok) {
  tuneBox = tuneBox || new (window.AudioContext || window.webkitAudioContext)();
  tuneBox.resume().then(function () {
    (ok ? [523, 659, 784, 1047] : [350, 250, 180]).forEach(function (f, n) {
      var o = tuneBox.createOscillator(), g = tuneBox.createGain();
      var t = tuneBox.currentTime + n * 0.18;
      o.type = "square";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g);
      g.connect(tuneBox.destination);
      o.start(t);
      o.stop(t + 0.26);
    });
  });
};
var loaderBox = document.getElementById("loader");
if (loaderBox) {
  loaderBox.insertAdjacentHTML("beforeend",
    "<div id='bar'><div id='fill'></div></div>");
  var label = loaderBox.querySelector("p");
  var percent = 0;
  var loading = setInterval(function () {
    percent += 2;
    document.getElementById("fill").style.width = percent + "%";
    label.textContent = "Loading... " + percent + "%";
    if (percent >= 100) clearInterval(loading);
  }, 100);
}
// ধীরে চলা লোডিং
(function () {
  var box = document.getElementById("loader");
  if (!box || !document.getElementById("fill")) return;
  if (window.loading) clearInterval(loading);

  // পুরোনো টাইমার যেন লোডিং পর্দা আগেই না সরায়
  document.body.insertAdjacentHTML("afterbegin",
    "<div id='loader' style='display:none'></div>");

  var text = box.querySelector("p");
  var fill = document.getElementById("fill");
  var done = 0;
  var slow = setInterval(function () {
    done++;
    fill.style.width = done + "%";
    text.textContent = "Loading... " + done + "%";
    if (done >= 100) {
      clearInterval(slow);
      setTimeout(function () {
        box.remove();
        typeText();
      }, 400);
    }
  }, 60);
})();
start = startVoice; // ভয়েস বন্ধ
// নাম ছাড়া ঢোকা যাবে না
var enter = start;
start = function () {
  var input = document.getElementById("uname");
  var warn = document.getElementById("warn");
  if (!warn) {
    input.insertAdjacentHTML("afterend", "<p id='warn'></p>");
    warn = document.getElementById("warn");
  }
  if (!input.value.trim()) {
    warn.textContent = "Please write your name first!";
    input.focus();
    return;
  }
  warn.textContent = "";
  enter();
};
// স্কোর কার্ড, অগ্রগতি বার, কনফেটি
var results = {}, lastPass = null;

function setupExtras() {
  var box = document.getElementById("box");
  var pass = box.querySelector(".pass");
  if (!pass || !box.querySelector("textarea") || pass === lastPass) return;
  lastPass = pass;
  results = {};
  pass.insertAdjacentHTML("beforebegin",
    "<div id='prog'><div></div></div><p id='ptext'></p>");
  setTimeout(function () {
    box.insertAdjacentHTML("beforeend", "<div id='score'></div>");
    progress();
  }, 0);
}
new MutationObserver(setupExtras).observe(
  document.getElementById("box"), { childList: true });

function progress() {
  var all = document.querySelectorAll("#box textarea");
  var bar = document.querySelector("#prog div");
  if (!bar || !all.length) return;
  var n = Array.from(all).filter(function (t) { return t.value.trim(); }).length;
  bar.style.width = (n / all.length * 100) + "%";
  document.getElementById("ptext").textContent =
    "📊 Written: " + n + " / " + all.length;
}
document.addEventListener("input", progress);

var plainAnswer = answer;
answer = function (i) {
  plainAnswer(i);
  var r = document.getElementById("r" + i);
  var mark = r.querySelector(".right, .wrong");
  if (!mark) return;
  results[i] = mark.classList.contains("right");

  var total = document.querySelectorAll("#box textarea").length;
  var got = Object.keys(results).filter(function (k) { return results[k]; }).length;
  var pc = got / total;
  var stars = pc >= 0.8 ? "⭐⭐⭐" : pc >= 0.5 ? "⭐⭐" : got ? "⭐" : "";
  var card = document.getElementById("score");
  if (card) card.innerHTML = "🏅 You got " + got + "/" + total + "<br>" + stars;
  if (got == total && Object.keys(results).length == total) party();
};

function party() {
  for (var n = 0; n < 90; n++) {
    var c = document.createElement("div");
    c.style.cssText = "position:fixed;top:-15px;z-index:40;width:8px;height:14px;" +
      "pointer-events:none;left:" + Math.random() * 100 + "%;background:hsl(" +
      Math.random() * 360 + ",90%,60%)";
    document.body.appendChild(c);
    c.animate([{ transform: "translateY(0)" },
      { transform: "translateY(110vh) rotate(720deg)" }],
      { duration: 2000 + Math.random() * 2000, fill: "forwards" });
    setTimeout(c.remove.bind(c), 4000);
  }
}

// Focus মোড
document.body.insertAdjacentHTML("beforeend", "<div id='focus'>🎯 Focus</div>");
document.getElementById("focus").onclick = function () {
  var on = document.body.classList.toggle("focus");
  this.textContent = on ? "✨ Effects" : "🎯 Focus";
};
setInterval(function () {
  var badge = document.getElementById("badge");
  if (!badge) {
    document.body.insertAdjacentHTML("beforeend", "<div id='badge'></div>");
    badge = document.getElementById("badge");
  }
  var areas = document.querySelectorAll("#box textarea");
  if (!areas.length) { badge.style.display = "none"; return; }

  var got = 0;
  areas.forEach(function (area, i) {
    var r = document.getElementById("r" + i);
    if (r && r.querySelector(".right")) area.dataset.ok = "1";
    if (r && r.querySelector(".wrong")) area.dataset.ok = "0";
    if (area.dataset.ok == "1") got++;
  });

  badge.style.display = "block";
  badge.textContent = "🏅 Score: " + got + " / " + areas.length;

  if (got == areas.length && !areas[0].dataset.party) {
    areas[0].dataset.party = "1";
    for (var n = 0; n < 90; n++) {
      var c = document.createElement("div");
      c.style.cssText = "position:fixed;top:-15px;z-index:40;width:8px;" +
        "height:14px;pointer-events:none;left:" + Math.random() * 100 +
        "%;background:hsl(" + Math.random() * 360 + ",90%,60%)";
      document.body.appendChild(c);
      c.animate([{ transform: "translateY(0)" },
        { transform: "translateY(110vh) rotate(720deg)" }],
        { duration: 2000 + Math.random() * 2000, fill: "forwards" });
      setTimeout(c.remove.bind(c), 4000);
    }
  }
}, 400);
