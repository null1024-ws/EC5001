const TECH = [
{
  id: "net-ip",
  ex: 6,
  topic: "IP and domain names",
  type: "mcq",
  stem: "The technology overview contrasts an IP address with a domain name. Which contrast is the one on the slide?",
  options: [
    { k: "A", t: "An IP address contains routing information (the network id) and is hard to memorise. A domain name reflects the administrative organisation. DNS translates the name to an address", ok: true },
    { k: "B", t: "A domain name contains the routing information, and an IP address is assigned by the page author in HTML", fb: "Routing information sits in the IP address (network id). DNS, not HTML, does the translation." },
    { k: "C", t: "IP and URL are synonyms; the slide never mentions domain names", fb: "The slide’s contrast is IP versus domain name. URL is not the term used in that comparison." },
    { k: "D", t: "WHOIS translates names to addresses, and DNS reports the owner", fb: "DNS translates names to addresses. WHOIS is how you determine the owner of a domain or an IP address." }
  ],
  answer: "A",
  why: "IP addresses identify a machine, carry the network id, and are hard to memorise. Domain names reflect organisation, form a DNS tree, and are easier to remember. The suffix such as .com is a top-level domain. ICANN assigns the network id; the local network administration assigns the host id.",
  tip: "IP = where to route. Domain = the memorable organisational name. DNS = name to address. WHOIS = who owns it.",
  ref: "Part II overview · IP and domain names",
  slide: [{ deck: "P2-1 Overview", file: "P2-1_Overview.pdf", page: "p.22–26" }]
},
{
  id: "net-bits",
  ex: 6,
  topic: "IPv4 and IPv6",
  type: "fill",
  stem: "Fill the address lengths from the overview slides.",
  blanks: [
    { label: "IPv4 bits", hint: "a power of two, small", accept: ["32", "32 bits", "32-bit", "32bit"] },
    { label: "IPv6 bits", hint: "four times the IPv4 length", accept: ["128", "128 bits", "128-bit", "128bit"] }
  ],
  why: "IPv4 is 32 bits, written in decimal, for example 144.214.6.246, and can hold at most 4,294,967,296 addresses. IPv6 is the 128-bit design proposed in 1998. In the CityU example, 144.214 is the network and 6.246 is the host.",
  tip: "32 and 128. The maximum IPv4 count is 2^32, which the slide writes as 4,294,967,296.",
  ref: "Part II overview · IPv4 and IPv6",
  slide: [{ deck: "P2-1 Overview", file: "P2-1_Overview.pdf", page: "p.22–24" }]
},
{
  id: "net-assign",
  ex: 6,
  topic: "Who assigns addresses",
  type: "mcq",
  stem: "In the IPv4 example 144.214.6.246, who assigns the network id and who assigns the host id?",
  options: [
    { k: "A", t: "ICANN assigns the network id centrally. The network administration assigns the host id", ok: true },
    { k: "B", t: "The host operating system assigns both, at random, on every boot", fb: "The slide splits the job: network id is central (ICANN), host id is local." },
    { k: "C", t: "DNS assigns the network id and WHOIS assigns the host id", fb: "DNS translates names. WHOIS looks up ownership. Neither is described as assigning these ids." },
    { k: "D", t: "The user picks the network id; ICANN picks the host id", fb: "That reverses the slide. 144.214 is the CityU network in the example, assigned centrally. 6.246 is the host, assigned locally." }
  ],
  answer: "A",
  why: "The address splits into a network id (which organisation?) and a host id (which machine?). Network ids are assigned centrally by ICANN. Host ids are assigned by the network’s own administration.",
  tip: "Left part, organisation, ICANN. Right part, machine, local admin.",
  ref: "Part II overview · IPv4 structure",
  slide: [{ deck: "P2-1 Overview", file: "P2-1_Overview.pdf", page: "p.22" }]
},
{
  id: "net-gen",
  ex: 6,
  topic: "Mobile generations",
  type: "mcq",
  stem: "Which access method does the mobile-network deck attach to 1G, GSM (2G), and 3G?",
  options: [
    { k: "A", t: "1G uses FDMA. GSM combines FDMA and TDMA. 3G uses CDMA", ok: true },
    { k: "B", t: "1G uses CDMA. GSM uses FDMA only. 3G uses TDMA only", fb: "CDMA is attached to 3G. GSM is the combined FDMA/TDMA 2G system. FDMA is the 1G method, shared on the slide with AM, FM, TV, and satellite." },
    { k: "C", t: "All three use TDMA with eight slots", fb: "Eight slots of 0.577 ms are a GSM fact, not a description of 1G or 3G." },
    { k: "D", t: "3G uses FDMA, and the tutorial says CDMA was never deployed", fb: "The tutorial says CDMA is the foundation of 3G, and that 3G is deprecated now. The technique itself is still used, including to separate GNSS satellites." }
  ],
  answer: "A",
  why: "FDMA gives each user pair a sub-band and is the 1G method. GSM, the common 2G system, divides 890–915 MHz into 125 sub-bands of 200 kHz and then into 8 time slots. The 3G phone system uses CDMA.",
  tip: "1G frequency, 2G frequency plus time, 3G code. 2.5G is named only as GPRS, 2001.",
  ref: "Mobile networks · FDMA, TDMA, CDMA",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.13–15" }]
},
{
  id: "net-gsm",
  ex: 6,
  topic: "GSM numbers",
  type: "fill",
  stem: "From the GSM traffic-channel slide (not the later reuse example). Numbers only, as the slide states them.",
  blanks: [
    { label: "Time slots in one TDMA frame", hint: "a small integer", accept: ["8", "eight"] },
    { label: "Speech stream, kbps", hint: "before error-correcting code", accept: ["13", "13 kbps", "13kbps"] },
    { label: "Traffic-channel bit rate, kbps", hint: "about this many", accept: ["24", "~24", "24 kbps", "~24 kbps", "about 24"] }
  ],
  why: "Each 200 kHz sub-band is split into 8 slots with t = 0.000577 s, also written 0.577 ms. The traffic channel is about 24 kbps. Speech is digitised to 13 kbps and then error-correcting coding is applied. A channel is a pair (s, t); the example is (12, 3).",
  tip: "8 slots, 13 kbps speech, about 24 kbps on the air. The reuse worked example later uses 124 sub-bands, not the 125 on this slide.",
  ref: "Mobile networks · GSM",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.16" }]
},
{
  id: "net-reuse",
  ex: 6,
  topic: "Frequency reuse",
  type: "mcq",
  stem: "Which statement matches the cellular frequency-reuse slides?",
  options: [
    { k: "A", t: "Nearby cells must not use the same frequency sub-bands. A cluster is N nearby cells that do not share sub-bands. N is usually 4, 7, or 12", ok: true },
    { k: "B", t: "Every neighbouring cell reuses the same sub-band so that capacity is maximised", fb: "Nearby cells must not use the same sub-bands. Reuse happens in cells that are far enough apart, such as A and D on frequency f1 in the diagram." },
    { k: "C", t: "N = 4, 7, or 12 is the number of time slots in a GSM frame", fb: "GSM has 8 time slots. N is the cluster size, also called the frequency reuse factor." },
    { k: "D", t: "The slide says radio power increases with distance, so reuse is impossible", fb: "Power decays rapidly, inversely proportional to distance to the power 3–5, which is why a band can be reused after a suitable distance." }
  ],
  answer: "A",
  why: "Cells are modelled as polygons approximating circles. A cluster is a group of N nearby cells that do not use the same set of sub-bands, and those N sets are reused in other clusters. Usual cluster sizes are 4, 7, or 12.",
  tip: "Neighbours do not share. N is 4, 7, or 12. Decay is what makes distant reuse possible.",
  ref: "Mobile networks · cells and reuse",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.19–20" }]
},
{
  id: "net-capacity",
  ex: 6,
  topic: "Reuse capacity",
  type: "fill",
  stem: "The worked reuse example uses 124 sub-bands and 8 TDMA channels per band. Fill the two totals the slide prints.",
  blanks: [
    { label: "Channels with no reuse", hint: "124 times 8", accept: ["992"] },
    { label: "Channels with 100 clusters", hint: "that total times 100", accept: ["99200", "99,200", "99200 channels"] }
  ],
  why: "No reuse: 124 × 8 = 992 simultaneous user pairs. With 100 clusters the bands are reused 100 times: 992 × 100 = 99,200. This example says 124 sub-bands. The earlier GSM band plan says 125 sub-bands of 200 kHz in 25 MHz. Both numbers are printed; they are different slides.",
  tip: "124 × 8 = 992, then × 100 = 99,200. Do not silently “correct” 124 to 125.",
  ref: "Mobile networks · worked channel count",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.21" }]
},
{
  id: "net-wifi",
  ex: 6,
  topic: "Wi-Fi modes",
  type: "mcq",
  stem: "In infrastructure mode (IEEE 802.11), how do wireless stations communicate?",
  options: [
    { k: "A", t: "All communication between wireless stations goes through the access point, which bridges to the backbone", ok: true },
    { k: "B", t: "Stations talk peer to peer with no central access point", fb: "That is ad-hoc mode: independent, temporary, no central access point." },
    { k: "C", t: "Stations must use a licensed cellular band and a SIM", fb: "Cellular spectrum is licensed. Wi-Fi commonly uses the unlicensed 2.4–2.5 GHz ISM band, with limited transmit power." },
    { k: "D", t: "Each station is a Bluetooth master of a piconet", fb: "A piconet is a Bluetooth network of up to 8 devices with one master. It is not the 802.11 infrastructure rule." }
  ],
  answer: "A",
  why: "Ad-hoc is peer-to-peer without a central access point. Infrastructure mode uses an AP as the bridge or router, and all wireless-station traffic goes through it. Wi-Fi is based on IEEE 802.11; the logo requires Wi-Fi Alliance certification. The slide quotes high speed as 1 Gbps+.",
  tip: "Ad-hoc = no AP. Infrastructure = everything through the AP. The slide prints “Assess Point”; it means the access point.",
  ref: "Mobile networks · WLAN modes",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.32–34" }]
},
{
  id: "net-bt",
  ex: 6,
  topic: "Bluetooth",
  type: "mcq",
  stem: "Which description of a Bluetooth piconet matches the slide?",
  options: [
    { k: "A", t: "Up to 8 devices, one master and the rest slaves. Overlapping piconets form a scatternet", ok: true },
    { k: "B", t: "Up to 100 devices, all of them masters, over a range of 4 cm", fb: "4 cm is the NFC range. A piconet is at most 8 devices with one master. Bluetooth range on the slide is 100 metres, at up to 100 milliwatts." },
    { k: "C", t: "A piconet is a Wi-Fi basic service set with an access point", fb: "BSS and ESS are infrastructure Wi-Fi terms. A piconet is Bluetooth." },
    { k: "D", t: "Bluetooth 4.0 BLE is backward compatible with every earlier Bluetooth device", fb: "The BLE slide says the low-energy mode introduced in Bluetooth 4.0 (2010) is not backward compatible." }
  ],
  answer: "A",
  why: "A piconet has at most 8 devices, one master, the rest slaves. Overlapping piconets form a scatternet. Rates named: 1 Mbps, 3 Mbps for Bluetooth 2.1, 24 Mbps for Bluetooth 3.0 (2009). The 2026 version named is Bluetooth 6.2.",
  tip: "8 and one master. Scatternet = overlapping piconets. BLE is a separate, non-compatible mode.",
  ref: "Mobile networks · Bluetooth",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.38–40" }]
},
{
  id: "net-nfc",
  ex: 6,
  topic: "NFC and RFID",
  type: "mcq",
  stem: "How do the slides separate NFC from RFID?",
  options: [
    { k: "A", t: "NFC is deliberately limited to roughly 4 cm. RFID, described as NFC’s predecessor, can reach metres", ok: true },
    { k: "B", t: "NFC works at kilometres and RFID is limited to 4 cm", fb: "The 4 cm limit is NFC. RFID is the one that can reach metres." },
    { k: "C", t: "NFC is 2.4 GHz Wi-Fi, and RFID is a GSM time slot", fb: "NFC is 13.56 MHz, at 100–400 kbps, using electromagnetic induction. 2.4 GHz is the ISM band for Wi-Fi, Bluetooth, and cordless phones." },
    { k: "D", t: "Android Beam sends the file itself over NFC, and Bluetooth is never involved", fb: "The slide says NFC only pairs the phones quickly. The actual data transfer is Bluetooth or Wi-Fi Direct." }
  ],
  answer: "A",
  why: "NFC is short range, 13.56 MHz, 100–400 kbps, about 4 cm, which the slide treats as a security property. Active devices have power and can talk to passive tags. Android Beam uses NFC to pair and Bluetooth or Wi-Fi Direct to move the data. RFID is the predecessor and can reach metres.",
  tip: "4 cm = NFC. Metres = RFID. NFC often only introduces the devices; the bulk transfer is Bluetooth or Wi-Fi Direct.",
  ref: "Mobile networks · NFC and RFID",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.42–46" }]
},
{
  id: "net-ble",
  ex: 6,
  topic: "Bluetooth Low Energy",
  type: "tf",
  stem: "The slides say Bluetooth Low Energy, introduced with Bluetooth 4.0 in 2010, is not backward compatible with classic Bluetooth.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "The sentence is explicit: a mode that is not backward compatible. It also says max current is under 15 mA, less than half of typical Bluetooth, and range is 100+ metres outdoors." }
  ],
  answer: "A",
  why: "BLE is low-latency and low-energy, not backward compatible, with outdoor range 100+ metres and current under 15 mA. Beacons are a BLE use: a phone within 10–50 metres can fetch content tied to the beacon id.",
  tip: "BLE ≠ classic Bluetooth. Beacons are the 10–50 metre landmark use.",
  ref: "Mobile networks · BLE",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.41" }]
},
{
  id: "net-game",
  ex: 6,
  topic: "Native, web, hybrid",
  type: "mcq",
  stem: "The mobile tutorial classifies a realtime 3D game, where players form teams, as which kind of app, and why?",
  options: [
    { k: "A", t: "Native, because it needs fast response and graphics, and the slide says web apps cannot handle in-app purchase or be hosted in an app store", ok: true },
    { k: "B", t: "Web, because HTML5 runs faster graphics than a native game", fb: "The tutorial’s reason for native is the opposite: speed, graphics, in-app purchase, and the store." },
    { k: "C", t: "Hybrid only, because games cannot be written in Swift or Kotlin", fb: "Native languages named on the lecture are Swift/Objective-C for iOS and Kotlin/Java for Android. The tutorial’s answer for this game is native." },
    { k: "D", t: "Web, because a browser sandbox has full access to the GPU and the address book", fb: "The lecture says a web app has limited access to native features. It runs in the browser sandbox." }
  ],
  answer: "A",
  why: "Native apps are installed and can use the camera, GPS, notifications, and similar device features. The tutorial’s three answers are: this game is native; a week-long text weather forecast is web, to avoid separate Apple and Android versions; a messenger is hybrid or native, not web.",
  tip: "Game = native. Weather text = web. Chat = hybrid or native, because notifications, camera, and because browser data can be cleared.",
  ref: "CDMA tutorial · three app choices",
  slide: [{ deck: "P2-2 Tutorial CDMA", file: "P2-2_Tutorial_CDMA.pdf", page: "p.7" }]
},
{
  id: "net-chat",
  ex: 6,
  topic: "Messaging apps",
  type: "mcq",
  stem: "Why does the tutorial say a messaging app such as WhatsApp or WeChat should not be a web app?",
  options: [
    { k: "A", t: "Chat data may be lost when browser data or history is cleared, and the app needs notifications and the camera", ok: true },
    { k: "B", t: "Web apps cannot display text", fb: "The weather example is web precisely because it is text and speed is not crucial." },
    { k: "C", t: "Web apps are required to use the App Store billing system", fb: "The game answer says web apps cannot be hosted in the store and cannot handle in-app purchase. Messaging’s reason is notifications, camera, and data loss." },
    { k: "D", t: "The lecture says hybrid apps cannot call native APIs", fb: "A hybrid app, also called a cross-platform native app, is described as web functionality plus native functions exposed through a framework or API." }
  ],
  answer: "A",
  why: "The tutorial allows hybrid or native for messaging, and says web should be avoided because chat data may be lost when browser data or history is cleared, and because the app needs notification and the camera for video calls.",
  tip: "Clearing browser data is the web-app failure mode for chat. It is not the reason given for the game.",
  ref: "CDMA tutorial · messaging",
  slide: [{ deck: "P2-2 Tutorial CDMA", file: "P2-2_Tutorial_CDMA.pdf", page: "p.7" }]
},
{
  id: "net-tax",
  ex: 6,
  topic: "In-app billing",
  type: "mcq",
  stem: "On the in-app billing comparison, which difference does the slide state?",
  options: [
    { k: "A", t: "Android developers handle their own tax reporting. Apple handles international taxation, and price and description are pulled from the developer’s Connect account", ok: true },
    { k: "B", t: "Apple developers file every country’s tax themselves, and Google pulls the price from Connect", fb: "That swaps the two columns. Connect is the Apple side. Android is described as tied to a Google Checkout account and as unable to transmit the full inventory price into the app." },
    { k: "C", t: "Neither store handles the transaction; the developer charges the card directly", fb: "The slide says the transaction is handled by Google Play or the App Store." },
    { k: "D", t: "Both platforms use the same rule: the developer sets tax and the store cannot see the price", fb: "The slide draws a contrast, not a shared rule." }
  ],
  answer: "A",
  why: "Android in-app billing: the developer is responsible for tax reporting, the account is tied to Google Checkout, and the app cannot be sent the full inventory price. iOS: Apple handles international taxation, the account is the Apple account, and price and description come from Connect.",
  tip: "Tax and the price feed: Apple does both for the developer. Android leaves tax, and the price feed, with the developer.",
  ref: "Mobile networks · in-app billing",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.58" }]
},
{
  id: "net-lang",
  ex: 6,
  topic: "App languages",
  type: "mcq",
  stem: "Which language statement matches the mobile-development slides?",
  options: [
    { k: "A", t: "Android apps are usually written in Java, and in May 2019 Kotlin was announced as Google’s preferred language. iOS moved from Objective-C to Swift as the preferred language, in Xcode", ok: true },
    { k: "B", t: "Swift is the Android language and Kotlin is the original iOS language", fb: "Kotlin is Android (preferred since May 2019). Swift is iOS. Objective-C was the first iOS language." },
    { k: "C", t: "App Inventor’s block editor produces Java or Kotlin that you continue in Android Studio", fb: "The slide says the block editor does not produce Java or Kotlin, and that going further means starting over with Java." },
    { k: "D", t: "iOS apps can be distributed to phones with the free SDK and no review", fb: "The SDK and simulator are free. Distributing to devices requires the paid developer program, and apps must be submitted to Apple for review." }
  ],
  answer: "A",
  why: "Android: free SDK and Android Studio, usually Java, Kotlin preferred from May 2019. iOS: free SDK with a simulator, paid developer program to distribute, Apple review before the store, Objective-C first, Swift preferred, Xcode. Flutter is mentioned separately as compiling Dart to ARM machine code.",
  tip: "May 2019 = Kotlin preferred. Swift = iOS now. App Inventor does not emit Java.",
  ref: "Mobile networks · Android and iOS development",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.59–63" }]
},
{
  id: "net-agps",
  ex: 6,
  topic: "Assisted GPS",
  type: "mcq",
  stem: "What does the location lecture say the “GPS” in a mobile phone actually is?",
  options: [
    { k: "A", t: "Assisted GPS: a cellular service that supplies orbital data for a rapid lock and may help calculate position", ok: true },
    { k: "B", t: "A standalone GPS receiver that never uses the mobile network", fb: "The slide says the GPS enjoyed in a phone is in fact A-GPS, and that A-GPS is a cellular network service." },
    { k: "C", t: "Trilateration among cell towers only, with no satellites", fb: "Cellular trilateration is the other technology: cell diameter 0.1–30 km, typical accuracy 10–100 m, and it works indoors. A-GPS is still satellite positioning with network assistance." },
    { k: "D", t: "BeiDou, because the slide says GPS was switched off in 1995", fb: "GPS is operated by the USAF since 1995, with 31 satellites. BeiDou is a separate constellation." }
  ],
  answer: "A",
  why: "GPS: USAF, since 1995, 31 satellites including spares, 6 orbital planes at 20,200 km, at least 5 satellites visible. The receiver measures distance from signal delay. A phone’s GPS is A-GPS. Urban fixes can take up to 12.5 minutes if the receiver must download the GPS information itself.",
  tip: "Phone GPS = A-GPS. Pure cellular positioning = trilateration, and it works indoors. E-911 Phase II asked for 100 m.",
  ref: "Mobile networks · GPS and A-GPS",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.76 and p.81" }]
},
{
  id: "net-tri",
  ex: 6,
  topic: "Trilateration",
  type: "mcq",
  stem: "The GPS trilateration sequence on the slides ends how?",
  options: [
    { k: "A", t: "One measurement puts you on a sphere, two on a circle, three leave two points, and the fourth decides between those two points", ok: true },
    { k: "B", t: "One measurement gives a unique point, so further satellites are only for billing", fb: "One measurement is a sphere. Uniqueness is not claimed until the fourth measurement chooses between the two points left by the third." },
    { k: "C", t: "Two measurements are enough for a unique rooftop position", fb: "Two spheres intersect in a circle, not a point." },
    { k: "D", t: "The slide says cell-tower trilateration needs 31 towers", fb: "31 is the GPS satellite count, including spares, not a tower count. Cellular accuracy is given as 10–100 m." }
  ],
  answer: "A",
  why: "The four captions are: a sphere; a circle from two spheres; two points from a third measurement; a fourth measurement decides between those two points. One figure is labelled 11,000 miles.",
  tip: "Sphere, circle, two points, fourth satellite chooses. Do not stop at three.",
  ref: "Mobile networks · trilateration",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.77–80" }]
},
{
  id: "net-cdma",
  ex: 6,
  topic: "CDMA decoding",
  type: "mcq",
  stem: "Codes for users 1–4 are 1111, 1100, 1001, and 1010. User 3 sends ONE as 1001 and ZERO as its negation 0110. A match scores +1 and a mismatch scores −1; about +4 is ONE and about −4 is ZERO. The air interface carries 01101001, read as two successive 4-chip blocks. What does user 3 receive?",
  options: [
    { k: "A", t: "ONE, then ZERO", fb: "That is the blocks in reverse. 0110 against 1001 scores −4, which is ZERO. 1001 against 1001 scores +4, which is ONE." },
    { k: "B", t: "ZERO, then ONE", ok: true },
    { k: "C", t: "Nothing in either block, because every score is 0", fb: "Users 1, 2, and 4 do score 0 on both blocks. User 3 scores −4 and then +4." },
    { k: "D", t: "ONE, then ONE", fb: "Only the second block is user 3’s ONE code. The first block is the ZERO code." }
  ],
  answer: "B",
  why: "Spreading factor is 4, so eight chips are two signal bits. Block 0110 versus user 3’s 1001 is four mismatches, score −4, so ZERO. Block 1001 versus 1001 is four matches, score +4, so ONE. The other three codes score 0 on both blocks, which the rule treats as “someone else, or noise”.",
  tip: "The tutorial prints the chips and the rule, not the score. Block length is the spreading factor.",
  ref: "CDMA tutorial · question 1",
  slide: [{ deck: "P2-2 Tutorial CDMA", file: "P2-2_Tutorial_CDMA.pdf", page: "p.4–5" }]
},
{
  id: "net-ortho",
  ex: 6,
  topic: "Orthogonal codes",
  type: "tf",
  stem: "The tutorial says a code is orthogonal when its chip vector gives a zero dot product in every other receiver. If user 1’s code 1111 is what is on the air, users 2, 3, and 4 each score 0.",
  options: [
    { k: "A", t: "True", ok: true },
    { k: "B", t: "False", fb: "Both halves match the slide’s definition and the codes. 1100, 1001, and 1010 each agree with 1111 in two positions and disagree in two, so each score is 0." }
  ],
  answer: "A",
  why: "Orthogonality is a zero dot product at the other receivers, using the same +1 / −1 comparison as the score. The advantages named are some security (others do not know your code) and some resistance to noise, because one signal bit is several chips. CDMA is called the foundation of 3G and is still used to separate GNSS satellites that transmit on 1575.42 MHz.",
  tip: "Zero at everyone else’s receiver. Same-frequency GPS satellites are a current use, not only 3G.",
  ref: "CDMA tutorial · orthogonality",
  slide: [{ deck: "P2-2 Tutorial CDMA", file: "P2-2_Tutorial_CDMA.pdf", page: "p.6" }]
},
{
  id: "net-sms",
  ex: 6,
  topic: "SMS size",
  type: "tf",
  stem: "The mobile-network slides give a single SMS size limit, and that limit is 160 bytes.",
  options: [
    { k: "A", t: "True", fb: "One slide says up to 160 bytes. A later slide says up to 140 bytes (160 characters). Both sentences are printed, so “a single limit of 160 bytes” is not accurate." },
    { k: "B", t: "False", ok: true }
  ],
  answer: "B",
  why: "The GSM-services slide says short messages of up to 160 bytes. The later SMS slide says a message of up to 140 bytes (160 characters). SMS is carried on the signalling channel, so it works alongside voice. The 2026 comparison on the slide is 25 billion SMS versus 140 billion WhatsApp messages a day.",
  tip: "If a question says “the slides say only 160 bytes”, it is false. Quote the slide you are using: 160 bytes, or 140 bytes (160 characters).",
  ref: "Mobile networks · SMS",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.15 and p.18" }]
},
{
  id: "web-http",
  ex: 7,
  topic: "HTTP",
  type: "mcq",
  stem: "Which statement matches the web-technology slides’ description of HTTP?",
  options: [
    { k: "A", t: "It is the Hyper-Text Transport protocol, a stateless request–response protocol, with commands GET, POST, HEAD, PUT, and DELETE", ok: true },
    { k: "B", t: "It is a markup language whose tags describe the meaning of a purchase order", fb: "That mixes HTTP with XML. HTML describes layout. HTTP carries the request and the response." },
    { k: "C", t: "It remembers the previous request, which is why a shopping cart needs no other mechanism", fb: "The slide says stateless: no memory of the previous request–response transaction." },
    { k: "D", t: "The slides expand the name as Hyper-Text Transfer Protocol and never say Transport", fb: "The heading on the slides is HyperText Transport Protocol, and the sentence says Hyper-Text Transport." }
  ],
  answer: "A",
  why: "The web paradigm is hypermedia (HTML pages with links) plus client–server using HTTP. A transaction is a request and a response. HTTP/1.0 opens a new TCP connection per request. HTTP/1.1 reuses a connection. HTTP/2 is binary, with multiplexing and server push. HTTP/3, introduced in 2022, uses QUIC instead of TCP and requires TLS 1.3.",
  tip: "Say Transport if you are quoting this course. Stateless means the protocol itself does not remember the last request.",
  ref: "Web technologies · HTTP",
  slide: [{ deck: "P2-3 Web Technologies", file: "P2-3_Web_Technologies.pdf", page: "p.5–8" }]
},
{
  id: "web-html",
  ex: 7,
  topic: "HTML and XML",
  type: "mcq",
  stem: "How do these slides separate HTML from XML?",
  options: [
    { k: "A", t: "HTML has a fixed tag set and describes layout, so a program knows how to display a heading but not what it means. XML is a meta-language: you invent tags, and tags identify the information", ok: true },
    { k: "B", t: "HTML tags are invented by each shop, and XML tags are a fixed list of font commands", fb: "That reverses them. HTML’s list is fixed. XML is where you define tags and structure." },
    { k: "C", t: "XML binds each field to a byte position, like EDI, and HTML does not use tags", fb: "The interchange slides say EDI binds data to a specific location, whereas XML identifies information by tags. HTML is markup." },
    { k: "D", t: "HTML and HTTP are the same standard", fb: "HTTP is the request protocol. HTML is the page markup. They are introduced as the two halves of the web paradigm." }
  ],
  answer: "A",
  why: "HTML describes layout and format. The browser knows h1 is a large font and does not know that the following paragraph belongs with it. XML lets a community define tags (the slides mention MathML, and they list HTML itself as a markup language that can be specified this way). XHTML (2002) aimed at XML compatibility and is described as generally unwelcome. HTML5 is a living standard aimed at mobile.",
  tip: "HTML = how it looks. XML = what it means. HTTP = how the browser asks for it.",
  ref: "Web technologies and interchange · HTML versus XML",
  slide: [{ deck: "P2-3 Web Technologies", file: "P2-3_Web_Technologies.pdf", page: "p.14–15" }, { deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.10–12" }]
},
{
  id: "web-valid",
  ex: 7,
  topic: "Valid XML",
  type: "mcq",
  stem: "A DTD says courses-list contains (core, elective+), and both children are #PCDATA. A document has one core element and no elective element, and the tags are properly nested. What do the slides say about it?",
  options: [
    { k: "A", t: "It is properly nested but not valid", ok: true },
    { k: "B", t: "It is valid, because nesting is the only rule", fb: "The slide marks a core-only document with a cross and the words “properly nested but NOT VALID”. The plus means at least one elective." },
    { k: "C", t: "It is valid if the core text is EC5001", fb: "The valid example has a core and at least one elective. The element text is not what makes the core-only document fail." },
    { k: "D", t: "#PCDATA means the element may be omitted", fb: "#PCDATA means parsed character data, a character string the parser analyses. Optionality is the ?, +, or * suffix, not #PCDATA." }
  ],
  answer: "A",
  why: "The slides never use the word “well-formed”. They do say a document can be properly nested and still not valid. elective+ requires at least one elective. #PCDATA is parsed character data. A comma sequence is an ordered list of children.",
  tip: "Nested is not the same as valid. + means at least one, so a missing elective fails.",
  ref: "Interchange · valid versus nested",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.16" }]
},
{
  id: "web-card",
  ex: 7,
  topic: "DTD cardinality",
  type: "fill",
  stem: "The DTD suffix slide. Say how many times the child appears. For the last blank, say what is written when the child appears exactly once.",
  blanks: [
    { label: "?", hint: "optional, not a list", accept: ["zero or one", "0 or 1", "zero or 1", "0 or one"] },
    { label: "+", hint: "one or more", accept: ["at least one", "one or more", "1 or more"] },
    { label: "*", hint: "including zero", accept: ["any number", "zero or more", "any number of times", "0 or more"] },
    { label: "Exactly one", hint: "what suffix", accept: ["no suffix", "none", "no punctuation", "nothing", "empty"] }
  ],
  why: "No suffix means exactly one. ? means zero or one. + means at least one. * means any number of times, including zero. The recipe DTD uses all of these: Description?, Ingredient+, Step*.",
  tip: "Exactly one is the quiet case: you write nothing after the name.",
  ref: "Interchange · DTD suffixes",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.17" }]
},
{
  id: "web-default",
  ex: 7,
  topic: "DTD attributes",
  type: "mcq",
  stem: "In the recipe DTD, Qty’s attribute unit is CDATA #REQUIRED, and Item’s attributes are optional CDATA \"0\" and isVegetarian CDATA \"true\". What do those declarations mean on the slide?",
  options: [
    { k: "A", t: "unit must always be present. optional defaults to 0 and isVegetarian defaults to true", ok: true },
    { k: "B", t: "#REQUIRED means the attribute is forbidden, and a quoted value is an enumeration", fb: "The slide says unit is always required. A quoted value is a default. Enumerations are not in these slides." },
    { k: "C", t: "\"true\" means the attribute is #FIXED and the author may not override it", fb: "#FIXED is not taught. The gloss is “default true”." },
    { k: "D", t: "CDATA means the attribute must be an integer between 0 and 140", fb: "The 0-to-140 integer is the XML Schema age example. DTD attributes on this slide are CDATA, and the lecture says a DTD has no data types, only text." }
  ],
  answer: "A",
  why: "The attribute form is <!ATTLIST element attr type default>. #REQUIRED means always present. A quoted string is a default. The slides do not teach #IMPLIED, #FIXED, or enumerations. A DTD cannot restrict a value such as an email; XML Schema can, and the worked example is an integer age from 0 to 140 inclusive.",
  tip: "Quoted string = default. #REQUIRED = must be there. Type limits such as 0..140 are Schema, not DTD.",
  ref: "Interchange · recipe DTD",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.18" }]
},
{
  id: "web-xsd",
  ex: 7,
  topic: "DTD versus schema",
  type: "mcq",
  stem: "Why do the slides say a DTD is not enough, and what is the schema example?",
  options: [
    { k: "A", t: "A DTD has no data types, only text, and cannot restrict values. The schema example is an integer age from 0 to 140 inclusive", ok: true },
    { k: "B", t: "A DTD can declare integers and dates, and schema cannot", fb: "The limitation is the other way. Named schema types include Boolean, integer, string, decimal, date, and time." },
    { k: "C", t: "Schema is not written in XML, whereas a DTD is an XML document", fb: "The slide says XML Schema itself is usually written in XML. A DTD uses its own <!ELEMENT> syntax." },
    { k: "D", t: "The age example allows any integer, with no bounds", fb: "minInclusive is 0 and maxInclusive is 140." }
  ],
  answer: "A",
  why: "DTD is simpler and lacks facilities: no data types, only text, and no restrictions such as an email format. XML Schema adds those. Common types listed: Boolean, integer, string, decimal, date, time. The age element is an integer restricted to 0..140 inclusive.",
  tip: "If the question mentions a range or a real type, it is schema. If it mentions ?, +, *, or #REQUIRED, it is DTD.",
  ref: "Interchange · XML Schema",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.23–24" }]
},
{
  id: "web-edi",
  ex: 7,
  topic: "EDI standards",
  type: "mcq",
  stem: "Which EDI standard does the interchange lecture assign to which region?",
  options: [
    { k: "A", t: "X12 mainly in the USA, EDIFACT mainly in Europe, TRADACOMS in the UK", ok: true },
    { k: "B", t: "EDIFACT mainly in the USA, X12 mainly in the UK, TRADACOMS in Europe generally", fb: "X12 is the US one (ANSI ASC). EDIFACT is UN/ECE and ISO, mainly Europe. TRADACOMS is the UK one." },
    { k: "C", t: "All three are XML schemas and differ only in namespaces", fb: "EDI predates the XML discussion. The slides say the three differ mainly in lower-level syntax, while higher-level functions are similar." },
    { k: "D", t: "X12 has no structure beyond a single data element", fb: "The X12 stack, top down, is interchange control envelope, functional groups, transaction sets, segments, and data elements." }
  ],
  answer: "A",
  why: "EDI work started in the late 1970s and is described as becoming legacy. X12 is mainly US, EDIFACT mainly Europe, TRADACOMS UK. A transaction set is like a business document. Pros include fewer data-entry errors and less paper. Cons include cost, complexity, and a critical-mass problem.",
  tip: "USA = X12. Europe = EDIFACT. UK = TRADACOMS. Envelope down to data element is the X12 stack.",
  ref: "Interchange · EDI",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.4–5" }]
},
{
  id: "web-rest",
  ex: 7,
  topic: "REST verbs",
  type: "mcq",
  stem: "How do these slides assign the REST verbs? Use the course’s wording, including the examples.",
  options: [
    { k: "A", t: "GET obtains a result, such as a price. POST updates a resource, and the example is a customer placing a purchase order. PUT creates or updates, and the example is an admin replacing product information. DELETE removes", ok: true },
    { k: "B", t: "POST only creates, PUT only updates a part of a record, and GET deletes", fb: "GET is for obtaining results. On this slide POST’s example is making a purchase order, under the heading “updating a resource”. PUT is “creating or updating”." },
    { k: "C", t: "The verb is sent in a header, and the URL contains no method name and no inputs", fb: "The slide says the method is embedded in the path and the inputs go in the query string, as in /rest/convert?Currency=US&amount=1000." },
    { k: "D", t: "REST does not use HTTP", fb: "The slide says REST uses HTTP as the underlying protocol." }
  ],
  answer: "A",
  why: "REST is Representational State Transfer and uses HTTP. The four examples are fixed on the slide: GET reads, POST’s worked case is a purchase order, PUT’s worked case is an admin replacing product information, DELETE removes a product. GraphQL is the alternative that returns JSON and avoids over-fetching.",
  tip: "Answer with this slide’s verbs, not a different textbook’s. POST here is the purchase order. PUT here is create or replace.",
  ref: "Interchange · REST",
  slide: [{ deck: "P2-4 Interchange", file: "P2-4_Interchange.pdf", page: "p.33–34" }]
},
{
  id: "web-tier",
  ex: 7,
  topic: "Two-tier and three-tier",
  type: "mcq",
  stem: "Why do the web slides say a two-tier server does not scale well?",
  options: [
    { k: "A", t: "One machine hosts the web server, the application server, and the database, and cannot handle a large number of users at once", ok: true },
    { k: "B", t: "Two-tier forbids a database, so every page is a static file", fb: "Two-tier includes the database; it just co-locates it with the web and application servers." },
    { k: "C", t: "Three-tier is worse once database access is intensive, because the tiers cannot be separated", fb: "Three-tier is presented as supporting more clients, especially when database access is intensive, such as summaries and statistics." },
    { k: "D", t: "N-tier means the browser runs the database", fb: "N-tier separates page delivery, application code, and a database managed by a DBA. The browser is the client." }
  ],
  answer: "A",
  why: "Two-tier puts web, application, and database on one machine and does not scale. The three-tier figure already separates the web server from an application server and a database server, and it says the application server offloads processing. N-tier goes further: full separation of functions and administration, with the database managed by a specialist DBA. A thick client runs application functions locally; a thin client leaves them on the server.",
  tip: "Two-tier = one box, does not scale. Three-tier helps when the database work is heavy.",
  ref: "Web technologies · tiers",
  slide: [{ deck: "P2-3 Web Technologies", file: "P2-3_Web_Technologies.pdf", page: "p.28–32" }]
},
{
  id: "web-iaas",
  ex: 7,
  topic: "IaaS billing",
  type: "mcq",
  stem: "On the web-technology cloud slides, how is IaaS described and billed?",
  options: [
    { k: "A", t: "IaaS outsources storage, hardware, servers, and networking, is sometimes called hardware-as-a-service, and the examples bill EC2 by the instance-hour and S3 by the GB-month", ok: true },
    { k: "B", t: "IaaS is end-user applications such as Canvas, billed as a flat seat licence", fb: "Canvas, Google Office, and Dropbox are SaaS examples. Salesforce is the Lecture 3 SaaS example." },
    { k: "C", t: "IaaS is a development platform such as Google App Engine", fb: "Google App Engine is the Lecture 3 PaaS example. The web deck’s PaaS examples include Cloud Run and similar platforms." },
    { k: "D", t: "EC2 is billed by the GB-month and S3 by the instance-hour", fb: "That swaps the two Amazon examples. EC2 is instance-hours. S3 is GB per month." }
  ],
  answer: "A",
  why: "The web deck calls IaaS renting storage, hardware, servers, and networking, sometimes HaaS. EC2: one instance-hour is a program instance running for one hour. S3: GB/month. SaaS examples include Google Office, Dropbox, Canvas, and Salesforce. The value-visibility stack runs IaaS, then PaaS, then SaaS toward the end user.",
  tip: "EC2 = instance-hour. S3 = GB-month. HaaS is another name the slide gives IaaS.",
  ref: "Web technologies · IaaS",
  slide: [{ deck: "P2-3 Web Technologies", file: "P2-3_Web_Technologies.pdf", page: "p.39–40" }]
},
{
  id: "web-store",
  ex: 7,
  topic: "Cookies and local storage",
  type: "mcq",
  stem: "What sizes do the web slides give for cookies and for local storage?",
  options: [
    { k: "A", t: "Local storage is up to 5MB per domain. Cookies store 4KB in total", ok: true },
    { k: "B", t: "Cookies are 5MB and local storage is 4KB", fb: "That swaps the two figures." },
    { k: "C", t: "Both are unlimited because HTTP is stateless", fb: "Stateless is a different point: HTTP remembers no previous transaction. The sizes are still stated." },
    { k: "D", t: "The slides do not mention either size", fb: "Both numbers are in the local-storage bullet, contrasted with each other." }
  ],
  answer: "A",
  why: "Local storage stores up to 5MB per domain on the device, contrasted with cookies at 4KB in total. HTTP itself is stateless. Service workers are a further client-side mechanism: push, background sync, and offline browsing, described as the backbone of progressive web apps.",
  tip: "5MB local, per domain. 4KB cookies, in total. Do not invent a session-id mechanism; the slides do not describe one.",
  ref: "Web technologies · local storage",
  slide: [{ deck: "P2-3 Web Technologies", file: "P2-3_Web_Technologies.pdf", page: "p.23" }]
},
{
  id: "rec-jaccard",
  ex: 8,
  topic: "Content-based filtering",
  type: "mcq",
  stem: "A user’s history is U = {comedy, director1, actor1}. Three films are V = {thriller, director2, actor1}, W = {comedy, director3, actor1}, and Z = {thriller, director4, actor2}. Using the tutorial’s Jaccard results, what is the order?",
  options: [
    { k: "A", t: "W (2/4) is more likely than V (1/5), which is more likely than Z (0)", ok: true },
    { k: "B", t: "Z is the best match because it shares no features and is therefore a surprise", fb: "A zero overlap is the worst Jaccard here. Lack of serendipity is a disadvantage of content-based filtering, not a reason to pick Z." },
    { k: "C", t: "V is best because thrillers are always closer than comedies", fb: "The tutorial’s arithmetic is intersection over union of features. Genre is just one feature. V shares only actor1 with U." },
    { k: "D", t: "All three score 2/4", fb: "Only J(U, W) is 2/4. The slide’s order is W, then V, then Z." }
  ],
  answer: "A",
  why: "Jaccard’s numerator is the count of features in both, and the denominator is the count of features in either. U and W share comedy and actor1, and together they have four distinct features, so 2/4. Content-based filtering recommends items similar to ones the user liked before.",
  tip: "Intersection over union. W beats V beats Z. Serendipity is what this method lacks.",
  ref: "Recommendation tutorial · Jaccard",
  slide: [{ deck: "P2-3 Tutorial Recommendation", file: "P2-3_Tutorial_Recommendation.pdf", page: "p.4" }]
},
{
  id: "rec-collab",
  ex: 8,
  topic: "Collaborative filtering",
  type: "mcq",
  stem: "Which advantage does the tutorial give collaborative filtering and deny to content-based filtering?",
  options: [
    { k: "A", t: "Serendipity: another similar user liked something you have not seen, and you might like it too", ok: true },
    { k: "B", t: "It needs no data about anyone’s behaviour", fb: "Collaborative filtering uses a large amount of behaviour, activity, or ratings. Content-based filtering is the one that needs item features." },
    { k: "C", t: "It never has a cold-start problem", fb: "Collaborative filtering’s cold start is not enough data on a new user, and no ratings yet on a new item." },
    { k: "D", t: "It works by issuing SQL for the same product category", fb: "Same-category SQL is the simplest content-based method. Item-based collaborative filtering, with Amazon as the example, uses similar sales and a similar user pool." }
  ],
  answer: "A",
  why: "Content-based: similar items to your own history; easy to explain; needs features; cold-starts on a new user; sticks to old tastes; lacks serendipity. Collaborative: other people’s ratings; user-based or item-based (Amazon); no need to categorise content; can capture taste differences such as Cola versus Pepsi; provides serendipity. Problems: cold start, sparsity, and scale.",
  tip: "Serendipity is a collaborative advantage and a content-based gap. Cold start hits both, for different reasons.",
  ref: "Recommendation tutorial · collaborative filtering",
  slide: [{ deck: "P2-3 Tutorial Recommendation", file: "P2-3_Tutorial_Recommendation.pdf", page: "p.7–10" }]
},
{
  id: "rec-cold",
  ex: 8,
  topic: "Cold start",
  type: "multi",
  stem: "Which cold-start problems do the recommendation slides actually state? Select all that apply.",
  options: [
    { k: "A", t: "Content-based: a new user with an empty history, so the system does not yet know which features matter", ok: true, fb: "Stated as user cold-start." },
    { k: "B", t: "Collaborative: not enough information to decide who is similar to a new user", ok: true, fb: "The new-user half of the collaborative cold start." },
    { k: "C", t: "Collaborative: a new item has no ratings yet", ok: true, fb: "The new-item half." },
    { k: "D", t: "Content-based filtering fails only when the catalogue has fewer than ten products", fb: "The slide does not give a count of ten. Its content-based problems are features, cold start, changing tastes, and lack of serendipity." }
  ],
  answer: ["A", "B", "C"],
  why: "Both methods have a cold start, described differently. Content-based needs a history before it knows which features matter. Collaborative needs similar users, and it also has no signal on a brand-new item. Sparsity and scalability are further collaborative problems. The slides say many platforms use AI to tackle cold start, with signals such as time, device, language, and how long you hover. Hybrid is named as a third approach, without that cold-start sentence attached to it.",
  tip: "New user hurts both. New item, with no ratings, is the collaborative-specific half.",
  ref: "Recommendation tutorial · cold start",
  slide: [{ deck: "P2-3 Tutorial Recommendation", file: "P2-3_Tutorial_Recommendation.pdf", page: "p.5–6 and p.15" }]
},
{
  id: "srch-rank",
  ex: 8,
  topic: "PageRank",
  type: "mcq",
  stem: "How do the search slides describe PageRank?",
  options: [
    { k: "A", t: "A link from A to B is a vote by A for B. A vote from a more important page counts more, and a page ranks higher when more pages, or more important pages, link to it", ok: true },
    { k: "B", t: "PageRank counts how long users stay, and ignores links", fb: "Time on page and number of visits are BrowseRank. The Adobe Reader example is there to show why raw link counts can mislead." },
    { k: "C", t: "PageRank is the keywords meta tag, which Google uses as the main signal", fb: "The SEO slides say Google does not use the keywords meta tag. AI search such as GPT or Perplexity ignores it too." },
    { k: "D", t: "A page ranks higher when fewer pages link to it, to reward rarity", fb: "The slide says a page ranks higher if more pages reference it, and if those pages themselves rank higher." }
  ],
  answer: "A",
  why: "PageRank treats a link as a vote, weighted by the importance of the voting page. Rank also still considers older factors such as keyword frequency. The basic scored model they write down is R = the sum of wi times ui, a dot product of document weights and query weights. They name BM25 and do not print its formula.",
  tip: "Link = vote, and an important voter counts more. Dwell time is BrowseRank, not PageRank.",
  ref: "Search · PageRank",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.18" }]
},
{
  id: "srch-browse",
  ex: 8,
  topic: "BrowseRank",
  type: "mcq",
  stem: "What is the BrowseRank point, and what is the Adobe example doing?",
  options: [
    { k: "A", t: "A page looks important when users visit it often and stay longer. Many sites link to Adobe Reader, but that does not mean users treat Adobe.com as more important than sites where they actually spend time", ok: true },
    { k: "B", t: "BrowseRank says the page with the most inbound links always wins", fb: "That is the link-popularity idea. BrowseRank is the visit-and-time correction, and Adobe is the counter-example to raw links." },
    { k: "C", t: "Adobe.com is the example of a page that should rank first because of the Reader download links", fb: "The slide’s conclusion is the opposite: those links should not make Adobe.com more important than sites users actually spend time on." },
    { k: "D", t: "BrowseRank is a paid-placement product billed by the click", fb: "Paid placement is a later topic (Google Ads, cost-per-click plus a quality score). BrowseRank is a ranking idea from Microsoft." }
  ],
  answer: "A",
  why: "BrowseRank: more visits and longer time mean the page is more likely important. The contrast is explicit. Sites link to Adobe Reader and Flash Player, but users do not really visit Adobe.com very often, so it should not outrank sites where users spend more time.",
  tip: "Links can point at a download. Time-on-site asks whether people actually stay.",
  ref: "Search · BrowseRank",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.19" }]
},
{
  id: "srch-robots",
  ex: 8,
  topic: "Keeping pages out",
  type: "mcq",
  stem: "Which mechanism do the search slides say does not depend on the crawler cooperating?",
  options: [
    { k: "A", t: "Putting a password on the page", ok: true },
    { k: "B", t: "A robots meta tag of noindex, nofollow", fb: "The meta tag and robots.txt both require the crawler’s cooperation. The slides say there is no guarantee a crawler follows them." },
    { k: "C", t: "robots.txt with Disallow: /", fb: "That is the Robots Exclusion Protocol. It also needs cooperation." },
    { k: "D", t: "Omitting the keywords meta tag", fb: "The keywords meta tag is an old SEO device. Google does not use it for ranking. Omitting it does not block a crawler." }
  ],
  answer: "A",
  why: "noindex/nofollow and robots.txt ask the crawler to stay away, and they work only if the crawler agrees. A password does not need that agreement. JavaScript-only pages are a different problem: most crawlers may not index them well, so the SEO slides tell you to list them in an XML sitemap.",
  tip: "Polite requests can be ignored. A password is the mechanism that does not ask.",
  ref: "Search · robots and passwords",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.10" }]
},
{
  id: "srch-map",
  ex: 8,
  topic: "Sitemaps",
  type: "tf",
  stem: "On the sitemap slide, changefreq controls how often the crawler visits, and priority changes the page’s rank in search results.",
  options: [
    { k: "A", t: "True", fb: "The slide says the opposite. changefreq has no correlation with how often a crawler visits. priority is relative to other URLs on the same site and has no influence on ranking." },
    { k: "B", t: "False", ok: true }
  ],
  answer: "B",
  why: "An XML sitemap is described as the reverse of the robots exclusion file: an inclusion list of URLs. The fields shown are loc, lastmod, changefreq, and priority. changefreq does not set the crawl rate. priority does not affect ranking. Submitting a sitemap to Google, Bing, and Yahoo is how the slides say you widen coverage, including for JavaScript-only pages.",
  tip: "Sitemap = please index these. The two attributes people over-read, changefreq and priority, do not do what their names suggest.",
  ref: "Search · XML sitemaps",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.25" }]
},
{
  id: "srch-pr",
  ex: 8,
  topic: "Precision and recall",
  type: "mcq",
  stem: "Using the slides’ labels — A relevant and retrieved, B relevant and not retrieved, C not relevant but retrieved — which formula pair is correct?",
  options: [
    { k: "A", t: "Precision = A / (A ∪ C), and it can be estimated. Recall = A / (A ∪ B), and on the whole web it is hard to estimate because the full set of relevant pages is not known", ok: true },
    { k: "B", t: "Precision = A / (A ∪ B). Recall = A / (A ∪ C). Both are easy on the whole web", fb: "That swaps the denominators. Recall is the one that needs every relevant page, including those not retrieved, so it is the hard one." },
    { k: "C", t: "Both use A / (C ∪ D), and D is the relevant retrieved set", fb: "A is relevant retrieved. D is not relevant and not retrieved. The precision denominator is retrieved pages, A together with C." },
    { k: "D", t: "Recall is A / (A ∪ C) and is the only one the slides say can be estimated", fb: "A / (A ∪ C) is precision, and precision is the one they say can be estimated." }
  ],
  answer: "A",
  why: "Precision is the share of retrieved pages that are relevant. Recall is the share of all relevant pages that were retrieved. Recall on the whole web is difficult because A ∪ B may not be known. It can be tested on a known test set.",
  tip: "Precision looks only at what you returned. Recall needs the relevant pages you missed, which the open web will not list for you.",
  ref: "Search · precision and recall",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.26" }]
},
{
  id: "srch-ads",
  ex: 8,
  topic: "Paid placement",
  type: "mcq",
  stem: "How do the slides say a Google Ads (AdWords) ranking is decided?",
  options: [
    { k: "A", t: "By the cost-per-click bid and a quality score based mainly on the click-through rate of the ad’s URL", ok: true },
    { k: "B", t: "By PageRank alone, with no bid", fb: "PageRank is the organic link-vote model. AdWords is paid placement, launched in the slides’ account in February 2002, priced as cost-per-click." },
    { k: "C", t: "By the keywords meta tag, which overrides the bid", fb: "Google does not use the keywords meta tag for ranking. For ads with similar bids, the slide says the more relevant ad, as judged by users, is listed higher." },
    { k: "D", t: "The higher bid always wins, and relevance is ignored", fb: "The slide says ranking uses the bid and the quality score. Relevance still moves ads that bid similarly." }
  ],
  answer: "A",
  why: "The advertiser states a maximum CPC. Ranking uses that bid and a quality score defined by Google and based mainly on click-through rate. The slides abbreviate click-through rate as CPR in one line. Organic SEO is a different section: titles, headings, links, and not the keywords meta tag.",
  tip: "Paid = bid plus quality score. Organic PageRank = weighted votes. The keywords meta tag is not Google’s ranking signal.",
  ref: "Search · Google Ads",
  slide: [{ deck: "P2-5 Search Engine", file: "P2-5_Search_Engine.pdf", page: "p.31" }]
},
{
  id: "law-owner",
  ex: 9,
  topic: "Who owns the copyright",
  type: "mcq",
  stem: "Under the legal slides’ default rules, who owns the copyright in an employee’s normal work, and who owns a commissioned work?",
  options: [
    { k: "A", t: "The employer owns normal work, unless the employment agreement says otherwise. A commissioned work depends on the contract and defaults to the author", ok: true },
    { k: "B", t: "The employee always owns normal work, and the commissioner always owns a commissioned work", fb: "That swaps both defaults. Normal work defaults to the employer. Commissioned work defaults to the author." },
    { k: "C", t: "Both default to the government, because registration is compulsory", fb: "Protection is automatic once the work is fixed in a tangible medium. Registration is optional. Hong Kong has no official copyright registry." },
    { k: "D", t: "A web-development contract is an employment contract, so the developer owns the site as the employer", fb: "A development contract is not an employer–employee relationship. The contract has to say who owns the design, the content, and the programs." }
  ],
  answer: "A",
  why: "Default for work that is part of the author’s normal job: the employer, modifiable by the employment agreement. Commissioned work: look at the contract; the default is the author. Ownership transfers by a signed assignment. A patent by an employee is treated differently: it is registered in the employee’s name and the rights are usually transferred by the employment contract.",
  tip: "Job = employer. Commission = author, unless the contract says otherwise. Do not apply the patent rule to copyright.",
  ref: "Legal aspects · copyright ownership",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.3" }]
},
{
  id: "law-copy",
  ex: 9,
  topic: "Owning a copy",
  type: "tf",
  stem: "The slides say that owning a CD, which is a copy, means you own the copyright and may make copies for your friends.",
  options: [
    { k: "A", t: "True", fb: "The slide says the opposite: owning a copy is not owning the copyright, and the example is that you are not supposed to make copies for your friends." },
    { k: "B", t: "False", ok: true }
  ],
  answer: "B",
  why: "The slide tells you to separate ownership of a copy from ownership of the copyright. A licence grants permissions and can be limited by what and where. An exclusive licence is considered a transfer of ownership of that right. One example of an exclusive right is the right to create a movie version of a novel.",
  tip: "The disc is a copy. The copyright is the right. Friends do not get a copy from you just because you bought one.",
  ref: "Legal aspects · copy versus copyright",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.6" }]
},
{
  id: "law-movie",
  ex: 9,
  topic: "Exclusive licence",
  type: "mcq",
  stem: "On the licensing slide, an exclusive right to create a movie version of a novel is treated as which of the following?",
  options: [
    { k: "A", t: "An exclusive licence, and an exclusive licence is considered a transfer of ownership of that right", ok: true },
    { k: "B", t: "A sale of one DVD, which transfers the whole copyright automatically", fb: "Owning a copy does not transfer the copyright. The movie right is the slide’s example of an exclusive licence." },
    { k: "C", t: "A fair-use exception for schools and libraries", fb: "Fair use, in the slides’ words, is for schools, libraries, and non-profit activities, for research, news, and commentaries. A movie deal is a licence." },
    { k: "D", t: "A trade secret, which the employer owns and which independent research cannot touch", fb: "Trade secret is a different heading. Independent research is not misappropriation of a trade secret." }
  ],
  answer: "A",
  why: "A licence grants permissions. It can be exclusive or non-exclusive, and limited by what and where. The slide’s examples include an exclusive right to sell a novel in the US and an exclusive right to create a movie version. An exclusive licence is considered a transfer of ownership of that right. A non-exclusive licence is not described that way.",
  tip: "Exclusive licence = they treat it as transferring that right. A mere copy in your hand does not.",
  ref: "Legal aspects · licences",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.6" }]
},
{
  id: "law-hkcr",
  ex: 9,
  topic: "Formalities",
  type: "mcq",
  stem: "Which formalities does the copyright slide state?",
  options: [
    { k: "A", t: "Protection is automatic when an original work is fixed in a tangible medium. Registration is optional. There is no official copyright registry in Hong Kong. A copyright notice is optional but desirable on a web page", ok: true },
    { k: "B", t: "Nothing is protected until the Hong Kong registry issues a certificate", fb: "The slide says there is no official copyright registry in Hong Kong, and that protection is automatic on fixation." },
    { k: "C", t: "A web page is unprotected unless it shows a copyright notice", fb: "The notice is optional. It is desirable, not a condition of protection." },
    { k: "D", t: "US law on this slide says you may sue for infringement without registering", fb: "The slide says you should register before filing an infringement suit in the US. That is specifically the US point, next to the Hong Kong “no registry” point." }
  ],
  answer: "A",
  why: "Fixation triggers protection. Registration is optional, but the US point is to register before suing. Hong Kong has no official registry. Notice is optional and desirable. Term for an author is life plus n years, and the slide sets n as 50 or 70.",
  tip: "Automatic on fixation. Hong Kong: no registry. United States: register before you sue. Notice is polite, not required.",
  ref: "Legal aspects · registration and notice",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.4" }]
},
{
  id: "law-parallel",
  ex: 9,
  topic: "Hong Kong parallel import",
  type: "mcq",
  stem: "Which parallel-import contrast is the one in the Hong Kong copyright slides?",
  options: [
    { k: "A", t: "A 2003 amendment allows parallel import of computer software. The 2001 criminal provisions cover parallel import of video and audio within 15 months of production", ok: true },
    { k: "B", t: "Video and audio may be parallel-imported freely, and software parallel import is always criminal", fb: "That swaps the two amendments. Software is the one described as allowed. Video and audio within 15 months sit on the criminal side." },
    { k: "C", t: "Both are criminal from the day of production, with no time limit and no software exception", fb: "The video/audio criminal coverage is within 15 months. Software parallel import is allowed under the 2003 amendment." },
    { k: "D", t: "Parallel import is a patent concept only, and the copyright slides do not mention it", fb: "Both the civil and the criminal slides mention it, and they do not treat software and video the same way." }
  ],
  answer: "A",
  why: "Civil: the owner can sue over the exclusive rights, and parallel import of computer software is allowed under a 2003 amendment. Criminal (2001): knowingly possessing or making infringing articles for trade or business, including parallel import of video and audio within 15 months, up to 4 years and a maximum fine of $50,000 per article. Importing or exporting pirated articles, or making piracy equipment, is up to 8 years and $500,000.",
  tip: "Software parallel import: allowed (2003). Video and audio within 15 months: criminal (2001).",
  ref: "Legal aspects · Hong Kong Copyright Ordinance",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.12" }]
},
{
  id: "law-patent",
  ex: 9,
  topic: "Copyright and patents",
  type: "mcq",
  stem: "What do the slides say a software copyright does not stop, and what do they say a software patent covers?",
  options: [
    { k: "A", t: "Copyright does not stop a competing program that uses the same ideas. A software patent covers algorithms and techniques for a specific task. New Zealand bans software patents", ok: true },
    { k: "B", t: "Copyright stops every competing program that uses the same ideas, and patents cannot cover software", fb: "The slide says copyright prevents copying a particular expression, not the creation of a rival that uses the same ideas. It also says software can be patented." },
    { k: "C", t: "A utility patent must be ornamental, and a design patent must be non-obvious", fb: "Utility patents (inventions and processes) must be new, useful, and non-obvious. Design patents must be new, original, and ornamental." },
    { k: "D", t: "Copyright and patent protection both arise automatically in every country with no application", fb: "Copyright is automatic on fixation, with international coverage via conventions such as Berne. The slide says there is no international convention for automatic patent protection. Exceptions named are the European Patent Convention and the WTO." }
  ],
  answer: "A",
  why: "Copyright covers expression, not ideas or facts. The combination of algorithms in a program is treated as expression, like a book. A patent can cover the algorithm or technique. Examples include LZW and Diffie–Hellman. Utility criteria are new, useful, and non-obvious. The duration printed is the greater of 20 years from filing and 17 years from issue.",
  tip: "Same idea, new code: copyright allows it. A patent on the technique may not. NZ bans software patents.",
  ref: "Legal aspects · software patents",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.16" }]
},
{
  id: "law-tm",
  ex: 9,
  topic: "Trademarks",
  type: "mcq",
  stem: "What do the trademark slides say about duration and about the Aspirin example?",
  options: [
    { k: "A", t: "Duration is 10 years with optional extension. Aspirin became a generic name in the US because Bayer did not keep defending it, and the moral is that a trademark must be actively defended", ok: true },
    { k: "B", t: "A trademark lasts for the author’s life plus 70 years and cannot become generic", fb: "Life plus 50 or 70 is the copyright term. Trademarks are 10 years, renewable, and can become generic if the owner does not defend them." },
    { k: "C", t: "Owning a trademark means you own every similar domain name", fb: "The slide says a trademark does not imply ownership of a similar domain name." },
    { k: "D", t: "Unregistered trademarks have no protection at all", fb: "Unregistered marks are also protected, but you need proof of recognition and use. Registration ensures protection." }
  ],
  answer: "A",
  why: "A trademark identifies goods or services. Registration ensures protection; an unregistered mark needs proof of recognition and use. Term: 10 years, extendable. There is no international convention for automatic cross-border trademark protection. Bayer’s US Aspirin mark, from 6 March 1899, became generic by the 1920s after it was not protected.",
  tip: "10 years, and use it or risk losing it to the language. A trademark is not a domain-name deed.",
  ref: "Legal aspects · trademarks",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.21–23" }]
},
{
  id: "law-pdpo",
  ex: 9,
  topic: "Hong Kong privacy",
  type: "mcq",
  stem: "Which duties does the Hong Kong Personal Data (Privacy) Ordinance slide state?",
  options: [
    { k: "A", t: "Purposes are conveyed to the data subject. Other uses need explicit consent. The data user must protect the data. The data subject may access and correct it", ok: true },
    { k: "B", t: "Personal data may be used for any new purpose without telling the subject", fb: "Explicit consent is required before using personal data for other purposes, and the purposes are conveyed to the subject." },
    { k: "C", t: "Only companies in Europe are covered, under a directive the slide dates to 1996", fb: "The 1996 ordinance, with later amendments, is the Hong Kong one, overseen by the Privacy Commissioner’s Office. The EU directive is a separate bullet: specified purposes, consent, and transfers only to countries with adequate protection." },
    { k: "D", t: "An employer may never monitor staff email", fb: "The employer slide says monitoring email and internet use is not a violation if it is for valid business purposes, and that it should be made known to the employee." }
  ],
  answer: "A",
  why: "The Hong Kong slide names the Privacy Commissioner’s Office, conveyance of purposes, explicit consent for other purposes, the data user’s duty to protect the data, and the subject’s right to access and correct it. It does not list six named principles, and it does not discuss direct marketing.",
  tip: "Say the purpose, get explicit consent before a new use, protect the data, and let the person see and correct it.",
  ref: "Legal aspects · Personal Data (Privacy) Ordinance",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.38" }]
},
{
  id: "law-ai",
  ex: 9,
  topic: "AI-generated work",
  type: "mcq",
  stem: "Which pair of outcomes do the AI-copyright slides report?",
  options: [
    { k: "A", t: "In August 2023 a US federal judge held that AI-generated work is not protected by copyright. In November 2023 the Beijing Internet Court said an AI-generated picture can have the originality copyright requires", ok: true },
    { k: "B", t: "Both courts held that every AI image is automatically the user’s copyright", fb: "The slide’s point is that the outcomes differ, and that later cases can challenge earlier ones." },
    { k: "C", t: "Stable Diffusion claims the copyright in every image it generates", fb: "The slides say the OpenRAIL-M licence allows commercial and non-commercial use, and that Stable Diffusion does not claim rights in the generated works. It was released on 22 August 2022." },
    { k: "D", t: "The slides say Hong Kong has ruled that AI images are public domain in all cases", fb: "No Hong Kong AI judgment is stated. The cases named are the US federal decision, Beijing in November 2023, Hangzhou in September 2024 on Ultraman-like images, and Beijing in September 2025 on proving creative effort." }
  ],
  answer: "A",
  why: "The slide lines up conflicting decisions: US August 2023, no copyright in AI-generated work; Beijing November 2023, an AI picture can show originality; Hangzhou September 2024, Ultraman-like images infringed the other party’s work; Beijing September 2025, defending your own right requires evidence of creativity. The closing remark is that courts in different countries may disagree and later judgments may challenge earlier ones.",
  tip: "Do not collapse these into one rule. The examinable point is that the holdings differ.",
  ref: "Legal aspects · AI-generated images",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.30" }]
},
{
  id: "law-gpl",
  ex: 9,
  topic: "Open-source licences",
  type: "mcq",
  stem: "How do the slides describe GPL 2.0 and the BSD licence?",
  options: [
    { k: "A", t: "GPL 2.0 is contagious: derivative works must also use the GPL. BSD is described as an “adios” licence, meaning no restrictions", ok: true },
    { k: "B", t: "BSD is contagious and GPL has no restrictions", fb: "That swaps them. Contagious is the word-picture used for GPL. BSD is the one with no restrictions." },
    { k: "C", t: "Both require you to assign the copyright to the Free Software Foundation", fb: "The slide does not say that. GPL requires that if you use GPL material, you offer your software to others under the GPL." },
    { k: "D", t: "GPL applies only to pictures, and BSD only to domain names", fb: "The discussion is software licensing. Domain names are a different slide." }
  ],
  answer: "A",
  why: "GPL is GNU’s General Public License. Version 2.0 is called contagious because derivative works must also use the GPL: if your software uses GPL material, you must offer your software under the GPL. BSD is called an “adios” licence, that is, no restrictions.",
  tip: "GPL follows the code into the derivative. BSD says goodbye and does not attach conditions.",
  ref: "Legal aspects · GPL and BSD",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.8" }]
},
{
  id: "law-isp",
  ex: 9,
  topic: "Host liability",
  type: "mcq",
  stem: "When do the slides say a hosting ISP is not liable for a client’s copyright infringement?",
  options: [
    { k: "A", t: "If it removes the claimed material when the copyright owner complains, and notifies the client of the removal", ok: true },
    { k: "B", t: "If it never looks at complaints and keeps the material online", fb: "The safe harbour described is notice and takedown plus notice to the client. Ignoring the complaint is not the condition." },
    { k: "C", t: "Only if the ISP owns the copyright in the client’s page", fb: "The point of the rule is that the ISP is not treated as the infringer when it follows the takedown steps. The employer, by contrast, is responsible for the company site, including an employee’s infringing page." },
    { k: "D", t: "DMCA 512 makes it a crime for an ISP to remove anything", fb: "The criminal circumvention rules are a different part of the DMCA. OCILLA, described as DMCA 512, is the hosting safe harbour." }
  ],
  answer: "A",
  why: "OCILLA is the part of the US DMCA known as DMCA 512. The ISP is not liable if it removes claimed material on the owner’s complaint and tells the client. The ISP designates an agent for complaints. An employer is responsible for its site, including an employee’s infringing material, with a possible exception for a public non-profit higher-education institute, which can be treated like an ISP.",
  tip: "Take it down when the owner complains, and tell the client. That is the hosting safe harbour on this slide.",
  ref: "Legal aspects · OCILLA / DMCA 512",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.32" }]
},
{
  id: "web-5g-note",
  ex: 6,
  topic: "5G bands",
  type: "mcq",
  stem: "Which 5G band statement matches the prose on the mobile-network slides, rather than a label inside the spectrum picture?",
  options: [
    { k: "A", t: "FR1 is below 6 GHz, as in 4G. FR2, called the mmWave band, is 24–86 GHz. The lab rate quoted is up to 20 Gbps, described as 40 times 4G", ok: true },
    { k: "B", t: "The only 5G band is 56–100 GHz, and there is no band below 6 GHz", fb: "56–100 GHz is a callout on the spectrum figure. The prose defines FR1 as below 6 GHz and FR2 as 24–86 GHz. Use the prose when they conflict." },
    { k: "C", t: "5G’s only goal is longer battery life, with no change in data rate", fb: "The design goals named are higher rate, energy saving, low latency, and higher capacity. The rate claim is up to 20 Gbps in the lab." },
    { k: "D", t: "The first commercial 5G network was a 2024 software upgrade called 5G-Advanced", fb: "The slide dates the first commercial 5G to May 2018 in Qatar, on 3.5 GHz (FR1). 5G-Advanced, or 5.5G, is the later software upgrade, from early 2024, and it needs newer phone hardware." }
  ],
  answer: "A",
  why: "Prose: FR1 under 6 GHz, FR2 mmWave 24–86 GHz, average above 1 Gbps, maximum 20 Gbps, lab rate 40 times 4G, an HD video in 10 seconds. First commercial service: May 2018, Qatar, 3.5 GHz. Massive MIMO sends to different users on the same frequency, enabled by mmWave and beamforming.",
  tip: "When the spectrum picture and the prose disagree, answer with FR1 and FR2. 5G-Advanced is a 2024 software upgrade, not the first 5G.",
  ref: "Mobile networks · 5G",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.23–24" }]
},
{
  id: "net-5g-goals",
  ex: 6,
  topic: "5G design goals",
  type: "multi",
  stem: "Which of the following does the 5G slide list as design goals? Select all that apply.",
  options: [
    { k: "A", t: "A higher data rate", ok: true, fb: "The slide’s rate claim is up to 20 Gbps in the lab, described as 40 times 4G." },
    { k: "B", t: "Energy saving", ok: true, fb: "Named as a design goal, alongside the later point that convergence shares hardware and cuts power." },
    { k: "C", t: "Low latency", ok: true, fb: "Named as a design goal, with autonomous cars and sensor networks as the reason." },
    { k: "D", t: "Higher system capacity, so the network can serve more users", ok: true, fb: "The fourth goal. Massive MIMO is the later mechanism, not a fifth goal on this list." },
    { k: "E", t: "Removing the need for base stations", fb: "The deployment slide says the opposite for mmWave: more base stations and mini cells, because the signal is easily blocked." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The design goals on the slide are a higher data rate, energy saving, low latency, and higher system capacity. The first phase was scheduled for 2019 and the second stage for 2020. Those dates are the schedule, not extra goals.",
  tip: "Four goals: rate, energy, latency, capacity. More base stations is a deployment consequence of mmWave, not a goal to remove them.",
  ref: "Mobile networks · 5G design goals",
  slide: [{ deck: "P2-2 Mobile Network", file: "P2-2_Mobile_Network.pdf", page: "p.23" }]
},
{
  id: "law-rights",
  ex: 9,
  topic: "Exclusive rights",
  type: "multi",
  stem: "The copyright slides list which of these as the owner’s exclusive rights? Select all that apply.",
  options: [
    { k: "A", t: "Reproduction", ok: true, fb: "One of the five exclusive rights." },
    { k: "B", t: "Modification", ok: true, fb: "One of the five. A partial copy can infringe this right; Google Books is the slide’s example." },
    { k: "C", t: "Distribution", ok: true, fb: "One of the five. Letting people download licensed material needs a distribution right." },
    { k: "D", t: "Public display and public performance", ok: true, fb: "Both are named in the same list of exclusive rights." },
    { k: "E", t: "The idea or the facts behind the work", fb: "The slide says copyright does not protect ideas and facts, only the expression or product of them." }
  ],
  answer: ["A", "B", "C", "D"],
  why: "The exclusive rights named are reproduction, modification, distribution, public display, and public performance. Infringement is subject to legal action. The exception printed on the same slide is “fair” use in schools, libraries, and non-profit activities, for research, news, and commentaries.",
  tip: "Five rights over the expression. The idea itself is not one of them.",
  ref: "Legal aspects · exclusive rights",
  slide: [{ deck: "P2-6 Legal Aspects", file: "P2-6_Legal_Aspects.pdf", page: "p.3" }]
}
];
