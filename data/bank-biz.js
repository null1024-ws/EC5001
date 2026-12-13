const BIZ = [
{
  id: "l1-knowledge",
  ex: 1,
  topic: "Data, information, knowledge",
  type: "mcq",
  stem: "Lecture 1’s three-term list defines knowledge as which of the following?",
  options: [
    { k: "A", t: "Raw facts that are unformatted and have no meaning", fb: "That is the slide’s definition of data, not knowledge." },
    { k: "B", t: "Data that has been processed and made meaningful", fb: "That is the slide’s definition of information." },
    { k: "C", t: "The ability to understand information in order to make decisions and predictions", ok: true },
    { k: "D", t: "A formatted report stored in a relational table", fb: "A formatted report is still information. Knowledge, on this slide, is the ability to use information for decisions and predictions." }
  ],
  answer: "C",
  why: "The three-term slide says data is raw, unformatted, and useless by itself; information is data processed into something meaningful; knowledge is the ability to understand information so as to make decisions and predictions.",
  tip: "The neighbouring two-column slide stops at data versus information and never mentions knowledge. If the question has three terms, knowledge is the decision-making one.",
  ref: "Lecture 1 · data, information, and knowledge",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.18" }]
},
{
  id: "l1-data-wording",
  ex: 1,
  topic: "Data versus information",
  type: "tf",
  stem: "On the slide “Information systems: Turn Data into Information”, data is described as raw material and as unformatted information that generally has no context, and information is described as formatted information and as data given context.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "That pairing is exactly the two-column slide. A later slide uses harsher wording for data (“no meaning, useless”), but it does not cancel this one." }
  ],
  answer: "A",
  why: "The two-column slide pairs raw material, unformatted information, and no context with processed material, formatted information, and data given context. The next slide adds knowledge, and it calls data “just raw facts, unformatted, no meaning, useless”.",
  tip: "Both wordings are on the slides. “Unformatted information” is the table. “No meaning, useless” is the three-term list.",
  ref: "Lecture 1 · turn data into information",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.17" }]
},
{
  id: "l1-levels",
  ex: 1,
  topic: "Three levels of value",
  type: "mcq",
  stem: "Lecture 1 matches three levels of strategic value to examples. Which matching is the one on the slide?",
  options: [
    { k: "A", t: "Operational = dashboards; managerial = inventory systems; strategic = filing cabinets", fb: "Inventory systems are the operational example. Dashboards are managerial. Filing cabinets are a pre-computer history point, not a strategic example." },
    { k: "B", t: "Operational = day-to-day inventory systems; managerial = reporting dashboards; strategic = forecasting with AI predictive analytics", ok: true },
    { k: "C", t: "Operational = AI forecasting; managerial = inventory; strategic = dashboards", fb: "That reverses the slide. Forecasting is the strategic example, inventory the operational one, dashboards the managerial one." },
    { k: "D", t: "All three levels mean the same thing: cutting cost", fb: "The slide separates routine automation, real-time reporting, and long-term prediction." }
  ],
  answer: "B",
  why: "Operational is day-to-day work such as inventory systems. Managerial is reporting such as dashboards. Strategic is forecasting such as AI predictive analytics. Amazon’s recommendation engines and the WeChat ecosystem are named later as competitive-edge examples, not as these three levels.",
  tip: "Order them by time horizon: today, the report, the forecast.",
  ref: "Lecture 1 · strategic value in organisations",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.21" }]
},
{
  id: "l1-dx",
  ex: 1,
  topic: "Digital transformation",
  type: "multi",
  stem: "Which of the following does Lecture 1 list as benefits of digital transformation? Select all that apply.",
  options: [
    { k: "A", t: "Increased operational efficiency", ok: true, fb: "One of the four benefits on the impact slide." },
    { k: "B", t: "Enhanced customer experience", ok: true, fb: "One of the four. The definition also says the focus is agility and customer experience." },
    { k: "C", t: "Improved data-driven decision making", ok: true, fb: "One of the four benefits." },
    { k: "D", t: "Greater agility and innovation", ok: true, fb: "The fourth benefit." },
    { k: "E", t: "Elimination of all regulation, including GDPR", fb: "Not a benefit on the slide. GDPR is named later as an example of cross-border regulatory difference, not as something transformation removes." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The impact slide lists exactly four benefits: operational efficiency, customer experience, data-driven decision making, and agility and innovation. The definition is using digital tech to fundamentally change business operations and value delivery, and it focuses on agility and customer experience. AI, cloud computing, and advanced data analytics are the key drivers, a separate line.",
  tip: "Drivers (AI, cloud, analytics) are not the same list as the four benefits.",
  ref: "Lecture 1 · digital transformation",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.22–23" }]
},
{
  id: "l1-deploy",
  ex: 1,
  topic: "Deploying e-commerce",
  type: "fill",
  stem: "Lecture 1’s four managerial steps for deploying e-commerce, in order. Use the slide’s short names.",
  blanks: [
    { label: "1", hint: "identify requirements", accept: ["assess needs", "assess need", "评估需求"] },
    { label: "2", hint: "choose the technology", accept: ["select tech", "select technology", "choose tech", "选择技术"] },
    { label: "3", hint: "adoption", accept: ["train users", "train user", "培训用户"] },
    { label: "4", hint: "track outcomes", accept: ["monitor roi", "monitor return on investment", "监控roi", "监测roi"] }
  ],
  why: "The four steps are Assess needs (identify business requirements and objectives), Select tech, Train users, and Monitor ROI. The Lecture 2 recap retitles the same four steps “Deploying IS”; it is not a second model. The challenges named beside them are resistance to change and cybersecurity.",
  tip: "Needs, tech, users, ROI. Same four whether the title says e-commerce or IS.",
  ref: "Lecture 1 · deploying e-commerce",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.37" }]
},
{
  id: "l1-privacy",
  ex: 1,
  topic: "Information privacy",
  type: "mcq",
  stem: "How does Lecture 1 define information privacy?",
  options: [
    { k: "A", t: "The right to copy digital music for personal use", fb: "Copying music is an intellectual-property bullet, not the privacy definition." },
    { k: "B", t: "What information an individual should have to reveal to others", ok: true },
    { k: "C", t: "A database of what people want, buy, like, and whom they know", fb: "That sentence defines “the database of intentions” on the information-property slide. It is not the privacy definition." },
    { k: "D", t: "Encryption of data in transit and at rest", fb: "Encryption appears in the later security lecture, under confidentiality. Lecture 1’s privacy line is about what a person should have to reveal." }
  ],
  answer: "B",
  why: "The privacy slide says information privacy is concerned with what information an individual should have to reveal to others. The Amazon anecdote (the site greets you by name) is the illustration. The database-of-intentions sentence is a different slide.",
  tip: "Privacy = what you should have to reveal. Database of intentions = wants, purchases, likes, location, and whom you know.",
  ref: "Lecture 1 · information privacy",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.28" }]
},
{
  id: "l1-ethics",
  ex: 1,
  topic: "Code of ethical conduct",
  type: "multi",
  stem: "The Computer Ethics Institute guidelines on the Lecture 1 slide include which of these prohibitions? Select all that apply.",
  options: [
    { k: "A", t: "Snooping in other people’s files", ok: true, fb: "One of the seven prohibitions." },
    { k: "B", t: "Using a computer to bear false witness", ok: true, fb: "The slide’s wording, not “spreading malware”." },
    { k: "C", t: "Copying or using proprietary software without authorisation or compensation", ok: true, fb: "One of the seven prohibitions." },
    { k: "D", t: "Appropriating other people’s intellectual output", ok: true, fb: "The last prohibition on the slide." },
    { k: "E", t: "Refusing to think about the social consequences of programs you write", fb: "Thinking about social consequences is a recommendation, phrased positively, not one of the prohibitions." },
    { k: "F", t: "Failing to register a copyright before publishing", fb: "Not on this slide. Copyright registration is a Part II legal point, and even there registration is optional." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The slide lists seven prohibitions (harm, interfering with others’ work, snooping, stealing, bearing false witness, unauthorised copying of proprietary software, appropriating others’ intellectual output) and two recommendations (think about social consequences; use a computer with consideration and respect). It does not call the list the Ten Commandments.",
  tip: "Seven don’ts and two do’s. The do’s are social consequences and respect.",
  ref: "Lecture 1 · Computer Ethics Institute",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.32" }]
},
{
  id: "l1-iot",
  ex: 1,
  topic: "Internet of Things",
  type: "tf",
  stem: "Lecture 1 defines the Internet of Things as a network of a broad range of physical objects that can automatically share data over the Internet, and says the Industrial Internet of Things enables the convergence of information technology and operations technology.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "Both sentences are on the IoT definition slide. IT and OT are not spelled out further." }
  ],
  answer: "A",
  why: "That is the only definition the Lecture 1 IoT page gives. The previous page is a title plus a video link. “Agentic AI” and “Physical AI (Robotics)” are a separate AI bullet, not the IoT definition.",
  tip: "IoT = physical objects that share data on their own. IIoT = IT meets OT.",
  ref: "Lecture 1 · Internet of Things",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.14" }]
},
{
  id: "l1-green",
  ex: 1,
  topic: "Sustainable IS",
  type: "mcq",
  stem: "On Lecture 1’s traditional-versus-sustainable comparison, which row is correct?",
  options: [
    { k: "A", t: "Energy use: traditional is AI-optimised low; sustainable is high", fb: "The slide says the opposite: traditional energy use is high, sustainable is AI-optimised low." },
    { k: "B", t: "Data centres: traditional are carbon-heavy; sustainable are green-powered. Outcomes: traditional are wasteful; sustainable are eco-efficient", ok: true },
    { k: "C", t: "Outcomes: traditional are eco-efficient; sustainable are wasteful", fb: "Wasteful is the traditional cell. Eco-efficient is the sustainable cell." },
    { k: "D", t: "The slide says sustainable computing raises energy use in exchange for speed", fb: "The sustainable column is lower energy, green-powered centres, and eco-efficient outcomes." }
  ],
  answer: "B",
  why: "The table has three rows. Energy use: high versus AI-optimised low. Data centres: carbon-heavy versus green-powered. Outcomes: wasteful versus eco-efficient. The focus phrases beside it are green computing, energy-efficient AI models, and a circular economy in tech hardware.",
  tip: "Three rows only. ESG is named once and not unpacked.",
  ref: "Lecture 1 · sustainability comparison",
  slide: [{ deck: "Lecture 1 Overview", file: "EC5001_Lecture1_2026.pdf", page: "p.36" }]
},
{
  id: "l2-pest-place",
  ex: 2,
  topic: "PEST",
  type: "mcq",
  stem: "Lecture 2 places PEST analysis on which environment, and for what job?",
  options: [
    { k: "A", t: "The micro-environment, to judge how attractive an industry is", fb: "That is Porter’s five forces: competitive landscape, micro-environment, industry attractiveness." },
    { k: "B", t: "The macro-environment, the “big picture” of forces of change a business is exposed to", ok: true },
    { k: "C", t: "A single business unit, bridging internal and external analyses", fb: "That sentence is SWOT. SWOT focuses on a business unit, a proposition, or an idea, and it bridges internal and external analyses. PEST is the macro-environment tool." },
    { k: "D", t: "Only the internal environment, listing strengths and weaknesses", fb: "Strengths and weaknesses are the internal half of SWOT. PEST is external and macro." }
  ],
  answer: "B",
  why: "The slides say PEST is the big picture and sit it on the macro-environment. Five forces sit on the micro-environment. SWOT focuses on a business unit, a proposition, or an idea, and bridges internal and external analyses.",
  tip: "Macro = PEST. Micro = five forces (and the canvas is drawn there). SWOT bridges.",
  ref: "Lecture 2 · where each tool sits",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.15" }]
},
{
  id: "l2-pest-s",
  ex: 2,
  topic: "PEST letters",
  type: "mcq",
  stem: "What do the four letters of PEST stand for on the Lecture 2 slides?",
  options: [
    { k: "A", t: "Political, Economic, Social, Technological", fb: "The S word on the slide is longer than “Social”." },
    { k: "B", t: "Political, Economic, Socio-cultural, Technological", ok: true },
    { k: "C", t: "Political, Environmental, Social, Technological", fb: "Environmental is named later as a PESTEL add-on, not as the E in PEST. E is Economic." },
    { k: "D", t: "Product, Economic, Socio-cultural, Technological", fb: "P is Political: policies, legislation, property rights, corruption, taxation." }
  ],
  answer: "B",
  why: "PEST is Political, Economic, Socio-cultural, and Technological. The variations slide names PESTL, PESTEL, and STEEPL and adds Legal and Environmental as extra factors, without defining them.",
  tip: "Say socio-cultural, not social. Legal and environmental are the PESTEL extras, and they are not defined.",
  ref: "Lecture 2 · PEST",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.15" }]
},
{
  id: "l2-pest-item",
  ex: 2,
  topic: "PEST checklists",
  type: "mcq",
  stem: "A checklist item says “stability of key exchange rates” and “customers’ levels of disposable income”. Which PEST factor do those belong to?",
  options: [
    { k: "A", t: "Political", fb: "Political items include property rights, the rule of law, corruption, pending legislation, and taxation." },
    { k: "B", t: "Economic", ok: true },
    { k: "C", t: "Socio-cultural", fb: "Socio-cultural items include age profile, generational attitudes, taboos, religious beliefs, and lifestyle." },
    { k: "D", t: "Technological", fb: "Technological items include new technologies you could use, and competitors’ access to technology that could redefine their products." }
  ],
  answer: "B",
  why: "Exchange rates, disposable income, unemployment, and access to credit are on the economic checklist. The economic slides also contrast a booming economy with a recession, via consumer confidence.",
  tip: "Money and jobs = economic. Laws and corruption = political. Age, taboos, lifestyle = socio-cultural. Competitors’ new tech = technological.",
  ref: "Lecture 2 · economic factors",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.18–19" }]
},
{
  id: "l2-buyer",
  ex: 2,
  topic: "Buyer power",
  type: "mcq",
  stem: "On the Lecture 2 definition, buyer power is high when which of the following is true?",
  options: [
    { k: "A", t: "Buyers have many choices", ok: true },
    { k: "B", t: "Buyers have few choices", fb: "Few choices is when buyer power is low. The supplier-power slide then says supplier power is high when buyers have few choices." },
    { k: "C", t: "Entry barriers are a service feature customers have come to expect", fb: "That is the lecture’s definition of an entry barrier, under threat of new entrants." },
    { k: "D", t: "Competition among existing rivals is complacent", fb: "Complacent competition is when rivalry is low." }
  ],
  answer: "A",
  why: "Buyer power is high when buyers have many choices and low when their choices are few. Netflix (keeping your movie list) and Apple iTunes (buying and managing your music) are the lock-in examples. The summary gloss is “demanding lower prices”.",
  tip: "Many choices for the buyer = high buyer power. The supplier slide calls itself the opposite and still talks about buyers’ choices.",
  ref: "Lecture 2 · buyer power",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.29" }]
},
{
  id: "l2-supplier",
  ex: 2,
  topic: "Supplier power",
  type: "tf",
  stem: "The Lecture 2 supplier-power slide says supplier power is high when buyers have few choices and low when choices are many, and it calls this the opposite of buyer power.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "The sentence really is written in terms of buyers’ choices. Do not “correct” it into a sentence about how many suppliers there are. Supplier concentration appears only in the Week 4 tutorial." }
  ],
  answer: "A",
  why: "The slide’s words are “high when buyers have few choices and low when choices are many” and “the opposite of buyer power”. The Week 4 tutorial adds different factors: supplier concentration, raw-material alternatives, and vendor switching costs.",
  tip: "Lecture wording: count the buyers’ choices. Tutorial wording: concentration, substitutes for the input, and vendor switching costs.",
  ref: "Lecture 2 · supplier power",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.30" }]
},
{
  id: "l2-barrier",
  ex: 2,
  topic: "Entry barrier",
  type: "mcq",
  stem: "How does Lecture 2 define an entry barrier?",
  options: [
    { k: "A", t: "A large capital requirement that keeps small firms out", fb: "Capital is not the lecture’s definition. “Reduced capital needs” appears later as a reason the threat of new entrants rises in digital commerce." },
    { k: "B", t: "A service feature that customers have come to expect and that an entering organisation must offer", ok: true },
    { k: "C", t: "A cost that makes buyers reluctant to switch to another service", fb: "That is switching cost, defined under threat of substitutes." },
    { k: "D", t: "A legal monopoly granted by a patent", fb: "Patents are a Part II legal topic. They are not this definition." }
  ],
  answer: "B",
  why: "The threat of new entrants is high when it is easy to enter and low when entry barriers are significant. An entry barrier is defined as a service feature customers have come to expect. The example is banking: ATMs and online bill pay.",
  tip: "Expected service feature, not “lots of capital”. The banking example is ATMs and online bill pay.",
  ref: "Lecture 2 · threat of new entrants",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.32" }]
},
{
  id: "l2-switch",
  ex: 2,
  topic: "Switching cost",
  type: "mcq",
  stem: "Where does Lecture 2 define switching cost, and what does it say?",
  options: [
    { k: "A", t: "Under threat of substitutes: a cost that makes buyers reluctant to switch to another service", ok: true },
    { k: "B", t: "Under supplier power: the cost a vendor charges to change a contract", fb: "Vendor switching costs are a Week 4 tutorial factor under suppliers, not the lecture definition." },
    { k: "C", t: "Under rivalry: the cost of leaving an industry", fb: "Exit barriers appear in the tutorial’s rivalry prompt, not as this definition." },
    { k: "D", t: "The lecture never defines the term", fb: "It does, in one sentence, on the substitutes slide." }
  ],
  answer: "A",
  why: "Threat of substitutes is high when buyers have many alternatives. Switching costs can reduce that threat. A switching cost is a cost that makes buyers reluctant to switch to another service.",
  tip: "Lecture: switching cost lives under substitutes. Tutorial: substitutes means outside-the-industry alternatives, not direct rivals.",
  ref: "Lecture 2 · substitutes",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.31" }]
},
{
  id: "l2-sub-out",
  ex: 2,
  topic: "Substitutes in the tutorial",
  type: "tf",
  stem: "The Week 4 Porter tutorial says the threat of substitutes means outside-the-industry alternatives, not direct rivals.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "That outside-the-industry sentence is in the tutorial. The lecture says the threat is high when buyers have many alternatives, and it defines switching cost there. It does not add the outside-the-industry line." }
  ],
  answer: "A",
  why: "The tutorial tells you to treat substitutes as outside-the-industry alternatives, not direct rivals, and to look at relative price-performance. Direct competition belongs under rivalry. The lecture’s own definition is the high/low alternatives rule plus switching cost.",
  tip: "If the question says “tutorial”, use the outside-the-industry line. If it says “lecture definition”, use many versus few alternatives.",
  ref: "Tutorial Week 4 · threat of substitutes",
  slide: [{ deck: "Tutorial Week 4", file: "EC5001_Tutorial_Week_4.pdf", page: "p.5–6" }]
},
{
  id: "l2-swot",
  ex: 2,
  topic: "SWOT",
  type: "multi",
  stem: "Lecture 2’s SWOT lists products, pricing, skills, brands, and processes as internal factors, and politics, law, and competition as external factors. Which statements match the slide? Select all that apply.",
  options: [
    { k: "A", t: "Strengths and weaknesses are the internal half", ok: true, fb: "Internal and positive = strengths. Internal and negative = weaknesses." },
    { k: "B", t: "Opportunities and threats are the external half", ok: true, fb: "External and positive = opportunities. External and negative = threats." },
    { k: "C", t: "SWOT focuses on a business unit, a proposition, or an idea, and bridges internal and external analyses", ok: true, fb: "That is the purpose sentence. Do not reduce SWOT to “internal only” because of where the diagram draws the box." },
    { k: "D", t: "A strength is an external trend the firm does not control", fb: "External trends are opportunities or threats. Strengths are internal advantages." },
    { k: "E", t: "SWOT replaces PEST and is only about the macro-environment", fb: "PEST is the macro tool. SWOT bridges internal and external and is about a business unit, proposition, or idea." }
  ],
  answer: ["A", "B", "C"],
  why: "The matrix is internal +/− = strengths/weaknesses, and external +/− = opportunities/threats. The purpose line says SWOT focuses on a business unit, a proposition, or an idea, and bridges internal and external analyses.",
  tip: "Sign and side: inside and good = strength; outside and bad = threat.",
  ref: "Lecture 2 · SWOT",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.40–41" }]
},
{
  id: "l2-niche",
  ex: 2,
  topic: "Generic strategies",
  type: "mcq",
  stem: "Lecture 2’s three generic strategies are cost leadership, differentiation, and which third strategy, defined how?",
  options: [
    { k: "A", t: "Focus strategy: be the lowest cost producer in the whole industry", fb: "The slides never say “focus”. Lowest cost in the industry is cost leadership. The third name is niche, and it is a narrow segment." },
    { k: "B", t: "Niche strategy: pick a narrow segment and be the best in quality, speed, or cost in that market", ok: true },
    { k: "C", t: "Platform strategy: orchestrate an ecosystem", fb: "Platform is a business-model type later in the lecture, not one of the three generic strategies." },
    { k: "D", t: "Niche strategy: offer different product features to the mass market", fb: "Offering different products, services, or product features is differentiation, labelled “product uniqueness”. Niche is a narrow-scope segment. The slide does not say differentiation is only for a mass market." }
  ],
  answer: "B",
  why: "Cost leadership means producing at the lowest cost in the industry (label: low cost). Differentiation means offering different products, services, or features (label: product uniqueness). Niche means selecting a narrow segment and being best in quality, speed, or cost there. The slide says a sustained advantage comes from performing activities differently than a competitor.",
  tip: "The third word is niche, not focus. Being best on cost inside the niche is still the niche strategy. Cost leadership is a different strategy: the lowest cost in the whole industry.",
  ref: "Lecture 2 · generic strategies",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.49" }]
},
{
  id: "l2-longtail",
  ex: 2,
  topic: "Long tail",
  type: "mcq",
  stem: "Lecture 2 attaches the long-tail effect to which strategy, and why does it say the effect works online?",
  options: [
    { k: "A", t: "Cost leadership, because edge computing cuts latency", fb: "Edge computing is the digital example for cost leadership. The long-tail sentence is in the niche bullet." },
    { k: "B", t: "Niche strategy, because low distribution costs let a platform sell to small, dispersed segments", ok: true },
    { k: "C", t: "Differentiation, because recommendation engines raise loyalty", fb: "Recommendation engines are the differentiation example. They are not the long-tail sentence." },
    { k: "D", t: "All three equally, as a synonym for network effects", fb: "The sentence is specifically under niche. Network effects are named elsewhere and not defined." }
  ],
  answer: "B",
  why: "The niche bullet says the long-tail effect amplifies niche strategies in digital markets by enabling profitable sales of niche products through online platforms, where low distribution costs allow serving small, dispersed customer segments.",
  tip: "Long tail = niche + low distribution cost. Edge computing = cost leadership. Recommendation engines = differentiation.",
  ref: "Lecture 2 · digital applications of the three strategies",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.50" }]
},
{
  id: "l2-primary",
  ex: 2,
  topic: "Value chain",
  type: "fill",
  stem: "Name the five primary activities on Lecture 2’s value chain, in the slide’s order.",
  blanks: [
    { label: "1", hint: "receiving inputs", accept: ["inbound logistics", "inbound", "入站物流"] },
    { label: "2", hint: "production", accept: ["operations", "operation", "运营", "生产"] },
    { label: "3", hint: "distribution", accept: ["outbound logistics", "outbound", "出站物流"] },
    { label: "4", hint: "promotion", accept: ["marketing/sales", "marketing and sales", "marketing", "sales", "市场营销"] },
    { label: "5", hint: "support after sale", accept: ["service", "服务"] }
  ],
  why: "Primary activities, with the slide’s parentheticals: inbound logistics (receiving inputs), operations (production), outbound logistics (distribution), marketing/sales (promotion), service (support). The other column is called secondary activities, not “support activities”: procurement, HR management, technology development, infrastructure.",
  tip: "Primary runs from inbound logistics (receiving inputs) to service (support). Procurement is secondary, even though it sounds like inbound.",
  ref: "Lecture 2 · value chain",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.52" }]
},
{
  id: "l2-secondary",
  ex: 2,
  topic: "Secondary activities",
  type: "mcq",
  stem: "Which activity does Lecture 2 put in the secondary column of the value chain?",
  options: [
    { k: "A", t: "Inbound logistics", fb: "Inbound logistics is primary: receiving inputs." },
    { k: "B", t: "Procurement", ok: true },
    { k: "C", t: "Operations", fb: "Operations is primary: production." },
    { k: "D", t: "Service", fb: "Service is primary: support." }
  ],
  answer: "B",
  why: "Secondary activities are procurement (sourcing), HR management (talent), technology development (R&D), and infrastructure (management). The smart-contract example on the same slide is a self-executing procurement contract that pays when delivery is verified.",
  tip: "The column title is Secondary Activities. The caption calls them supporting functions. Procurement is in that column.",
  ref: "Lecture 2 · value chain",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.52" }]
},
{
  id: "l2-bizmodel",
  ex: 2,
  topic: "Business-model types",
  type: "mcq",
  stem: "Using only Lecture 2’s definitions, which statement separates the types correctly?",
  options: [
    { k: "A", t: "E-commerce sells directly to consumers or businesses; a marketplace lets many buyers and sellers transact and earns fees or commissions", ok: true },
    { k: "B", t: "Freemium means a free service paid for by targeted ads; advertising means a free tier plus a paid tier", fb: "That swaps them. Freemium is free basic plus paid premium. Advertising is a free service funded by targeted ads based on user data." },
    { k: "C", t: "A platform is defined as a one-time sale of a downloaded file", fb: "A platform facilitates two or more interdependent groups (buyers and sellers, developers and users), creates value through network effects, and earns fees, subscriptions, or ads." },
    { k: "D", t: "Subscription and advertising are revenue-model names only, and are not business-model types", fb: "Both words appear in the six business-model types and, under slightly different names, in the six revenue types. They are not the same list." }
  ],
  answer: "A",
  why: "The six types are e-commerce (direct sale), subscription (recurring fee), freemium (free basic, paid premium), marketplace (many buyers and sellers; fees or commissions), advertising (free service, targeted ads), and platform (interdependent groups, network effects, fees or subscriptions or ads).",
  tip: "Direct sale versus many-to-many versus interdependent groups. Do not merge this list with the revenue-model list.",
  ref: "Lecture 2 · types of business models",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.57–58" }]
},
{
  id: "l2-revenue",
  ex: 2,
  topic: "Revenue models",
  type: "multi",
  stem: "Lecture 2 defines a revenue model as the way a firm generates income, and lists six common types. Which of these are on that revenue list? Select all that apply.",
  options: [
    { k: "A", t: "Sales", ok: true, fb: "One of the six revenue types." },
    { k: "B", t: "Transaction fees", ok: true, fb: "One of the six." },
    { k: "C", t: "Affiliate fees", ok: true, fb: "On the revenue list, and not one of the six business-model types." },
    { k: "D", t: "Licensing fees", ok: true, fb: "On the revenue list, and not one of the six business-model types." },
    { k: "E", t: "Freemium", fb: "Freemium is a business-model type (free basic, paid premium), not one of the six revenue-type names." },
    { k: "F", t: "Marketplace", fb: "Marketplace is a business-model type. The revenue list does not use that word." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The six revenue types are sales, transaction fees, subscription fees, advertising fees, affiliate fees, and licensing fees. Timing is split into one-time transaction revenues and recurring revenues. Affiliate fees and licensing fees have no twin in the business-model-type list.",
  tip: "If the word is “fees”, it is probably the revenue list. Freemium, marketplace, platform, and e-commerce are business-model types.",
  ref: "Lecture 2 · revenue models",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.59" }]
},
{
  id: "l2-canvas",
  ex: 2,
  topic: "Business Model Canvas",
  type: "multi",
  stem: "The Business Model Canvas figure in Lecture 2 prints nine blocks. Which of the following are among those blocks? Select all that apply.",
  options: [
    { k: "A", t: "Customer Segments", ok: true, fb: "Right-hand block on the canvas figure." },
    { k: "B", t: "Value Propositions", ok: true, fb: "Centre block." },
    { k: "C", t: "Channels", ok: true, fb: "Block under customer relationships, on the right." },
    { k: "D", t: "Revenue Streams", ok: true, fb: "Bottom-right block, paired with cost structure on the bottom left." },
    { k: "E", t: "Key Partners", ok: true, fb: "Left-hand block." },
    { k: "F", t: "Strengths", fb: "Strengths is a SWOT quadrant, not a canvas block." },
    { k: "G", t: "Inbound logistics", fb: "Inbound logistics is a primary value-chain activity, not a canvas block." }
  ],
  answer: ["A", "B", "C", "D", "E"],
  why: "The figure’s nine blocks are Key Partners, Key Activities, Key Resources, Value Propositions, Customer Relationships, Channels, Customer Segments, Cost Structure, and Revenue Streams. The lecture also has a separate five-question list and a six-step formulation list. Those are not the nine blocks.",
  tip: "Nine blocks on the picture. The five questions (“what does a company do?”, “how does it get paid?”) are a different slide.",
  ref: "Lecture 2 · Business Model Canvas figure",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.56" }]
},
{
  id: "l2-advantage",
  ex: 2,
  topic: "Sustained advantage",
  type: "mcq",
  stem: "Lecture 2’s answer to “how can an organisation gain a sustained competitive advantage?” is which of the following?",
  options: [
    { k: "A", t: "Perform activities differently than a competitor", ok: true },
    { k: "B", t: "Match the competitor’s activities and spend more on advertising", fb: "The slide’s contrast is performing activities differently, not outspending a copy of the same activities." },
    { k: "C", t: "Move all infrastructure to a public cloud", fb: "Cloud is discussed as infrastructure and as a competency. It is not this sentence." },
    { k: "D", t: "Accept every risk the five forces identify", fb: "Risk acceptance is a Lecture 5 security strategy, not this answer." }
  ],
  answer: "A",
  why: "The slide says an organisation needs a strategy of performing activities differently than a competitor, and then introduces cost leadership, differentiation, and niche.",
  tip: "Differently, not “more of the same”. The three strategies are how that sentence is made concrete.",
  ref: "Lecture 2 · sustained competitive advantage",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.49" }]
},
{
  id: "l2-gartner",
  ex: 2,
  topic: "Gartner trends",
  type: "mcq",
  stem: "Which name is on Lecture 2’s list of ten Gartner technology trends?",
  options: [
    { k: "A", t: "Geopatriation", ok: true },
    { k: "B", t: "The metaverse", fb: "Not one of the ten names. The list includes geopatriation, confidential computing, digital provenance, and physical AI, among others." },
    { k: "C", t: "Quantum-safe blockchain", fb: "Not on the list. Do not invent a definition for the names that are on it; the slide gives names only." },
    { k: "D", t: "Web 3.0 token economy", fb: "Web3 as a token economy is a Part II interchange point. It is not this Gartner list." }
  ],
  answer: "A",
  why: "The ten names are AI-native development platforms, AI supercomputing platforms, confidential computing, multiagent systems, domain-specific language models, physical AI, preemptive cybersecurity, digital provenance, AI security platforms, and geopatriation. None is defined on the slide.",
  tip: "Spelling: geopatriation. The slide does not equate “physical AI” here with Lecture 1’s “Physical AI (Robotics)”.",
  ref: "Lecture 2 · Gartner’s ten trends",
  slide: [{ deck: "Lecture 2 Strategy", file: "EC5001_Lecture2_2026.pdf", page: "p.48" }]
},
{
  id: "l3-gpu",
  ex: 3,
  topic: "CPU and GPU",
  type: "mcq",
  stem: "Which contrast does Lecture 3 draw between a CPU and a GPU?",
  options: [
    { k: "A", t: "A CPU is for sequential general computing; a GPU is for parallel processing, with thousands of cores, and the slide says it trains AI models 10–100x faster", ok: true },
    { k: "B", t: "A GPU is for sequential MIS tasks such as payroll; a CPU is only for graphics", fb: "Sequential general computing and traditional MIS sit in the CPU column. Parallel matrix work, training, and inference sit in the GPU column." },
    { k: "C", t: "They are the same chip; GPU is only a marketing name", fb: "The slide treats them as different: limited CPU cores versus thousands of GPU cores for matrix operations." },
    { k: "D", t: "A GPU cannot do inference, only training", fb: "The slide says GPUs are critical for both AI training and inference, including low-latency predictions such as e-commerce chatbots." }
  ],
  answer: "A",
  why: "CPUs manage general tasks with sequential processing and are described as suitable for traditional MIS; the memory note (RAM, SSDs) is in the CPU column. GPUs excel at parallel processing, have thousands of cores for matrix operations, and the slide claims 10–100x faster training than CPUs.",
  tip: "The only hardware multiple in this lecture is 10–100x, and it is about GPU training versus CPUs.",
  ref: "Lecture 3 · CPU versus GPU",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.12–13" }]
},
{
  id: "l3-tcp",
  ex: 3,
  topic: "TCP and IP",
  type: "mcq",
  stem: "Lecture 3 splits TCP/IP into two jobs. Which split matches the slide?",
  options: [
    { k: "A", t: "TCP handles addressing and routing; IP retransmits lost packets", fb: "That swaps them. Addressing and routing is IP. Reliable ordered delivery, error checking, and retransmission is TCP." },
    { k: "B", t: "TCP ensures reliable, ordered delivery, with error checking and retransmission; IP handles addressing and routing", ok: true },
    { k: "C", t: "TCP is a markup language and IP is a domain name", fb: "TCP/IP is the protocol suite for internet communication. Markup is HTML or XML. A domain name is translated to an IP address by DNS, which is a Part II topic." },
    { k: "D", t: "Both TCP and IP only name wireless generations", fb: "Wireless generations are a different deck. This slide’s example for TCP is a complete webpage load, and for IP is directing data to the correct server." }
  ],
  answer: "B",
  why: "TCP/IP is the foundational suite. TCP ensures reliable, ordered delivery by error checking and retransmission. IP handles addressing and routing. Packet switching, on the previous slide, divides data into packets, sends them independently, and reassembles them.",
  tip: "TCP = did the whole page arrive, in order. IP = which machine. Packet switching = split, send independently, reassemble.",
  ref: "Lecture 3 · TCP/IP",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.15" }]
},
{
  id: "l3-models",
  ex: 3,
  topic: "Cloud service models",
  type: "mcq",
  stem: "Lecture 3’s service-model glosses and examples are which pairing?",
  options: [
    { k: "A", t: "SaaS = applications via the cloud, example Salesforce; PaaS = development platforms, example Google App Engine; IaaS = virtualised hardware, example AWS EC2", ok: true },
    { k: "B", t: "SaaS = virtualised hardware, example AWS EC2; IaaS = applications, example Salesforce", fb: "That swaps the ends of the stack. EC2 is the IaaS example. Salesforce is the SaaS example." },
    { k: "C", t: "PaaS = virtualised hardware, example Salesforce; IaaS = a development platform, example Google App Engine", fb: "Google App Engine is the PaaS example. Salesforce is SaaS." },
    { k: "D", t: "Only two models are named: public cloud and private cloud, both defined as SaaS", fb: "Public and private are cloud types on the same slide, and they are not defined. The three service models are a separate list. Hybrid is not in that type list." }
  ],
  answer: "A",
  why: "The slide prints SaaS (applications via cloud, Salesforce), PaaS (development platforms, Google App Engine), and IaaS (virtualised hardware, AWS EC2). It does not state who manages the OS or the data. The Part II web deck later calls IaaS “hardware-as-a-service” and bills EC2 by the instance-hour; that is extra, not a contradiction of these examples.",
  tip: "Lecture 3 examples: Salesforce, Google App Engine, EC2. Public and private are named types with no definition.",
  ref: "Lecture 3 · cloud service models",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.23" }]
},
{
  id: "l3-hypervisor",
  ex: 3,
  topic: "Hypervisors",
  type: "mcq",
  stem: "Which description matches Lecture 3’s Type 1 hypervisor?",
  options: [
    { k: "A", t: "Installed directly on the hardware, with no operating system in between, and described as highly efficient because it has direct access to the computer’s resources", ok: true },
    { k: "B", t: "Run on top of an installed operating system such as Windows or macOS, used when you need more than one OS on one machine", fb: "That is Type 2: it runs over an installed OS such as Windows or macOS. Type 1 sits directly on the hardware." },
    { k: "C", t: "A container format such as Docker", fb: "Docker and Kubernetes are named under containers in the cloud-native slide, not as Type 1 or Type 2." },
    { k: "D", t: "VMware and KVM, which the slide classifies as Type 2", fb: "VMware and KVM are named as hypervisors that abstract hardware. The slide does not classify either as Type 1 or Type 2." }
  ],
  answer: "A",
  why: "Type 1 is the bare-metal hypervisor: installed on the hardware, no OS in between, direct access, highly efficient. Type 2 runs over an installed OS such as Windows or macOS. The physical computer is the host; the virtual machines are guests.",
  tip: "Type 1 = on the metal. Type 2 = on Windows or macOS. Do not assign VMware or KVM to a type; the slide doesn’t.",
  ref: "Lecture 3 · Type 1 and Type 2",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.26" }]
},
{
  id: "l3-chars",
  ex: 3,
  topic: "Cloud characteristics",
  type: "multi",
  stem: "Which names appear on Lecture 3’s list of cloud characteristics? Select all that apply. The slide names them and does not define each one.",
  options: [
    { k: "A", t: "On-demand self-service", ok: true, fb: "One of the five names." },
    { k: "B", t: "Rapid elasticity", ok: true, fb: "One of the five. The dominance slide then says rapid elasticity prevents overprovisioning." },
    { k: "C", t: "Broad network access", ok: true, fb: "One of the five names." },
    { k: "D", t: "Measured service", ok: true, fb: "One of the five names." },
    { k: "E", t: "Resource pooling", ok: true, fb: "The fifth name." },
    { k: "F", t: "Strong consistency", fb: "Strong consistency is a Cloud Spanner property in Lecture 4, not a cloud characteristic in Lecture 3." }
  ],
  answer: ["A", "B", "C", "D", "E"],
  why: "The five names are on-demand self-service, rapid elasticity, broad network access, measured service, and resource pooling. The definition of cloud on the same slide is delivery of computing resources over the internet, on demand, like a utility, with usage-based pricing.",
  tip: "Memorise the five names. The answered “why cloud dominates” points are different: no overprovisioning, lower upfront cost, and scaling for demand spikes.",
  ref: "Lecture 3 · cloud characteristics",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.19" }]
},
{
  id: "l3-api",
  ex: 3,
  topic: "API ecosystem",
  type: "mcq",
  stem: "In Lecture 3’s API ecosystem, what do API gateways do?",
  options: [
    { k: "A", t: "Manage API traffic, including routing, rate limiting, and user authentication", ok: true },
    { k: "B", t: "Split an application into small independent services", fb: "That is the microservices bullet, a different part of the same quartet." },
    { k: "C", t: "Act as the central hub where developers read documentation and try the API", fb: "That is the developer-portal bullet." },
    { k: "D", t: "Replace the need for a key or token", fb: "The previous slide says the client registers and the server issues a key or token, sent with the request, for identification and authentication." }
  ],
  answer: "A",
  why: "The four parts are APIs (rules for sharing), developer portals (hubs for using them), API gateways (routing, rate limiting, authentication), and microservices (small independent services). An API key is a unique code the provider uses to authenticate and track requests.",
  tip: "Gateway = traffic, limits, and authentication. Portal = where the developer goes. Key = the credential in the request.",
  ref: "Lecture 3 · API ecosystem",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.30" }]
},
{
  id: "l3-android",
  ex: 3,
  topic: "Android and iOS",
  type: "tf",
  stem: "Lecture 3 says Android’s source code is freely available so developers can modify it for specific business needs, and it names iOS as a proprietary OS in that contrast.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "The open-source bullet says exactly that. The same slide also names a Linux-based kernel, a middleware layer (Android Runtime, TensorFlow Lite), and an application layer (WeChat as the example)." }
  ],
  answer: "A",
  why: "The contrast the slide draws is modifiable Android source versus a proprietary OS, and the proprietary OS it names is iOS. Part II later adds the languages (Kotlin/Java versus Swift/Objective-C) and the store rules. This lecture does not.",
  tip: "From this lecture alone: Android open and modifiable, iOS the named proprietary OS, WeChat as the app-layer example.",
  ref: "Lecture 3 · Android software stack",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.17" }]
},
{
  id: "l3-host",
  ex: 3,
  topic: "Host and guest",
  type: "mcq",
  stem: "In Lecture 3’s virtualisation slides, which statement is correct?",
  options: [
    { k: "A", t: "The physical computer is the host, and the virtual machines are guests. Each guest can run its own OS, independent of the host OS", ok: true },
    { k: "B", t: "The guest is the physical machine, and the host is a program inside it", fb: "The slide says the physical computer is the host and the VMs are guests." },
    { k: "C", t: "A guest must use the same operating system as the host", fb: "Each VM can run its own OS, independent of the host’s OS." },
    { k: "D", t: "One host can run only one guest", fb: "A single host can support multiple guest VMs." }
  ],
  answer: "A",
  why: "Virtualisation creates virtual instances of hardware so multiple operating systems can run on one server. Hypervisors such as VMware and KVM abstract the hardware. The host is physical; guests are the VMs; each guest has its own OS.",
  tip: "Host = the real machine. Guest = a VM with its own OS. Several guests can share one host.",
  ref: "Lecture 3 · virtualisation",
  slide: [{ deck: "Lecture 3 Infrastructure", file: "EC5001_Lecture3_2026.pdf", page: "p.24–25" }]
},
{
  id: "l4-types",
  ex: 4,
  topic: "Four data types",
  type: "mcq",
  stem: "Lecture 4’s four data types pair which examples correctly?",
  options: [
    { k: "A", t: "Structured = SQL tables; unstructured = emails, videos, TikTok videos; semi-structured = JSON, XML, and IoT logs; streaming = sensor data and live WeChat interactions", ok: true },
    { k: "B", t: "Structured = TikTok videos; unstructured = SQL tables; semi-structured = sensor streams", fb: "SQL tables are the structured example. TikTok videos are unstructured. Sensor data is the streaming example." },
    { k: "C", t: "Semi-structured = only relational rows; streaming = JSON", fb: "JSON and XML are the semi-structured examples. Relational rows are structured." },
    { k: "D", t: "The lecture lists only structured and unstructured", fb: "It lists four: structured, unstructured, semi-structured, and real-time/streaming." }
  ],
  answer: "A",
  why: "Structured is organised and searchable (databases, SQL tables). Unstructured is unorganised and complex (emails, videos, social posts, TikTok). Semi-structured is a mixed format (JSON, XML, IoT logs). Real-time/streaming is dynamic (IoT sensors, live WeChat interactions). Alibaba is the example of using structured order data and unstructured reviews together.",
  tip: "JSON and XML are semi-structured here, even though XML is also a Part II interchange topic.",
  ref: "Lecture 4 · data types",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.13" }]
},
{
  id: "l4-nosql",
  ex: 4,
  topic: "NoSQL kinds",
  type: "mcq",
  stem: "Lecture 4 expands NoSQL as “Not only SQL” and names three kinds. Which pairing is on that slide?",
  options: [
    { k: "A", t: "Document = MongoDB; key-value = Redis; graph = Neo4j", ok: true },
    { k: "B", t: "Document = Redis; key-value = Neo4j; graph = MySQL", fb: "Redis is the key-value example. Neo4j is the graph example. MySQL is a relational example." },
    { k: "C", t: "Document = PostgreSQL; key-value = MongoDB; graph = Cassandra", fb: "PostgreSQL is relational. MongoDB is the document example. Cassandra is a NoSQL name on the recap slide, not one of these three kinds." },
    { k: "D", t: "Wide-column = MongoDB; document = Bigtable; graph = Spanner", fb: "Bigtable is later called a wide-column NoSQL database. Spanner is relational. Neither is in the three-kind list on this slide." }
  ],
  answer: "A",
  why: "NoSQL is “Not only SQL”, for unstructured or semi-structured data and flexible schemas. The three kinds named are document (MongoDB), key-value (Redis), and graph (Neo4j). Relational examples on the neighbouring slides are MySQL, PostgreSQL, and Oracle.",
  tip: "Three kinds only on that slide. Bigtable’s “wide-column” label comes later and is not a fourth kind in the earlier list.",
  ref: "Lecture 4 · relational versus NoSQL",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.14" }]
},
{
  id: "l4-scale",
  ex: 4,
  topic: "Relational versus NoSQL",
  type: "mcq",
  stem: "Lecture 4’s comparison table says which of the following?",
  options: [
    { k: "A", t: "Relational: fixed schema, vertical scaling, banking. NoSQL: flexible schema, horizontal scaling, social-media analytics", ok: true },
    { k: "B", t: "Relational: flexible schema, horizontal scaling. NoSQL: fixed schema, vertical scaling", fb: "That swaps both the schema row and the scaling row." },
    { k: "C", t: "Both scale only vertically; the difference is the query language", fb: "The table’s scalability row is vertical for relational and horizontal for NoSQL." },
    { k: "D", t: "Relational is for social-media analytics; NoSQL is for banking", fb: "The use-case row is banking for relational and social-media analytics for NoSQL." }
  ],
  answer: "A",
  why: "The table has three rows: schema (fixed versus flexible), scalability (vertical versus horizontal), and use case (banking versus social-media analytics). Relational strength is also described as consistency and structured queries.",
  tip: "Vertical and banking go with relational. Horizontal and social analytics go with NoSQL.",
  ref: "Lecture 4 · comparison table",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.15" }]
},
{
  id: "l4-warehouse",
  ex: 4,
  topic: "Data warehouses",
  type: "mcq",
  stem: "Which statement matches Lecture 4’s account of a data warehouse?",
  options: [
    { k: "A", t: "A central store of historical, aggregated data from many sources, loaded by ETL, and kept separate from transactional processing", ok: true },
    { k: "B", t: "The system that captures each sale at the till, also called a TPS", fb: "A transaction processing system feeds the warehouse (daily POS sales). It is not the warehouse." },
    { k: "C", t: "A NoSQL document store for live chat", fb: "That is closer to the NoSQL / streaming discussion. A warehouse is for analysis and reporting of integrated historical data." },
    { k: "D", t: "A backup copy of one operational table", fb: "The slide stresses integration of multiple sources (CRM, ERP) into a single source of truth, not a backup of one table." }
  ],
  answer: "A",
  why: "A warehouse is a central repository that integrates large volumes from many sources for analysis. It stores historical, aggregated data, uses ETL (extract, transform, load), separates analytical processing from transactional systems, and unifies sources such as CRM and ERP. TPS, such as POS, feed it.",
  tip: "ETL is spelled out. The warehouse is for analysis. The TPS is what captures the operational events.",
  ref: "Lecture 4 · data warehouses",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.16–17" }]
},
{
  id: "l4-gcp",
  ex: 4,
  topic: "Google Cloud databases",
  type: "mcq",
  stem: "Which Google Cloud database does Lecture 4 describe as globally distributed and relational, with strong consistency, and illustrate with Google AdWords?",
  options: [
    { k: "A", t: "Cloud SQL", fb: "Cloud SQL is the managed relational service (MySQL, PostgreSQL, SQL Server) for traditional MIS such as orders and CRM. AdWords is not its example." },
    { k: "B", t: "Cloud Spanner", ok: true },
    { k: "C", t: "Bigtable", fb: "Bigtable is the wide-column NoSQL database for high-throughput, low-latency analytics. The example is “WeChat-like” platforms, not a claim that WeChat runs on it." },
    { k: "D", t: "BigQuery", fb: "BigQuery is the serverless data warehouse for analytics and ML, filed under the analytical choice." }
  ],
  answer: "B",
  why: "Cloud SQL and Spanner are both in the relational bucket. Spanner is the globally distributed one with strong consistency, for mission-critical global sync, and the slide says AdWords uses it. Bigtable is the NoSQL choice for high-volume streams. BigQuery is the analytical warehouse.",
  tip: "Two relational products: Cloud SQL for ordinary structured MIS, Spanner when the slide says global and strongly consistent.",
  ref: "Lecture 4 · Google Cloud databases",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.18–20" }]
},
{
  id: "l4-keys",
  ex: 4,
  topic: "Table relationships",
  type: "mcq",
  stem: "Lecture 4’s relationship examples match which row?",
  options: [
    { k: "A", t: "One-to-one = a person and their passport; one-to-many = a customer and their orders; many-to-many = students and courses, via a junction table", ok: true },
    { k: "B", t: "One-to-one = students and courses; many-to-many = a person and their passport", fb: "Students and courses are the many-to-many example. A person and a passport are one-to-one." },
    { k: "C", t: "One-to-many is implemented with a junction table; many-to-many is not", fb: "The junction table is named for many-to-many. One-to-many is illustrated with a foreign key, such as CustomerID in Orders." },
    { k: "D", t: "Rows are attributes and columns are records", fb: "The slide says rows are records and columns are attributes." }
  ],
  answer: "A",
  why: "Rows are records and columns are attributes. One-to-one: a person and their passport. One-to-many: a customer and their orders. Many-to-many: students and courses, typically via a junction table. The data-dictionary example is CustomerID (Integer, Primary Key, Not Null).",
  tip: "Passport = one-to-one. Orders = one-to-many. Students and courses = many-to-many, and that is the one with the junction table.",
  ref: "Lecture 4 · relationships",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.22–23" }]
},
{
  id: "l4-vector",
  ex: 4,
  topic: "Vector databases",
  type: "mcq",
  stem: "Lecture 4’s simplified definition of a vector database is which of the following?",
  options: [
    { k: "A", t: "A database that stores data as numerical vectors to support AI search and recommendations", ok: true },
    { k: "B", t: "A relational table with a fixed schema, used for order totals", fb: "That is the relational role in the hybrid. The slide pairs Cloud SQL for orders with a vector database for similarity search." },
    { k: "C", t: "A wide-column store for IoT streams", fb: "That is Bigtable’s role, not the vector definition." },
    { k: "D", t: "A backup format for ETL", fb: "ETL belongs to the warehouse slides. Vector databases are about embeddings and similarity." }
  ],
  answer: "A",
  why: "The simplified definition is storing data as numerical vectors for AI search and recommendations. Pinecone is the named vector example. The hybrid is Cloud SQL for order management and a vector database for product recommendations. WeChat is the personalised-content example.",
  tip: "Vectors = embeddings and similarity. Relational = the order rows. The workflow is structured data into a model, vectors out, fast retrieval.",
  ref: "Lecture 4 · vector versus relational",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.26" }]
},
{
  id: "l4-auto",
  ex: 4,
  topic: "Autonomous databases",
  type: "multi",
  stem: "Lecture 4 says AI turns databases into which of the following? Select all that apply.",
  options: [
    { k: "A", t: "Self-managing systems, for example automating backups, updates, and patching", ok: true, fb: "Oracle Autonomous Database is the example for this property." },
    { k: "B", t: "Self-optimising systems, for example query optimisation and resource allocation", ok: true, fb: "The second property. AlloyDB is a later example of AI optimising performance." },
    { k: "C", t: "Context-aware systems that analyse patterns and provide insights", ok: true, fb: "The third property, illustrated with predictive analytics for e-business." },
    { k: "D", t: "A replacement for the need to choose between SQL and NoSQL", fb: "The slide does not say the choice of data model goes away. These three properties describe management of the database." }
  ],
  answer: ["A", "B", "C"],
  why: "The three properties are self-managing, self-optimising, and context-aware, “acting as virtual data analysts”. Oracle Autonomous Database illustrates self-managing. Google Cloud’s AlloyDB is the later example of AI optimising performance for e-commerce.",
  tip: "Three adjectives: managing, optimising, context-aware. Oracle is the self-managing name to remember.",
  ref: "Lecture 4 · autonomous database management",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.28" }]
},
{
  id: "l4-5v",
  ex: 4,
  topic: "The 5 Vs",
  type: "fill",
  stem: "Lecture 4 names five characteristics of big data and does not define them one by one. Give the five words.",
  blanks: [
    { label: "1", hint: "the first name", accept: ["volume", "容量"] },
    { label: "2", hint: "the second name", accept: ["velocity", "速度"] },
    { label: "3", hint: "the third name", accept: ["variety", "多样性"] },
    { label: "4", hint: "the fourth name", accept: ["veracity", "真实性"] },
    { label: "5", hint: "the fifth name", accept: ["value", "价值"] }
  ],
  why: "Big data is defined as the exponential growth of business data and the challenges that come with it, including volume, velocity, variety, veracity, and value. The slide names the five and does not gloss each one. Causes named for the growth are digital transformation, IoT, social media, and AI.",
  tip: "Five names only. Do not import an outside definition into a “which V means…” question unless the stem quotes one.",
  ref: "Lecture 4 · big data and the 5 Vs",
  slide: [{ deck: "Lecture 4 Data", file: "EC5001_Lecture4_2026.pdf", page: "p.10–11" }]
},
{
  id: "l5-cia",
  ex: 5,
  topic: "CIA triad",
  type: "mcq",
  stem: "Lecture 5 attaches which means to the three CIA objectives?",
  options: [
    { k: "A", t: "Confidentiality: encryption or access controls. Integrity: hashing or digital signatures. Availability: redundancy and backups", ok: true },
    { k: "B", t: "Confidentiality: hashing. Integrity: redundancy. Availability: encryption", fb: "Hashing and digital signatures are the integrity means. Redundancy and backups are the availability means. Encryption and access controls are the confidentiality means." },
    { k: "C", t: "Confidentiality: a firewall only. Integrity: a password only. Availability: a copyright notice", fb: "Those are not the means written next to the three objectives." },
    { k: "D", t: "The triad is confidentiality, integrity, and authentication", fb: "The third objective is availability, not authentication. Authentication is a preventive control on a later slide." }
  ],
  answer: "A",
  why: "A cybersecurity threat is any potential danger that could compromise confidentiality, integrity, or availability. Confidentiality means only authorised parties can access the information. Integrity means the data is not altered without authority. Availability means authorised users can get to it reliably and in time.",
  tip: "C = hide it (encryption, access control). I = detect tampering (hash, signature). A = keep it up (redundancy, backups).",
  ref: "Lecture 5 · CIA triad",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.9" }]
},
{
  id: "l5-malware",
  ex: 5,
  topic: "Malware",
  type: "mcq",
  stem: "Which distinction does Lecture 5 draw between a virus and a worm?",
  options: [
    { k: "A", t: "A virus is self-replicating code that attaches to files. A worm is a standalone program that spreads across networks without user interaction", ok: true },
    { k: "B", t: "A worm must be attached to a file; a virus spreads with no user action", fb: "That swaps them. Attachment is the virus. No user interaction is the worm." },
    { k: "C", t: "A virus is disguised as legitimate software; a worm only shows ads", fb: "Disguise is the Trojan definition. Ads are the spyware/adware bullet." },
    { k: "D", t: "Both terms mean ransomware that encrypts files", fb: "Ransomware is a later section. Crypto-ransomware encrypts files. A worm is defined here as a spreading standalone program." }
  ],
  answer: "A",
  why: "Four malware types: viruses (attach to files; email attachments), worms (standalone, no user interaction; WannaCry worm variant, 2017), Trojans (disguised as legitimate software; backdoors), spyware/adware (monitor activity or show ads; often bundled with free downloads).",
  tip: "Virus needs a file. Worm needs no user. Trojan wears a disguise. Spyware watches or advertises.",
  ref: "Lecture 5 · malware",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.10" }]
},
{
  id: "l5-whale",
  ex: 5,
  topic: "Phishing",
  type: "mcq",
  stem: "Lecture 5’s phishing types assign whaling and vishing to which targets or channels?",
  options: [
    { k: "A", t: "Whaling targets high-value people such as executives (CEO fraud). Vishing is voice; smishing is SMS", ok: true },
    { k: "B", t: "Whaling is mass email to everyone. Vishing is SMS", fb: "Mass email that mimics a bank is email phishing. Vishing is voice. Smishing is SMS." },
    { k: "C", t: "Whaling is a physical follow-in at a door. Spear phishing is a USB stick in a car park", fb: "Following someone through a door is tailgating. A tempting USB is baiting. Both are social-engineering techniques on an earlier slide, not whaling." },
    { k: "D", t: "Spear phishing and whaling are synonyms for the same mass mailing", fb: "Spear phishing is customised for a specific person or organisation. Whaling is the high-value subset, such as executives." }
  ],
  answer: "A",
  why: "The four phishing types are email phishing (mass mail mimicking banks or companies), spear phishing (customised), whaling (executives, CEO fraud), and vishing/smishing (voice or SMS). Social engineering’s other techniques are baiting, pretexting, and tailgating.",
  tip: "Whale = a big fish = an executive. Vishing = voice. Smishing = SMS. Tailgating is physical, not a phishing type.",
  ref: "Lecture 5 · phishing types",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.14" }]
},
{
  id: "l5-ddos",
  ex: 5,
  topic: "DDoS",
  type: "mcq",
  stem: "Which pairing matches Lecture 5’s DDoS types and the DoS contrast?",
  options: [
    { k: "A", t: "DoS is one source. DDoS uses a botnet. Volumetric attacks include UDP floods; protocol attacks include SYN floods; application-layer attacks include HTTP floods", ok: true },
    { k: "B", t: "DDoS is a single computer. A SYN flood is an application-layer attack", fb: "DDoS is many compromised devices. A SYN flood is the protocol-attack example, because it manipulates the TCP handshake." },
    { k: "C", t: "An HTTP flood is a volumetric attack that consumes bandwidth with UDP", fb: "UDP floods are the volumetric example. HTTP floods are the application-layer example: slow or complex queries that look legitimate." },
    { k: "D", t: "DDoS encrypts files and demands cryptocurrency", fb: "That is ransomware. DDoS makes a target unavailable by flooding it." }
  ],
  answer: "A",
  why: "DDoS floods a target from many sources so legitimate users cannot get in. Unlike a single-source DoS, it uses a botnet. The 2016 Dyn attack is the example: it disrupted Twitter and Netflix by targeting DNS. Mitigations named include CDNs such as Cloudflare, rate limiting, WAFs, anycast, and traffic analysis.",
  tip: "UDP = volumetric. SYN = protocol. HTTP = application layer. Dyn 2016 = DNS, Twitter, Netflix.",
  ref: "Lecture 5 · DDoS",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.16–17" }]
},
{
  id: "l5-ransom",
  ex: 5,
  topic: "Ransomware",
  type: "mcq",
  stem: "Which statement matches Lecture 5’s ransomware types?",
  options: [
    { k: "A", t: "Crypto-ransomware encrypts files and is called the most common form. Locker ransomware locks the user out without encrypting individual files", ok: true },
    { k: "B", t: "Locker ransomware is the most common form and always encrypts each file", fb: "Crypto-ransomware is called the most common, and it is the one that encrypts files. Locker locks the device or system without encrypting individual files." },
    { k: "C", t: "Leakware publishes stolen data, and the slide says it never asks for money", fb: "Leakware/doxware steals data and threatens to publish it if the ransom is not paid." },
    { k: "D", t: "Double extortion means two separate viruses running on two continents", fb: "Double/triple extortion is one bullet: encryption combined with data theft, and sometimes pressure on third parties such as customers or partners." }
  ],
  answer: "A",
  why: "Ransomware encrypts data or locks systems and demands payment, typically in cryptocurrency. Crypto is the most common. Locker locks you out without encrypting each file. Leakware threatens publication. Double/triple extortion combines encryption with theft and sometimes third parties. The 3-2-1 backup rule is on the next slide.",
  tip: "Crypto encrypts and is the common one. Locker locks and does not encrypt the files. Payment is typically cryptocurrency.",
  ref: "Lecture 5 · ransomware",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.18" }]
},
{
  id: "l5-321",
  ex: 5,
  topic: "3-2-1 backups",
  type: "fill",
  stem: "Lecture 5 states the 3-2-1 backup rule with three numbers. Fill the numbers only.",
  blanks: [
    { label: "Copies of the data", hint: "how many copies", accept: ["3", "three"] },
    { label: "Different types of media", hint: "how many media", accept: ["2", "two"] },
    { label: "Copies kept off-site", hint: "how many off-site", accept: ["1", "one"] }
  ],
  why: "The rule is three copies of your data, on two different types of media, with at least one copy kept off-site. It sits with the other ransomware mitigations: backups, patches, training, segmentation, and response plans.",
  tip: "3 copies, 2 kinds of media, 1 of them off-site.",
  ref: "Lecture 5 · 3-2-1 rule",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.19" }]
},
{
  id: "l5-ids",
  ex: 5,
  topic: "IDS and IPS",
  type: "mcq",
  stem: "How does Lecture 5 distinguish an IDS from an IPS?",
  options: [
    { k: "A", t: "An IDS monitors traffic and alerts on anomalies. An IPS actively blocks detected threats in real time", ok: true },
    { k: "B", t: "An IDS blocks traffic. An IPS only writes a log after the incident", fb: "Blocking is the IPS. Alerting is the IDS. Audits and logging are a separate bullet." },
    { k: "C", t: "Both only encrypt data at rest", fb: "Encryption is a preventive control, with AES named for data in transit and at rest." },
    { k: "D", t: "An IPS is a password policy and an IDS is a copyright registry", fb: "Neither definition is about passwords or copyright." }
  ],
  answer: "A",
  why: "IDS monitors and alerts. IPS blocks in real time. The slide does not label each of IDS, IPS, incident-response plans, and audits as detective versus corrective one by one. The summary groups that set as detective/corrective layered defence. Incident response words that are used: containment, eradication, and recovery.",
  tip: "IDS = detect and alert. IPS = prevent, meaning block. Contain, eradicate, recover = the incident-plan verbs.",
  ref: "Lecture 5 · detective and corrective controls",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.21" }]
},
{
  id: "l5-risk",
  ex: 5,
  topic: "Risk strategies",
  type: "multi",
  stem: "Lecture 5 names four strategies for managing a risk found in risk analysis, and defines each. Which definitions match? Select all that apply.",
  options: [
    { k: "A", t: "Risk acceptance: understand the consequences and accept the risk with no control or mitigation", ok: true, fb: "The acceptance definition." },
    { k: "B", t: "Risk avoidance: eliminate the hazards, activities, and exposures that can harm assets", ok: true, fb: "The avoidance definition." },
    { k: "C", t: "Risk transference: share the responsibility with a third party", ok: true, fb: "The step-3 list’s example of transfer is insurance. The definition itself says “a third party”." },
    { k: "D", t: "Risk reduction: change the structure or use of the assets so impact or likelihood falls", ok: true, fb: "The slide’s name is risk reduction (impact or likelihood), paired with “mitigate” in the four-step list." },
    { k: "E", t: "Risk ignorance: do nothing and do not assess likelihood", fb: "Not a strategy. Acceptance still requires understanding the consequences. Assess is a NIST step: likelihood and impact." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The four defined strategies are acceptance, avoidance, transference, and reduction. NIST’s four steps on the previous slide are identify, assess, mitigate, and monitor and review. The mitigate step’s options are accept, avoid, transfer via insurance, or mitigate.",
  tip: "Two vocabularies for the same four ideas: accept / avoid / transfer / mitigate, and acceptance / avoidance / transference / reduction.",
  ref: "Lecture 5 · risk-management strategies",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.25" }]
},
{
  id: "l5-wanna",
  ex: 5,
  topic: "WannaCry",
  type: "tf",
  stem: "Lecture 5 cites WannaCry only as a 2017 worm, and never as a ransomware example.",
  options: [
    { k: "A", t: "True", fb: "It is cited twice. The malware slide calls a 2017 WannaCry variant a worm. The ransomware slide lists WannaCry (2017) and Colonial Pipeline (2021) as impact examples." },
    { k: "B", t: "False", ok: true }
  ],
  answer: "B",
  why: "WannaCry appears as a worm variant in 2017 and again as a 2017 ransomware impact example, next to Colonial Pipeline (2021). Emotet is a different case: banking trojans, dated 2014–2025.",
  tip: "WannaCry is used for both labels. Colonial Pipeline is ransomware only. Emotet is the banking-trojan example.",
  ref: "Lecture 5 · WannaCry",
  slide: [{ deck: "Lecture 5 Security", file: "EC5001_Lecture5_2026.pdf", page: "p.10 and p.19" }]
}
];
