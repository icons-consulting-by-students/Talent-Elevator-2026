/* Talent Elevator: Sprachumschalter DE/EN.
 * Die Seiten sind auf Deutsch geschrieben. Bei EN werden Textknoten und Attribute
 * über das Wörterbuch unten ersetzt; neue Texte (z. B. per JS gesetzt) erfasst ein
 * MutationObserver. Was nicht im Wörterbuch steht, bleibt Deutsch (z. B. Rechtstexte).
 * Neue oder geänderte Texte: deutschen Text als Schlüssel ergänzen.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'te_lang';
  var ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, CODE: 1, PRE: 1 };

  var EN = {
    "Panel „Von Hype zu Impact“ vor vollem Saal im SO/ Vienna": "Panel “From hype to impact” in front of a full room at SO/ Vienna",
    "Publikum beim Panel": "Audience at the panel",
    "Austausch mit Unternehmensvertretern im Foyer": "Conversations with company representatives in the foyer",
    "Lunch im LOFT mit Blick über Wien": "Lunch at LOFT overlooking Vienna",
    "Working Session mit BCG": "Working session with BCG",
    "Markus Lang, Hans Sailer und Marianne Röchling im Panel": "Markus Lang, Hans Sailer and Marianne Röchling on the panel",
    "Ergebnispräsentation in der Working Session von waterdrop": "Results presentation in the waterdrop working session",
    "Teilnehmerinnen in der Pause": "Participants during the break",
    "Event Highlights 2026": "Event highlights 2026",
    "Business Development at": "Business Development at",
    "Community Manager at": "Community Manager at",
    "Co-Founder & CEO at": "Co-Founder & CEO at",
    "2025 und 2026 fand der Talent Elevator im SO/ Vienna statt, inklusive Mittagessen im LOFT mit Blick über die Stadt. Die Location für 2027 geben wir rechtzeitig bekannt.": "In 2025 and 2026 the Talent Elevator took place at SO/ Vienna, including lunch at the LOFT with a view over the city. We will announce the 2027 location in good time.",
    "21. Mai 2027": "21 May 2027",
    "22. Mai 2026": "22 May 2026",
    "23. Mai 2025": "23 May 2025",
    "24. Mai 2024": "24 May 2024",
    "26. Mai 2023": "26 May 2023",
    "AI Researcher at": "AI Researcher at",
    "Ablauf 2026": "Schedule 2026",
    "About": "About",
    "Abschluss und Ausklang des Tages im KLYO mit Networking, Gesprächen und persönlichem Austausch.": "Wrap-up of the day at KLYO with networking, conversations and personal exchange.",
    "After Event": "After event",
    "Allgemein": "General",
    "Als": "As",
    "Als TeilnehmerIn profitierst du von hochwertigen Impulsen, exklusiven Einblicken in die unternehmerische Praxis und persönlichem Austausch mit ExpertInnen. Gleichzeitig hast du die Möglichkeit, dein Netzwerk zu erweitern und Inspiration sowie praktische Anregungen für deinen Karriere- oder Gründungsweg mitzunehmen.": "As a participant you benefit from high-quality input, exclusive insights into business practice and personal exchange with experts. At the same time you can grow your network and take away inspiration and practical ideas for your career or your own venture.",
    "An wen kann ich mich bei weiteren Fragen wenden?": "Who can I contact with further questions?",
    "Andere": "Other",
    "Anfrage senden": "Send enquiry",
    "Ankunft am SO/ Vienna am Morgen des Talent Elevator 2026": "Arriving at SO/ Vienna on the morning of the Talent Elevator 2026",
    "Anmeldung": "Apply",
    "Anmeldung zum Talent Elevator Karriereevent.": "Apply for the Talent Elevator career event.",
    "Anmeldung | Talent Elevator": "Apply | Talent Elevator",
    "Apply now": "Apply now",
    "Arbeiten Sie in strukturierten Working Sessions mit rund 12 motivierten Studierenden – intensiv, persönlich und auf Augenhöhe.": "Work in structured working sessions with around 12 motivated students: intensive, personal and on equal terms.",
    "Ausklang am Abend am Donaukanal": "Evening wrap-up by the Danube Canal",
    "Austausch an den Stehtischen": "Conversations at the standing tables",
    "BEWERBUNGEN": "APPLICATIONS",
    "Beginn der Bewerbung": "Applications open",
    "Bei Fragen kannst du dich jederzeit per E-Mail an": "If you have questions, you can always email",
    "Betriebswirtschaft": "Business administration",
    "Bewerber:innen": "Applicants",
    "Bewerber:innen-Profil": "Applicant profile",
    "Bewerbung": "Application",
    "Bewerbung 2027": "Applications 2027",
    "Bewerbung 2027 folgt": "Applications for 2027 coming soon",
    "Bewerbungsablauf": "How to apply",
    "Bewerbungsformular": "Application form",
    "Bewerbungsprozess": "Application process",
    "Bitte fuellen Sie alle Pflichtfelder aus.": "Please fill in all required fields.",
    "Bitte füllen Sie das Formular aus": "Please fill in the form",
    "Bitte geben Sie eine gueltige E-Mail-Adresse ein.": "Please enter a valid email address.",
    "Bitte pruefen Sie Ihre Eingaben und versuchen Sie es erneut.": "Please check your entries and try again.",
    "Breaking B2B Boundaries: Omnichannel neu denken im Elektrogroßhandel": "Breaking B2B Boundaries: rethinking omnichannel in electrical wholesale",
    "Business Development · GATE Space": "Business Development · GATE Space",
    "Caseworkshop": "Case workshop",
    "Change ahead: Inventing the culture of tomorrow": "Change ahead: Inventing the culture of tomorrow",
    "Chemie": "Chemistry",
    "Co-Founder & CEO · nagene": "Co-Founder & CEO · nagene",
    "Co-Founder at": "Co-Founder at",
    "Coffee Break": "Coffee break",
    "Cyber-Crisis Planspiel": "Cyber crisis simulation",
    "DER TALENT ELEVATOR": "THE TALENT ELEVATOR",
    "Da das jetzige System nicht mehr für unsere Unternehmensgröße geeignet ist und auch technisch nicht am neuesten Stand, sollen im Workshop Pro und Contra von D365 und SAP erarbeitet und abgewogen werden.": "As the current system no longer suits the size of our company and is not technically up to date, the workshop will work out and weigh the pros and cons of D365 and SAP.",
    "Damit du nichts verpasst, trag dich für eine Erinnerung ein.": "So you don't miss anything, sign up for a reminder.",
    "Das Karriere-Event von": "The career event by",
    "Das Team 2026 mit Callista Raschauer, Alexander Bruendlinger und Lena Harder.": "The 2026 team: Callista Raschauer, Alexander Bründlinger and Lena Harder.",
    "Das exklusivste Karriereevent Österreichs – für alle, die mehr wollen als nur zu studieren. Verbringe einen Tag gemeinsam mit einem Top-Unternehmen, bekomme Einblicke in die Welt, die dich nach dem Studium erwartet und tausche dich mit UnternehmensvertreterInnen und anderen Studierenden in entspannter Atmosphäre aus.": "Austria's most exclusive career event, for everyone who wants more than just to study. Spend a day with a top company, get insights into the world that awaits you after graduation, and connect with company representatives and other students in a relaxed atmosphere.",
    "Das nächste Event": "The next event",
    "Das waren die Working Sessions": "These were the working sessions",
    "Das waren die Workshops": "These were the workshops",
    "Das österreichische Unternehmen waterdrop®️ wurde 2016 mit einer klaren Mission gegründet: Menschen dabei zu helfen, mehr Wasser zu trinken – einfach, nachhaltig und ohne Zucker. Unsere Microdrinks sind zuckerfreie Würfel mit natürlichen Frucht- und Pflanzenextrakten sowie wertvollen Vitaminen, die Leitungswasser in ein erfrischendes Getränk verwandeln. Durch den Verzicht auf abgefüllte Getränke hilft waterdrop®️ im Vergleich zu herkömmlichen Getränkelösungen, Plastik zu reduzieren, und verbindet funktionale Hydration mit modernem Lifestyle. Wir sind global in D2C, im Retail und in eigenen Stores vertreten. Lass uns gemeinsam neue Trinkrituale entwickeln und mehr Wasser trinken zur Gewohnheit machen.": "The Austrian company waterdrop®️ was founded in 2016 with a clear mission: to help people drink more water, simply, sustainably and without sugar. Our Microdrinks are sugar-free cubes with natural fruit and plant extracts and valuable vitamins that turn tap water into a refreshing drink. By avoiding bottled drinks, waterdrop®️ helps reduce plastic compared with conventional drink solutions and combines functional hydration with a modern lifestyle. We are present globally in D2C, retail and our own stores. Let's develop new drinking rituals together and make drinking more water a habit.",
    "Datenschutzerklaerung": "Privacy policy",
    "Datenschutzerklärung": "Privacy policy",
    "Datenschutzinformationen, Google Analytics und Facebook-Pixel Hinweise.": "Privacy information and notes on Google Analytics and the Facebook pixel.",
    "Dein Platz beim Talent Elevator mit Bewerbungsablauf, Bewerbungsstart und Remind Me.": "Your place at the Talent Elevator: how to apply, when applications open and reminders.",
    "Dein Platz beim Talent Elevator.": "Your place at the Talent Elevator.",
    "Der Ablauf im Überblick.": "The day at a glance.",
    "Der Countdown läuft": "The countdown is on",
    "Der E-Commerce und seine Trends beeinflussen das Paketgeschäft in Österreich und der Welt maßgeblich. Zuerst wollen wir euch einen Einblick in unser stetig wachsendes Kerngeschäft – den Paketversand – geben sowie einen Überblick über einige der für uns wichtigsten Megatrends liefern. Anschließend wollen wir gemeinsam einen Blick in die Zukunft wagen und mit Hilfe des Design Thinking Ansatzes Zukunftsszenarien und die Lösungen von übermorgen skizzieren.": "E-commerce and its trends have a major influence on the parcel business in Austria and worldwide. First we will give you insight into our steadily growing core business, parcel shipping, and an overview of some of the megatrends that matter most to us. Then we want to look into the future together and use design thinking to sketch future scenarios and the solutions of the day after tomorrow.",
    "Der Elektrogroßhandel wächst – und damit auch die logistischen Herausforderungen. In einem interaktiven Workshop wollen wir gemeinsam die Zukunft unserer Lager- und Transportstruktur gestalten.": "Electrical wholesale is growing, and so are the logistical challenges. In an interactive workshop we want to shape the future of our warehousing and transport structure together.",
    "Der Lebensmitteleinzelhandel entwickelt sich dynamisch. Die Digitalisierung, die zentrale Rolle der Nachhaltigkeit entlang der gesamten Wertschöpfungskette, der Generationenwechsel sowie die Transformation der Arbeitswelt verändern die Rahmenbedingungen des Handels und die Bedürfnisse der Kund:innen. Die Grundlagen für die Zukunft des Lebensmitteleinzelhandels in Österreich werden heute geschaffen.": "Grocery retail is developing dynamically. Digitalisation, the central role of sustainability along the entire value chain, generational change and the transformation of the working world are changing the conditions for retail and the needs of customers. The foundations for the future of grocery retail in Austria are being laid today.",
    "Der Logistikhof der Zukunft – nachhaltig, intelligent & menschzentriert": "The logistics hub of the future: sustainable, intelligent and human-centred",
    "Der Talent Elevator bringt ausgewählte Unternehmen mit ambitionierten Studierenden in einem kuratierten Rahmen zusammen. Wenn Sie Interesse an einer Teilnahme oder einer strategischen Partnerschaft haben, kontaktieren Sie uns über das Formular oder direkt über die Website von icons. Wir melden uns zeitnah bei Ihnen zurück.": "The Talent Elevator brings selected companies together with ambitious students in a curated setting. If you are interested in taking part or in a strategic partnership, contact us via the form or directly through the icons website. We will get back to you promptly.",
    "Der Talent Elevator ist das Karriere Event von icons – consulting by students und wurde im Jahr 2018 ins Leben gerufen. Seither bietet das Event eine Plattform des Austausches für motivierte Studierende und hochkarätige Unternehmen.": "The Talent Elevator is the career event of icons – consulting by students and was launched in 2018. Since then it has offered a platform for exchange between motivated students and top-tier companies.",
    "Der Talent Elevator ist ein exklusives Karriereevent für motivierte Studierende. Dich erwartet ein Tag voller spannender Einblicke in die berufliche Welt, die dich nach dem Studium erwartet – gemeinsam mit führenden Unternehmen. Zusätzlich bietet das Event die Möglichkeit zum Austausch mit UnternehmensvertreterInnen und anderen Studierenden.": "The Talent Elevator is an exclusive career event for motivated students. You can look forward to a day full of exciting insights into the professional world that awaits you after graduation, together with leading companies. The event also gives you the chance to connect with company representatives and other students.",
    "Der Workshop": "The workshop",
    "Der nächste Talent Elevator findet am 21. Mai 2027 statt. Die Bewerbungsphase startet im Frühjahr 2027, die genauen Termine und Unternehmen geben wir hier bekannt.": "The next Talent Elevator takes place on 21 May 2027. Applications open in spring 2027; we will announce the exact dates and companies here.",
    "Dich erwartet ein abwechslungsreicher Tag mit inspirierenden Keynotes, praxisnahen Working Sessions und interaktiven Formaten. Gemeinsam mit anderen Studierenden und UnternehmensvertreterInnen arbeitest du an spannenden Themen, tauschst dich in Coffee Breaks aus und genießt einen gemeinsamen Lunch. Den Abschluss bildet ein entspanntes Networking-Event, bei dem du Kontakte knüpfen und den Tag ausklingen lassen kannst.": "You can look forward to a varied day with inspiring keynotes, hands-on working sessions and interactive formats. Together with other students and company representatives you work on exciting topics, chat over coffee breaks and enjoy lunch together. The day ends with a relaxed networking event where you can make contacts and wind down.",
    "Die Anfrage konnte aktuell nicht gesendet werden.": "Your enquiry could not be sent right now.",
    "Die Bewerbungsphase für den diesjährigen Talent Elevator startet bald & wir freuen uns auf deine Bewerbung!": "Applications for this year's Talent Elevator open soon, and we look forward to hearing from you!",
    "Die Bewerbungsphase startet im Frühjahr 2027. Bis dahin: so war der Talent Elevator 2026.": "Applications open in spring 2027. Until then, here is how the Talent Elevator 2026 went.",
    "Die Boston Consulting Group ist die weltweit führende strategische Unternehmensberatung. Wir entwickeln in enger Zusammenarbeit mit unseren Kund:innen neue Lösungen und setzen diese dann gemeinsam in die Tat um. Nur so entstehen Strategien, die sich als nachhaltige Wettbewerbsvorteile bezahlt machen. Nur so entsteht Vertrauen. Und deshalb sind wir für unsere Kund:innen mehr als Berater:innen. Wir sind Partner:innen. BCG sucht herausragende Absolvent:innen aller Fachrichtungen sowie Professionals, die bereit sind, durch herausfordernde Aufgaben ständig Neues zu lernen. Unsere Berater:innen im Geschäftsregion “Central Europe” sind zu 50% Absolventen von MINT-Fächern, Naturwissenschaften, und anderen Disziplinen. Zusätzlich zu den Festeinstellungen geben wir Visiting Associates die Möglichkeit, unsere Fallarbeit über 8 bis 12 Wochen im Rahmen eines Praktikums zu begleiten – und zwar vor Ort bei unseren Kund:innen. Uns interessieren Menschen, die Eigeninitiative, Neugier und eine schnelle Auffassungsgabe mitbringen.": "Boston Consulting Group is the world's leading strategy consultancy. We develop new solutions in close collaboration with our clients and then put them into practice together. That is the only way to create strategies that pay off as lasting competitive advantages, and the only way to build trust. That is why we are more than consultants to our clients: we are partners. BCG is looking for outstanding graduates from all disciplines as well as professionals who are ready to keep learning through challenging work. In the Central Europe region, 50% of our consultants are graduates in STEM, natural sciences and other disciplines. In addition to full-time positions, we offer Visiting Associates the chance to join our case work for 8 to 12 weeks as an internship, on site with our clients. We are interested in people who bring initiative, curiosity and quick understanding.",
    "Die Studierenden arbeiten in Teams an einem realen Use Case aus der Automobilproduktion und nutzen einen von uns entwickelten humanoiden Roboterkatalog, um geeignete humanoide Modelle für die jeweilige Aufgabe auszuwählen. Sie analysieren Prozessanforderungen, vergleichen technische Fähigkeiten der Roboter und diskutieren, wie moderne humanoide Systeme bestehende Abläufe unterstützen oder verbessern können. Im zweiten Teil entwickeln die Teams eigene Ideen für weitere Einsatzmöglichkeiten humanoider Robotik im Automotive Umfeld und bewerten, welche dieser Ansätze technisch umsetzbar sind und welchen Mehrwert sie für Produktion und Organisation bieten könnten. Der Workshop fördert technisches Verständnis, Kreativität und strukturiertes Denken und gibt den Teilnehmenden die Möglichkeit, reale industrielle Herausforderungen aktiv mitzugestalten.": "Working in teams, students tackle a real use case from automotive production and use a humanoid robot catalogue we developed to select suitable humanoid models for each task. They analyse process requirements, compare the robots' technical capabilities and discuss how modern humanoid systems can support or improve existing workflows. In the second part, the teams develop their own ideas for further applications of humanoid robotics in the automotive sector and assess which approaches are technically feasible and what value they could add for production and the organisation. The workshop builds technical understanding, creativity and structured thinking and lets participants actively shape real industrial challenges.",
    "Die Suche konnte gerade nicht geladen werden.": "Search could not be loaded right now.",
    "Die Teilnehmenden werden vorselektiert und gezielt auf Ihr Unternehmen vorbereitet.": "Participants are pre-selected and specifically prepared for your company.",
    "Die Teilnehmer erwartet eine Aufgabenstellung, die im Team durch Projektmanagement, Schnittstellenmanagement und mit technischem Verständnis gelöst werden muss. Dabei beschäftigen wir uns mit Hybridkraftwerken, die die Kombination der verschiedenen technologischen Möglichkeiten darstellen, um Energie zu erzeugen und zu verteilen.": "Participants face a task that has to be solved as a team through project management, interface management and technical understanding. We look at hybrid power plants, which combine different technological options to generate and distribute energy.",
    "Die Welt verändert sich rasant und damit auch die Art und Weise, wie wir tagtäglich zusammenarbeiten. Wir stellen uns eine Kultur vor, in der Flexibilität sichtbar ist, in der das Konzept des „work from anywhere“ nicht nur eine Vergünstigung, sondern eine Lebenseinstellung ist.": "The world is changing rapidly, and so is the way we work together every day. We envision a culture in which flexibility is visible and \"work from anywhere\" is not just a perk but a way of life.",
    "Die Wiener Stadtwerke gehören zu den 30 größten Unternehmen Österreichs. Wer für uns arbeitet, stellt sich mit Leidenschaft in den Dienst einer großartigen Stadt und ihrer Menschen. Unsere Kund*innen sind hohe Qualität in Dienstleistung und Beratung gewohnt. Dafür sorgen über 18.000 Mitarbeiter*innen jeden Tag in den Bereichen Mobilität, Energie, Bestattung und Friedhöfe sowie Informationstechnik. Für eine nachhaltige Klimawende braucht es viel Mut, einen Plan und jede Menge Menschen, die als Klimapionier*innen anpacken und umsetzen. Mit großer Leidenschaft, neuen Ideen und dem Willen, der Stadt eine gute Zukunft zu ermöglichen. Wir als Wiener Stadtwerke-Gruppe haben dazu die richtigen Werkzeuge in der Hand. Ein ambitioniertes Investitionsprogramm hilft uns dabei, dass bestehende und neue Mitarbeiter*innen optimal an unserem gemeinsamen Ziel, der Klimawende, arbeiten können. Was heißt es, in der Wiener Stadtwerke-Gruppe zu arbeiten? Ganz einfach: Wir halten Wien am Laufen und machen die Stadt klimafit für die Zukunft. Zum Beispiel, indem wir Wien und seine Umgebung mit Energie versorgen, Menschen von A nach B bringen und die Lebensqualität der Stadt weiter verbessern. Als Wiener Stadtwerke-Gruppe sind wir treibende Kraft der Klimawende.": "Wiener Stadtwerke is one of the 30 largest companies in Austria. Anyone who works for us is passionately serving a great city and its people. Our customers are used to high-quality service and advice, which more than 18,000 employees provide every day in mobility, energy, funeral services and cemeteries, and information technology. A sustainable climate transition takes a lot of courage, a plan and plenty of people who roll up their sleeves as climate pioneers, with great passion, new ideas and the will to give the city a good future. As the Wiener Stadtwerke Group, we have the right tools for this. An ambitious investment programme helps both existing and new employees work optimally towards our shared goal, the climate transition. What does it mean to work in the Wiener Stadtwerke Group? Quite simply: we keep Vienna running and make the city climate-ready for the future, for example by supplying Vienna and its surroundings with energy, getting people from A to B and further improving the city's quality of life. As the Wiener Stadtwerke Group, we are a driving force of the climate transition.",
    "Die Working Sessions der Unternehmen 2026": "The companies' working sessions 2026",
    "Die Zukunft der Automobilproduktion: Potenziale humanoider Robotik verstehen und gestalten.": "The future of automotive production: understanding and shaping the potential of humanoid robotics.",
    "Die Zukunft im Lebensmitteleinzelhandel": "The future of grocery retail",
    "Die Österreichische Post AG ist die führende heimische Logistikerin und bietet als Grundversorgerin Post-, Bank- sowie Telekommunikationsservices an. Das Unternehmen betreibt in Österreich ein umfassendes Netzwerk mit rund 3.000 Post-Standorten und versorgt international mehr als 150 Millionen Menschen in 13 Ländern als E-Commerce-Dienstleisterin. Mit der bank99 und YELLLOW werden moderne Finanz- und Mobilfunklösungen angeboten. Die börsennotierte Post beschäftigt knapp 30.000 Menschen und erzielt über 3 Milliarden Euro Umsatz jährlich. Sie setzt verstärkt auf Zustellung mit E-Fahrzeugen und erneuerbare Energie, um bis 2030 österreichweit nur noch mit E-Fahrzeugen, Fahrrädern oder zu Fuß zuzustellen.": "Österreichische Post AG is Austria's leading logistics provider and, as a universal service provider, offers postal, banking and telecommunications services. In Austria the company operates a comprehensive network of around 3,000 postal outlets, and internationally it serves more than 150 million people in 13 countries as an e-commerce service provider. With bank99 and YELLLOW it offers modern financial and mobile solutions. The listed company employs almost 30,000 people and generates more than 3 billion euros in revenue each year. It is increasingly delivering with electric vehicles and renewable energy, aiming to deliver across Austria only by e-vehicle, bicycle or on foot by 2030.",
    "Director & Community Manager · inno-x network": "Director & Community Manager · inno-x network",
    "Direkter Einstieg in das Kontaktformular fuer Unternehmen.": "Straight to the contact form for companies.",
    "Du möchtest mehr über die Arbeit als Berater:in in der weltweit führenden Strategieberatung erfahren? Dann freu dich auf unseren spannenden Caseworkshop.": "Want to learn more about working as a consultant at the world's leading strategy firm? Then look forward to our exciting case workshop.",
    "E-Mail-Adresse": "Email address",
    "EFS Consulting ist die größte unabhängige Unternehmensberatung Österreichs. Mit Hauptsitz in Wien und weiteren Offices in China, den USA sowie Europa realisieren wir interdisziplinäre Projekte in Asien, Amerika und Europa. Wir beraten Kunden entlang der gesamten Wertschöpfungskette und entwickeln gemeinsam Ideen, Konzepte, Produkte und Services für die Zukunft. Unsere Wurzeln liegen im Bereich Automotive. Davon ausgehend haben wir Kompetenzen in vielen weiteren Branchen und Bereichen – wie etwa Digitalisierung und IT-Transformation – aufgebaut.": "EFS Consulting is Austria's largest independent management consultancy. Headquartered in Vienna, with further offices in China, the USA and Europe, we deliver interdisciplinary projects in Asia, America and Europe. We advise clients along the entire value chain and jointly develop ideas, concepts, products and services for the future. Our roots are in the automotive industry, and from there we have built expertise in many other industries and fields, such as digitalisation and IT transformation.",
    "ELEVATE YOUR CAREER": "ELEVATE YOUR CAREER",
    "ESG Investitionen": "ESG investments",
    "EVENTS": "EVENTS",
    "Ein harmloser Klick – und plötzlich steht das Unternehmen still. Beim interaktiven Cyber-Crisis-Planspiel übernehmt ihr die Rollen eines echten Krisenteams und müsst unter Hochdruck entscheiden: Verhandeln, zahlen oder kämpfen?": "One harmless click, and suddenly the company grinds to a halt. In this interactive cyber crisis simulation you take on the roles of a real crisis team and have to decide under pressure: negotiate, pay or fight?",
    "Einblicke in die Arbeitsweise und Karrierewege der Unternehmen.": "Insights into how the companies work and the career paths they offer.",
    "Eindrücke 2026": "Impressions 2026",
    "Einordnung des Karriereevents und was Studierende beim Talent Elevator erwartet.": "What the career event is about and what students can expect at the Talent Elevator.",
    "Elektrotechnik": "Electrical engineering",
    "Elevator Pitches": "Elevator pitches",
    "Ende der Bewerbung": "Applications closed",
    "Entdecke die Events der letzten Jahre": "Explore the events of recent years",
    "Erfahrungsgemäß werden wir dich binnen 2 Wochen nach Bewerbungsschluss über deine Teilnahme am Talent Elevator informieren.": "We usually let you know within 2 weeks after the application deadline whether you can take part in the Talent Elevator.",
    "Erhalte im Rahmen des BCG Workshops einen exklusiven Einblick in das, was dich im Consulting bei einer der weltweit führenden Strategieberatungen erwartet, und erfahre während unseres Case-Workshops, wie wir in der Group GenAI vorantreiben.": "In the BCG workshop you get an exclusive look at what awaits you in consulting at one of the world's leading strategy firms, and during our case workshop you learn how we drive GenAI forward at the Group.",
    "Erhalte im Rahmen des BCG Workshops einen exklusiven Einblick in das, was dich im Consulting bei einer der weltweit führenden Strategieberatungen erwartet, und erfahre während unseres Case-Workshops, wie wir in der Group GenAI vorantreiben. Tauche in eines unserer GenAI-Projekte ein und stelle dich dabei gemeinsam mit BCGler:innen der Herausforderung, einen Case-Workshop zum Thema \"Enabling Growth with GenAI\" zu erarbeiten.": "In the BCG workshop you get an exclusive look at what awaits you in consulting at one of the world's leading strategy firms, and during our case workshop you learn how we drive GenAI forward at the Group. Dive into one of our GenAI projects and take on the challenge, together with BCG consultants, of working through a case on \"Enabling Growth with GenAI\".",
    "Erlebt eine realistische Ransomware-Attacke hautnah und entwickelt gemeinsam eine Strategie, um die Kontrolle zurückzugewinnen. Die Zeit läuft – seid ihr der Herausforderung gewachsen?": "Experience a realistic ransomware attack first-hand and develop a strategy together to regain control. The clock is ticking: are you up to the challenge?",
    "Eröffnung und Einführung in Ablauf und Highlights des Events.": "Opening and introduction to the schedule and highlights of the event.",
    "Eure Mission: Unterstützt den Vorstand dabei, eine gut durchdachte Entscheidung darüber zu treffen, ob in eine neue Risikosoftware investiert werden soll. Vom Analysieren der Daten bis zur Ausarbeitung des Business Cases und schließlich zum überzeugenden Pitch vor dem Vorstand werdet ihr einen authentischen Einblick in den Berateralltag gewinnen.": "Your mission: help the board make a well-founded decision on whether to invest in new risk software. From analysing the data and building the business case to a convincing pitch to the board, you will get an authentic insight into a consultant's daily work.",
    "Event Highlights 2025": "Event highlights 2025",
    "Event-Tag": "Event day",
    "Events": "Events",
    "Exklusives": "Exclusive",
    "FAQ": "FAQ",
    "FAQ rund um den Talent Elevator fuer Studierende und Interessierte.": "FAQ about the Talent Elevator for students and anyone interested.",
    "Fotos: Julian Roniger": "Photos: Julian Roniger",
    "Founder at": "Founder at",
    "Fuer Unternehmen": "For companies",
    "Full-Service Umsetzung": "Full-service delivery",
    "FÜR STUDIERENDE": "FOR STUDENTS",
    "FÜR UNTERNEHMEN": "FOR COMPANIES",
    "Für Studierende": "For students",
    "Für Unternehmen": "For companies",
    "Für Unternehmen | Talent Elevator": "For companies | Talent Elevator",
    "Gemeinsam gestalten wir die Zukunft der städtischen Infrastruktur – und du kannst dabei sein.": "Together we shape the future of urban infrastructure, and you can be part of it.",
    "Gemeinsam in Teams erarbeitest du eine Fallstudie zu einem Global Health Thema und entwickelst zusammen mit BCGler:innen strategische Handlungsempfehlungen. Außerdem hast du die Möglichkeit bei Q&A Sessions die Group noch besser kennenzulernen und dich mit BCGler:innen zu connecten.": "Working in teams, you develop a case study on a global health topic and draw up strategic recommendations together with BCG consultants. You also get to know the Group better in Q&A sessions and connect with BCG consultants.",
    "Gemeinsam in Teams erarbeitest du eine Fallstudie zu einem aktuellen Thema und entwickelst zusammen mit BCGler:innen strategische Handlungsempfehlungen.": "Working in teams, you develop a case study on a current topic and draw up strategic recommendations together with BCG consultants.",
    "Gemeinsam werden wir die aktuellen Herausforderungen des Marktes analysieren, Lücken identifizieren und neue Arbeitsweisen definieren, um die Digitalisierung zu fördern und Top-Talente anzuziehen.": "Together we will analyse the current challenges of the market, identify gaps and define new ways of working to drive digitalisation and attract top talent.",
    "Gemeinsames Mittagessen mit Unternehmensvertreter:innen.": "Lunch together with company representatives.",
    "General Partner · Speedinvest": "General Partner · Speedinvest",
    "Gezieltes Talent-Matching": "Targeted talent matching",
    "Gruppenfoto beim Lunch im LOFT mit Blick über Wien": "Group photo at lunch in the LOFT overlooking Vienna",
    "Haeufige Fragen": "Frequently asked questions",
    "Hauptnavigation": "Main navigation",
    "High Potentials. Für Sie.": "High potentials. For you.",
    "Highlights & Eindrücke": "Highlights & impressions",
    "How to Overcome Stagnant Growth with Acquisitions?": "How to Overcome Stagnant Growth with Acquisitions?",
    "How to build and communicate a convincing presentation?": "How to build and communicate a convincing presentation?",
    "Häufige Fragen zum Talent Elevator": "Frequently asked questions about the Talent Elevator",
    "Ihr Mehrwert": "Your benefits",
    "Ihre Anfrage wurde erfolgreich versendet.": "Your enquiry has been sent.",
    "Ihre Daten werden vertraulich behandelt und ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.": "Your data is treated confidentially and used only to process your request.",
    "Ihre individuelle Anfrage": "Your individual enquiry",
    "Im Rahmen des Workshops haben Studierende die Chance, sich mit Herausforderungen bei BILLA Österreich auseinanderzusetzen. Sie schlüpfen einen Tag lang in die Rolle eines/einer BILLA Strategen/Strategin und beschäftigen sich mit Herausforderungen und Lösungen sowie neuen Retail-Konzepten und deren Rollout.": "In the workshop, students get the chance to tackle challenges at BILLA Austria. For one day they take on the role of a BILLA strategist and work on challenges and solutions as well as new retail concepts and their rollout.",
    "Im Workshop „Breaking B2B Boundaries“ entwickelt ihr innovative Konzepte, wie wir unsere Kund:innen, vom Handwerksbetrieb bis zum Industriekunden, erfolgreich zur Nutzung unserer neuen Omnichannel-Plattform bringen und gleichzeitig unser B2B-Marketing auf ein neues Level heben. Ausgangspunkt ist die Frage, wie sich bestehende, oft traditionelle Strukturen aufbrechen lassen, um echten Mehrwert zu schaffen. Ihr analysiert die Bedürfnisse und Herausforderungen unserer Kunden, identifiziert Hürden bei der Nutzung digitaler Lösungen und entwickelt darauf aufbauend kreative Ansätze. Ziel ist es, die Vorteile der Plattform so greifbar und attraktiv zu machen, dass sie im Arbeitsalltag unserer Kunden unverzichtbar werden.": "In the \"Breaking B2B Boundaries\" workshop you develop innovative concepts for getting our customers, from trade businesses to industrial clients, to use our new omnichannel platform, while taking our B2B marketing to a new level. The starting point is the question of how existing, often traditional structures can be broken up to create real value. You analyse our customers' needs and challenges, identify barriers to using digital solutions and build creative approaches on that basis. The goal is to make the platform's benefits so tangible and attractive that it becomes indispensable in our customers' daily work.",
    "Impressum": "Legal notice",
    "Impressum, Medieninhaber und Standorte von icons.": "Legal notice, media owner and icons locations.",
    "Impulse von Gründer:innen, die Märkte verändern.": "Input from founders who are changing markets.",
    "In der Rolle der Berater:innen ist Innovation, Kreativität und entscheidungsorientiertes Handeln gefragt, um die Challenges unserer Kunden zu lösen.": "In the role of consultants, innovation, creativity and decisive action are needed to solve our clients' challenges.",
    "In der heutigen Zeit, in der Unternehmen ihr Produktportfolio gezielter definieren und ausrichten müssen, spielen Abspaltungen sowie Akquisition eine bedeutende Rolle.": "At a time when companies need to define and align their product portfolios more precisely, spin-offs and acquisitions play an important role.",
    "In diesem Workshop möchten wir den Teilnehmenden zeigen, wie Unternehmen durch strategische Akquisitionen gestärkt aus der aktuellen Marktlage hervorgehen können und wie EYP sie dabei untertsützt.": "In this workshop we want to show participants how companies can emerge stronger from the current market situation through strategic acquisitions, and how EYP supports them along the way.",
    "In diesem Workshop wirst du in die aufregende Rolle eines/einer EFS-Berater:in eintauchen und eine packende Fallstudie lösen, die sich mit der Investitionsentscheidung eines Unternehmens in eine ESG-Risikosoftware befasst.": "In this workshop you step into the exciting role of an EFS consultant and solve a gripping case study about a company's decision to invest in ESG risk software.",
    "In diesem Workshop wirst du in die aufregende Rolle eines/einer EFS-Berater:in eintauchen und eine packende Fallstudie lösen, die sich mit der Investitionsentscheidung eines Unternehmens in eine ESG-Risikosoftware befasst. Eure Mission: Unterstützt den Vorstand dabei, eine gut durchdachte Entscheidung darüber zu treffen, ob in eine neue Risikosoftware investiert werden soll. Vom Analysieren der Daten bis zur Ausarbeitung des Business Cases und schließlich zum überzeugenden Pitch vor dem Vorstand werdet ihr einen authentischen Einblick in den Berateralltag gewinnen.": "In this workshop you step into the exciting role of an EFS consultant and solve a gripping case study about a company's decision to invest in ESG risk software. Your mission: help the board make a well-founded decision on whether to invest in new risk software. From analysing the data and building the business case to a convincing pitch to the board, you will get an authentic insight into a consultant's daily work.",
    "In diesem interaktiven Workshop tauchst du ein in die Entwicklung unseres neuen Talentprogramms OCEAN: einer Journey von strategischer Ausbildung über funktionale Expertise bis zum internationalen Secondment. Doch statt mitzufahren, übernimmst du selbst das Steuer. Gemeinsam erarbeitet ihr zentrale Bausteine des Programms: Wer soll Teil des Programms werden? Wie soll dieses ausgestaltet sein? Was macht OCEAN einzigartig im Vergleich zu anderen Talentprogrammen? Bearbeite an echten Herausforderungen mit, forme die Führungskräfte von morgen und werde sogar selbst Teil von etwas, das deine Karriere verändern wird.": "In this interactive workshop you dive into the development of our new talent programme OCEAN: a journey from strategic training and functional expertise to an international secondment. But instead of riding along, you take the wheel yourself. Together you work out the programme's key building blocks: Who should join the programme? How should it be designed? What makes OCEAN unique compared with other talent programmes? Work on real challenges, shape the leaders of tomorrow and even become part of something that will change your career.",
    "In dieser Case Study arbeitest du an einem realen Use Case aus unserem aktuellen Venture-Portfolio – von strategischer Einordnung bis zu konkreten Lösungsansätzen.": "In this case study you work on a real use case from our current venture portfolio, from strategic positioning to concrete solutions.",
    "In drei Schritten zum Matching": "Three steps to the right match",
    "In unserem Workshop werden wir eine Case Study zum Thema New Venture Development bearbeiten. Die Venture Building Abteilung entwickelt digitale, asset-light Geschäftsmodelle, die einen Beitrag zur Energiewende leisten.": "In our workshop we will work on a case study on new venture development. The venture building department develops digital, asset-light business models that contribute to the energy transition.",
    "Informatik": "Computer science",
    "Informationen zum Ablauf der Bewerbung und den Phasen bis zum Event.": "Information on the application process and the steps up to the event.",
    "Informiere dich auf unserer Website über die teilnehmenden Unternehmen und wähle jene aus, die dich fachlich und persönlich am meisten ansprechen. Ordne deine Favoriten im Bewerbungsprozess nach Priorität.": "Find out about the participating companies on our website and choose the ones that appeal to you most, professionally and personally. Rank your favourites by priority in the application.",
    "Infos zu Talent Elevator, icons und dem Team hinter dem Event.": "About the Talent Elevator, icons and the team behind the event.",
    "Innerhalb von 1-2 Wochen nach Bewerbungsschluss melden wir uns mit einer Rückmeldung bei dir. Halte dir gerne schon einmal den 21. Mai 2027 frei.": "We will get back to you within 1-2 weeks after the application deadline. Feel free to save the date: 21 May 2027.",
    "Inspirierende Perspektiven aus Praxis, Führung und Unternehmertum.": "Inspiring perspectives from practice, leadership and entrepreneurship.",
    "Instagram von icons": "icons on Instagram",
    "Ist eine mehrmalige Bewerbung für den Talent Elevator möglich?": "Can I apply for the Talent Elevator more than once?",
    "Ja, eine erneute Bewerbung ist jederzeit möglich. Da bei jedem Talent Elevator neue Unternehmen teilnehmen und unterschiedliche Themen im Fokus stehen, bietet jedes Event neue Perspektiven und Kontakte. Wir freuen uns daher immer über erneute Bewerbungen.": "Yes, you can apply again at any time. Since different companies take part and different topics are in focus every year, each event offers new perspectives and contacts. We are always happy to receive repeat applications.",
    "Ja, während des Talent Elevator Events werden Fotos und Videos zur Dokumentation und für Marketingzwecke aufgenommen. Teilnehmende werden vor Ort darüber informiert. Wer nicht fotografiert werden möchte, kann dies dem Team mitteilen.": "Yes, photos and videos are taken during the Talent Elevator for documentation and marketing purposes. Participants are informed about this on site. If you do not want to be photographed, just let the team know.",
    "KONTAKT": "CONTACT",
    "Karriereevent fuer ausgezeichnete Studierende mit Event 2027, Rueckblick 2026, Working Sessions und Partnern.": "Career event for outstanding students, with the 2027 event, a look back at 2026, working sessions and partners.",
    "Kennzahlen und Bewerberprofil der Teilnehmenden des Talent Elevators.": "Key figures and applicant profile of Talent Elevator participants.",
    "Kontakt": "Contact",
    "Kontakt für Unternehmen beim Talent Elevator: Partnerschaft anfragen und mit dem Team sprechen.": "Contact for companies: request a partnership and talk to the Talent Elevator team.",
    "Kontakt zu icons Wien": "Contact icons Vienna",
    "Kontakt | Talent Elevator": "Contact | Talent Elevator",
    "Kontaktformular": "Contact form",
    "Kontaktformular fuer individuelle Anfragen von Unternehmen.": "Contact form for individual enquiries from companies.",
    "LIFT YOUR LIMITS": "LIFT YOUR LIMITS",
    "Lade im Bewerbungsformular deinen Lebenslauf inklusive aktuellem Notenauszug hoch und fülle alle erforderlichen Angaben vollständig aus. So erhalten wir einen umfassenden Eindruck deines Profils.": "Upload your CV including a current transcript of records in the application form and fill in all required details. This gives us a complete picture of your profile.",
    "Lehramt": "Teacher education",
    "Leistungen fuer Unternehmen, Matching-Prozess, Bewerberprofil und Mehrwert des Events.": "Services for companies, the matching process, applicant profile and the value of the event.",
    "Lieferung in die Wohnung hinein oder Mini-Abholboxen an jeder Straßenecke? Ein-Stunden-Lieferung der neuesten Produkte oder nachhaltige Tauschbörsen mit weltweiter Reichweite? Berge an Kartons oder Reuse als Pflichtfaktor?": "Delivery right into your flat or mini pick-up boxes on every street corner? One-hour delivery of the latest products or sustainable swap platforms with global reach? Mountains of boxes or reuse as a must?",
    "Lift your limits": "Lift your limits",
    "LinkedIn Profil von Alexander Bründlinger": "Alexander Bründlinger on LinkedIn",
    "LinkedIn Profil von Callista Raschauer": "Callista Raschauer on LinkedIn",
    "LinkedIn Profil von Lena Harder": "Lena Harder on LinkedIn",
    "LinkedIn von icons": "icons on LinkedIn",
    "Location & Keynotes": "Location & keynotes",
    "Location & Panel": "Location & panel",
    "Lunch": "Lunch",
    "Managing Director at": "Managing Director at",
    "Managing Partner at": "Managing Partner at",
    "Maschinenbau": "Mechanical engineering",
    "Matching & Vorbereitung": "Matching & preparation",
    "Meet the 2026 Team": "Meet the 2026 team",
    "Mehr Info": "More info",
    "Mehr ansehen →": "View more →",
    "Mehr zum Workshop": "More about the workshop",
    "Minuten": "Minutes",
    "Mobilität in der Stadt neu denken": "Rethinking urban mobility",
    "Moderation: Anna Fabrizy, icons": "Moderated by Anna Fabrizy, icons",
    "Modernisierung des ERP Systems": "Modernising the ERP system",
    "Nach einer Einführung in die Grundlagen geht es direkt in die Anwendung: In Breakout-Sessions setzt du dein Wissen in realistischen Verhandlungsszenarien ein und erhältst wertvolle Tipps für eine überzeugende Strategie. Abschließend bleibt genügend Zeit für Fragen, damit du das Gelernte optimal für deine zukünftigen Verhandlungen nutzen kannst.": "After an introduction to the basics, you go straight into practice: in breakout sessions you apply what you have learned in realistic negotiation scenarios and get valuable tips for a convincing strategy. At the end there is plenty of time for questions so you can make the most of what you learned in your future negotiations.",
    "Nachdem wir von unserem derzeitigen ERP System auf ein neues ERP System umsteigen müssen, wollen wir uns in dieser Case Study zwei mögliche ERP Systeme im Detail ansehen.": "Since we have to move from our current ERP system to a new one, we want to look at two possible ERP systems in detail in this case study.",
    "Nachricht": "Message",
    "Naturwissenschaften": "Natural sciences",
    "Navigation schließen": "Close navigation",
    "Navigation öffnen": "Open navigation",
    "Netzwerk": "network",
    "Neue Anfrage senden": "Send another enquiry",
    "Neugierig geworden? Dann überzeuge dich bei unserem Workshop am 24.05. selbst vom EFS Consulting-Spirit!": "Curious? Then experience the EFS Consulting spirit for yourself at our workshop on 24 May!",
    "Nicht nur in der Strategieberatung ist es erforderlich, klar und zielgerichtet zu kommunizieren. In diesem Workshop möchten wir Teilnehmer:innen unser Framework für Top-Down Kommunikation beibringen und das konkret anhand einer Präsentation umsetzen.": "Communicating clearly and purposefully matters far beyond strategy consulting. In this workshop we want to teach participants our framework for top-down communication and apply it to a concrete presentation.",
    "Notendurchschnitt": "Grade average",
    "Nutze die Chance, deine Verhandlungskompetenz zu stärken und selbstbewusst aufzutreten – wir freuen uns auf dich!": "Take the chance to strengthen your negotiation skills and present yourself with confidence. We look forward to seeing you!",
    "Nächster Workshop": "Next workshop",
    "Overlay schließen": "Close overlay",
    "PARTNER": "PARTNERS",
    "Panel 2026": "Panel 2026",
    "Panel Talk & Podiumsdiskussion": "Panel talk & discussion",
    "Persönliche Working Sessions, Networking im Messeformat und direkter Kontakt zu Ihren WunschkandidatInnen.": "Personal working sessions, trade-fair-style networking and direct contact with your preferred candidates.",
    "Pharmazie": "Pharmacy",
    "Physik": "Physics",
    "Platzhaltertext zum Anforderungsprofil.": "Requirements will follow.",
    "Platzhaltertext zum Workshop.": "Workshop details will follow.",
    "Podiumsdiskussion beim Talent Elevator 2026 im SO/ Vienna": "Panel discussion at the Talent Elevator 2026 at SO/ Vienna",
    "Politikwissenschaften": "Political science",
    "Powered by": "Powered by",
    "Praxisnahe Case-Arbeit mit direktem Einblick in reale Herausforderungen.": "Hands-on case work with direct insight into real challenges.",
    "Profil definieren": "Define the profile",
    "Profil definieren, Matching und Vorbereitung sowie der Event-Tag fuer Unternehmen.": "Defining the profile, matching and preparation, and the event day for companies.",
    "Profitieren Sie von unserem starken Netzwerk aus ambitionierten Studierenden verschiedenster Universitäten und Fachrichtungen.": "Benefit from our strong network of ambitious students from a wide range of universities and fields of study.",
    "Prozess": "Process",
    "Präsentation der Ergebnisse einer Working Session": "Presenting the results of a working session",
    "Psychologie": "Psychology",
    "Publikum bei der Podiumsdiskussion": "Audience at the panel discussion",
    "Qualität statt Quantität": "Quality over quantity",
    "Recht": "Law",
    "Rechtliches": "Legal",
    "Rechtswissenschaften": "Law",
    "Reihung der Unternehmen": "Rank the companies",
    "Remind Me": "Remind me",
    "Rueckblick auf das Event 2023 mit Location, Keynotes und Workshops.": "Look back at the 2023 event with location, keynotes and workshops.",
    "Rueckblick auf das Event 2024 mit Workshop-Partnern und Programmpunkten.": "Look back at the 2024 event with workshop partners and programme.",
    "Rueckblick auf das Event 2025 mit Location, Keynotes und Workshops.": "Look back at the 2025 event with location, keynotes and workshops.",
    "Rueckblick auf das Event 2026 mit Panel, Working Sessions und Fotos.": "Look back at the 2026 event with the panel, working sessions and photos.",
    "Rückblick 2026": "Look back at 2026",
    "Rückblick · Panel 2026": "Look back · Panel 2026",
    "Schließen": "Close",
    "Seit bereits 70 Jahren gehört BILLA einfach zum österreichischen Lebensmittelhandel dazu. Mit rund 1.300 Märkten in ganz Österreich ist BILLA ein wichtiger Nahversorger und verspricht mit einer Auswahl von über 30.000 verschiedenen Produkten ein genussvolles Einkaufserlebnis. Wichtige aktuelle strategische Schwerpunkte wie Plant-Based, Regionalität, Nachhaltigkeit und Digitalisierung werden aktiv vorangetrieben. Um dies erfolgreich umzusetzen, sind mehr als 30.000 Mitarbeiter:innen und ca. 1.800 Lehrlinge in den Märkten, im Vertriebsaußendienst sowie in der Zentrale beschäftigt. Die Billa Mitarbeiter:innen machen das Unternehmen zu einem der erfolgreichsten im Land. So wird ein Umfeld geschaffen, das allen Mitarbeiter:innen optimale Arbeitsbedingungen, Chancengerechtigkeit und Gestaltungsfreiraum bietet. Besonders am Herzen liegt Billa die Vereinbarkeit von Beruf und Familie sowie Vielfalt – nicht nur auf Karrierewegen, sondern vor allem in den Teams.": "For 70 years, BILLA has simply been part of Austrian grocery retail. With around 1,300 stores across Austria, BILLA is an important local supplier and promises an enjoyable shopping experience with a range of more than 30,000 products. Key strategic priorities such as plant-based food, regionality, sustainability and digitalisation are actively driven forward. To make this happen, more than 30,000 employees and around 1,800 apprentices work in the stores, the field sales team and head office. BILLA's employees make the company one of the most successful in the country, creating an environment that offers everyone optimal working conditions, equal opportunities and room to shape things. BILLA is especially committed to work-life balance and diversity, not only in career paths but above all within its teams.",
    "Sek.": "Sec.",
    "Sekunden": "Seconds",
    "Sie teilen uns Ihr Wunschprofil mit – wir stimmen die Vorauswahl der Teilnehmenden darauf ab.": "You tell us your target profile, and we align the pre-selection of participants with it.",
    "Sie treffen ausschließlich vorselektierte High Potentials, abgestimmt auf Ihr Wunschprofil – effizient, fokussiert und zielgerichtet.": "You only meet pre-selected high potentials matched to your target profile: efficient, focused and purposeful.",
    "Siemens Energy gehört zu den weltweit führenden Unternehmen der Energietechnologie. Das Unternehmen arbeitet gemeinsam mit seinen Kunden und Partnern an den Energiesystemen der Zukunft und unterstützt so den Übergang zu einer nachhaltigeren Welt. Mit seinem Portfolio an Produkten, Lösungen und Services deckt Siemens Energy nahezu die gesamte Energiewertschöpfungskette ab - von der Energieerzeugung über die Energieübertragung bis hin zur Speicherung. Zum Portfolio zählen konventionelle und erneuerbare Energietechnik, zum Beispiel Gas- und Dampfturbinen, mit Wasserstoff betriebene Hybridkraftwerke, Generatoren und Transformatoren. Mehr als 50 Prozent des Portfolios sind bereits dekarbonisiert. Durch die Mehrheitsbeteiligung an der börsennotierten Siemens Gamesa Renewable Energy (SGRE) gehört Siemens Energy zu den Weltmarktführern bei Erneuerbaren Energien. Geschätzt ein Sechstel der weltweiten Stromerzeugung basiert auf Technologien von Siemens Energy. Siemens Energy beschäftigt weltweit rund 92.000 Mitarbeiter*innen in mehr als 90 Ländern und erzielte im Geschäftsjahr 2022 einen Umsatz von 29 Milliarden Euro.": "Siemens Energy is one of the world's leading energy technology companies. Together with its customers and partners, the company works on the energy systems of the future, supporting the transition to a more sustainable world. With its portfolio of products, solutions and services, Siemens Energy covers almost the entire energy value chain, from power generation and transmission to storage. The portfolio includes conventional and renewable energy technology, such as gas and steam turbines, hydrogen-powered hybrid power plants, generators and transformers. More than 50 percent of the portfolio has already been decarbonised. Through its majority stake in the listed Siemens Gamesa Renewable Energy (SGRE), Siemens Energy is one of the world market leaders in renewable energy. An estimated one sixth of the world's electricity generation is based on Siemens Energy technologies. Siemens Energy employs around 92,000 people in more than 90 countries and generated revenue of 29 billion euros in fiscal year 2022.",
    "Sinologie": "Sinology",
    "So war der Tag": "How the day went",
    "Social Media": "Social media",
    "Solltest Du noch Fragen zum Talent Elevator haben, kannst Du uns jederzeit per Email unter": "If you have any questions about the Talent Elevator, you can email us any time at",
    "Solltest du keine Bestätigungsmail erhalten haben oder sonstige Fragen haben, kontaktiere uns einfach unter": "If you did not receive a confirmation email or have any other questions, just contact us at",
    "Sonepar ist ein unabhängiges Familienunternehmen und der weltweit führende Großhändler von elektrischen Gütern, Lösungen und Dienstleistungen für Kund:innen aus Handwerk, Handel, Industrie und Gewerbe. 2025 haben rund 46.000 Mitarbeiter:innen in 40 Ländern einen Umsatz von 33,6 Milliarden Euro erwirtschaftet. In Österreich sorgen über 500 Mitarbeiter:innen an 16 Standorten für umfangreiche Sortimente, hochwertige Logistik, Service und Beratung. Unseren Kund:innen bieten wir alle Vorteile eines vollständig digitalisierten und synchronisierten Omnichannel-Erlebnisses und persönliche Betreuung und Beratung als Vertrauensbasis des gemeinsamen Erfolgs. Mit dem Purpose „Powering Progress for Future Generations“ sieht Sonepar sich in der Verantwortung, den Fortschritt für künftige Generationen zu sichern und nachhaltig voranzutreiben. Umgesetzt wird dies in 230 Initiativen, Schulungsprogrammen und Innovationen rund um Ziele der Energieeffizienz, der digitalen Transformation, des Klima- und Umweltschutzes und der Inklusion.": "Sonepar is an independent family-owned company and the world's leading wholesaler of electrical products, solutions and services for customers in trade, retail, industry and commerce. In 2025, around 46,000 employees in 40 countries generated revenue of 33.6 billion euros. In Austria, more than 500 employees at 16 locations provide extensive product ranges, high-quality logistics, service and advice. We offer our customers all the benefits of a fully digitalised and synchronised omnichannel experience, together with personal support and advice as the basis of trust for shared success. With its purpose \"Powering Progress for Future Generations\", Sonepar sees itself as responsible for securing progress for future generations and driving it forward sustainably. This is put into practice through 230 initiatives, training programmes and innovations around energy efficiency, digital transformation, climate and environmental protection and inclusion.",
    "Sprache": "Language",
    "Startseite": "Home",
    "Stellen Sie sich vor, Sie könnten die Kultur einer großen öffentlichen Organisation entwickeln, in der Technologie neue Möglichkeiten schafft. Wie würde Ihre Arbeit aussehen? Würden Sie Daten und KI nutzen oder von überall aus arbeiten?": "Imagine you could shape the culture of a large public organisation in which technology creates new opportunities. What would your work look like? Would you use data and AI or work from anywhere?",
    "Studienrichtungen Bewerber:innen 2025": "Applicants' fields of study 2025",
    "Studierende": "Students",
    "Studierende im Gespräch beim Coffee Break": "Students talking during the coffee break",
    "Stunden": "Hours",
    "Suche nach Anmeldung, Unternehmen, Events, BCG ...": "Search for applications, companies, events, BCG ...",
    "Suche schliessen": "Close search",
    "Suche öffnen": "Open search",
    "TEILNEHMENDE": "PARTICIPANTS",
    "Tage": "Days",
    "Talent Elevator 2023: Highlights und Eindrücke des Karriereevents.": "Talent Elevator 2023: highlights and impressions of the career event.",
    "Talent Elevator 2024: Highlights und Eindrücke des Karriereevents.": "Talent Elevator 2024: highlights and impressions of the career event.",
    "Talent Elevator 2025: Highlights und Eindrücke des Karriereevents.": "Talent Elevator 2025: highlights and impressions of the career event.",
    "Talent Elevator 2026 | Talent Elevator": "Talent Elevator 2026 | Talent Elevator",
    "Talent Elevator 2026: Panel, Working Sessions und Eindrücke vom 22. Mai 2026 im SO/ Vienna.": "Talent Elevator 2026: panel, working sessions and impressions from 22 May 2026 at SO/ Vienna.",
    "Talent Elevator 2027": "Talent Elevator 2027",
    "Talent Elevator Bewerbung": "Talent Elevator application",
    "Talent Elevator Hero Video": "Talent Elevator hero video",
    "Talent Elevator Startseite": "Talent Elevator home",
    "Talent Elevator für Unternehmen: kuratiertes Recruiting-Format und Event-Insights.": "Talent Elevator for companies: a curated recruiting format and event insights.",
    "Talent Elevator | Karriereevent für ausgezeichnete Studierende": "Talent Elevator | Career event for outstanding students",
    "Talent Elevator: kuratiertes Karriereevent für ausgezeichnete Studierende und führende Unternehmen.": "Talent Elevator: a curated career event for outstanding students and leading companies.",
    "Talent-Elevator-Team": "Talent Elevator team",
    "Tauche in die Arbeitswelt der Wiener Stadtwerke ein: echte Fragestellungen, praxisnahe Methoden und der direkte Austausch mit unserem Team. Wir glauben daran, dass frische Perspektiven große Wirkung haben – deshalb möchten wir gemeinsam mit euch neue Lösungen entwickeln. Ein Tag, der Einblicke gibt, Netzwerke wachsen lässt und zeigt, wie Infrastruktur die Stadt am Laufen hält.": "Dive into the working world of Wiener Stadtwerke: real questions, hands-on methods and direct exchange with our team. We believe fresh perspectives have a big impact, which is why we want to develop new solutions together with you. A day that offers insights, grows networks and shows how infrastructure keeps the city running.",
    "Tauche in eines unserer GenAI-Projekte ein und stelle dich dabei gemeinsam mit BCGler:innen der Herausforderung, einen Case-Workshop zum Thema „Enabling Growth with GenAI“ zu erarbeiten.": "Dive into one of our GenAI projects and take on the challenge, together with BCG consultants, of working through a case on \"Enabling Growth with GenAI\".",
    "Team": "team",
    "Technik": "Engineering",
    "Teilen Sie uns Ihr Anliegen mit, und wir melden uns zeitnah mit den nächsten Schritten.": "Tell us what you need and we will get back to you promptly with the next steps.",
    "Trag dich kurz ein und wir erinnern dich rechtzeitig vor dem Bewerbungsschluss.": "Sign up and we will remind you in good time before the deadline.",
    "UNLEASH YOUR POTENTIAL": "UNLEASH YOUR POTENTIAL",
    "UNTERNEHMEN": "COMPANIES",
    "Ueber uns": "About us",
    "Uebersicht und Einstieg zu den Events der letzten Jahre.": "Overview of and entry point to the events of recent years.",
    "Und damit du nichts verpasst, lass dich ein paar Tage vor Bewerbungsschluss erinnern.": "And so you don't miss anything, get a reminder a few days before the deadline.",
    "Unser Workshop": "Our workshop",
    "Unsere Leistungen": "Our services",
    "Unsere Partner der letzten Jahre": "Our partners in recent years",
    "Unter den Unternehmensberatungen der Welt ist Kearney ein echtes Original. Seit nahezu 100 Jahren vertrauen uns Führungsetagen, Regierungsstellen und gemeinnützige Organisationen. Dabei hat Kearney für dich genau die richtige Größe: Deine Ideen haben für unsere Kunden aus Fortune 500, DAX-Unternehmen und global agierenden Mittelständlern höchste Relevanz. Gleichzeitig ist die Kearney Welt angenehm überschaubar. Unsere Teams an lebendigen Standorten wie Berlin, Düsseldorf, München, Wien und Zürich kennen, schätzen und unterstützen einander. Hier entwickelst du nicht nur deine fachliche Expertise. Bei Kearney hast du die Chance, deine einzigartige Persönlichkeit für dein Team und deine Klienten wirksam einzubringen. Denn das macht für uns ein Kearney Original aus.": "Among the world's management consultancies, Kearney is a true original. For almost 100 years, executive boards, government bodies and non-profit organisations have placed their trust in us. And Kearney is just the right size for you: your ideas are highly relevant to our clients from the Fortune 500, DAX companies and globally active mid-sized firms. At the same time, the Kearney world is pleasantly manageable. Our teams in vibrant locations such as Berlin, Düsseldorf, Munich, Vienna and Zurich know, value and support each other. Here you not only develop your professional expertise; at Kearney you have the chance to bring your unique personality to bear for your team and your clients. Because that is what makes a Kearney Original.",
    "Unternehmen": "Companies",
    "Unternehmensworkshops": "Company workshops",
    "VERGANGENE EVENTS": "PAST EVENTS",
    "Vergangene Events": "Past events",
    "Verhandeln wie ein Profi – Strategien & Praxis": "Negotiate like a pro: strategies & practice",
    "Verhandlungen begegnen uns überall – im Studium, im Job und im Alltag. Doch was macht eine erfolgreiche Verhandlung aus? In unserem interaktiven Workshop lernst du die sechs Schritte des Verhandlungsmanagements kennen und erfährst, wie du sie gezielt anwendest.": "We negotiate everywhere: at university, at work and in everyday life. But what makes a negotiation successful? In our interactive workshop you learn the six steps of negotiation management and how to apply them in a targeted way.",
    "Vielen Dank für Ihre Anfrage": "Thank you for your enquiry",
    "Vielen Dank für deine Bewerbung und dein Interesse am Talent Elevator 2027!": "Thank you for your application and your interest in the Talent Elevator 2027!",
    "Vielen Dank für deine Bewerbung!": "Thank you for your application!",
    "Vom ersten Gespräch bis zum Event-Tag begleiten wir Sie durch den gesamten Prozess – persönlich, strukturiert und auf Ihr Unternehmen abgestimmt.": "From the first conversation to the event day, we guide you through the whole process: personal, structured and tailored to your company.",
    "Von Hype zu Impact:": "From hype to impact:",
    "Von Hype zu Impact: Wie baut man Innovationen, die morgen noch zählen?": "From hype to impact: how do you build innovations that still matter tomorrow?",
    "Von der Vorauswahl über die Eventorganisation bis zur BewerberInnenkommunikation – wir übernehmen den gesamten Prozess für Sie.": "From pre-selection and event organisation to communication with applicants, we take care of the whole process for you.",
    "Von icons organisiert. Für Talente gebaut.": "Organised by icons. Built for talent.",
    "Vorheriger Workshop": "Previous workshop",
    "Vorname & Nachname": "First & last name",
    "Wann kann ich mit einer Rückmeldung auf meine Bewerbung rechnen?": "When will I hear back about my application?",
    "Was bringt Ihnen der Talent Elevator": "What the Talent Elevator offers you",
    "Was ist der Talent Elevator?": "What is the Talent Elevator?",
    "Was möchtest du finden?": "What are you looking for?",
    "Welche Vorteile habe ich als TeilnehmerIn des Talent Elevators?": "What do I gain as a Talent Elevator participant?",
    "Welcome & Kickoff": "Welcome & kickoff",
    "Wen Sie treffen werden": "Who you will meet",
    "Wen wir suchen": "Who we are looking for",
    "Werden Sie Teil des Talent Elevator.": "Become part of the Talent Elevator.",
    "Werden während des Events Fotos oder Videos gemacht?": "Will photos or videos be taken during the event?",
    "Wie entwickelt man ein High-Potential-Programm, das echte Führungskräfte hervorbringt?": "How do you build a high-potential programme that produces real leaders?",
    "Wie kann ich mich für den nächsten Talent Elevator bewerben?": "How can I apply for the next Talent Elevator?",
    "Wie läuft ein Talent Elevator Event ab?": "What happens at a Talent Elevator event?",
    "Wie man Innovationen baut, die morgen noch zählen": "How to build innovations that still matter tomorrow",
    "Wie sieht der Logistikhof der Zukunft aus? In diesem interaktiven Workshop entwickeln Studierende gemeinsam mit Expert*innen der Österreichischen Post ganzheitliche Zukunftsbilder für den modernen Logistikhof – von nachhaltiger Infrastruktur über smarte Prozesse und Automatisierung bis hin zu Arbeitswelten, Sicherheit und Zusammenarbeit Mensch–Technik. Mithilfe von Design Thinking analysieren die Teilnehmenden aktuelle Herausforderungen und entwerfen praxisnahe, innovative Lösungsansätze für einen effizienten, klimafitten und attraktiven Logistikhof. Der Fokus liegt auf Umsetzung, Nutzerinnenorientierung und Innovation. Der Workshop verbindet reale Einblicke in die Logistikpraxis mit kreativem Arbeiten und fördert den direkten Austausch zwischen Talenten und der Post.": "What does the logistics hub of the future look like? In this interactive workshop, students work with experts from Österreichische Post to develop holistic visions for the modern logistics hub, from sustainable infrastructure, smart processes and automation to working environments, safety and human-technology collaboration. Using design thinking, participants analyse current challenges and design practical, innovative solutions for an efficient, climate-ready and attractive logistics hub. The focus is on implementation, user orientation and innovation. The workshop combines real insights into logistics practice with creative work and encourages direct exchange between talents and Post.",
    "Wir berücksichtigen deine Prioritäten sowie dein Profil bei der Zuteilung. In der Regel erhältst du spätestens zwei Wochen nach Bewerbungsschluss eine Rückmeldung zu deiner Teilnahme am Talent Elevator.": "We take your priorities and your profile into account when allocating places. You will usually hear back about your participation in the Talent Elevator no later than two weeks after the application deadline.",
    "Wir freuen uns darauf, gemeinsam mit euch zwei spannende Real-Life Case Studies zu lösen. Die beiden Case Studies stellen euch thematisch auf unterschiedliche Weise vor eine neue Herausforderung in der Welt der Digitalisierung und bieten euch damit die einzigartige Chance, in das tägliche Business von Sourcing International einzutauchen und unsere Arbeitsweise hautnah zu erleben.": "We look forward to solving two exciting real-life case studies with you. Both case studies confront you with a new challenge in the world of digitalisation in different ways and give you the unique chance to dive into the daily business of Sourcing International and experience how we work up close.",
    "Wir freuen uns über Deine Bewerbung und stehen jederzeit bei Fragen unter": "We look forward to your application. If you have questions, reach us any time at",
    "Wir melden uns in Kürze mit einer Rückmeldung zu deiner Teilnahme": "We will be in touch shortly about your participation",
    "Wir melden uns zeitnah bei Ihnen.": "We will get back to you shortly.",
    "Wir wollen gemeinsam einen umfassenden Plan erstellen, der die Ansprüche der Stadt definiert und neue Technologien sowie nachhaltige Transportlösungen integriert. Wir werden die derzeitige Infrastruktur analysieren, Potenziale identifizieren und neue Transportwege definieren, während CO₂-Reduktion und menschliche Bedürfnisse beachtet werden.": "Together we want to create a comprehensive plan that defines the city's requirements and integrates new technologies and sustainable transport solutions. We will analyse the current infrastructure, identify potential and define new transport routes, while keeping CO₂ reduction and human needs in mind.",
    "Wirtschaft": "Business",
    "Wirtschaftsrecht": "Business law",
    "Wo findet der Talent Elevator statt?": "Where does the Talent Elevator take place?",
    "Working Sessions 2026": "Working sessions 2026",
    "Working Sessions Part 1": "Working sessions part 1",
    "Working Sessions Part 2": "Working sessions part 2",
    "Workshop-Information schließen": "Close workshop information",
    "Workshop-Karten durchwechseln": "Cycle through workshop cards",
    "Workshops 2023": "Workshops 2023",
    "Workshops 2024": "Workshops 2024",
    "Workshops 2025": "Workshops 2025",
    "Workshops und Anforderungsprofile": "Workshops and requirements",
    "Während der Bewerbungsphase kannst du dich über unser Formular für all jene Unternehmen bewerben, die dir unter unseren Partnern am meisten zusagen.": "During the application phase, you can use our form to apply for the partner companies that appeal to you most.",
    "Zeit für persönliche Gespräche in entspannter Atmosphäre.": "Time for personal conversations in a relaxed atmosphere.",
    "Ziel ist es, die Prozesse zu optimieren, ein zweites Lager sinnvoll in die bestehende Struktur zu integrieren und gleichzeitig eine effiziente, kostenoptimierte Tourenplanung sicherzustellen – ohne dabei Abstriche beim Kundenservice zu machen.": "The goal is to optimise processes, integrate a second warehouse sensibly into the existing structure and ensure efficient, cost-optimised route planning at the same time, without compromising on customer service.",
    "Zielgruppen-Auswahl": "Choose audience",
    "Zum Kontaktformular": "Go to the contact form",
    "Zur Anmeldung": "Go to application",
    "Zur Website →": "Visit website →",
    "Zur icons Website": "Go to the icons website",
    "Zurück zum Talent Elevator 2024 →": "Back to the Talent Elevator 2024 →",
    "Zurück zum Talent Elevator 2025 →": "Back to the Talent Elevator 2025 →",
    "Zuteilung": "Allocation",
    "Zwei Teilnehmende in der Kaffeepause": "Two participants during the coffee break",
    "absolvierte Praktika": "completed internships",
    "accilium ist eine Managementberatung, die mit dem Kerngedanken ständiger Weiterentwicklung als Schlüssel zum Erfolg gegründet wurde. Mit Know-How in den Bereichen Automotive & Supplier, Public & Infrastructure sowie Energy & Environment löst accilium Herausforderungen seiner Kund:innen im Mobilitäts-Ökosystem. Konkret setzt accilium seine Mission der Beschleunigung der Mobilitätswende wie folgt um: accilium unterstützt die führenden Akteure des Mobilitäts-Ökosystems dabei, ihre Organisationen zukunftsfit zu machen. Das Unternehmen unterstützt Akteuren, die in den Mobilitätsmarkt eintreten oder eintreten möchten bei der Entwicklung und Kalkulation von go2market-Strategien. Außerdem informiert accilium in seiner Rolle im „Thought Leadership on Mobility of the future“ über die Trends der Elektrifizierung, der Shared Economy, des autonomen Fahrens und der Digitalisierung, um so Bedenken der Gesellschaft hinsichtlich des Mobilitätswandels zu mindern.": "accilium is a management consultancy founded on the core idea that continuous development is the key to success. With expertise in automotive & supplier, public & infrastructure and energy & environment, accilium solves its clients' challenges in the mobility ecosystem. In concrete terms, accilium pursues its mission of accelerating the mobility transition by helping the leading players in the mobility ecosystem make their organisations fit for the future. The company supports players that are entering or want to enter the mobility market in developing and calculating go-to-market strategies. In its \"Thought Leadership on Mobility of the Future\" role, accilium also informs about the trends of electrification, the sharing economy, autonomous driving and digitalisation in order to ease society's concerns about the mobility transition.",
    "der Teilnehmenden": "of participants",
    "der Teilnehmenden können sich ein Praktikum/ Fixeinstieg beim jeweiligen Unternehmen vorstellen": "of participants can imagine an internship or full-time position at the respective company",
    "icons – consulting by students": "icons – consulting by students",
    "kontaktieren.": ".",
    "oder direkt an unser": "or reach out directly to our",
    "oder direkt unser": "or directly contact our",
    "organisieren wir 2027 bereits den 8. Talent Elevator. Mit diesem Event schaffen wir eine Plattform, auf der ambitionierte Studierende und ausgewählte Unternehmen auf Augenhöhe zusammenkommen. Von der Vorauswahl der Teilnehmenden bis zur professionellen Umsetzung gestalten wir jedes Detail mit höchstem Qualitätsanspruch.": "we are organising the 8th Talent Elevator in 2027. With this event we create a platform where ambitious students and selected companies meet as equals. From pre-selecting participants to professional execution, we design every detail to the highest standard.",
    "pro TeilnehmerIn": "per participant",
    "voestalpine ist ein innovativer und weltweit führender Stahl- und Technologiekonzern. Die Metal Engineering Division mit weltweit rund 13.150 Mitarbeiter:innen ist mit dem Geschäftsbereich Railway Systems globaler Marktführer für Bahninfrastruktursysteme und Signaltechnik. Ein weiterer Bereich der Division, Industrial Systems, ist darüber hinaus europäischer Marktführer für Qualitätsdraht sowie globaler Anbieter von Schweißkomplettlösungen. Vom Standort Kindberg in Österreich werden zudem Nahtlosrohre zu Kund:innen in die ganze Welt geliefert. Besonders spannend: Die voestalpine Metal Engineering Division bietet Student:innen, welche 2-3 Jahre vor ihrem Studienabschluss stehen, ein dreistufiges Studierendenprogramm mit einem monatlichen Stipendium und eine anschließende Tätigkeit im Unternehmen an.": "voestalpine is an innovative, globally leading steel and technology group. With around 13,150 employees worldwide, the Metal Engineering Division's Railway Systems business is the global market leader in railway infrastructure systems and signalling technology. Another part of the division, Industrial Systems, is also the European market leader for quality wire and a global provider of complete welding solutions. In addition, seamless tubes are shipped from the Kindberg site in Austria to customers all over the world. Particularly exciting: the voestalpine Metal Engineering Division offers students who are 2-3 years away from graduating a three-stage student programme with a monthly scholarship and a subsequent position in the company.",
    "wenden.": ".",
    "zur Verfügung.": ".",
    "© 2026 Talent Elevator": "© 2026 Talent Elevator",
    "Österreichische Post": "Austrian Post",
    "Über Talent Elevator und das Team hinter dem Event.": "About the Talent Elevator and the team behind the event.",
    "Über uns": "About us",
    "Über uns | Talent Elevator": "About us | Talent Elevator",
    "„Gemeinsam zukunftsweisende Lösungen für die Wirtschaftswelt von morgen entwickeln.” - Das ist das Ziel von rund 1.400 Kolleg:innen an österreichweit vier Standorten von EYP (Wien, Linz, Salzburg und Klagenfurt). Als eines der marktführenden Unternehmen in der Wirtschaftsprüfung, Steuerberatung, Strategy and Transactions sowie im Consulting begleitet EYP Kund:innen mit innovativen Dienstleistungen in die Zukunft. EY Parthenon steht dem Top-Management zur Seite, wenn es darum geht, die Strategie in einem sich schnell wandelnden Umfeld zu transformieren, in herausfordernden Zeiten Maßnahmen der Restrukturierung und Sanierung umzusetzen, Wachstum zu generieren und neue Märkte zu erschließen. Als Teil eines internationalen Teams gestaltest also DU die Zukunft zusammen mit den Entscheidungsträger:innen. “It’s yours to build.”": "\"Developing forward-looking solutions together for tomorrow's business world.\" That is the goal of around 1,400 colleagues at EYP's four locations across Austria (Vienna, Linz, Salzburg and Klagenfurt). As one of the market leaders in audit, tax, strategy and transactions and consulting, EYP guides clients into the future with innovative services. EY-Parthenon supports top management in transforming strategy in a fast-changing environment, implementing restructuring and turnaround measures in challenging times, generating growth and opening up new markets. As part of an international team, YOU shape the future together with the decision-makers. \"It's yours to build.\"",
    "← Hier geht's zum Talent Elevator 2023": "← Go to the Talent Elevator 2023",
    "← Hier geht's zum Talent Elevator 2024": "← Go to the Talent Elevator 2024",
    "← Hier geht's zum Talent Elevator 2025": "← Go to the Talent Elevator 2025"
  };

  var PATTERNS = [
    [/^Keine Treffer für "(.*)"$/, 'No results for "$1"'],
    [/^(\d+) Treffer für "(.*)"$/, '$1 results for "$2"'],
  ];

  var norm = function (s) {
    return s.replace(/\s+/g, ' ').trim();
  };

  var translate = function (de) {
    var key = norm(de);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    for (var i = 0; i < PATTERNS.length; i += 1) {
      if (PATTERNS[i][0].test(key)) return key.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    if (key.indexOf(', ') !== -1) {
      var parts = key.split(', ');
      var out = [];
      for (var j = 0; j < parts.length; j += 1) {
        if (!Object.prototype.hasOwnProperty.call(EN, parts[j])) return null;
        out.push(EN[parts[j]]);
      }
      return out.join(', ');
    }
    return null;
  };

  var withSpacing = function (original, replacement) {
    var lead = original.match(/^\s*/)[0];
    var trail = original.match(/\s*$/)[0];
    return lead + replacement + trail;
  };

  var readStored = function () {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  };

  var store = function (value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* Speichern nicht möglich (z. B. privater Modus) */
    }
  };

  var lang = readStored() === 'en' ? 'en' : 'de';

  /* Merkt sich je Knoten den deutschen Text und die zuletzt gesetzte Übersetzung. */
  var textState = new WeakMap();
  var attrState = new WeakMap();
  var applying = false;

  var isSkipped = function (el) {
    while (el && el.nodeType === 1) {
      if (SKIP_TAGS[el.tagName] || el.hasAttribute('data-no-i18n')) return true;
      el = el.parentElement;
    }
    return false;
  };

  var handleText = function (node) {
    if (!node.parentElement || isSkipped(node.parentElement)) return;
    var state = textState.get(node);
    if (state && node.data !== state.en && node.data !== state.de) {
      state = null; /* Text wurde von außen geändert: neuer deutscher Ausgangstext */
    }
    if (!state) {
      var de = node.data;
      var en = translate(de);
      if (en === null) return;
      state = { de: de, en: withSpacing(de, en) };
      textState.set(node, state);
    }
    var target = lang === 'en' ? state.en : state.de;
    if (node.data !== target) node.data = target;
  };

  var handleAttrs = function (el) {
    if (isSkipped(el) && !(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
    var states = attrState.get(el);
    for (var i = 0; i < ATTRS.length; i += 1) {
      var name = ATTRS[i];
      if (!el.hasAttribute(name)) continue;
      var value = el.getAttribute(name);
      var state = states && states[name];
      if (state && value !== state.en && value !== state.de) state = null;
      if (!state) {
        var en = translate(value);
        if (en === null) continue;
        state = { de: value, en: en };
        if (!states) {
          states = {};
          attrState.set(el, states);
        }
        states[name] = state;
      }
      var target = lang === 'en' ? state.en : state.de;
      if (value !== target) el.setAttribute(name, target);
    }
  };

  var walk = function (root) {
    if (!root) return;
    if (root.nodeType === 3) {
      handleText(root);
      return;
    }
    if (root.nodeType !== 1) return;
    handleAttrs(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var node = walker.nextNode();
    while (node) {
      if (node.nodeType === 3) handleText(node);
      else handleAttrs(node);
      node = walker.nextNode();
    }
  };

  var metaDescription = document.querySelector('meta[name="description"]');
  var metaDe = metaDescription ? metaDescription.getAttribute('content') : '';
  var metaEn = metaDe ? translate(metaDe) : null;

  var apply = function () {
    applying = true;
    document.documentElement.setAttribute('lang', lang);
    walk(document.head.querySelector('title'));
    walk(document.body);
    if (metaDescription && metaEn) {
      metaDescription.setAttribute('content', lang === 'en' ? metaEn : metaDe);
    }
    updateSwitch();
    applying = false;
  };

  var switchEl = null;

  var updateSwitch = function () {
    if (!switchEl) return;
    var buttons = switchEl.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i += 1) {
      var active = buttons[i].getAttribute('data-lang') === lang;
      buttons[i].classList.toggle('is-active', active);
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    switchEl.setAttribute('aria-label', lang === 'en' ? 'Language' : 'Sprache');
  };

  var buildSwitch = function () {
    var host = document.querySelector('.header-right');
    if (!host || host.querySelector('.lang-switch')) return;
    switchEl = document.createElement('div');
    switchEl.className = 'lang-switch';
    switchEl.setAttribute('role', 'group');
    switchEl.setAttribute('data-no-i18n', '');
    [['de', 'DE', 'Deutsch'], ['en', 'EN', 'English']].forEach(function (entry) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'lang-btn';
      button.setAttribute('data-lang', entry[0]);
      button.setAttribute('lang', entry[0]);
      button.title = entry[2];
      button.textContent = entry[1];
      button.addEventListener('click', function () {
        if (lang === entry[0]) return;
        lang = entry[0];
        store(lang);
        apply();
      });
      switchEl.appendChild(button);
    });
    host.insertBefore(switchEl, host.firstChild);
  };

  var observer = new MutationObserver(function (mutations) {
    if (applying || lang === 'de') return;
    applying = true;
    for (var i = 0; i < mutations.length; i += 1) {
      var m = mutations[i];
      if (m.type === 'characterData') handleText(m.target);
      else if (m.type === 'attributes') handleAttrs(m.target);
      else {
        for (var j = 0; j < m.addedNodes.length; j += 1) walk(m.addedNodes[j]);
      }
    }
    applying = false;
  });

  var start = function () {
    buildSwitch();
    if (lang === 'en') apply();
    else updateSwitch();
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
