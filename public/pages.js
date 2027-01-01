/* ============================================================
   Mario Moschetta — pagine profonde (storia/progetti/aziende/
   formazione/note). Render statico vanilla, niente React/Babel.
   Una sola entry: <body data-page="..."> + #app. Copy bilingue.
   ============================================================ */
(function (root) {
  "use strict";
  var L = (root && root.MM_LINKS) || {};

  // ---- copy bilingue (mirror del design handoff) ----
  var PAGECOPY = {
    it: {
      nav: { storia: "Storia", progetti: "Progetti", aziende: "Aziende", formazione: "Formazione", canali: "Canali", note: "Note" },
      cta: "Scrivimi", ctaCall: "Prenota una call",
      whatsapp: L.whatsapp,
      footer: {
        tagline: "Accorcio la distanza tra ciò che immaginiamo e ciò che usiamo.",
        projects: "Progetti", channelsCol: "Canali", more: "Altro",
        links: { storia: "Storia", note: "Note", formazione: "Formazione" },
        rights: "© 2026 Mario Moschetta · Milano · P.IVA 11422490968", built: "Costruito a Milano ⚡", privacy: "Privacy & cookie"
      },
      storia: {
        eyebrow: "Storia", pathLabel: "il percorso", provenance: "Dove sono passato",
        h: "Come fare impresa non lo insegna nessuno.",
        lead: "Io lo sto imparando un pezzo alla volta. Marketing, growth, prodotto, una fintech regolamentata: non mestieri diversi, ma i pezzi di una cosa sola — fare impresa. Il prossimo passo non è toccarne un altro: è costruire e scalare qualcosa di intero.",
        photo: "Mario, Milano",
        beats: [
          { yr: "Bocconi", t: "Prima, capire.", d: "Economia, con una tesi sull'AI applicata al marketing. Volevo capire una cosa sola: perché le persone scelgono ciò che scelgono. Se avessi voluto solo costruire, avrei fatto ingegneria." },
          { yr: "2014—2021", t: "L'occhio sul mercato.", d: "Consulenza e multinazionali, poi le startup: PwC sull'esperienza utente, Reckitt, Webidoo, Growth Tribe. Anni passati a guardare da vicino cosa il mercato vuole, e perché." },
          { yr: "2021—2025", t: "Fyblo. Costruire sul serio.", d: "Co-fondatore di una fintech che portava gli strumenti finanziari sulla blockchain — un'idea che in pochi, allora, pensavano avesse senso. L'abbiamo costruita davvero: piattaforma DLT, un wallet proprietario conforme a eIDAS, le prime tokenizzazioni. A crederci sono stati investitori come CDP Venture Capital, Zest, Credem e Nexi, fino alla call DLT del Milano Hub di Banca d'Italia. Nel 2025 tecnologia e asset sono passati ad Add Value." },
          { yr: "Pathway", t: "Portare a mercato.", d: "Head of Growth di un prodotto edtech, cresciuto fino a migliaia di persone su B2C e B2B, con partner come Mondadori (PLAI) e il British Council. Perché un'idea, per contare, deve arrivare a chi la userà." },
          { yr: "Talent Garden", t: "Insegnare.", d: "Istruttore: porto AI, blockchain e cloud a professionisti e aziende. Spiegare il complesso in modo semplice è diventato un mestiere, non un hobby." },
          { yr: "Oggi", t: "Thinking, i suoi prodotti, e il racconto.", d: "Con Thinking costruisco software per chi ha qualcosa di nuovo da portare nel mondo; con Fatturai e CrmAI lo faccio per me. E ogni giorno racconto la tecnologia a una community di oltre 20.000 persone." }
        ],
        valoriEyebrow: "In cosa credo",
        valoriH: "La tecnologia conta quando arriva alle persone.",
        valori: [
          { t: "Istruzione accessibile", d: "Sono equity partner in EdTech e attivo con Vision APS. La tecnologia nuova deve arrivare a chi non è del mestiere, prima e meglio." },
          { t: "Costruire in pubblico", d: "Mostro il processo, non solo il risultato. Si impara di più da come una cosa è fatta che da quanto è lucida.", linkKey: "github", linkLabel: "Il codice, su GitHub" },
          { t: "Anticipare, non inseguire", d: "Mi interessa il terreno che gli altri non vedono ancora. Non per arrivarci primo: per renderlo accessibile." }
        ]
      },
      progetti: {
        eyebrow: "Progetti", h: "Le cose che ho costruito.", sourcesLabel: "Fonti",
        lead: "Ogni progetto è partito da un'intuizione che sembrava in anticipo. Oggi esiste, ed è usato da qualcuno.",
        schermo: { d: "Lascio lavorare gli agenti e mi allontano. Se il Mac ha uno schermo OLED diventa nero e mostra a che punto sono; altrimenti il display si spegne e il Mac resta sveglio finché finiscono.", d2: "Sui MacBook con Dynamic Island o tacca ci passo sopra con il mouse e li vedo tutti: in arancione chi aspetta una mia risposta. Posso anche chiudere il coperchio: gli agenti continuano e, sui MacBook Pro con la mela luminosa, la mela pulsa. Quando hanno finito, il Mac va in stop. Questa parte è ancora sperimentale.", d3: "Vedo anche quanto consuma il Mac e se la batteria si sta caricando davvero o se l'alimentatore non basta. Sui Mac con Apple Silicon vedo pure i watt di ogni agente. Quando esce una versione nuova, l'app me la propone e si aggiorna con un clic.", img: "assets/screen-pill-it.png", alt: "L'elenco di Screen Pill con cinque agenti: Ricettario aspetta una risposta, tre sono al lavoro e uno ha finito. Il primo dovrebbe finire tra cinque minuti. Accanto a chi lavora ci sono i watt; in basso, il Mac consuma 27 watt e la batteria è in carica a 41.", download: "Scarica per Mac" },
        cases: [
          { t: "Fyblo", meta: "Fintech regolamentata · 2021—2025 · Co-founder", d: "Una fintech per portare gli strumenti finanziari sulla blockchain, quando in pochi pensavano avesse senso. Abbiamo costruito la piattaforma DLT, un wallet proprietario per custodire asset digitali in Europa e le prime tokenizzazioni di strumenti partecipativi. A crederci sono stati investitori come CDP Venture Capital, Zest, Credem e Nexi, fino alla call DLT del Milano Hub di Banca d'Italia. Nel 2025 tecnologia e asset sono passati ad Add Value.", tags: ["tokenizzazione", "wallet proprietario", "DLT", "fintech regolamentata"], proof: "Investitori: CDP Venture Capital · Zest · Credem · Nexi", link: "Fyblo", linkKey: "fyblo", sources: [{ l: "Annuncio Zest VC", u: "https://www.instagram.com/p/DUA1b35iGkS/" }, { l: "Crunchbase", u: "https://www.crunchbase.com/organization/fyblo" }, { l: "AziendaBanca", u: "https://www.aziendabanca.it/notizie/fintech-insurtech/re-token" }] },
          { t: "Pathway", meta: "Edtech · Head of Growth · Mondadori PLAI 2024", d: "In Pathway ho fatto crescere Way2IELTS — una academy AI per la preparazione alla certificazione d'inglese — fino a migliaia di persone, su B2C e B2B. Selezionata nell'acceleratore Mondadori PLAI e in partnership con il British Council. La prova che so portare a mercato, non solo a compimento.", tags: ["growth", "B2C + B2B", "AI academy"], proof: "Migliaia di utenti · Mondadori PLAI · British Council", link: "Pathway", linkKey: "pathway", sources: [{ l: "Mondadori PLAI", u: "https://www.mondadorigroup.com/media-room/news-and-press-releases/2024/11-startups-for-plais-first-acceleration-round" }, { l: "Primaonline", u: "https://www.primaonline.it/2025/02/06/432642/mondadori-accelera-sullai-e-lancia-le-start-up-di-plai/" }, { l: "Way2IELTS", u: "https://www.way2ielts.com/" }] },
          { t: "CrmAI", meta: "SaaS · Thinking · live", d: "Il CRM che si aggiorna mentre parli. Registri una call o incontri qualcuno, e deal, contatto e prossimo passo sono già scritti: gli agenti lavorano, tu approvi. Costruito da Thinking per professionisti, founder e team piccoli, su web, iOS e Android.", tags: ["CRM AI-native", "trascrizione call", "MCP", "iOS + Android"], proof: "Live · web, App Store e Google Play", link: "CrmAI", linkKey: "crmai" },
          { t: "Fatturai", meta: "SaaS · Thinking · live", d: "Un SaaS di fatturazione con integrazione SDI, oggi vivo e con utenti reali. È dove costruisco per me ciò che costruisco per gli altri: prodotto, non slide.", tags: ["SaaS", "SDI", "AI"], proof: "Live · oltre 10.000 fatture create", link: "Fatturai", linkKey: "fatturai" },
          { t: "Lavori su misura", meta: "con Thinking S.R.L.", d: "App native, piattaforme e MVP per startup e PMI che hanno un'idea nuova da portare sul mercato. AI per andare veloce, developer esperti che supervisionano ogni progetto.", tags: ["app native", "piattaforme", "MVP"], proof: "Lo spoke commerciale: si costruisce con Thinking", link: "Thinking", linkKey: "thinking" }
        ]
      },
      aziende: {
        eyebrow: "Lavoriamo insieme",
        h: "Hai un'idea nuova. Vuoi vederla funzionare — non tra un anno.",
        lead: "La costruiamo insieme: porto l'occhio sul mercato di chi viene dal marketing, la capacità di anticipare dove va la tecnologia e l'esperienza di chi una fintech regolamentata l'ha costruita davvero.",
        stepEyebrow: "Come lavoro",
        steps: [
          { n: "01", t: "Partiamo dal mercato.", d: "Non da cosa è tecnicamente possibile, ma da cosa il mercato vorrà e perché lo sceglierà. È il pezzo che cambia tutto il resto." },
          { n: "02", t: "Prototipiamo veloce.", d: "L'AI accorcia i tempi: in poche settimane vedi qualcosa di vero, non una presentazione. Si corregge la rotta presto, quando costa poco." },
          { n: "03", t: "Costruiamo sul sicuro.", d: "Developer esperti supervisionano ogni progetto. La visione non resta una slide: diventa un prodotto affidabile, in domini anche difficili e regolamentati." },
          { n: "04", t: "Portiamo a mercato.", d: "Un prodotto conta quando qualcuno lo usa. Penso alla distribuzione fin dal primo giorno, non come un dopo." }
        ],
        forEyebrow: "Per chi",
        forYes: { t: "Fa per te se", items: ["hai un'idea nuova e vuoi vederla nel mondo reale", "preferisci un prodotto usato a un progetto perfetto nel cassetto", "vuoi qualcuno che capisca mercato e codice, non solo uno dei due"] },
        forNo: { t: "Non fa per te se", items: ["cerchi il preventivo più basso a parità di brief", "vuoi solo \"eseguire\" senza mettere in discussione l'idea", "il tempo non conta e va bene aspettare un anno"] },
        pricingNote: "Niente listino. Mi scrivi cosa hai in mente, ti dico onestamente se è fattibile, come, e cosa serve.",
        company: {
          eyebrow: "L'azienda",
          h: "Thinking: lo studio dove il software prende forma.",
          lead: "Thinking S.R.L. è la software house AI-first che ho fondato a Milano. Costruiamo prodotti nostri e software su misura per startup e PMI, con l'AI dentro dal primo giorno: primo prototipo funzionante in poche settimane, developer esperti che supervisionano ogni rilascio.",
          meta: "Thinking S.R.L. · Milano · P.IVA 14675640966",
          products: [
            { k: "Prodotto", t: "CrmAI", d: "Il CRM che si aggiorna mentre parli: call trascritte, deal e contatti scritti dagli agenti, tu approvi. Web, iOS e Android.", link: "crmai.it", linkKey: "crmai" },
            { k: "Prodotto", t: "Fatturai", d: "Fatture e tasse per partite IVA e forfettari: parli o scrivi, l'AI prepara fattura, XML e invio SDI. Oltre 10.000 fatture create.", link: "fatturai.it", linkKey: "fatturai" },
            { k: "Servizio", t: "Sviluppo su misura", d: "Gestionali, CRM, app native, web app e automazioni AI cuciti sul flusso di lavoro dell'azienda. Da 2 a 8 settimane al primo rilascio.", link: "thinkingstudio.eu", linkKey: "thinking" }
          ]
        },
        thinking: { t: "Il software si costruisce con Thinking.", d: "Thinking S.R.L. è lo studio AI-native dove prendono forma i progetti. Qui sono io; lì c'è la squadra.", link: "Vai a Thinking" },
        training: { t: "Cerchi formazione, non sviluppo?", d: "Porto AI, blockchain e cloud a team e aziende. È un percorso a parte.", link: "La formazione" },
        ctaH: "Hai un'idea? Vediamo se possiamo costruirla.",
        ctaP: "Scrivimi due righe su WhatsApp, zero impegno. Ti rispondo io."
      },
      formazione: {
        eyebrow: "Formazione",
        h: "Insegno la tecnologia che sta cambiando il lavoro.",
        lead: "Al Talent Garden e oltre: porto l'AI, la blockchain e il cloud a professionisti e aziende — incluso il reskilling in ambito bancario. Spiego il complesso in modo semplice, con esempi, senza hype.",
        temiEyebrow: "I temi",
        temi: [
          { ic: "brain-circuit", t: "Intelligenza artificiale", d: "Cosa è davvero utile oggi, cosa cambia nel lavoro, come si usa senza farsi usare." },
          { ic: "link", t: "Blockchain & Web3", d: "Tokenizzazione, wallet, eIDAS: la parte concreta, da chi l'ha costruita in una fintech regolamentata." },
          { ic: "cloud", t: "Cloud & dati", d: "Come si mette in piedi qualcosa che regge, scala e non costa una fortuna." },
          { ic: "cpu", t: "IoT & tecnologie abilitanti", d: "Le tecnologie che cambieranno i prossimi anni, spiegate prima che diventino mainstream." }
        ],
        formatiEyebrow: "I formati",
        formati: [
          { t: "Talk & keynote", d: "Interventi a eventi e conferenze su dove sta andando la tecnologia." },
          { t: "Workshop", d: "Sessioni pratiche, mani sulla tastiera, per team che vogliono capire facendo." },
          { t: "Corsi aziendali", d: "Percorsi di reskilling su misura, anche per il settore bancario." }
        ],
        proofEyebrow: "E ogni giorno, divulgo",
        proofH: "Racconto la tecnologia a oltre 20.000 persone.",
        proofP: "Su TikTok spiego come funziona ciò che usiamo ogni giorno. Oltre 7 milioni di visualizzazioni complessive, e contando — la prova che so rendere semplice il complesso.",
        statCap: "visualizzazioni totali · 21k follower",
        ctaH: "Cerchi qualcuno che la spieghi davvero?",
        ctaP: "Scrivimi: parliamo di cosa serve al tuo team o al tuo evento."
      },
      canali: {
        eyebrow: "Divulgazione",
        h: "Racconto la tecnologia, ogni giorno.",
        lead: "Spiego come funziona ciò che usiamo a una community di oltre 20.000 persone. Niente hype: solo come funzionano davvero le cose che ci ritroveremo tra le mani.",
        proof: "Oltre 20.000 persone · 7M+ visualizzazioni complessive",
        podK: "Podcast · settimanale", podT: "Thinking Forward", podSub: "Il podcast che conduco con Giancarlo, su come l'AI sta cambiando il lavoro.", podLink: "Ascolta su Spotify",
        ytK: "Video", ytT: "Sul mio canale YouTube", ytSub: "La tecnologia spiegata semplice.", ytLink: "Vai al canale",
        ttK: "Short quotidiani", ttT: "Ogni giorno su TikTok", ttSub: "I contenuti con cui ho costruito la community da zero.", ttLink: "Vai al profilo",
        igK: "Reel & post", igT: "Su Instagram", igSub: "Divulgazione e dietro le quinte.", igLink: "Vai al profilo",
        channelsH: "Tutti i canali"
      },
      note: {
        eyebrow: "Note", h: "Appunti, mentre costruisco.",
        lead: "Scrivo quando ho qualcosa da dire — non per calendario. Articoli più lunghi e pensieri brevi, sotto lo stesso tetto.",
        soonNote: "I primi pezzi arrivano presto. Intanto, ecco di cosa scriverò.",
        filters: ["Tutto", "Articoli", "Pensieri"], articleWord: "Articolo",
        posts: [
          { kind: "Pensiero", t: "Perché \"usato\" batte \"innovativo\".", d: "Una cosa nuova conta quando smette di essere immaginata e qualcuno inizia a usarla. Tutto il resto è marketing.", read: "2 min" },
          { kind: "Articolo", t: "Cosa ho imparato costruendo un wallet conforme a eIDAS.", d: "La parte difficile non era la crittografia. Era tenere insieme regolamentazione, esperienza utente e tempi reali.", read: "8 min" },
          { kind: "Pensiero", t: "L'AI non accorcia il lavoro. Sposta dove serve attenzione.", d: "Il prototipo è gratis. La parte che conta — capire cosa costruire — è diventata più importante, non meno.", read: "3 min" },
          { kind: "Articolo", t: "Portare a mercato: il pezzo che nessuno insegna.", d: "Costruire un prodotto e farlo usare sono due mestieri diversi. Il secondo è quello che ho imparato in Pathway.", read: "6 min" },
          { kind: "Pensiero", t: "Vedere prima non serve a niente, da solo.", d: "Il dono è arrivare un po' prima. Il lavoro è accorciare la distanza perché ci arrivino anche gli altri.", read: "2 min" }
        ],
        newsletterH: "Una nota quando pubblico.",
        newsletterP: "Niente spam, niente calendario. Solo quando ho scritto qualcosa che vale.",
        newsletterPlaceholder: "tu@esempio.it", newsletterBtn: "Iscrivimi",
        newsletterHint: "Ti scrivo solo io, e solo quando pubblico.",
        newsletterThanks: "Grazie! Ti scrivo quando pubblico."
      }
    },
    en: {
      nav: { storia: "Story", progetti: "Projects", aziende: "Work", formazione: "Teaching", canali: "Channels", note: "Notes" },
      cta: "Message me", ctaCall: "Book a call",
      whatsapp: L.whatsappEn,
      footer: {
        tagline: "I close the gap between what we imagine and what we actually use.",
        projects: "Projects", channelsCol: "Channels", more: "More",
        links: { storia: "Story", note: "Notes", formazione: "Teaching" },
        rights: "© 2026 Mario Moschetta · Milan · VAT 11422490968", built: "Built in Milan ⚡", privacy: "Privacy & cookies"
      },
      storia: {
        eyebrow: "Story", pathLabel: "the path", provenance: "Where I've been",
        h: "Nobody teaches you how to build a company.",
        lead: "I'm learning it one piece at a time. Marketing, growth, product, a regulated fintech: not separate crafts, but the pieces of one thing — building a company. The next step isn't touching another piece: it's building and scaling something whole.",
        photo: "Mario, Milan",
        beats: [
          { yr: "Bocconi", t: "First, understand.", d: "Economics, with a thesis on AI applied to marketing. I wanted to understand one thing: why people choose what they choose. If I'd only wanted to build, I'd have studied engineering." },
          { yr: "2014—2021", t: "An eye on the market.", d: "Consulting and corporates, then startups: PwC on user experience, Reckitt, Webidoo, Growth Tribe. Years spent watching closely what the market wants, and why." },
          { yr: "2021—2025", t: "Fyblo. Building for real.", d: "Co-founder of a fintech bringing financial instruments onto the blockchain — an idea few thought made sense back then. We actually built it: a DLT platform, a proprietary eIDAS-aligned wallet, the first tokenizations. The believers were investors like CDP Venture Capital, Zest, Credem and Nexi, all the way to the DLT call of the Bank of Italy's Milano Hub. In 2025 the technology and assets passed to Add Value." },
          { yr: "Pathway", t: "Taking things to market.", d: "Head of Growth of an edtech product, grown to thousands of people across B2C and B2B, with partners like Mondadori (PLAI) and the British Council. Because an idea, to matter, has to reach the people who'll use it." },
          { yr: "Talent Garden", t: "Teaching.", d: "Instructor: I bring AI, blockchain and cloud to professionals and companies. Explaining the complex simply became a craft, not a hobby." },
          { yr: "Today", t: "Thinking, its products, and the storytelling.", d: "With Thinking I build software for people who have something new to bring into the world; with Fatturai and CrmAI I do it for myself. And every day I explain technology to a community of 20,000+ people." }
        ],
        valoriEyebrow: "What I believe",
        valoriH: "Technology matters when it reaches people.",
        valori: [
          { t: "Accessible education", d: "I'm an equity partner in EdTech and active with Vision APS. New technology should reach those outside the field — sooner, and better." },
          { t: "Building in public", d: "I show the process, not just the result. You learn more from how a thing is made than from how polished it looks.", linkKey: "github", linkLabel: "The code, on GitHub" },
          { t: "Anticipate, don't chase", d: "I care about the ground others can't see yet. Not to get there first — to make it accessible." }
        ]
      },
      progetti: {
        eyebrow: "Projects", h: "What I've built.", sourcesLabel: "Sources",
        lead: "Every project started from a hunch that looked early. Today it exists, and someone uses it.",
        schermo: { d: "I leave my agents working and step away. If the Mac has an OLED screen, it goes black and shows how far along they are; otherwise the display turns off and the Mac stays awake until they finish.", d2: "On MacBooks with a Dynamic Island or notch, I hover over it and see them all, with whoever needs an answer from me in orange. I can close the lid too: the agents keep going and, on MacBook Pros with the glowing logo, the logo pulses. When they’re done, the Mac goes to sleep. This part is still experimental.", d3: "I can also see how much power the Mac is using, and whether the battery is really charging or the charger can’t keep up. On Macs with Apple Silicon I see the watts of each agent too. When a new version comes out, the app lets me know and updates in one click.", img: "assets/screen-pill-en.png", alt: "Screen Pill’s list of five agents: Recipe book needs an answer, three are working and one is done. The first should finish in five minutes. Each working agent shows its watts; at the bottom, the Mac is using 27 watts and the battery is charging at 41.", download: "Download for Mac" },
        cases: [
          { t: "Fyblo", meta: "Regulated fintech · 2021—2025 · Co-founder", d: "A fintech bringing financial instruments onto the blockchain, when few thought it made sense. We built the DLT platform, a proprietary wallet to custody digital assets in Europe, and the first tokenizations of participatory instruments. The believers were investors like CDP Venture Capital, Zest, Credem and Nexi, all the way to the DLT call of the Bank of Italy's Milano Hub. In 2025 the technology and assets passed to Add Value.", tags: ["tokenization", "proprietary wallet", "DLT", "regulated fintech"], proof: "Investors: CDP Venture Capital · Zest · Credem · Nexi", link: "Fyblo", linkKey: "fyblo", sources: [{ l: "Zest VC announcement", u: "https://www.instagram.com/p/DUA1b35iGkS/" }, { l: "Crunchbase", u: "https://www.crunchbase.com/organization/fyblo" }, { l: "AziendaBanca", u: "https://www.aziendabanca.it/notizie/fintech-insurtech/re-token" }] },
          { t: "Pathway", meta: "Edtech · Head of Growth · Mondadori PLAI 2024", d: "At Pathway I grew Way2IELTS — an AI academy for English certification prep — to thousands of people, across B2C and B2B. Selected into the Mondadori PLAI accelerator and partnered with the British Council. Proof that I take things to market, not just to completion.", tags: ["growth", "B2C + B2B", "AI academy"], proof: "Thousands of users · Mondadori PLAI · British Council", link: "Pathway", linkKey: "pathway", sources: [{ l: "Mondadori PLAI", u: "https://www.mondadorigroup.com/media-room/news-and-press-releases/2024/11-startups-for-plais-first-acceleration-round" }, { l: "Primaonline", u: "https://www.primaonline.it/2025/02/06/432642/mondadori-accelera-sullai-e-lancia-le-start-up-di-plai/" }, { l: "Way2IELTS", u: "https://www.way2ielts.com/" }] },
          { t: "CrmAI", meta: "SaaS · Thinking · live", d: "The CRM that updates itself while you talk. Record a call or meet someone, and the deal, contact and next step are already written: agents do the work, you approve. Built by Thinking for professionals, founders and small teams, on web, iOS and Android.", tags: ["AI-native CRM", "call transcription", "MCP", "iOS + Android"], proof: "Live · web, App Store and Google Play", link: "CrmAI", linkKey: "crmai" },
          { t: "Fatturai", meta: "SaaS · Thinking · live", d: "An invoicing SaaS with SDI integration, live today with real users. It's where I build for myself what I build for others: product, not slides.", tags: ["SaaS", "SDI", "AI"], proof: "Live · 10,000+ invoices created", link: "Fatturai", linkKey: "fatturai" },
          { t: "Custom work", meta: "with Thinking S.R.L.", d: "Native apps, platforms and MVPs for startups and SMEs with a new idea to bring to market. AI to move fast, experienced developers supervising every project.", tags: ["native apps", "platforms", "MVP"], proof: "The commercial spoke: built with Thinking", link: "Thinking", linkKey: "thinking" }
        ]
      },
      aziende: {
        eyebrow: "Let's work together",
        h: "You have a new idea. You want to see it work — not in a year.",
        lead: "We build it together: I bring a marketer's eye for the market, a feel for where technology is heading, and the experience of someone who actually built a regulated fintech.",
        stepEyebrow: "How I work",
        steps: [
          { n: "01", t: "We start from the market.", d: "Not from what's technically possible, but from what the market will want and why it'll choose it. That's the piece that changes everything else." },
          { n: "02", t: "We prototype fast.", d: "AI shortens the timeline: in a few weeks you see something real, not a deck. We correct course early, when it's cheap." },
          { n: "03", t: "We build on solid ground.", d: "Experienced developers supervise every project. The vision doesn't stay a slide: it becomes a reliable product, even in hard, regulated domains." },
          { n: "04", t: "We take it to market.", d: "A product matters when someone uses it. I think about distribution from day one, not as an afterthought." }
        ],
        forEyebrow: "Who it's for",
        forYes: { t: "It's for you if", items: ["you have a new idea and want to see it in the real world", "you'd rather have a product people use than a perfect one in a drawer", "you want someone who understands market and code, not just one of the two"] },
        forNo: { t: "It's not for you if", items: ["you're after the lowest quote for the same brief", "you just want execution, no questioning of the idea", "time doesn't matter and waiting a year is fine"] },
        pricingNote: "No price list. Tell me what you have in mind; I'll tell you honestly if it's doable, how, and what it takes.",
        company: {
          eyebrow: "The company",
          h: "Thinking: the studio where software takes shape.",
          lead: "Thinking S.R.L. is the AI-first software house I founded in Milan. We build our own products and custom software for startups and SMEs, with AI woven in from day one: a working prototype in a few weeks, experienced developers supervising every release.",
          meta: "Thinking S.R.L. · Milan, Italy · VAT 14675640966",
          products: [
            { k: "Product", t: "CrmAI", d: "The CRM that updates itself while you talk: calls transcribed, deals and contacts written by agents, you approve. Web, iOS and Android.", link: "crmai.it", linkKey: "crmai" },
            { k: "Product", t: "Fatturai", d: "Invoices and taxes for Italian freelancers: speak or type, the AI prepares the invoice, the XML and the SDI submission. 10,000+ invoices created.", link: "fatturai.it", linkKey: "fatturai" },
            { k: "Service", t: "Custom development", d: "Management systems, CRMs, native apps, web apps and AI automations tailored to how a company actually works. First release in 2 to 8 weeks.", link: "thinkingstudio.eu", linkKey: "thinking" }
          ]
        },
        thinking: { t: "Software gets built with Thinking.", d: "Thinking S.R.L. is the AI-native studio where projects take shape. Here it's me; there it's the team.", link: "Go to Thinking" },
        training: { t: "Looking for teaching, not development?", d: "I bring AI, blockchain and cloud to teams and companies. That's a separate track.", link: "Teaching" },
        ctaH: "Got an idea? Let's see if we can build it.",
        ctaP: "Drop me two lines on WhatsApp, no strings. You'll hear back from me."
      },
      formazione: {
        eyebrow: "Teaching",
        h: "I teach the technology that's changing work.",
        lead: "At Talent Garden and beyond: I bring AI, blockchain and cloud to professionals and companies — including reskilling in banking. I explain the complex simply, with examples, no hype.",
        temiEyebrow: "The topics",
        temi: [
          { ic: "brain-circuit", t: "Artificial intelligence", d: "What's actually useful today, what changes at work, how to use it without being used by it." },
          { ic: "link", t: "Blockchain & Web3", d: "Tokenization, wallets, eIDAS: the concrete part, from someone who built it in a regulated fintech." },
          { ic: "cloud", t: "Cloud & data", d: "How to stand up something that holds, scales and doesn't cost a fortune." },
          { ic: "cpu", t: "IoT & enabling tech", d: "The technologies that will shape the coming years, explained before they go mainstream." }
        ],
        formatiEyebrow: "The formats",
        formati: [
          { t: "Talks & keynotes", d: "Sessions at events and conferences on where technology is heading." },
          { t: "Workshops", d: "Hands-on sessions, fingers on the keyboard, for teams that learn by doing." },
          { t: "Corporate courses", d: "Tailored reskilling tracks, including for the banking sector." }
        ],
        proofEyebrow: "And every day, I share",
        proofH: "I explain technology to 20,000+ people.",
        proofP: "On TikTok I break down how the things we use every day actually work. 7M+ total views and counting — proof that I can make the complex simple.",
        statCap: "total views · 21k followers",
        ctaH: "Looking for someone who actually explains it?",
        ctaP: "Write to me: let's talk about what your team or event needs."
      },
      canali: {
        eyebrow: "Content",
        h: "I explain technology, every day.",
        lead: "I break down how the things we use actually work, for a community of 20,000+ people. No hype: just how the things we'll soon hold in our hands really work.",
        proof: "20,000+ people · 7M+ total views",
        podK: "Podcast · weekly", podT: "Thinking Forward", podSub: "The podcast I host with Giancarlo, on how AI is really changing work.", podLink: "Listen on Spotify",
        ytK: "Video", ytT: "On my YouTube channel", ytSub: "Technology, made simple.", ytLink: "Go to the channel",
        ttK: "Daily shorts", ttT: "Every day on TikTok", ttSub: "The content I built the community with, from zero.", ttLink: "Go to the profile",
        igK: "Reels & posts", igT: "On Instagram", igSub: "Content and behind the scenes.", igLink: "Go to the profile",
        channelsH: "All the channels"
      },
      note: {
        eyebrow: "Notes", h: "Notes, while I build.",
        lead: "I write when I have something to say — not on a schedule. Longer articles and short thoughts, under one roof.",
        soonNote: "The first pieces are coming soon. Meanwhile, here's what I'll write about.",
        filters: ["All", "Articles", "Thoughts"], articleWord: "Article",
        posts: [
          { kind: "Thought", t: "Why \"used\" beats \"innovative\".", d: "A new thing matters when it stops being imagined and someone starts using it. Everything else is marketing.", read: "2 min" },
          { kind: "Article", t: "What I learned building an eIDAS-compliant wallet.", d: "The hard part wasn't the cryptography. It was holding regulation, user experience and real timelines together.", read: "8 min" },
          { kind: "Thought", t: "AI doesn't shorten the work. It moves where attention is needed.", d: "The prototype is free. The part that matters — figuring out what to build — got more important, not less.", read: "3 min" },
          { kind: "Article", t: "Going to market: the part nobody teaches.", d: "Building a product and getting it used are two different crafts. The second is the one I learned at Pathway.", read: "6 min" },
          { kind: "Thought", t: "Seeing early is useless on its own.", d: "The gift is arriving a little early. The work is closing the distance so others get there too.", read: "2 min" }
        ],
        newsletterH: "A note when I publish.",
        newsletterP: "No spam, no calendar. Only when I've written something worth it.",
        newsletterPlaceholder: "you@example.com", newsletterBtn: "Subscribe",
        newsletterHint: "Only me writing, and only when I publish.",
        newsletterThanks: "Thanks! I'll write when I publish."
      }
    }
  };

  // ---- helpers ----
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var SPARK = '<svg viewBox="0 0 64 64" aria-hidden="true" style="width:.95em;height:.95em;display:inline-block;vertical-align:-0.08em"><path d="M37.5 6 L18 35.2 H30.2 L26 58 L47 27.5 H34.4 L37.5 6 Z" fill="currentColor"/></svg>';
  // Brand icons inline (lucide ha rimosso le icone social brand)
  var BRAND = {
    tiktok: '<svg class="brand-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.24 0 .48.03.71.1V9.7a5.68 5.68 0 1 0 4.97 5.64V8.99a7.34 7.34 0 0 0 4.28 1.37V7.27a4.28 4.28 0 0 1-3.22-1.45z"/></svg>',
    instagram: '<svg class="brand-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg class="brand-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6z"/></svg>',
    linkedin: '<svg class="brand-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56z"/></svg>',
    spotify: '<svg class="brand-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 1 1-.33-1.46c4.57-1.04 8.5-.59 11.66 1.34.36.22.47.69.25 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 1 1-.54-1.8c4.36-1.32 9.78-.68 13.49 1.6.44.27.58.85.31 1.29zm.13-3.4C15.3 8.4 9.4 8.2 5.83 9.28a1.12 1.12 0 1 1-.65-2.15c4.1-1.24 10.6-1 14.78 1.48a1.12 1.12 0 1 1-1.13 1.94z"/></svg>'
  };
  function eyebrow(text, onInk) {
    return '<span class="mm-eyebrow' + (onInk ? ' mm-eyebrow--on-ink' : '') +
      '"><span style="color:var(--volt-500);display:inline-flex">' + SPARK + '</span>' + esc(text) + '</span>';
  }
  function logo(onInk) {
    return '<a class="mm-logo' + (onInk ? ' mm-logo--on-ink' : '') + '" href="index.html" style="font-size:1.32rem" aria-label="Mario Moschetta">' +
      '<svg class="mm-logo__spark" viewBox="0 0 64 64" aria-hidden="true"><path d="M37.5 6 L18 35.2 H30.2 L26 58 L47 27.5 H34.4 L37.5 6 Z" fill="var(--volt-500)"/></svg>' +
      '<span>Mario&nbsp;<span class="mm-logo__sur">Moschetta</span></span></a>';
  }
  function outlink(text, attrs, icon) {
    return '<a class="mm-outlink" ' + attrs + '>' + esc(text) +
      ' <i data-lucide="' + (icon || "arrow-up-right") + '" aria-hidden="true"></i></a>';
  }
  function ctaBtn(t, big) {
    return '<a class="mm-btn mm-btn--primary mm-btn--' + (big ? 'lg' : 'sm') + '" href="' + t.whatsapp +
      '" target="_blank" rel="noopener"><i data-lucide="message-circle" aria-hidden="true"></i>' + esc(t.cta) + '</a>';
  }
  function ctaAlt(t) {
    return '<div class="cta-alt"><a data-link="email" href="#">Email</a>' +
      '<span aria-hidden="true">·</span><a data-link="call" href="#">' + esc(t.ctaCall) + '</a></div>';
  }

  // ---- chrome ----
  function subnav(t, page, lang) {
    var items = ["storia", "progetti", "aziende", "formazione", "canali", "note"];
    var links = items.map(function (k) {
      return '<a class="subnav__link' + (page === k ? ' is-active' : '') + '" href="' + k + '.html">' + esc(t.nav[k]) + '</a>';
    }).join("");
    return '<nav class="subnav"><div class="wrap subnav__inner">' + logo(false) +
      '<div class="subnav__links">' + links + '</div>' +
      '<div class="subnav__right"><span class="lang lang--light">' +
      '<button data-lang="it" aria-pressed="' + (lang === "it") + '">IT</button><span>/</span>' +
      '<button data-lang="en" aria-pressed="' + (lang === "en") + '">EN</button></span>' +
      ctaBtn(t, false) +
      '<button class="burger" id="nav-burger" aria-label="Menu" aria-expanded="false"><i data-lucide="menu"></i></button>' +
      '</div></div></nav>';
  }
  function navmenu(t, lang) {
    var items = ["storia", "progetti", "aziende", "formazione", "canali", "note"];
    var links = items.map(function (k) { return '<a href="' + k + '.html">' + esc(t.nav[k]) + '</a>'; }).join("");
    return '<div class="navmenu" id="navmenu" aria-hidden="true">' +
      '<div class="navmenu__top wrap">' + logo(true) +
      '<button class="navmenu__close" id="nav-close" aria-label="Chiudi"><i data-lucide="x"></i></button></div>' +
      '<nav class="navmenu__links wrap">' + links + '</nav>' +
      '<div class="navmenu__foot wrap"><span class="lang">' +
      '<button data-lang="it" aria-pressed="' + (lang === "it") + '">IT</button><span>/</span>' +
      '<button data-lang="en" aria-pressed="' + (lang === "en") + '">EN</button></span>' +
      ctaBtn(t, false) + '</div></div>';
  }
  function footer(t) {
    var f = t.footer;
    return '<footer class="footer"><div class="wrap"><div class="footer__top">' +
      '<div style="max-width:30ch">' + logo(true) +
      '<p style="margin-top:14px;font-size:var(--fs-sm);color:var(--ink-300);line-height:1.5">' + esc(f.tagline) + '</p></div>' +
      '<div class="footer__col"><h4>' + esc(f.projects) + '</h4>' +
      '<a data-link="thinking" href="#">Thinking S.R.L. ↗</a><a data-link="crmai" href="#">CrmAI ↗</a><a data-link="fatturai" href="#">Fatturai ↗</a></div>' +
      '<div class="footer__col"><h4>' + esc(f.channelsCol) + '</h4>' +
      '<a data-link="spotify" href="#">Spotify</a><a data-link="youtube" href="#">YouTube</a>' +
      '<a data-link="tiktok" href="#">TikTok</a><a data-link="instagram" href="#">Instagram</a>' +
      '<a data-link="linkedin" href="#">LinkedIn</a></div>' +
      '<div class="footer__col"><h4>' + esc(f.more) + '</h4>' +
      '<a href="storia.html">' + esc(f.links.storia) + '</a><a href="formazione.html">' + esc(f.links.formazione) + '</a>' +
      '<a href="note.html">' + esc(f.links.note) + '</a><a data-link="github" href="#">GitHub ↗</a></div></div>' +
      '<div class="footer__bottom"><small>' + esc(f.rights) + '</small>' +
      '<small><a href="privacy.html">' + esc(f.privacy || "Privacy & cookie") + '</a></small>' +
      '<small>' + esc(f.built) + '</small></div></div></footer>';
  }

  // ---- page bodies ----
  function storiaBody(t) {
    var s = t.storia;
    var cv = s.beats.map(function (b) {
      return '<div class="cv__row"><span class="cv__node"></span><span class="cv__yr">' + esc(b.yr) + '</span>' +
        '<div><h3 class="cv__t">' + esc(b.t) + '</h3><p class="cv__d">' + esc(b.d) + '</p></div></div>';
    }).join("");
    var valori = s.valori.map(function (v) {
      var link = v.linkKey ? '<div class="valori__link">' + outlink(v.linkLabel, 'data-link="' + v.linkKey + '" href="#"') + '</div>' : "";
      return '<div class="valori__item"><h3>' + esc(v.t) + '</h3><p>' + esc(v.d) + '</p>' + link + '</div>';
    }).join("");
    return '<section class="section pagehead"><div class="wrap storia__intro">' +
      '<div>' + eyebrow(s.eyebrow) + '<h1 class="pagehead__h">' + esc(s.h) + '</h1><p class="pagehead__lead">' + esc(s.lead) + '</p></div>' +
      '<img class="storia__portrait" src="assets/mario-storia.jpg" alt="' + esc(s.photo) + '" loading="lazy" style="object-fit:cover;object-position:50% 30%"></div></section>' +
      '<section class="section" style="padding-top:0"><div class="wrap">' +
      '<span class="logos__label">' + esc(s.provenance) + '</span><div class="logos">' +
      [["pwc.png", "PwC"], ["reckitt.jpg", "Reckitt Benckiser"], ["webidoo.jpg", "Webidoo"], ["fyblo.png", "Fyblo"], ["basement.png", "Basement Eleven"]]
        .map(function (g) { return '<div class="logo-chip"><img src="assets/logos/' + g[0] + '" alt="' + g[1] + '" loading="lazy"></div>'; }).join("") +
      '</div></div></section>' +
      '<section class="section sec-ink"><div class="wrap--narrow"><div class="eyebrow-row">' +
      eyebrow(s.eyebrow + " · " + s.pathLabel, true) + '</div><div class="cv">' + cv + '</div></div></section>' +
      '<section class="section"><div class="wrap">' + eyebrow(s.valoriEyebrow) +
      '<h2 class="sec-h">' + esc(s.valoriH) + '</h2><div class="valori stack stack--valori stack--numbered">' + valori + '</div></div></section>';
  }

  function progettiBody(t) {
    var p = t.progetti;
    var app = '<section class="mm-card mm-card--flush case" id="schermo-agenti" aria-labelledby="titolo-schermo">' +
      '<div><h2 class="case__name" id="titolo-schermo">Screen Pill</h2>' +
      '<span class="case__meta">macOS 14.4+ · Apple Silicon &amp; Intel · MIT</span>' +
      '<p class="case__body">' + esc(p.schermo.d) + '</p>' +
      '<p class="case__body">' + esc(p.schermo.d2) + '</p>' +
      '<p class="case__body">' + esc(p.schermo.d3) + '</p>' +
      '<div class="case__tags">' + ["Claude Code", "Codex", "Droid", "Antigravity", "Grok Build"].map(function (n) { return '<span class="mm-tag">' + n + '</span>'; }).join("") + '</div>' +
      '<div class="case__link"><a class="mm-btn mm-btn--primary mm-btn--sm" href="download/ScreenPill.zip" download>' +
      '<i data-lucide="download" aria-hidden="true"></i>' + esc(p.schermo.download) + '</a>' +
      outlink("GitHub", 'href="https://github.com/m-moschetta/screen-pill"') + '</div></div>' +
      '<img src="' + p.schermo.img + '" width="620" height="410" alt="' + esc(p.schermo.alt) + '"></section>';
    var cases = p.cases.map(function (c) {
      var tags = c.tags.map(function (tag) { return '<span class="mm-tag">' + esc(tag) + '</span>'; }).join("");
      var link = c.link ? '<div class="case__link">' + outlink(c.link, 'data-link="' + c.linkKey + '" href="#"') + '</div>' : "";
      var srcs = c.sources ? '<div class="case__sources">' + esc(p.sourcesLabel) + ': ' +
        c.sources.map(function (s) { return '<a href="' + s.u + '" target="_blank" rel="noopener">' + esc(s.l) + '</a>'; }).join(' · ') + '</div>' : "";
      return '<div class="mm-card mm-card--flush case"><div><h2 class="case__name">' + esc(c.t) + '</h2>' +
        '<span class="case__meta">' + esc(c.meta) + '</span><div class="case__tags" style="margin-top:var(--space-5)">' + tags + '</div></div>' +
        '<div><p class="case__body">' + esc(c.d) + '</p><div class="case__proof">' + esc(c.proof) + '</div>' + srcs + link + '</div></div>';
    }).join("");
    return '<section class="section pagehead"><div class="wrap">' + eyebrow(p.eyebrow) +
      '<h1 class="pagehead__h">' + esc(p.h) + '</h1><p class="pagehead__lead">' + esc(p.lead) + '</p>' +
      '<img class="pagehead__img" src="assets/mario-pitch.jpg" alt="Mario presenta Fyblo sul palco" loading="lazy"></div></section>' +
      '<section class="section sec-sand"><div class="wrap">' + app + '<div class="cases stack">' + cases + '</div></div></section>';
  }

  function aziendeBody(t) {
    var a = t.aziende;
    var steps = a.steps.map(function (st) {
      return '<div class="mm-card mm-card--flush step-c"><span class="step-c__n">' + esc(st.n) + '</span>' +
        '<h3 class="step-c__t">' + esc(st.t) + '</h3><p class="step-c__d">' + esc(st.d) + '</p></div>';
    }).join("");
    function li(items) { return items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(""); }
    var co = a.company;
    var products = co.products.map(function (pr) {
      return '<div class="mm-card mm-card--flush product"><span class="product__k">' + esc(pr.k) + '</span>' +
        '<h3 class="product__t">' + esc(pr.t) + '</h3><p class="product__d">' + esc(pr.d) + '</p>' +
        '<div class="product__link">' + outlink(pr.link, 'data-link="' + pr.linkKey + '" href="#"') + '</div></div>';
    }).join("");
    var company = '<section class="section sec-ink"><div class="wrap"><div class="eyebrow-row">' + eyebrow(co.eyebrow, true) + '</div>' +
      '<div class="company"><div><h2 class="company__h">' + esc(co.h) + '</h2><p class="company__lead">' + esc(co.lead) + '</p>' +
      '<span class="company__meta">' + esc(co.meta) + '</span></div></div>' +
      '<div class="products">' + products + '</div></div></section>';
    return '<section class="section pagehead"><div class="wrap">' + eyebrow(a.eyebrow) +
      '<h1 class="pagehead__h">' + esc(a.h) + '</h1><p class="pagehead__lead">' + esc(a.lead) + '</p></div></section>' +
      company +
      '<section class="section sec-sand"><div class="wrap">' + eyebrow(a.stepEyebrow) +
      '<div class="steps stack">' + steps + '</div></div></section>' +
      '<section class="section"><div class="wrap">' + eyebrow(a.forEyebrow) + '<div class="forwho">' +
      '<div class="forwho__col"><h3>' + esc(a.forYes.t) + '</h3><ul class="forwho__list">' + li(a.forYes.items) + '</ul></div>' +
      '<div class="forwho__col forwho__col--no"><h3>' + esc(a.forNo.t) + '</h3><ul class="forwho__list">' + li(a.forNo.items) + '</ul></div>' +
      '</div><p class="pricing">' + esc(a.pricingNote) + '</p><div class="handoff">' +
      '<div class="mm-card mm-card--flush handoff__card"><h3>' + esc(a.thinking.t) + '</h3><p>' + esc(a.thinking.d) + '</p>' +
      outlink(a.thinking.link, 'data-link="thinking" href="#"') + '</div>' +
      '<div class="mm-card mm-card--flush handoff__card"><h3>' + esc(a.training.t) + '</h3><p>' + esc(a.training.d) + '</p>' +
      outlink(a.training.link, 'href="formazione.html"', "arrow-right") + '</div></div></div></section>' +
      '<section class="section sec-ink"><div class="wrap--narrow ctaband"><h2>' + esc(a.ctaH) + '</h2>' +
      '<p>' + esc(a.ctaP) + '</p>' + '<div class="cta-row">' + ctaBtn(t, true) + ctaAlt(t) + '</div>' + '</div></section>';
  }

  function formazioneBody(t) {
    var f = t.formazione;
    var temi = f.temi.map(function (tm) {
      return '<div class="mm-card mm-card--flush tema"><span class="tema__ic"><i data-lucide="' + tm.ic + '"></i></span>' +
        '<div><h3>' + esc(tm.t) + '</h3><p>' + esc(tm.d) + '</p></div></div>';
    }).join("");
    var formati = f.formati.map(function (fm) {
      return '<div class="formato"><h3>' + esc(fm.t) + '</h3><p>' + esc(fm.d) + '</p></div>';
    }).join("");
    return '<section class="section pagehead"><div class="wrap">' + eyebrow(f.eyebrow) +
      '<h1 class="pagehead__h">' + esc(f.h) + '</h1><p class="pagehead__lead">' + esc(f.lead) + '</p></div></section>' +
      '<section class="section sec-sand"><div class="wrap">' + eyebrow(f.temiEyebrow) +
      '<div class="temi">' + temi + '</div></div></section>' +
      '<section class="section"><div class="wrap">' + eyebrow(f.formatiEyebrow) +
      '<div class="formati">' + formati + '</div></div></section>' +
      '<section class="section sec-ink"><div class="wrap divulgo__grid"><div>' + eyebrow(f.proofEyebrow, true) +
      '<h2 class="divulgo__h">' + esc(f.proofH) + '</h2><p class="divulgo__p">' + esc(f.proofP) + '</p></div>' +
      '<div class="divulgo__stat"><div class="divulgo__big">7M+</div><div class="divulgo__cap">' + esc(f.statCap) + '</div></div></div></section>' +
      '<section class="section"><div class="wrap--narrow ctaband"><h2 style="color:var(--text-strong)">' + esc(f.ctaH) + '</h2>' +
      '<p style="color:var(--text-muted)">' + esc(f.ctaP) + '</p>' + '<div class="cta-row">' + ctaBtn(t, true) + ctaAlt(t) + '</div>' + '</div></section>';
  }

  function noteList(n, filterIdx) {
    var visible = n.posts.filter(function (post) {
      if (filterIdx === 0) return true;
      var isArt = post.kind === n.articleWord;
      return filterIdx === 1 ? isArt : !isArt;
    });
    return visible.map(function (post) {
      var isArt = post.kind === n.articleWord;
      return '<li class="noteitem"><div class="noteitem__link noteitem__link--soon">' +
        '<span class="noteitem__kind' + (isArt ? '' : ' noteitem__kind--pensiero') + '">' + esc(post.kind) + '</span>' +
        '<span><span class="noteitem__t">' + esc(post.t) + '</span><span class="noteitem__d">' + esc(post.d) + '</span></span>' +
        '<span class="noteitem__read">' + esc(post.read) + '</span></div></li>';
    }).join("");
  }
  function noteBody(t) {
    var n = t.note;
    var filters = n.filters.map(function (fl, i) {
      return '<button class="notefilter' + (i === 0 ? ' is-active' : '') + '" data-filter="' + i + '">' + esc(fl) + '</button>';
    }).join("");
    return '<section class="section pagehead"><div class="wrap">' + eyebrow(n.eyebrow) +
      '<h1 class="pagehead__h">' + esc(n.h) + '</h1><p class="pagehead__lead">' + esc(n.lead) + '</p>' +
      '<p class="note-soon">' + esc(n.soonNote) + '</p>' +
      '<div class="notefilters">' + filters + '</div></div></section>' +
      '<section class="section" style="padding-top:0"><div class="wrap">' +
      '<ul class="notelist" id="notelist">' + noteList(n, 0) + '</ul>' +
      '<div class="newsletter"><div><h3>' + esc(n.newsletterH) + '</h3><p>' + esc(n.newsletterP) + '</p></div>' +
      '<form class="newsletter__form" id="nl-form"><div class="mm-field" style="flex:1">' +
      '<label class="mm-field__label" for="nl-email">Email</label>' +
      '<input id="nl-email" class="mm-field__input" type="email" required placeholder="' + esc(n.newsletterPlaceholder) + '">' +
      '<span class="mm-field__hint" id="nl-hint">' + esc(n.newsletterHint) + '</span></div>' +
      '<button type="submit" class="mm-btn mm-btn--primary">' + esc(n.newsletterBtn) + '</button></form></div></div></section>';
  }

  function canaliBody(t) {
    var c = t.canali;
    function card(k, iconHtml, title, sub, embed, linkKey, linkLabel) {
      return '<div class="media-card"><span class="media-card__k">' + iconHtml + ' ' + esc(k) + '</span>' +
        '<h3 class="media-card__t">' + esc(title) + '</h3><p class="media-card__sub">' + esc(sub) + '</p>' + embed +
        '<div class="media-card__link"><a class="mm-outlink mm-outlink--on-ink" data-link="' + linkKey + '" href="#">' + esc(linkLabel) +
        ' <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></div></div>';
    }
    var spotifyEmbed = '<iframe class="media-embed media-embed--spotify mm-embed" title="Thinking Forward — Spotify" data-src="https://open.spotify.com/embed/show/' + (L.SPOTIFY_SHOW_ID || "") + '?theme=0" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
    var ytEmbed = '<button type="button" class="yt-facade media-embed" data-yt="XTHyW1TDOjw" aria-label="Riproduci il video YouTube" style="background-image:url(\'https://i.ytimg.com/vi/XTHyW1TDOjw/hqdefault.jpg\')"><span class="yt-facade__play"><i data-lucide="play"></i></span></button>';
    var ttEmbed = '<div class="tt-card media-embed">' + BRAND.tiktok + '<span>@mariomoschetta_</span></div>';
    var igEmbed = '<div class="ig-card">' + BRAND.instagram + '<span>@mariomoschetta_</span></div>';
    return '<section class="section pagehead"><div class="wrap">' + eyebrow(c.eyebrow) +
      '<h1 class="pagehead__h">' + esc(c.h) + '</h1><p class="pagehead__lead">' + esc(c.lead) + '</p>' +
      '<p class="proofline" style="color:var(--text-faint);margin:var(--space-5) 0 0">' + esc(c.proof) + '</p></div></section>' +
      '<section class="section sec-ink"><div class="wrap">' +
      '<div class="media-feature">' + card(c.podK, '<i data-lucide="mic"></i>', c.podT, c.podSub, spotifyEmbed, "spotify", c.podLink) + '</div>' +
      '<div class="media-feature">' + card(c.ttK, BRAND.tiktok, c.ttT, c.ttSub, ttEmbed, "tiktok", c.ttLink) + '</div>' +
      '<div class="media-grid">' + card(c.ytK, BRAND.youtube, c.ytT, c.ytSub, ytEmbed, "youtube", c.ytLink) +
      card(c.igK, BRAND.instagram, c.igT, c.igSub, igEmbed, "instagram", c.igLink) + '</div>' +
      '<div class="channels-strip"><span class="channels__title">' + esc(c.channelsH) + '</span><div class="channels-row">' +
      '<a class="chan" data-link="tiktok" href="#">' + BRAND.tiktok + '<span class="chan__name">TikTok</span><span class="chan__h">@mariomoschetta_</span></a>' +
      '<a class="chan" data-link="instagram" href="#">' + BRAND.instagram + '<span class="chan__name">Instagram</span><span class="chan__h">@mariomoschetta_</span></a>' +
      '<a class="chan" data-link="youtube" href="#">' + BRAND.youtube + '<span class="chan__name">YouTube</span><span class="chan__h">@MarioMoschetta</span></a>' +
      '<a class="chan" data-link="linkedin" href="#">' + BRAND.linkedin + '<span class="chan__name">LinkedIn</span><span class="chan__h">in/mario-moschetta</span></a>' +
      '</div></div></div></section>';
  }

  function wireYouTube(root) {
    (root || document).querySelectorAll(".yt-facade").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-yt"); if (!id) return;
        if (window.MM_track) window.MM_track("video_play", { provider: "youtube" });
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        f.title = "YouTube — Mario Moschetta";
        f.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        f.setAttribute("allowfullscreen", "");
        btn.innerHTML = ""; btn.appendChild(f); btn.classList.add("is-playing");
      }, { once: true });
    });
  }
  function loadTikTok() {
    var old = document.getElementById("tiktok-embed-script");
    if (old) old.remove();
    var s = document.createElement("script");
    s.id = "tiktok-embed-script"; s.async = true; s.src = "https://www.tiktok.com/embed.js";
    document.body.appendChild(s);
  }

  var BODIES = { storia: storiaBody, progetti: progettiBody, aziende: aziendeBody, formazione: formazioneBody, canali: canaliBody, note: noteBody };

  // ---- behaviour ----
  function applyLinks(root) {
    root.querySelectorAll("[data-link]").forEach(function (el) {
      var url = L[el.getAttribute("data-link")];
      if (!url) return;
      el.setAttribute("href", url);
      if (/^https?:/i.test(url)) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    });
  }

  function buildAppHTML(page, lang) {
    var t = PAGECOPY[lang] || PAGECOPY.it;
    return subnav(t, page, lang) + navmenu(t, lang) + '<main>' + BODIES[page](t) + '</main>' + footer(t);
  }

  function render(page, lang) {
    document.documentElement.lang = lang;
    document.body.classList.remove("menu-open");
    var app = document.getElementById("app");
    var t = PAGECOPY[lang] || PAGECOPY.it;
    app.innerHTML = buildAppHTML(page, lang);
    applyLinks(app);

    // lang toggle
    app.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-lang");
        try { localStorage.setItem("mm-lang", l); } catch (e) {}
        render(page, l);
        window.scrollTo(0, 0);
      });
    });

    // mobile menu
    var burger = app.querySelector("#nav-burger");
    var menu = app.querySelector("#navmenu");
    var closeBtn = app.querySelector("#nav-close");
    if (burger && menu) {
      function shut() { menu.classList.remove("is-open"); document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); }
      burger.addEventListener("click", function () { menu.classList.add("is-open"); document.body.classList.add("menu-open"); burger.setAttribute("aria-expanded", "true"); });
      if (closeBtn) closeBtn.addEventListener("click", shut);
      menu.querySelectorAll(".navmenu__links a").forEach(function (a) { a.addEventListener("click", shut); });
    }

    // note filters
    if (page === "note") {
      var n = t.note;
      app.querySelectorAll(".notefilter").forEach(function (btn) {
        btn.addEventListener("click", function () {
          app.querySelectorAll(".notefilter").forEach(function (x) { x.classList.remove("is-active"); });
          btn.classList.add("is-active");
          document.getElementById("notelist").innerHTML = noteList(n, parseInt(btn.getAttribute("data-filter"), 10));
        });
      });
      var form = document.getElementById("nl-form");
      if (form) form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = (form.querySelector("input").value || "").trim();
        var subj = lang === "en" ? "Subscribe me to your newsletter" : "Iscrivimi alla tua newsletter";
        var body = (lang === "en"
          ? "Hi Mario, please add me to your newsletter.\nMy email: "
          : "Ciao Mario, aggiungimi alla tua newsletter.\nLa mia email: ") + email;
        window.location.href = "mailto:mario@mariomoschetta.com?subject=" +
          encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
        if (window.MM_track) window.MM_track("newsletter_submit");
        document.getElementById("nl-hint").textContent = n.newsletterThanks;
        form.querySelector("input").value = "";
      });
    }

    // canali: embed YouTube (facade lazy)
    if (page === "canali") {
      wireYouTube(app);
    }

    if (window.lucide) window.lucide.createIcons();
    if (window.MM_gateEmbeds) window.MM_gateEmbeds();
    // reveal dei contenuti appena iniettati (sincrono → nessun flash)
    if (window.MM_reveal) window.MM_reveal.scan(app);
  }

  function boot() {
    var page = document.body.getAttribute("data-page");
    if (!page || !BODIES[page]) return;
    var lang = "it";
    try { lang = localStorage.getItem("mm-lang") === "en" ? "en" : "it"; } catch (e) {}
    render(page, lang);
  }

  if (typeof module !== "undefined" && module.exports) {
    // Node (build step): export the pure renderer for static pre-rendering.
    module.exports = { buildAppHTML: buildAppHTML, PAGECOPY: PAGECOPY };
  } else {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})(typeof window !== "undefined" ? window : this);
