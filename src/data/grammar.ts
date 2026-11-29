// ===== grammar.ts — PARTIE 1 / 18  (lignes 1-111) =====
// src/data/grammar.ts
export type GrammarPoint = {
  id: string;
  title: { fr: string; en: string };
  level: string;
  note: { fr: string; en: string };
  country: string;
  jsonPath: string;
};

export const grammarPoints: GrammarPoint[] = [
  {
    id: "cat_temps_meteo",
    title: { fr: "Catalan — Le temps qu'il fait", en: "Catalan — Weather" },
    level: "A1",
    note: { fr: "Plou, neva, fa calor, fa fred, fa vent, fa sol : dire le temps qu'il fait en catalan.", en: "Plou, neva, fa calor, fa fred, fa vent, fa sol: talking about the weather in Catalan." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_temps_meteo.json"
  },
  { id: "cat_temps_meteo_2", title: { fr: "Catalan — Météo II : enneigé, gelé, degrés", en: "Catalan — Weather II: snowy, frozen, degrees" }, level: "A2",
    note: { fr: "Està nevat, està gelat, el cel està serè, hi ha gebre, estem a 5 graus, a Berlín estan a 17 graus.", en: "Està nevat, està gelat, el cel està serè, hi ha gebre, estem a 5 graus, a Berlín estan a 17 graus." }, country: "all", jsonPath: "/data/grammar_quizz/cat_temps_meteo_2.json" },
  {
    id: "cat_hora_digital",
    title: { fr: "Catalan — Dire l'heure (heure numérique)", en: "Catalan — Telling the time (digital)" },
    level: "A1",
    note: { fr: "Passer de 3:30 à « Són dos quarts de quatre » : les quarts, i / menys, matí / tarda / nit.", en: "From 3:30 to \"Són dos quarts de quatre\": quarters, past / to, morning / afternoon / night." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_hora_digital.json"
  },
{
  id: "cat_apostrofacio",
  title: { fr: "Catalan — L'apostrophe (l', d') et ses exceptions", en: "Catalan — Apostrophation (l', d') and its exceptions" },
  level: "B1",
  note: { fr: "L'aigua, d'amor — mais la iaia, la una, la ema : les 6 exceptions.", en: "L'aigua, d'amor — but la iaia, la una, la ema: the 6 exceptions." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_apostrofacio.json"
},
{
  id: "cat_gros_gras_gran",
  title: { fr: "Catalan — Mots à ne pas confondre : gros, gras, gran, gruix", en: "Catalan — Words not to confuse: gros, gras, gran, gruix" },
  level: "B1",
  note: { fr: "Gros (volum) vs gras (greix) vs gran (grandària/importància).", en: "Gros (bulk) vs gras (fat) vs gran (size/importance)." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_gros_gras_gran.json"
},
{
  id: "cat_ortografia_alternances",
  title: { fr: "Catalan — Orthographe : B/V, accentuation, dièresi", en: "Catalan — Spelling: B/V, accentuation, dieresis" },
  level: "B1",
  note: { fr: "B/V à mémoriser, règle agut/pla/esdrúixol, dièresi, boig/boja.", en: "B/V memorization, agut/pla/esdrúixol rule, dieresis, boig/boja." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_ortografia_alternances.json"
},
{
  id: "cat_barbarismes",
  title: { fr: "Catalan — Barbarismes courants (castellanismes à éviter)", en: "Catalan — Common barbarisms (Spanish calques to avoid)" },
  level: "B1",
  note: { fr: "Entonces→aleshores, bueno→doncs — et hi ha toujours invariable.", en: "Entonces→aleshores, bueno→doncs — and hi ha stays invariable." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_barbarismes.json"
},
{
  id: "cat_estil_indirecte",
  title: { fr: "Catalan — Le discours indirect (estil indirecte)", en: "Catalan — Reported speech (estil indirecte)" },
  level: "B2",
  note: { fr: "Concordance des temps et déictiques (aquí→allà, demà→l'endemà).", en: "Tense agreement and deictics (aquí→allà, demà→l'endemà)." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_estil_indirecte.json"
},
{
  id: "cat_adverbis_manera_temps_quantitat",
  title: { fr: "Catalan — Adverbes de manière, de temps et de quantité", en: "Catalan — Adverbs of manner, time and quantity" },
  level: "A2",
  note: { fr: "Bé/malament, sempre/mai, molt/gaire — et le piège tan/tant.", en: "Bé/malament, sempre/mai, molt/gaire — and the tan/tant trap." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_adverbis_manera_temps_quantitat.json"
},
{
  id: "cat_exclamacions",
  title: { fr: "Catalan — Les exclamations (quin, que, com)", en: "Catalan — Exclamations (quin, que, com)" },
  level: "A2",
  note: { fr: "Quin fred!, Que bonic!, Com plou! — accord de quin/quina/quins/quines.", en: "Quin fred!, Que bonic!, Com plou! — quin agreement." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_exclamacions.json"
},
{
  id: "cat_probabilitat_deure",
  title: { fr: "Catalan — La probabilité (deure + infinitiu)", en: "Catalan — Probability (deure + infinitive)" },
  level: "B1",
  note: { fr: "Deu ser tard, deuen haver marxat — exprimer une supposition.", en: "Deu ser tard, deuen haver marxat — expressing a guess." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_probabilitat_deure.json"
},
{
  id: "cat_obligacio_haver_de_caldre",
  title: { fr: "Catalan — L'obligation (haver de / caldre)", en: "Catalan — Obligation (haver de / caldre)" },
  level: "A2",
  note: { fr: "Has de venir vs Cal que vinguis — obligation personnelle vs impersonnelle.", en: "Has de venir vs Cal que vinguis — personal vs impersonal obligation." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_obligacio_haver_de_caldre.json"
},
{
  id: "cat_imperatiu",
  title: { fr: "Catalan — L'impératif (imperatiu), verbes réguliers", en: "Catalan — The imperative (imperatiu), regular verbs" },
  level: "B1",
  note: { fr: "Formes propres pour tu/vosaltres, subjonctif pour vostè/nosaltres/vostès. Négatif: subjonctif partout.", en: "Own forms for tu/vosaltres, subjunctive for vostè/nosaltres/vostès. Negative: subjunctive everywhere." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_imperatiu.json"
},
{
  id: "cat_imperatiu_irregulars",
  title: { fr: "Catalan — L'impératif, verbes irréguliers", en: "Catalan — The imperative, irregular verbs" },
  level: "B1",
  note: { fr: "Anar, fer, dir, ser, tenir, venir, saber : formes tu très irrégulières.", en: "Anar, fer, dir, ser, tenir, venir, saber: highly irregular tu forms." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_imperatiu_irregulars.json"
},
{
  id: "cat_pronom_ho",
  title: { fr: "Catalan — Le pronom neutre HO (vs el/la/els/les)", en: "Catalan — The neutral pronoun HO (vs el/la/els/les)" },
  level: "B1",
  note: { fr: "Ho remplace une idée/action/adjectif, pas un nom précis.", en: "Ho replaces an idea/action/adjective, not a specific noun." },
  country: "all",
  jsonPath: "/data/grammar_quizz/cat_pronom_ho.json"
},
{
    id: "cat_direccions_ubicacio",
    title: { fr: "Catalan — Directions et situer dans l'espace", en: "Catalan — Directions and location" },
    level: "A2",
    note: { fr: "A la dreta de, sota, entre, ves tot recte, gira a la dreta.", en: "Position words and giving directions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_direccions_ubicacio.json"
  },
{
    id: "cat_alta_frequencia_gramatical",
    title: { fr: "Catalan — Mots grammaticaux à haute fréquence", en: "Catalan — High-frequency function words" },
    level: "A1-A2",
    note: { fr: "Prépositions, adverbes, pronoms : les mots de toutes les phrases.", en: "Prepositions, adverbs, pronouns: the words in every sentence." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_alta_frequencia_gramatical.json"
  },
  {
    id: "cat_alta_frequencia_verbs",
    title: { fr: "Catalan — Verbes à haute fréquence", en: "Catalan — High-frequency verbs" },
    level: "A1-A2",
    note: { fr: "Le noyau de verbes au-delà de ser, estar, tenir, fer.", en: "Core verbs beyond ser, estar, tenir, fer." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_alta_frequencia_verbs.json"
  },
{
    id: "cat_opinions_gustos",
    title: { fr: "Catalan — Opinions, goûts et préférences", en: "Catalan — Opinions and preferences" },
    level: "A2",
    note: { fr: "Agradar, què et sembla, hi estic d'acord, m'estimo més.", en: "Agradar, opinions, agreeing, preferring." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_opinions_gustos.json"
  },
  {
    id: "cat_compres_quantitats",
    title: { fr: "Catalan — Quantités, mesures et achats", en: "Catalan — Quantities and shopping" },
    level: "A2",
    note: { fr: "Demanar tanda, quantités, prix, comment on veut un produit.", en: "Queuing, quantities, prices." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_compres_quantitats.json"
  },
  {
    id: "cat_roba_descriure",
    title: { fr: "Catalan — Vêtements et décrire quelqu'un", en: "Catalan — Clothes and describing people" },
    level: "A2",
    note: { fr: "Physique, vêtements, accord des couleurs, tailles.", en: "Appearance, clothes, colour agreement, sizes." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_roba_descriure.json"
  },
  {
    id: "cat_permis_prohibicio",
    title: { fr: "Catalan — Permission, interdiction, ordres", en: "Catalan — Permission and prohibition" },
    level: "A2",
    note: { fr: "Es pot, està prohibit, impératif et impératif négatif.", en: "Es pot, està prohibit, imperative forms." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_permis_prohibicio.json"
  },
{
    id: "cat_dates_durada",
    title: { fr: "Catalan — Dates, mois et durée", en: "Catalan — Dates, months and duration" },
    level: "A2",
    note: { fr: "Les mois, dire une date, fa... que, d'aquí a, fréquence.", en: "Months, dates, fa... que, duration, frequency." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_dates_durada.json"
  },
  {
    id: "cat_avaries_reclamacions",
    title: { fr: "Catalan — Pannes, réclamations et urgences", en: "Catalan — Breakdowns and complaints" },
    level: "A2",
    note: { fr: "No funciona, s'ha espatllat, réclamer, demander de l'aide.", en: "Reporting faults, complaining, asking for help." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_avaries_reclamacions.json"
  },
  {
    id: "cat_descriure_objectes",
    title: { fr: "Catalan — Décrire un objet : matière, goût, température", en: "Catalan — Describing objects" },
    level: "A2",
    note: { fr: "És de fusta, dolç/salat/amarg, trencat/brut/passat.", en: "Material with DE, taste, temperature, faulty states." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_descriure_objectes.json"
  },
{
    id: "cat_quantificadors",
    title: { fr: "Catalan — Quantificateurs (molt, gaire, gens, cap)", en: "Catalan — Quantifiers" },
    level: "A1-A2",
    note: { fr: "gaire n'existe qu'en négation et question. cap vs gens.", en: "gaire only in negatives/questions. cap vs gens." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_quantificadors.json"
  },
  { id: "cat_massa_molt_gaire_gens", title: { fr: "Catalan — Massa, molt, bastant, gaire, gens, tant", en: "Catalan — Massa, molt, bastant, gaire, gens, tant" }, level: "A2",
    note: { fr: "Choisir le bon mot de quantité grâce à la conséquence : ha nevat massa, no ha nevat gaire, ha nevat tant que…", en: "Pick the right quantity word from the consequence: ha nevat massa, no ha nevat gaire, ha nevat tant que…" }, country: "all", jsonPath: "/data/grammar_quizz/cat_massa_molt_gaire_gens.json" },
  {
    id: "cat_paisos_nacionalitats",
    title: { fr: "Catalan — Pays, nationalités et langues", en: "Catalan — Countries and nationalities" },
    level: "A1-A2",
    note: { fr: "D'on ets, accord des nationalités, prépositions de lieu.", en: "Where you're from, agreement, place prepositions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_paisos_nacionalitats.json"
  },
  {
    id: "cat_calendari_ordinals",
    title: { fr: "Catalan — Jours, saisons et ordinaux", en: "Catalan — Days, seasons, ordinals" },
    level: "A1-A2",
    note: { fr: "Els dilluns = tous les lundis. Primer, segon, tercer, cinquè.", en: "Els dilluns = every Monday. Ordinal numbers." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_calendari_ordinals.json"
  },
  {
    id: "cat_sentiments_estats",
    title: { fr: "Catalan — Sentiments et états d'âme", en: "Catalan — Feelings and moods" },
    level: "A1-A2",
    note: { fr: "Estar + adjectif, tenir por/son/pressa, em fa il·lusió.", en: "Estar + adjective, tinc por, em fa il·lusió." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_sentiments_estats.json"
  },
{
    id: "cat_vocab_quotidia",
    title: { fr: "Catalan — Vocabulaire du quotidien", en: "Catalan — Everyday vocabulary" },
    level: "A1-A2",
    note: { fr: "Maison, routine, objets : 30 mots de base.", en: "Home, routine, objects: 30 core words." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_vocab_quotidia.json"
  },
  {
    id: "cat_vocab_menjar_compres",
    title: { fr: "Catalan — Manger et faire les courses", en: "Catalan — Food and shopping" },
    level: "A1-A2",
    note: { fr: "Le thème le plus fréquent à l'oral : 30 mots.", en: "The most frequent spoken topic: 30 words." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_vocab_menjar_compres.json"
  },
  {
    id: "cat_vocab_gent_feina",
    title: { fr: "Catalan — Les gens et le travail", en: "Catalan — People and work" },
    level: "A1-A2",
    note: { fr: "Famille, collègues, adjectifs de caractère : 30 mots.", en: "Family, colleagues, adjectives: 30 words." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_vocab_gent_feina.json"
  },
  {
    id: "cat_vocab_ciutat_temps",
    title: { fr: "Catalan — Ville, météo et déplacements", en: "Catalan — City, weather, getting around" },
    level: "A1-A2",
    note: { fr: "Se déplacer, décrire la ville et le temps : 30 mots.", en: "Getting around, city and weather: 30 words." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_vocab_ciutat_temps.json"
  },
{
    id: "cat_unitat_habitatge",
    title: { fr: "Catalan A2 : unite complete — le pis et le barri", en: "Catalan A2: full unit — home and neighbourhood" },
    level: "A2",
    note: { fr: "Lexique du logement, comprehension d'annonce, hi ha / n'hi ha, comparatifs, imperfet.", en: "Housing vocabulary, ad comprehension, hi ha / n'hi ha, comparatives, imperfect." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_unitat_habitatge.json"
  },
{ id: "cat_habitatge_hi_ha", title: { fr: "Catalan : logement, hi ha / n'hi ha, situer", en: "Catalan: housing, hi ha / n'hi ha, location" }, level: "A2", note: { fr: "Decrire un logement et situer les choses dans l'espace.", en: "Describing a home and locating things." }, country: "all", jsonPath: "/data/grammar_quizz/cat_habitatge_hi_ha.json" },
  { id: "cat_comparatius", title: { fr: "Catalan : comparer (mes que, tan com, millor)", en: "Catalan: comparatives" }, level: "A2", note: { fr: "millor et pitjor, jamais mes bo ni mes dolent.", en: "millor and pitjor, never mes bo." }, country: "all", jsonPath: "/data/grammar_quizz/cat_comparatius.json" },
  { id: "cat_salut_cos", title: { fr: "Catalan : la sante et le corps", en: "Catalan: health and the body" }, level: "A2", note: { fr: "Le corps, les symptomes, chez le medecin.", en: "Body, symptoms, at the doctor's." }, country: "all", jsonPath: "/data/grammar_quizz/cat_salut_cos.json" },
  { id: "cat_feina_estudis", title: { fr: "Catalan : le travail et les etudes", en: "Catalan: work and studies" }, level: "A2", note: { fr: "Entretien, contrat, master : utile pour l'UB.", en: "Interviews, contracts, university." }, country: "all", jsonPath: "/data/grammar_quizz/cat_feina_estudis.json" },
  { id: "cat_quedar_plans", title: { fr: "Catalan : fixer un rendez-vous, faire des plans", en: "Catalan: making plans" }, level: "A2", note: { fr: "Proposer, accepter, refuser, et le futur.", en: "Proposing, accepting, declining, future tense." }, country: "all", jsonPath: "/data/grammar_quizz/cat_quedar_plans.json" },
  { id: "cat_menjar_fora", title: { fr: "Catalan : au bar et au restaurant", en: "Catalan: eating out" }, level: "A2", note: { fr: "Commander, demander, payer.", en: "Ordering, asking, paying." }, country: "all", jsonPath: "/data/grammar_quizz/cat_menjar_fora.json" },
  {
    id: "cat_pronoms_febles",
    title: { fr: "Catalan : pronoms febles (en, hi, ho, el/la, li)", en: "Catalan: weak pronouns (en, hi, ho, el/la, li)" },
    level: "A2",
    note: { fr: "en, hi, ho et les pronoms COD/COI : la base pour comprendre les reponses.", en: "en, hi, ho and object pronouns: essential to understand replies." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronoms_febles.json"
  },
  {
    id: "cat_connectors_basics",
    title: { fr: "Catalan : connecteurs de base", en: "Catalan: basic connectors" },
    level: "A2",
    note: { fr: "però, doncs, llavors, per això, tot i que : enchainer ses phrases.", en: "però, doncs, llavors, per això, tot i que: linking sentences." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_connectors_basics.json"
  },
  {
    id: "cat_chunks_funcionals",
    title: { fr: "Catalan : phrases de survie", en: "Catalan: survival phrases" },
    level: "A2",
    note: { fr: "Com es diu, què vol dir, pots repetir : les blocs a ressortir sans reflechir.", en: "Com es diu, què vol dir, pots repetir: ready-made phrases." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_chunks_funcionals.json"
  },
  {
    id: "cat_present_verbs_frequents",
    title: { fr: "Catalan : present des verbes quotidiens", en: "Catalan: present of everyday verbs" },
    level: "A1",
    note: { fr: "ser, estar, tenir, fer, anar, voler, poder, hi ha, agradar.", en: "ser, estar, tenir, fer, anar, voler, poder, hi ha, agradar." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_verbs_frequents.json"
  },
  {
    id: "cat_vocab_survival",
    title: { fr: "Catalan : vocabulaire de survie", en: "Catalan: survival vocabulary" },
    level: "A1",
    note: { fr: "Manger, maison, travail, ville, temps : le vocabulaire du quotidien.", en: "Food, home, work, city, time: everyday vocabulary." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_vocab_survival.json"
  },
  {
    id: "cat_condicional_haver_de",
    title: { fr: "Catalan : conditionnel (de Hauriem de au conditionnel)", en: "Catalan: conditional (from Hauriem de)" },
    level: "A2",
    note: { fr: "Transformer Hauriem de + infinitif en conditionnel regulier.", en: "Turning Hauriem de + infinitive into the regular conditional." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_condicional_haver_de.json"
  },
  {
    id: "cat_condicional_irregulars",
    title: { fr: "Catalan : conditionnel, verbes irreguliers", en: "Catalan: conditional, irregular verbs" },
    level: "A2",
    note: { fr: "faria, tindria, vindria, podria, voldria : le radical du futur.", en: "faria, tindria, vindria, podria, voldria: the future stem." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_condicional_irregulars.json"
  },
{
  id: "cat_subjuntiu_present",
  title: { fr: "Catalan : le subjonctif présent", en: "Catalan: present subjunctive" },
  level: "B1",
  note: { fr: "Vull que vinguis. sigui, tingui, faci, vagi, pugui, sàpiga.",
          en: "Vull que vinguis. sigui, tingui, faci, vagi, pugui." },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_subjuntiu_present.json"
},
{
  id: "cat_plusquamperfet",
  title: { fr: "Catalan : le plus-que-parfait (havia parlat)", en: "Catalan: pluperfect" },
  level: "B1",
  note: { fr: "Quan vaig arribar, el tren ja havia sortit.",
          en: "Quan vaig arribar, el tren ja havia sortit." },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_plusquamperfet.json"
},
{
  id: "cat_relatius",
  title: { fr: "Catalan : les propositions relatives (que, qui, què, on)",
           en: "Catalan: relative clauses" },
  level: "B1",
  note: { fr: "que · amb qui (personnes) · de què (choses) · on (lieu).",
          en: "que · amb qui (people) · de què (things) · on (place)." },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_relatius.json"
},
{
  id: "cat_passiva",
  title: { fr: "Catalan : la voix passive et le SE passif",
           en: "Catalan: passive voice and passive SE" },
  level: "B1",
  note: { fr: "va ser escrita per... · es venen pisos · es viu bé.",
          en: "va ser escrita per... · es venen pisos · es viu bé." },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_passiva.json"
},
{
  id: "cat_participis_irregulars",
  title: {
    fr: "Catalan : participes irréguliers au perfet",
    en: "Catalan: irregular participles in the perfet"
  },


// ===== grammar.ts — PARTIE 2 / 18  (lignes 112-223) =====
  level: "A2",
  note: {
    fr: "fet, dit, vist, obert, pres, après + le groupe en -gut.",
    en: "fet, dit, vist, obert, pres, après + the -gut group."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_participis_irregulars.json"
},
{
  id: "cat_gerundi",
  title: {
    fr: "Catalan : le gérondif et les actions en cours",
    en: "Catalan: the gerund and ongoing actions"
  },
  level: "A2-B1",
  note: {
    fr: "parlant, dormint, fent... estar/anar/continuar + gerundi.",
    en: "parlant, dormint, fent... estar/anar/continuar + gerund."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_gerundi.json"
},
{
  id: "cat_pronoms_cod",
  title: {
    fr: "Catalan : pronoms COD (el / la / els / les / ho / en)",
    en: "Catalan: direct object pronouns"
  },
  level: "A2",
  note: {
    fr: "El compro, la veig, els llegeixo, les compro, ho sé, en vull.",
    en: "El compro, la veig, els llegeixo, ho sé, en vull."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_pronoms_cod.json"
},
{
  id: "cat_pronoms_coi",
  title: {
    fr: "Catalan : pronoms COI (li / els / em / et / ens / us)",
    en: "Catalan: indirect object pronouns"
  },
  level: "A2",
  note: {
    fr: "li = à lui ET à elle. Le COI ne distingue pas le genre.",
    en: "li = to him AND to her. The COI has no gender."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_pronoms_coi.json"
},
{
  id: "cat_perfet_perifrastic",
  title: {
    fr: "Catalan : perfet vs perifràstic (avui he anat / ahir vaig anar)",
    en: "Catalan: perfet vs perifràstic"
  },
  level: "A2",
  note: {
    fr: "Quel passé choisir selon le moment : avui he anat / ahir vaig anar.",
    en: "Which past to use: avui he anat / ahir vaig anar."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_perfet_perifrastic.json"
},
{
  id: "cat_pronoms_combinats",
  title: {
    fr: "Catalan : combinaisons de pronoms febles (l'hi, els hi, me'l)",
    en: "Catalan: weak pronoun combinations"
  },
  level: "B1",
  note: {
    fr: "Deux pronoms ensemble : l'hi dono, me'l dónes, te la porto.",
    en: "Two pronouns together: l'hi dono, me'l dónes, te la porto."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_pronoms_combinats.json"
},
{
  id: "cat_futur_condicional",
  title: {
    fr: "Catalan : futur vs conditionnel (usage et hypothèses)",
    en: "Catalan: future vs conditional (uses and hypotheses)"
  },
  level: "A2-B1",
  note: {
    fr: "Quand choisir : demà aniré (futur) vs voldria un cafè (condicional).",
    en: "When to choose: demà aniré vs voldria un cafè."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_futur_condicional.json"
},
{
  id: "cat_pronominals_perfet",
  title: {
    fr: "Catalan : verbes pronominaux au perfet",
    en: "Catalan: pronominal verbs in the perfet"
  },
  level: "A2",
  note: {
    fr: "m'he llevat, s'ha adormit, ens hem descuidat : le pronom avant haver.",
    en: "m'he llevat, s'ha adormit: pronoun before haver."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/cat_pronominals_perfet.json"
},
{
  id: "catala_preterit_perfet",
  title: {
    fr: "Catalan – Le pretèrit perfet (he pintat)",
    en: "Catalan – The pretèrit perfet (he pintat)"
  },


// ===== grammar.ts — PARTIE 3 / 18  (lignes 224-333) =====
  level: "A2",
  note: {
    fr: "he/has/ha + participe : quand et comment.",
    en: "he/has/ha + participle: when and how."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/catala_preterit_perfet.json"
},
{
  id: "catala_casa_meva_llocs",
  title: {
    fr: "Catalan – 'a casa', 'casa meva' et lieux sans article",
    en: "Catalan – 'a casa', 'casa meva' and article-less places"
  },
  level: "A2",
  note: {
    fr: "Pourquoi on dit 'a casa' et pas 'la meva casa'.",
    en: "Why Catalan says 'a casa', not 'la meva casa'."
  },
  country: "catalonia",
  jsonPath: "/data/grammar_quizz/catala_casa_meva_llocs.json"
},
{
    id: "cat_imperatiu",
    title: { fr: "Catalan : l'impératif", en: "Catalan: the imperative" },
    level: "A1-A2",
    note: { fr: "Ordres et conseils : parla, menja, fes, vine, digues, ves.", en: "Orders and advice: parla, menja, fes, vine, digues, ves." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperatiu.json"
  },
  {
    id: "cat_present_perfet",
    title: { fr: "Catalan : le passé composé (present perfet)", en: "Catalan: present perfect" },
    level: "A1-A2",
    note: { fr: "haver + participe : he parlat, has fet, ha vist. Le passé du jour.", en: "haver + participle: he parlat, has fet, ha vist." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_perfet.json"
  },
  {
    id: "cat_preposicions",
    title: { fr: "Catalan : les prépositions", en: "Catalan: prepositions" },
    level: "A1-A2",
    note: { fr: "a, de, amb, per, cap a, sense, fins a : emplois et pièges.", en: "a, de, amb, per, cap a, sense, fins a." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_preposicions.json"
  },
  {
    id: "cat_adverbis_lloc",
    title: { fr: "Catalan : adverbes de lieu", en: "Catalan: place adverbs" },
    level: "A1-A2",
    note: { fr: "aquí, allà, a dalt, a baix, sota, sobre, a prop : situer dans l'espace.", en: "aquí, allà, a dalt, a baix, sota, sobre, a prop." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_adverbis_lloc.json"
  },
  {
    id: "cat_ser_estar_haverhi",
    title: { fr: "Catalan : ser, estar et haver-hi", en: "Catalan: ser, estar and haver-hi" },
    level: "A1-A2",
    note: { fr: "ser (identité + lieu), estar (état), hi ha (il y a). Diffère de l'espagnol.", en: "ser (identity + place), estar (state), hi ha (there is). Differs from Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_ser_estar_haverhi.json"
  },
  {
    id: "cat_numeros_hores",
    title: { fr: "Catalan : nombres et heure", en: "Catalan: numbers and time" },
    level: "A1-A2",
    note: { fr: "Écrire les nombres (dotze, setze, vint-i-u) et dire l'heure.", en: "Writing numbers and telling time." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_numeros_hores.json"
  },
  {
    id: "presente_regulares",
    title: { fr: "Présent – verbes réguliers (-ar, -er, -ir)", en: "Present tense – regular verbs (-ar, -er, -ir)" },
    level: "A1",
    note: { fr: "Conjugaison des verbes réguliers au présent.", en: "Conjugation of regular verbs in the present tense." },
    country: "all",
    jsonPath: "/data/grammar_quizz/presente_regulares.json"
  },
  {
    id: "presente_irregulares",
    title: { fr: "Présent – verbes irréguliers (tener, ser, ir, hacer, venir, decir...)", en: "Present tense – irregular verbs (tener, ser, ir, hacer, venir, decir...)" },
    level: "A1",
    note: { fr: "Conjugaison des principaux verbes irréguliers au présent.", en: "Conjugation of main irregular verbs in the present tense." },
    country: "all",
    jsonPath: "/data/grammar_quizz/presente_irregulares.json"
  },
  {
    id: "ser_estar",
    title: { fr: "SER vs ESTAR – Les différences complètes", en: "SER vs ESTAR – Complete differences" },
    level: "A1-A2",
    note: { fr: "Comprendre quand utiliser SER ou ESTAR.", en: "Understanding when to use SER or ESTAR." },
    country: "all",
    jsonPath: "/data/grammar_quizz/ser_estar.json"
  },
  {
    id: "hay_estar",
    title: { fr: "HAY vs ESTAR", en: "HAY vs ESTAR" },
    level: "A1-A2",
    note: { fr: "Différence entre HAY (il y a) et ESTAR (être situé).", en: "Difference between HAY (there is/are) and ESTAR (to be located)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/hay_estar.json"
  },
  {
    id: "gustar",
    title: { fr: "GUSTAR et verbes similaires", en: "GUSTAR and similar verbs" },
    level: "A1-A2",
    note: { fr: "Structure du verbe GUSTAR (plaire) et verbes similaires.", en: "Structure of the verb GUSTAR (to like) and similar verbs." },
    country: "all",
    jsonPath: "/data/grammar_quizz/gustar.json"
  },

// ===== grammar.ts — PARTIE 4 / 18  (lignes 334-445) =====
  {
    id: "articulos_definidos",
    title: { fr: "Articles définis (el, la, los, las)", en: "Definite articles (el, la, los, las)" },
    level: "A1",
    note: { fr: "Usage des articles définis en espagnol.", en: "Usage of definite articles in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/articulos_definidos.json"
  },
  {
    id: "articulos_indefinidos",
    title: { fr: "Articles indéfinis (un, una, unos, unas)", en: "Indefinite articles (un, una, unos, unas)" },
    level: "A1",
    note: { fr: "Usage des articles indéfinis en espagnol.", en: "Usage of indefinite articles in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/articulos_indefinidos.json"
  },
  {
    id: "genero_sustantivos",
    title: { fr: "Genre des noms (el / la)", en: "Gender of nouns (el / la)" },
    level: "A1",
    note: { fr: "Règles pour déterminer le genre des noms.", en: "Rules for determining the gender of nouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/genero_sustantivos.json"
  },
  {
    id: "plural",
    title: { fr: "Pluriel des noms", en: "Plural of nouns" },
    level: "A1",
    note: { fr: "Formation du pluriel en espagnol.", en: "Formation of the plural in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/plural.json"
  },
  {
    id: "acuerdo_adjetivos",
    title: { fr: "Accord des adjectifs", en: "Agreement of adjectives" },
    level: "A1",
    note: { fr: "Accord des adjectifs en genre et en nombre.", en: "Agreement of adjectives in gender and number." },
    country: "all",
    jsonPath: "/data/grammar_quizz/acuerdo_adjetivos.json"
  },
  {
    id: "demostrativos",
    title: { fr: "Les démonstratifs (este, ese, aquel)", en: "Demonstratives (este, ese, aquel)" },
    level: "A1",
    note: { fr: "Adjectifs et pronoms démonstratifs.", en: "Demonstrative adjectives and pronouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/demostrativos.json"
  },
  {
    id: "posesivos",
    title: { fr: "Les adjectifs et pronoms possessifs", en: "Possessive adjectives and pronouns" },
    level: "A1-A2",
    note: { fr: "Adjectifs possessifs (mi, tu, su) et pronoms possessifs.", en: "Possessive adjectives (mi, tu, su) and possessive pronouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/posesivos.json"
  },
  {
    id: "pronombres_posesivos",
    title: { fr: "Pronoms possessifs (mío, tuyo, suyo...)", en: "Possessive pronouns (mío, tuyo, suyo...)" },
    level: "A2",
    note: { fr: "Utilisation des pronoms possessifs détachés.", en: "Use of standalone possessive pronouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pronombres_posesivos.json"
  },
  {
    id: "pronombres",
    title: { fr: "Pronoms personnels sujets", en: "Subject personal pronouns" },
    level: "A1",
    note: { fr: "Pronoms personnels sujets (yo, tú, él...).", en: "Subject personal pronouns (yo, tú, él...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pronombres.json"
  },
  {
    id: "pronombres_complemento",
    title: { fr: "Pronoms compléments (COD et COI)", en: "Object pronouns (direct and indirect)" },
    level: "A2",
    note: { fr: "Pronoms compléments d'objet direct et indirect.", en: "Direct and indirect object pronouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pronombres_complemento.json"
  },
  {
    id: "pronombres_relativos",
    title: { fr: "Pronoms relatifs (que, quien, donde, cual)", en: "Relative pronouns (que, quien, donde, cual)" },
    level: "A2-B1",
    note: { fr: "Pronoms relatifs pour relier deux propositions.", en: "Relative pronouns to connect two clauses." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pronombres_relativos.json"
  },
  {
    id: "preposiciones_a_en_de",
    title: { fr: "Prépositions A, EN, DE", en: "Prepositions A, EN, DE" },
    level: "A1-A2",
    note: { fr: "Utilisation des prépositions principales.", en: "Use of main prepositions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preposiciones_a_en_de.json"
  },
  {
    id: "preposicion_de",
    title: { fr: "Préposition DE (possession, origine, matière, contenu)", en: "Preposition DE (possession, origin, material, content)" },
    level: "A1",
    note: { fr: "Les différents usages de la préposition DE.", en: "Different uses of the preposition DE." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preposicion_de.json"
  },
  {
    id: "preposiciones_lugar",
    title: { fr: "Les prépositions de lieu", en: "Prepositions of place" },
    level: "A1-A2",
    note: { fr: "Prépositions pour indiquer la position.", en: "Prepositions to indicate position." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preposiciones_lugar.json"
  },


// ===== grammar.ts — PARTIE 5 / 18  (lignes 446-557) =====
  {
    id: "por_vs_para",
    title: { fr: "POR vs PARA", en: "POR vs PARA" },
    level: "A2",
    note: { fr: "Différence entre POR et PARA.", en: "Difference between POR and PARA." },
    country: "all",
    jsonPath: "/data/grammar_quizz/por_vs_para.json"
  },
  {
    id: "muy_vs_mucho",
    title: { fr: "MUY vs MUCHO", en: "MUY vs MUCHO" },
    level: "A1-A2",
    note: { fr: "Différence entre MUY et MUCHO.", en: "Difference between MUY and MUCHO." },
    country: "all",
    jsonPath: "/data/grammar_quizz/muy_vs_mucho.json"
  },
  {
    id: "negacion",
    title: { fr: "La négation en espagnol", en: "Negation in Spanish" },
    level: "A1-A2",
    note: { fr: "Formation de la négation (no, nada, nadie, nunca...).", en: "Formation of negation (no, nada, nadie, nunca...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/negacion.json"
  },
  {
    id: "interrogativos",
    title: { fr: "Les mots interrogatifs", en: "Interrogative words" },
    level: "A1-A2",
    note: { fr: "Mots interrogatifs (qué, quién, dónde, cuándo...).", en: "Interrogative words (qué, quién, dónde, cuándo...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/interrogatives.json"
  },
  {
    id: "cual_vs_que",
    title: { fr: "CUÁL vs QUÉ (interrogatifs)", en: "CUÁL vs QUÉ (interrogatives)" },
    level: "A2",
    note: { fr: "Différence entre CUÁL et QUÉ dans les questions.", en: "Difference between CUÁL and QUÉ in questions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cual_vs_que.json"
  },
  {
    id: "comparativos",
    title: { fr: "Les comparatifs", en: "Comparatives" },
    level: "A2",
    note: { fr: "Comparatifs de supériorité, égalité et infériorité.", en: "Comparatives of superiority, equality, and inferiority." },
    country: "all",
    jsonPath: "/data/grammar_quizz/comparativos.json"
  },
  {
    id: "superlativos",
    title: { fr: "Les superlatifs", en: "Superlatives" },
    level: "A2",
    note: { fr: "Superlatifs relatifs et absolus.", en: "Relative and absolute superlatives." },
    country: "all",
    jsonPath: "/data/grammar_quizz/superlativos.json"
  },
  {
    id: "numeros",
    title: { fr: "Les nombres en espagnol (0–1000)", en: "Numbers in Spanish (0–1000)" },
    level: "A1",
    note: { fr: "Nombres cardinaux de 0 à 1000.", en: "Cardinal numbers from 0 to 1000." },
    country: "all",
    jsonPath: "/data/grammar_quizz/numeros.json"
  },
  {
    id: "numeros_ordinales",
    title: { fr: "Les nombres ordinaux (primero, segundo, tercero...)", en: "Ordinal numbers (primero, segundo, tercero...)" },
    level: "A1",
    note: { fr: "Nombres ordinaux et leur utilisation.", en: "Ordinal numbers and their use." },
    country: "all",
    jsonPath: "/data/grammar_quizz/numeros_ordinales.json"
  },
  {
    id: "la_hora",
    title: { fr: "L'heure en espagnol", en: "Telling time in Spanish" },
    level: "A1",
    note: { fr: "Comment dire l'heure en espagnol.", en: "How to tell time in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/la_hora.json"
  },
  {
    id: "weather",
    title: { fr: "Parler de la météo", en: "Talking about the weather" },
    level: "A1",
    note: { fr: "Expressions pour parler du temps qu'il fait.", en: "Expressions for talking about the weather." },
    country: "all",
    jsonPath: "/data/grammar_quizz/weather.json"
  },
  {
    id: "verbos_reflexivos",
    title: { fr: "Les verbes réflexifs", en: "Reflexive verbs" },
    level: "A1-A2",
    note: { fr: "Verbes pronominaux (levantarse, ducharse...).", en: "Reflexive verbs (levantarse, ducharse...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_reflexivos.json"
  },
  {
    id: "presente_progresivo",
    title: { fr: "Le présent progressif (estar + gérondif)", en: "Present progressive (estar + gerund)" },
    level: "A2",
    note: { fr: "Formation et utilisation du présent progressif.", en: "Formation and use of the present progressive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/presente_progresivo.json"
  },
  {
    id: "preterito_indefinido_regulares",
    title: { fr: "Passé simple – verbes réguliers (-ar, -er, -ir)", en: "Preterite – regular verbs (-ar, -er, -ir)" },
    level: "A2",
    note: { fr: "Conjugaison des verbes réguliers au passé simple.", en: "Conjugation of regular verbs in the preterite." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preterito_indefinido_regulares.json"
  },


// ===== grammar.ts — PARTIE 6 / 18  (lignes 558-669) =====
  {
    id: "preterito_indefinido_irregulares",
    title: { fr: "Passé simple – verbes irréguliers", en: "Preterite – irregular verbs" },
    level: "A2",
    note: { fr: "Conjugaison des verbes irréguliers au passé simple.", en: "Conjugation of irregular verbs in the preterite." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preterito_indefinido_irregulares.json"
  },
  {
    id: "preterito_irregulares_visual",
    title: { fr: "Passé simple – Verbes irréguliers (visuel bilingue)", en: "Preterite – Irregular verbs (bilingual visual)" },
    level: "A2",
    note: { fr: "Version visuelle détaillée des verbes irréguliers au passé simple.", en: "Detailed visual version of irregular verbs in the preterite." },
    country: "all",
    jsonPath: "/data/grammar_quizz/preterito_irregulares_bilingual.json"
  },
  {
    id: "imperfecto",
    title: { fr: "Imparfait – actions habituelles et descriptions", en: "Imperfect – habitual actions and descriptions" },
    level: "A2",
    note: { fr: "Conjugaison et utilisation de l'imparfait.", en: "Conjugation and use of the imperfect." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperfecto.json"
  },
  {
    id: "pasados_comparacion",
    title: { fr: "Passé composé vs Passé simple vs Imparfait", en: "Present perfect vs Preterite vs Imperfect" },
    level: "A2",
    note: { fr: "Différences entre les temps du passé.", en: "Differences between past tenses." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pasados_comparacion.json"
  },
  {
    id: "imperfecto_vs_indefinido",
    title: { fr: "Imparfait vs Passé simple — lequel choisir?", en: "Imperfect vs Preterite — which one to use?" },
    level: "A2",
    note: { fr: "Différence entre l'imparfait (hablaba) et le passé simple (hablé).", en: "Difference between the imperfect (hablaba) and the preterite (hablé)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperfecto_vs_indefinido.json"
  },
  {
    id: "futuro_simple_regulares",
    title: { fr: "Futur simple – verbes réguliers", en: "Simple future – regular verbs" },
    level: "A2",
    note: { fr: "Formation du futur simple pour les verbes réguliers.", en: "Formation of the simple future for regular verbs." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_simple_regulares.json"
  },
  {
    id: "futuro_simple_irregulares",
    title: { fr: "Futur simple – verbes irréguliers", en: "Simple future – irregular verbs" },
    level: "A2",
    note: { fr: "Radicaux irréguliers au futur simple.", en: "Irregular stems in the simple future." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_simple_irregulares.json"
  },
  {
    id: "cuesta_costar",
    title: { fr: "Le verbe COSTAR (cuesta) - Prix et difficulté", en: "The verb COSTAR (cuesta) - Price and difficulty" },
    level: "A2",
    note: { fr: "Les deux sens du verbe COSTAR (coûter / être difficile).", en: "The two meanings of the verb COSTAR (to cost / to be difficult)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cuesta_costar.json"
  },
  {
    id: "ser_vs_sentirse",
    title: { fr: "SER vs SENTIRSE - Les différences", en: "SER vs SENTIRSE - The differences" },
    level: "A2",
    note: { fr: "Différence entre SER (être) et SENTIRSE (se sentir).", en: "Difference between SER (to be) and SENTIRSE (to feel)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/ser_vs_sentirse.json"
  },
  {
    id: "adverbios_frecuencia",
    title: { fr: "Les adverbes de fréquence", en: "Adverbs of frequency" },
    level: "A1-A2",
    note: { fr: "Adverbes de fréquence (siempre, nunca, a veces...).", en: "Adverbs of frequency (siempre, nunca, a veces...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/adverbios_frecuencia.json"
  },
  {
    id: "direcciones",
    title: { fr: "Donner et comprendre des directions", en: "Giving and understanding directions" },
    level: "A1",
    note: { fr: "Vocabulaire et expressions pour donner des directions.", en: "Vocabulary and expressions for giving directions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/direcciones.json"
  },
  {
    id: "cotidiano_basics",
    title: { fr: "Phrases et vocabulaire du quotidien", en: "Everyday phrases and vocabulary" },
    level: "A1",
    note: { fr: "Expressions courantes pour la vie de tous les jours.", en: "Common expressions for everyday life." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cotidiano_basics.json"
  },
  {
    id: "participios_como_adjetivos",
    title: { fr: "Participes passés comme adjectifs (estar + participio)", en: "Past participles as adjectives (estar + participio)" },
    level: "A2",
    note: { fr: "Utilisation des participes passés avec ESTAR pour décrire un état.", en: "Using past participles with ESTAR to describe a state." },
    country: "all",
    jsonPath: "/data/grammar_quizz/participios_como_adjetivos.json"
  },
  {
    id: "desde_vs_desde_hace",
    title: { fr: "DESDE vs DESDE HACE – Exprimer la durée", en: "DESDE vs DESDE HACE – Expressing duration" },
    level: "A2",
    note: { fr: "Différence entre DESDE (point précis) et DESDE HACE (durée).", en: "Difference between DESDE (specific point) and DESDE HACE (duration)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/desde_vs_desde_hace.json"
  },

// ===== grammar.ts — PARTIE 7 / 18  (lignes 670-783) =====
  {
    id: "parecer_vs_parecerse_a",
    title: { fr: "PARECER vs PARECERSE A – Sembler et ressembler", en: "PARECER vs PARECERSE A – To seem and to resemble" },
    level: "A2",
    note: { fr: "Différence entre PARECER (sembler) et PARECERSE A (ressembler à).", en: "Difference between PARECER (to seem) and PARECERSE A (to look like)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/parecer_vs_parecerse_a.json"
  },
  {
    id: "llevar_usos",
    title: { fr: "Le verbe LLEVAR - Multiples usages", en: "The verb LLEVAR - Multiple uses" },
    level: "A2",
    note: { fr: "Les différents sens du verbe LLEVAR (porter, emmener, durée, gérer).", en: "Different meanings of the verb LLEVAR (to carry, to take, duration, to manage)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/llevar_usos.json"
  },
  {
    id: "caer_usos",
    title: { fr: "Le verbe CAER - Tomber et ses usages", en: "The verb CAER - To fall and its uses" },
    level: "A2",
    note: { fr: "Le verbe CAER (tomber, plaire/déplaire, se rendre compte).", en: "The verb CAER (to fall, to like/dislike, to realize)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/caer_usos.json"
  },
  {
    id: "chocar_usos",
    title: { fr: "Le verbe CHOCAR - Heurter et choquer", en: "The verb CHOCAR - To crash and to shock" },
    level: "A2",
    note: { fr: "Le verbe CHOCAR (heurter, choquer, toper/trinquer, conflit).", en: "The verb CHOCAR (to crash, to shock, to high-five/toast, conflict)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/chocar_usos.json"
  },
  {
    id: "seguir_gerundio",
    title: { fr: "Seguir + Gérondif – Continuer à faire quelque chose", en: "Seguir + Gerund – To keep doing something" },
    level: "A2",
    note: { fr: "Structure seguir + gérondif pour exprimer qu'une action continue.", en: "Seguir + gerund structure to express that an action continues." },
    country: "all",
    jsonPath: "/data/grammar_quizz/seguir_gerundio.json"
  },
  {
    id: "ya_todavia",
    title: { fr: "Ya, todavía, ya no, aún no, todavía no", en: "Ya, todavía, ya no, aún no, todavía no" },
    level: "A2",
    note: { fr: "Adverbes temporels pour exprimer le déjà, le encore, le ne plus et le pas encore.", en: "Temporal adverbs to express already, still, no longer, and not yet." },
    country: "all",
    jsonPath: "/data/grammar_quizz/ya_todavia.json"
  },

// ─── PÉRIPHRASES VERBALES ───────────────────────────────────────────────────
  {
    id: "perifrasas_introduccion",
    title: { fr: "Périphrases verbales – Introduction", en: "Verbal periphrases – Introduction" },
    level: "A2",
    note: { fr: "Vue d'ensemble des périphrases verbales espagnoles.", en: "Overview of Spanish verbal periphrases." },
    country: "all",
    jsonPath: "/data/grammar_quizz/perifrasas_introduccion.json"
  },
  {
    id: "llevar_gerundio",
    title: { fr: "Llevar + gérondif – Exprimer la durée en cours", en: "Llevar + gerund – Expressing ongoing duration" },
    level: "A2",
    note: { fr: "Llevar + gérondif pour dire depuis combien de temps on fait quelque chose.", en: "Llevar + gerund to say how long you have been doing something." },
    country: "all",
    jsonPath: "/data/grammar_quizz/llevar_gerundio.json"
  },
  {
    id: "acabar_de",
    title: { fr: "Acabar de + infinitif – Venir de faire", en: "Acabar de + infinitive – To have just done" },
    level: "A2",
    note: { fr: "Acabar de + infinitif pour exprimer un passé très récent.", en: "Acabar de + infinitive for a very recent past." },
    country: "all",
    jsonPath: "/data/grammar_quizz/acabar_de.json"
  },
  {
    id: "dejar_de",
    title: { fr: "Dejar de + infinitif – Arrêter de faire", en: "Dejar de + infinitive – To stop doing" },
    level: "A2",
    note: { fr: "Dejar de + infinitif pour exprimer l'arrêt d'une habitude ou action.", en: "Dejar de + infinitive to express stopping a habit or action." },
    country: "all",
    jsonPath: "/data/grammar_quizz/dejar_de.json"
  },
  {
    id: "empezar_a",
    title: { fr: "Empezar a / Comenzar a + infinitif – Commencer à", en: "Empezar a / Comenzar a + infinitive – To start doing" },
    level: "A2",
    note: { fr: "Empezar a + infinitif pour exprimer le début d'une action.", en: "Empezar a + infinitive to express the beginning of an action." },
    country: "all",
    jsonPath: "/data/grammar_quizz/empezar_a.json"
  },
  {
    id: "volver_a",
    title: { fr: "Volver a + infinitif – Refaire, recommencer", en: "Volver a + infinitive – To do again, to redo" },
    level: "A2",
    note: { fr: "Volver a + infinitif pour exprimer la répétition d'une action.", en: "Volver a + infinitive to express repetition of an action." },
    country: "all",
    jsonPath: "/data/grammar_quizz/volver_a.json"
  },
  {
    id: "terminar_de",
    title: { fr: "Terminar de + infinitif – Finir de faire", en: "Terminar de + infinitive – To finish doing" },
    level: "A2",
    note: { fr: "Terminar de + infinitif pour exprimer la fin d'une tâche.", en: "Terminar de + infinitive to express the completion of a task." },
    country: "all",
    jsonPath: "/data/grammar_quizz/terminar_de.json"
  },
  {
    id: "perifrasas_mixtas",
    title: { fr: "Périphrases verbales – Exercices mixtes", en: "Verbal periphrases – Mixed exercises" },
    level: "B1",
    note: { fr: "Exercices mélangeant toutes les périphrases verbales vues.", en: "Exercises mixing all verbal periphrases studied." },
    country: "all",
    jsonPath: "/data/grammar_quizz/perifrasas_mixtas.json"
  },


// ===== grammar.ts — PARTIE 8 / 18  (lignes 784-893) =====

  // ─── IMPÉRATIF ESPAGNOL ─────────────────────────────────────────────────────
  {
    id: "imperativo_afirmativo",
    title: { fr: "Impératif affirmatif (regular + irréguliers)", en: "Affirmative imperative (regular + irregular)" },
    level: "A2",
    note: { fr: "Formes de l'impératif affirmatif : habla, haz, ve, ven, di, ten, sé, pon, sal...", en: "Affirmative imperative forms: habla, haz, ve, ven, di, ten, sé, pon, sal..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperativo_afirmativo.json"
  },
  {
    id: "imperativo_negativo",
    title: { fr: "Impératif négatif (no + subjonctif)", en: "Negative imperative (no + subjunctive)" },
    level: "A2",
    note: { fr: "L'impératif négatif = no + subjonctif présent (no hables, no hagas, no vayas...).", en: "Negative imperative = no + present subjunctive (no hables, no hagas, no vayas...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperativo_negativo.json"
  },
  {
    id: "recordar_vs_acordarse",
    title: { fr: "RECORDAR vs ACORDARSE – Se souvenir", en: "RECORDAR vs ACORDARSE – To remember" },
    level: "A2",
    note: { fr: "Différence entre RECORDAR (transitif direct) et ACORDARSE (pronominal + de).", en: "Difference between RECORDAR (transitive) and ACORDARSE (reflexive + de)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/recordar_vs_acordarse.json"
  },
  {
    id: "acentuacion_reglas",
    title: { fr: "Les accents en espagnol – Agudas, Llanas, Esdrújulas", en: "Spanish accents – Agudas, Llanas, Esdrújulas" },
    level: "A2",
    note: { fr: "Règles d'accentuation : agudas (dernière syllabe), llanas (avant-dernière), esdrújulas (antépénultième).", en: "Accent rules: agudas (last syllable), llanas (second-to-last), esdrújulas (third-to-last)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/acentuacion_reglas.json"
  },

  // ─── B1 ────────────────────────────────────────────────────────────────────
  {
    id: "subjuntivo_presente",
    title: { fr: "Subjonctif présent – Formation et usages", en: "Present subjunctive – Formation and uses" },
    level: "B1",
    note: { fr: "Formation du subjonctif présent et principaux contextes d'utilisation.", en: "Formation of the present subjunctive and main contexts of use." },
    country: "all",
    jsonPath: "/data/grammar_quizz/subjuntivo_presente.json"
  },
  {
    id: "condicional",
    title: { fr: "Conditionnel – Formation et usages", en: "Conditional – Formation and uses" },
    level: "B1",
    note: { fr: "Formation du conditionnel et ses usages (conseil, hypothèse, politesse).", en: "Formation of the conditional and its uses (advice, hypothesis, politeness)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/condicional.json"
  },
  {
    id: "futuro_perfecto",
    title: { fr: "Futur antérieur", en: "Future perfect" },
    level: "B1",
    note: { fr: "Formation et usage du futur antérieur (habré + participio).", en: "Formation and use of the future perfect (habré + participio)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_perfecto.json"
  },
  {
    id: "pluscuamperfecto",
    title: { fr: "Plus-que-parfait (había + participio)", en: "Past perfect (había + participio)" },
    level: "B1",
    note: { fr: "Formation et usage du plus-que-parfait.", en: "Formation and use of the past perfect." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pluscuamperfecto.json"
  },
  {
    id: "oraciones_condicionales",
    title: { fr: "Phrases conditionnelles (si + indicatif/subjonctif)", en: "Conditional sentences (si + indicative/subjunctive)" },
    level: "B1",
    note: { fr: "Les trois types de phrases conditionnelles en espagnol.", en: "The three types of conditional sentences in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/oraciones_condicionales.json"
  },
  {
    id: "estilo_indirecto",
    title: { fr: "Le discours indirect", en: "Indirect speech" },
    level: "B1",
    note: { fr: "Rapporter les paroles de quelqu'un (dijo que, preguntó si...).", en: "Reporting someone's words (dijo que, preguntó si...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto.json"
  },
  {
    id: "voz_pasiva",
    title: { fr: "La voix passive (ser + participio)", en: "The passive voice (ser + participio)" },
    level: "B1",
    note: { fr: "Formation et usage de la voix passive en espagnol.", en: "Formation and use of the passive voice in Spanish." },
    country: "all",
    jsonPath: "/data/grammar_quizz/voz_pasiva.json"
  },
  {
    id: "se_pasivo_impersonal",
    title: { fr: "SE passif et impersonnel", en: "Passive and impersonal SE" },
    level: "B1",
    note: { fr: "Utilisation de SE pour exprimer le passif et l'impersonnel.", en: "Use of SE for passive and impersonal constructions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/se_pasivo_impersonal.json"
  },

  // ─── GRAMMAIRE CATALANE ────────────────────────────────────────────────────
  {
    id: "cat_articles",
    title: { fr: "Catalan — Articles (el, la, els, les, l')", en: "Catalan — Articles (el, la, els, les, l')" },
    level: "A1",
    note: { fr: "Articles définis et indéfinis du catalan.", en: "Catalan definite and indefinite articles." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_articles.json"
  },

// ===== grammar.ts — PARTIE 9 / 18  (lignes 894-1005) =====
  {
    id: "cat_ser_estar",
    title: { fr: "Catalan — SER vs ESTAR", en: "Catalan — SER vs ESTAR" },
    level: "A1",
    note: { fr: "Deux façons de dire être en catalan.", en: "Two ways to say to be in Catalan." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_ser_estar.json"
  },
  {
    id: "cat_tenir",
    title: { fr: "Catalan — TENIR (avoir) et expressions", en: "Catalan — TENIR (to have) and expressions" },
    level: "A1",
    note: { fr: "Avoir faim, soif, froid, peur... avec TENIR.", en: "To be hungry, thirsty, cold, afraid... with TENIR." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_tenir.json"
  },
  {
    id: "cat_adjectius",
    title: { fr: "Catalan — Accord des adjectifs", en: "Catalan — Adjective agreement" },
    level: "A1",
    note: { fr: "Accord en genre et en nombre des adjectifs catalans.", en: "Catalan adjective agreement in gender and number." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_adjectius.json"
  },
  {
    id: "cat_negacio",
    title: { fr: "Catalan — La négation (no, mai, res, ningú...)", en: "Catalan — Negation (no, mai, res, ningú...)" },
    level: "A1",
    note: { fr: "Négation simple et renforcée en catalan.", en: "Simple and reinforced negation in Catalan." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_negacio.json"
  },
  {
    id: "cat_interrogatius",
    title: { fr: "Catalan — Mots interrogatifs (qui, què, on, quan...)", en: "Catalan — Question words (qui, què, on, quan...)" },
    level: "A1",
    note: { fr: "Les mots interrogatifs essentiels du catalan.", en: "Essential Catalan question words." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_interrogatius.json"
  },
  {
    id: "cat_preposicions",
    title: { fr: "Catalan — Prépositions (a, de, amb, per, en...)", en: "Catalan — Prepositions (a, de, amb, per, en...)" },
    level: "A2",
    note: { fr: "Les prépositions essentielles du catalan.", en: "Essential Catalan prepositions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_preposicions.json"
  },
  {
    id: "cat_pronoms",
    title: { fr: "Catalan — Pronoms compléments (em, et, el, la, hi, en...)", en: "Catalan — Object pronouns (em, et, el, la, hi, en...)" },
    level: "A2",
    note: { fr: "Les pronoms faibles du catalan.", en: "Catalan weak/clitic pronouns." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronoms.json"
  },
  {
    id: "cat_recordar_vs_recordarse",
    title: { fr: "Catalan — RECORDAR vs RECORDAR-SE – Se souvenir", en: "Catalan — RECORDAR vs RECORDAR-SE – To remember" },
    level: "A1-A2",
    note: { fr: "Différence entre RECORDAR (transitif) et RECORDAR-SE DE (pronominal) en catalan.", en: "Difference between RECORDAR (transitive) and RECORDAR-SE DE (reflexive) in Catalan." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_recordar_vs_recordarse.json"
  },
  {
    id: "cat_imperatiu_afirmatiu",
    title: { fr: "Catalan — Impératif affirmatif (regular + irréguliers)", en: "Catalan — Affirmative imperative (regular + irregular)" },
    level: "A2",
    note: { fr: "Formes de l'impératif affirmatif en catalan : parla, fes, vés, vine, digues...", en: "Catalan affirmative imperative forms: parla, fes, vés, vine, digues..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperatiu_afirmatiu.json"
  },
  {
    id: "cat_imperatiu_negatiu",
    title: { fr: "Catalan — Impératif négatif (no + subjonctif)", en: "Catalan — Negative imperative (no + subjunctive)" },
    level: "A2",
    note: { fr: "L'impératif négatif en catalan = no + subjonctif présent (no parlis, no facis, no vagis...).", en: "Catalan negative imperative = no + present subjunctive (no parlis, no facis, no vagis...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperatiu_negatiu.json"
  },
{
    id: "imperfecto_positivo_negativo",
    title: { fr: "Imparfait – Affirmatif vs Négatif", en: "Imperfect – Affirmative vs Negative" },
    level: "A2",
    note: { fr: "Conjugaison de l'imparfait en version affirmative et négative.", en: "Imperfect conjugation in affirmative and negative form." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperfecto_positivo_negativo.json"
  },
  {
    id: "lo_usos",
    title: { fr: "LO – Lo mismo, lo que, lo de, lo + adjectif", en: "LO – Lo mismo, lo que, lo de, lo + adjective" },
    level: "A2",
    note: { fr: "Les différentes constructions avec l'article neutre LO.", en: "The different constructions with the neutral article LO." },
    country: "all",
    jsonPath: "/data/grammar_quizz/lo_usos.json"
  },
{
    id: "estilo_indirecto_que_si",
    title: { fr: "Discours indirect – QUE vs SI", en: "Indirect speech – QUE vs SI" },
    level: "B1",
    note: { fr: "Rapporter des affirmations (que) et des questions oui/non (si) au discours indirect.", en: "Reporting statements (que) and yes/no questions (si) in indirect speech." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto_que_si.json"
  },
  {
    id: "interrogativos_tilde",
    title: { fr: "Accent diacritique – cuando/qué/cómo/dónde", en: "Diacritical accent – cuando/qué/cómo/dónde" },
    level: "A2",
    note: { fr: "Interrogatifs avec accent (¿cuándo?, ¿qué?) vs relatifs/conjonctions sans accent (cuando, que).", en: "Interrogatives with accent vs relatives/conjunctions without accent." },
    country: "all",
    jsonPath: "/data/grammar_quizz/interrogativos_tilde.json"
  },


// ===== grammar.ts — PARTIE 10 / 18  (lignes 1006-1118) =====
  {
    id: "futuro_si_condicional",
    title: { fr: "Futur – Si + présent + futur simple", en: "Future – Si + present + simple future" },
    level: "B1",
    note: { fr: "Condition réelle au futur : si + présent de l'indicatif + futur simple.", en: "Real future condition: si + present indicative + simple future." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_si_condicional.json"
  },
  {
    id: "conectores_narrativos",
    title: { fr: "Connecteurs narratifs et d'opposition", en: "Narrative and opposition connectors" },
    level: "B1",
    note: { fr: "Alors, de repente, al final, aunque, sin embargo, por eso, así que...", en: "entonces, de repente, al final, aunque, sin embargo, por eso, así que..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/conectores_narrativos.json"
  },
  {
    id: "verbos_comunicacion",
    title: { fr: "Verbes de communication + prépositions", en: "Communication verbs + prepositions" },
    level: "B1",
    note: { fr: "Despedirse de, felicitar por, invitar a, pedir que, dar las gracias por...", en: "Despedirse de, felicitar por, invitar a, pedir que, dar las gracias por..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_comunicacion.json"
  },
{
    id: "estilo_indirecto_que_si",
    title: { fr: "Discours indirect – QUE vs SI", en: "Indirect speech – QUE vs SI" },
    level: "B1",
    note: { fr: "Rapporter des affirmations (que) et des questions oui/non (si) au discours indirect.", en: "Reporting statements (que) and yes/no questions (si) in indirect speech." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto_que_si.json"
  },
  {
    id: "interrogativos_tilde",
    title: { fr: "Accent diacritique – cuando/qué/cómo/dónde", en: "Diacritical accent – cuando/qué/cómo/dónde" },
    level: "A2",
    note: { fr: "Interrogatifs avec accent (¿cuándo?, ¿qué?) vs relatifs/conjonctions sans accent (cuando, que).", en: "Interrogatives with accent vs relatives/conjunctions without accent." },
    country: "all",
    jsonPath: "/data/grammar_quizz/interrogativos_tilde.json"
  },
  {
    id: "futuro_si_condicional",
    title: { fr: "Futur – Si + présent + futur simple", en: "Future – Si + present + simple future" },
    level: "B1",
    note: { fr: "Condition réelle au futur : si + présent de l'indicatif + futur simple.", en: "Real future condition: si + present indicative + simple future." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_si_condicional.json"
  },
  {
    id: "conectores_narrativos",
    title: { fr: "Connecteurs narratifs et d'opposition", en: "Narrative and opposition connectors" },
    level: "B1",
    note: { fr: "Alors, de repente, al final, aunque, sin embargo, por eso, así que...", en: "entonces, de repente, al final, aunque, sin embargo, por eso, así que..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/conectores_narrativos.json"
  },
  {
    id: "verbos_comunicacion",
    title: { fr: "Verbes de communication + prépositions", en: "Communication verbs + prepositions" },
    level: "B1",
    note: { fr: "Despedirse de, felicitar por, invitar a, pedir que, dar las gracias por...", en: "Despedirse de, felicitar por, invitar a, pedir que, dar las gracias por..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_comunicacion.json"
  },
  {
    id: "imperfecto_positivo_negativo",
    title: { fr: "Imparfait – Affirmatif vs Négatif", en: "Imperfect – Affirmative vs Negative" },
    level: "A2",
    note: { fr: "Conjugaison de l'imparfait en version affirmative et négative.", en: "Imperfect conjugation in affirmative and negative form." },
    country: "all",
    jsonPath: "/data/grammar_quizz/imperfecto_positivo_negativo.json"
  },
  {
    id: "lo_usos",
    title: { fr: "LO – Lo mismo, lo que, lo de, lo + adjectif", en: "LO – Lo mismo, lo que, lo de, lo + adjective" },
    level: "A2",
    note: { fr: "Les différentes constructions avec l'article neutre LO.", en: "The different constructions with the neutral article LO." },
    country: "all",
    jsonPath: "/data/grammar_quizz/lo_usos.json"
  },
  // ─── NOUVEAUX B1 ────────────────────────────────────────────────────────────
  {
    id: "subjuntivo_deseos_sentimientos",
    title: { fr: "Subjonctif – Désirs et sentiments (querer que, esperar que...)", en: "Subjunctive – Wishes and feelings (querer que, esperar que...)" },
    level: "B1",
    note: { fr: "Subjonctif après les verbes de désir, souhait et sentiment (querer que, alegrarse de que...).", en: "Subjunctive after verbs of desire, wish, and feeling (querer que, alegrarse de que...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/subjuntivo_deseos_sentimientos.json"
  },
  {
    id: "subjuntivo_valoracion",
    title: { fr: "Subjonctif – Valorisation (es importante que, es necesario que...)", en: "Subjunctive – Value judgements (es importante que, es necesario que...)" },
    level: "B1",
    note: { fr: "Subjonctif après les expressions impersonnelles de valorisation et d'obligation.", en: "Subjunctive after impersonal expressions of value and obligation." },
    country: "all",
    jsonPath: "/data/grammar_quizz/subjuntivo_valoracion.json"
  },
  {
    id: "condicional_hipotesis",
    title: { fr: "Conditionnel – Hypothèses irréelles (si + imparfait subj. + conditionnel)", en: "Conditional – Unreal hypotheses (si + imperfect subj. + conditional)" },
    level: "B1",
    note: { fr: "Hypothèse irréelle : si + imparfait du subjonctif + conditionnel simple.", en: "Unreal hypothesis: si + imperfect subjunctive + conditional." },
    country: "all",
    jsonPath: "/data/grammar_quizz/condicional_hipotesis.json"
  },
  {
    id: "pluscuamperfecto_uso",
    title: { fr: "Plus-que-parfait – Antériorité dans le passé", en: "Past perfect – Anteriority in the past" },
    level: "B1",
    note: { fr: "Había + participio pour exprimer une action antérieure à une autre dans le passé.", en: "Había + participle to express an action prior to another past action." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pluscuamperfecto_uso.json"
  },



// ===== grammar.ts — PARTIE 11 / 18  (lignes 1119-1225) =====
  {
    id: "marcadores_discurso",
    title: { fr: "Marqueurs du discours – por un lado, en resumen, es decir...", en: "Discourse markers – por un lado, en resumen, es decir..." },
    level: "B1",
    note: { fr: "Structurer, reformuler et conclure un discours : además, sin embargo, es decir, en resumen...", en: "Structure, reformulate and conclude a discourse: además, sin embargo, es decir, en resumen..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/marcadores_discurso.json"
  },
  {
    id: "oraciones_relativas_subjuntivo",
    title: { fr: "Relatives – Indicatif vs Subjonctif (busco a alguien que...)", en: "Relative clauses – Indicative vs Subjunctive (busco a alguien que...)" },
    level: "B1",
    note: { fr: "Indicatif pour un antécédent connu, subjonctif pour un antécédent inconnu ou hypothétique.", en: "Indicative for known referent, subjunctive for unknown or hypothetical referent." },
    country: "all",
    jsonPath: "/data/grammar_quizz/oraciones_relativas_subjuntivo.json"
  },
  {
    id: "se_impersonal_pasivo",
    title: { fr: "SE impersonnel et passif (se habla, se dice, se venden...)", en: "Impersonal and passive SE (se habla, se dice, se venden...)" },
    level: "B1",
    note: { fr: "SE impersonnel (on parle) et SE passif (se venden pisos) – accord du verbe avec le sujet.", en: "Impersonal SE (one speaks) and passive SE (pisos se venden) – verb agrees with subject." },
    country: "all",
    jsonPath: "/data/grammar_quizz/se_impersonal_pasivo.json"
  },
  {
    id: "gerundio_usos",
    title: { fr: "Le gérondif – Usages et périphrases (estar, llevar, seguir, ir...)", en: "The gerund – Uses and periphrases (estar, llevar, seguir, ir...)" },
    level: "B1",
    note: { fr: "Estar/llevar/seguir/ir + gérondif, et gérondif de manière ou simultanéité.", en: "Estar/llevar/seguir/ir + gerund, and gerund of manner or simultaneity." },
    country: "all",
    jsonPath: "/data/grammar_quizz/gerundio_usos.json"
  },
  // ─── CATALAN A1 (nouveaux) ───────────────────────────────────────────────────
  {
    id: "cat_present_regulars",
    title: { fr: "Catalan — Présent – verbes réguliers (-ar, -er, -ir/-re)", en: "Catalan — Present tense – regular verbs (-ar, -er, -ir/-re)" },
    level: "A1",
    note: { fr: "Conjugaison des verbes réguliers au présent en catalan : parlar, córrer, obrir.", en: "Conjugation of regular verbs in the Catalan present: parlar, córrer, obrir." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_regulars.json"
  },
  {
    id: "cat_present_irregulars",
    title: { fr: "Catalan — Présent – verbes irréguliers (ser, anar, fer, tenir, venir...)", en: "Catalan — Present tense – irregular verbs (ser, anar, fer, tenir, venir...)" },
    level: "A1",
    note: { fr: "Les principaux verbes irréguliers au présent : ser, estar, anar, fer, tenir, venir, dir, poder, voler, saber.", en: "Key irregular verbs in the Catalan present: ser, estar, anar, fer, tenir, venir, dir, poder, voler, saber." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_irregulars.json"
  },
  {
    id: "cat_plural_genere",
    title: { fr: "Catalan — Genre et pluriel des noms", en: "Catalan — Gender and plural of nouns" },
    level: "A1",
    note: { fr: "Genre (masculin/féminin) et formation du pluriel en catalan (-s, -es, -os).", en: "Gender and plural formation in Catalan (-s, -es, -os)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_plural_genere.json"
  },
  {
    id: "cat_demostratius_possessius",
    title: { fr: "Catalan — Démonstratifs et possessifs", en: "Catalan — Demonstratives and possessives" },
    level: "A1",
    note: { fr: "Démonstratifs (aquest, aquell) et possessifs (el meu, la teva, el seu...) en catalan.", en: "Catalan demonstratives (aquest, aquell) and possessives (el meu, la teva, el seu...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_demostratius_possessius.json"
  },

  // ─── CATALAN A2 (nouveaux) ───────────────────────────────────────────────────
  {
    id: "cat_passat_perifrasic",
    title: { fr: "Catalan — Passé périphrastique (vaig + infinitif)", en: "Catalan — Periphrastic past (vaig + infinitive)" },
    level: "A2",
    note: { fr: "Le temps du passé principal en catalan : vaig/vas/va/vam/vau/van + infinitif.", en: "The main past tense in Catalan: vaig/vas/va/vam/vau/van + infinitive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_passat_perifrasic.json"
  },
  {
    id: "cat_imperfet",
    title: { fr: "Catalan — Imparfait (parlava, menjava...)", en: "Catalan — Imperfect tense (parlava, menjava...)" },
    level: "A2",
    note: { fr: "L'imparfait catalan pour les habitudes passées et descriptions.", en: "Catalan imperfect for past habits and descriptions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperfet.json"
  },
  {
    id: "cat_futur",
    title: { fr: "Catalan — Futur simple (parlaré, menjaré...)", en: "Catalan — Simple future (parlaré, menjaré...)" },
    level: "A2",
    note: { fr: "Le futur simple en catalan : infinitif + terminaisons -é, -às, -à, -em, -eu, -an.", en: "Catalan simple future: infinitive + endings -é, -às, -à, -em, -eu, -an." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_futur.json"
  },
  {
    id: "cat_comparatius",
    title: { fr: "Catalan — Comparatifs et superlatifs", en: "Catalan — Comparatives and superlatives" },
    level: "A2",
    note: { fr: "més...que, menys...que, tan...com, millor, pitjor, superlatif en -íssim.", en: "més...que, menys...que, tan...com, millor, pitjor, superlative in -íssim." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_comparatius.json"
  },
  {
    id: "cat_verbs_reflexius",
    title: { fr: "Catalan — Verbes réflexifs (aixecar-se, dutxar-se...)", en: "Catalan — Reflexive verbs (aixecar-se, dutxar-se...)" },
    level: "A2",
    note: { fr: "Verbes réflexifs et pronoms : em, et, es, ens, us, es.", en: "Reflexive verbs and pronouns: em, et, es, ens, us, es." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_verbs_reflexius.json"
  },

// ===== grammar.ts — PARTIE 12 / 18  (lignes 1226-1334) =====

  // ─── CATALAN B1 (nouveaux) ───────────────────────────────────────────────────
  {
    id: "cat_subjuntiu_present",
    title: { fr: "Catalan — Subjonctif présent (parli, mengi, obri...)", en: "Catalan — Present subjunctive (parli, mengi, obri...)" },
    level: "B1",
    note: { fr: "Formation et usages du subjonctif présent catalan : désirs, valorisation, impératif négatif.", en: "Formation and uses of the Catalan present subjunctive: desires, value judgements, negative imperative." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_subjuntiu_present.json"
  },
  {
    id: "cat_condicional",
    title: { fr: "Catalan — Conditionnel (parlaria, menjaria...)", en: "Catalan — Conditional (parlaria, menjaria...)" },
    level: "B1",
    note: { fr: "Conditionnel catalan pour les hypothèses, la politesse et les conseils.", en: "Catalan conditional for hypotheses, politeness, and advice." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_condicional.json"
  },
  {
    id: "cat_connectors_discurs",
    title: { fr: "Catalan — Connecteurs du discours (però, tot i que, per tant...)", en: "Catalan — Discourse connectors (però, tot i que, per tant...)" },
    level: "B1",
    note: { fr: "Connecteurs catalans pour structurer le discours : opposition, cause, conséquence, résumé.", en: "Catalan connectors for discourse structure: opposition, cause, consequence, summary." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_connectors_discurs.json"
  },
  {
    id: "cat_perifrasies_verbals",
    title: { fr: "Catalan — Périphrases verbales (estar + gerundi, acabar de, anar a...)", en: "Catalan — Verbal periphrases (estar + gerund, acabar de, anar a...)" },
    level: "B1",
    note: { fr: "Les périphrases verbales catalanes : estar+gerundi, anar a, acabar de, deixar de, haver de...", en: "Catalan verbal periphrases: estar+gerund, anar a, acabar de, deixar de, haver de..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_perifrasies_verbals.json"
  },
// ─── CATALAN A1 ───────────────────────────────────────────────────────────
  {
    id: "cat_present_regulars",
    title: { fr: "Catalan — Présent – verbes réguliers (-ar, -er, -ir/-re)", en: "Catalan — Present tense – regular verbs (-ar, -er, -ir/-re)" },
    level: "A1",
    note: { fr: "Conjugaison des verbes réguliers au présent en catalan : parlar, córrer, obrir.", en: "Conjugation of regular verbs in the Catalan present: parlar, córrer, obrir." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_regulars.json"
  },
  {
    id: "cat_present_irregulars",
    title: { fr: "Catalan — Présent – verbes irréguliers (ser, anar, fer, tenir, venir...)", en: "Catalan — Present tense – irregular verbs (ser, anar, fer, tenir, venir...)" },
    level: "A1",
    note: { fr: "Les principaux verbes irréguliers au présent en catalan.", en: "Key irregular verbs in the Catalan present." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_irregulars.json"
  },
  {
    id: "cat_plural_genere",
    title: { fr: "Catalan — Genre et pluriel des noms", en: "Catalan — Gender and plural of nouns" },
    level: "A1",
    note: { fr: "Genre (masculin/féminin) et formation du pluriel en catalan (-s, -es, -os).", en: "Gender and plural formation in Catalan (-s, -es, -os)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_plural_genere.json"
  },
  {
    id: "cat_demostratius_possessius",
    title: { fr: "Catalan — Démonstratifs et possessifs", en: "Catalan — Demonstratives and possessives" },
    level: "A1",
    note: { fr: "Démonstratifs (aquest, aquell) et possessifs (el meu, la teva...) en catalan.", en: "Catalan demonstratives (aquest, aquell) and possessives (el meu, la teva...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_demostratius_possessius.json"
  },

  // ─── CATALAN A2 ───────────────────────────────────────────────────────────
  {
    id: "cat_passat_perifrasic",
    title: { fr: "Catalan — Passé périphrastique (vaig + infinitif)", en: "Catalan — Periphrastic past (vaig + infinitive)" },
    level: "A2",
    note: { fr: "Le temps du passé principal en catalan : vaig/vas/va/vam/vau/van + infinitif.", en: "The main past tense in Catalan: vaig/vas/va/vam/vau/van + infinitive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_passat_perifrasic.json"
  },
  {
    id: "cat_imperfet",
    title: { fr: "Catalan — Imparfait (parlava, menjava...)", en: "Catalan — Imperfect tense (parlava, menjava...)" },
    level: "A2",
    note: { fr: "L'imparfait catalan pour les habitudes passées et descriptions.", en: "Catalan imperfect for past habits and descriptions." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperfet.json"
  },
  {
    id: "cat_futur",
    title: { fr: "Catalan — Futur simple (parlaré, menjaré...)", en: "Catalan — Simple future (parlaré, menjaré...)" },
    level: "A2",
    note: { fr: "Le futur simple en catalan : infinitif + terminaisons -é, -às, -à, -em, -eu, -an.", en: "Catalan simple future: infinitive + endings -é, -às, -à, -em, -eu, -an." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_futur.json"
  },
  {
    id: "cat_comparatius",
    title: { fr: "Catalan — Comparatifs et superlatifs", en: "Catalan — Comparatives and superlatives" },
    level: "A2",
    note: { fr: "més...que, menys...que, tan...com, millor, pitjor, superlatif en -íssim.", en: "més...que, menys...que, tan...com, millor, pitjor, superlative in -íssim." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_comparatius.json"
  },
  {
    id: "cat_verbs_reflexius",
    title: { fr: "Catalan — Verbes réflexifs (aixecar-se, dutxar-se...)", en: "Catalan — Reflexive verbs (aixecar-se, dutxar-se...)" },
    level: "A2",
    note: { fr: "Verbes réflexifs et pronoms : em, et, es, ens, us, es.", en: "Reflexive verbs and pronouns: em, et, es, ens, us, es." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_verbs_reflexius.json"
  },


// ===== grammar.ts — PARTIE 13 / 18  (lignes 1335-1447) =====

  // ─── CATALAN B1 ───────────────────────────────────────────────────────────
  {
    id: "cat_subjuntiu_present",
    title: { fr: "Catalan — Subjonctif présent (parli, mengi, obri...)", en: "Catalan — Present subjunctive (parli, mengi, obri...)" },
    level: "B1",
    note: { fr: "Formation et usages du subjonctif présent catalan.", en: "Formation and uses of the Catalan present subjunctive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_subjuntiu_present.json"
  },
  {
    id: "cat_condicional",
    title: { fr: "Catalan — Conditionnel (parlaria, menjaria...)", en: "Catalan — Conditional (parlaria, menjaria...)" },
    level: "B1",
    note: { fr: "Conditionnel catalan pour les hypothèses, la politesse et les conseils.", en: "Catalan conditional for hypotheses, politeness, and advice." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_condicional.json"
  },
  {
    id: "cat_connectors_discurs",
    title: { fr: "Catalan — Connecteurs du discours (però, tot i que, per tant...)", en: "Catalan — Discourse connectors (però, tot i que, per tant...)" },
    level: "B1",
    note: { fr: "Connecteurs catalans pour structurer le discours : opposition, cause, conséquence.", en: "Catalan connectors for discourse structure: opposition, cause, consequence." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_connectors_discurs.json"
  },
  {
    id: "cat_perifrasies_verbals",
    title: { fr: "Catalan — Périphrases verbales (estar + gerundi, acabar de, anar a...)", en: "Catalan — Verbal periphrases (estar + gerund, acabar de, anar a...)" },
    level: "B1",
    note: { fr: "Les périphrases verbales catalanes : estar+gerundi, anar a, acabar de, deixar de, haver de...", en: "Catalan verbal periphrases: estar+gerund, anar a, acabar de, deixar de, haver de..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_perifrasies_verbals.json"
  },
{
    id: "subjuntivo_imperfecto",
    title: { fr: "Subjonctif imparfait – Formation et usages (hablara, comiera...)", en: "Imperfect subjunctive – Formation and uses (hablara, comiera...)" },
    level: "B1",
    note: { fr: "Formation (3e pl. indéfini - ron + ra) et usages : si + subj. imp., discours indirect passé, désirs.", en: "Formation and uses: si + imperfect subj., indirect speech, past wishes." },
    country: "all",
    jsonPath: "/data/grammar_quizz/subjuntivo_imperfecto.json"
  },
  {
    id: "subjuntivo_perfecto",
    title: { fr: "Subjonctif passé – Haya + participio", en: "Perfect subjunctive – Haya + participle" },
    level: "B1",
    note: { fr: "Subjonctif passé : haya + participio pour une action passée dans un contexte subjonctif.", en: "Perfect subjunctive: haya + participle for past actions in subjunctive contexts." },
    country: "all",
    jsonPath: "/data/grammar_quizz/subjuntivo_perfecto.json"
  },{
    id: "futuro_simple_completo",
    title: { fr: "Futur simple – Réguliers + Irréguliers (complet)", en: "Simple future – Regular + Irregular (complete)" },
    level: "A2",
    note: { fr: "Futur simple réguliers + tous les irréguliers : haré, diré, pondré, tendré, vendré, saldré...", en: "Simple future regular + all irregulars: haré, diré, pondré, tendré, vendré, saldré..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_simple_completo.json"
  },
{
    id: "superlativos_exclamativas",
    title: { fr: "Superlatifs en -ísimo et phrases exclamatives (¡qué...! ¡tan...!)", en: "Superlatives in -ísimo and exclamatory sentences" },
    level: "B1",
    note: { fr: "Superlatifs absolus (-ísimo/a) + exclamatives ¡Qué bonito! / ¡Qué piso más caro!", en: "Absolute superlatives (-ísimo/a) + exclamatives ¡Qué bonito! / ¡Qué piso más caro!" },
    country: "all",
    jsonPath: "/data/grammar_quizz/superlativos_exclamativas.json"
  },
  {
    id: "verbos_emociones_subj",
    title: { fr: "Émotions + que + subjonctif (me fascina, me encanta, odio, no aguanto...)", en: "Emotions + que + subjunctive (me fascina, me encanta, odio, no aguanto...)" },
    level: "B1",
    note: { fr: "me fascina/encanta/odio/no aguanto + sustantivo/infinitivo ou + que + subjonctif.", en: "me fascina/encanta/odio/no aguanto + noun/infinitive or + que + subjunctive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_emociones_subj.json"
  },
  {
    id: "verbos_cambio",
    title: { fr: "Verbes de changement (hacerse, ponerse, quedarse, volverse, sentirse...)", en: "Verbs of change (hacerse, ponerse, quedarse, volverse, sentirse...)" },
    level: "B1",
    note: { fr: "ponerse (état temporaire), quedarse (résultat inattendu), hacerse (progressif), volverse (caractère), sentirse, convertirse en.", en: "ponerse, quedarse, hacerse, volverse, sentirse, convertirse en — each with distinct nuance." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_cambio.json"
  },
  {
    id: "futuro_compuesto",
    title: { fr: "Futur antérieur – Habré + participio", en: "Future perfect – Habré + participle" },
    level: "B1",
    note: { fr: "Habré + participio : action accomplie avant un moment futur, ou hypothèse sur le passé récent.", en: "Habré + participle: action completed before a future moment, or hypothesis about recent past." },
    country: "all",
    jsonPath: "/data/grammar_quizz/futuro_compuesto.json"
  },
  {
    id: "es_injusto_valoracion",
    title: { fr: "Valorisation – Es injusto/una vergüenza/está bien/mal + inf/que + subjonctif", en: "Value judgements – Es injusto/una vergüenza/está bien/mal + inf/que + subjunctive" },
    level: "B1",
    note: { fr: "es injusto/una vergüenza/inaceptable/está bien/mal/me parece + infinitif ou + que + subjonctif.", en: "es injusto/una vergüenza/está bien/mal/me parece + infinitive or + que + subjunctive." },
    country: "all",
    jsonPath: "/data/grammar_quizz/es_injusto_valoracion.json"
  },
  {
    id: "aunque_y_eso_que",
    title: { fr: "Aunque, y eso que, aun así – Concession et contraste", en: "Aunque, y eso que, aun así – Concession and contrast" },
    level: "B1",
    note: { fr: "aunque + indicatif (réel) vs subjonctif (hypothétique), y eso que, aun así, a pesar de (que), sin embargo.", en: "aunque + indicative (real) vs subjunctive (hypothetical), y eso que, aun así, a pesar de (que)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/aunque_y_eso_que.json"
  },
{
    id: "cat_presentacio_practica",
    title: { fr: "Catalan — Pratiquer sa présentation personnelle", en: "Catalan — Practising your personal introduction" },
    level: "A1",
    note: { fr: "Em dic, Sóc de, Tinc anys, Visc a... des de fa, Treballo en, M'agrada, La meva llengua materna és...", en: "Em dic, Sóc de, Tinc anys, Visc a... des de fa, Treballo en, M'agrada, La meva llengua materna és..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_presentacio_practica.json"
  },

// ===== grammar.ts — PARTIE 14 / 18  (lignes 1448-1561) =====
{
    id: "cat_portar_dur_tenir",
    title: { fr: "Catalan — Portar, dur, tenir, aguantar – Porter, tenir, apporter...", en: "Catalan — Portar, dur, tenir, aguantar – To carry, hold, bring..." },
    level: "A1-A2",
    note: { fr: "portar/dur (porter/apporter), tenir (avoir/tenir dans la main), aguantar (tenir/supporter), agafar (prendre), sostenir (soutenir).", en: "portar/dur (carry/bring), tenir (have/hold), aguantar (hold/bear), agafar (grab), sostenir (support)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_portar_dur_tenir.json"
  },
{
    id: "cat_pronoms_cod_coi",
    title: { fr: "Catalan — Pronoms COD et COI (em, et, el, la, li, ens, us, els, les...)", en: "Catalan — Direct and indirect object pronouns" },
    level: "A2",
    note: { fr: "COD : el/la/els/les/ho/em/et/ens/us. COI : li (ell/ella), els (ells). hi=y, en=en.", en: "COD: el/la/els/les/ho/em/et/ens/us. COI: li (ell/ella), els (ells). hi=there, en=some." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronoms_cod_coi.json"
  },

{
    id: "cat_dir_se_reflexius",
    title: { fr: "Catalan — Dir-se et verbes réflexifs (em, et, es, ens, us, es)", en: "Catalan — Dir-se and reflexive verbs (em, et, es, ens, us, es)" },
    level: "A1",
    note: { fr: "Dir-se (s'appeler) + pronoms réfléchis : em dic, et dius, es diu, ens diem, us dieu, es diuen.", en: "Dir-se (to be called) + reflexive pronouns: em dic, et dius, es diu, ens diem, us dieu, es diuen." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_dir_se_reflexius.json"
  },
// ═══════════════════════════════════════════════════════════════════════════
// AJOUTS À COLLER dans src/data/grammar.ts
// Colle ce bloc AVANT le ]; final du tableau grammarPoints
// ═══════════════════════════════════════════════════════════════════════════

  // ─── NOUVEAUX FICHIERS SESSION DU JOUR ────────────────────────────────────

  // Espagnol B1
  {
    id: "verbos_cambios",
    title: { fr: "Verbes de changement (hacerse, ponerse, quedarse, volverse, sentirse...)", en: "Verbs of change (hacerse, ponerse, quedarse, volverse, sentirse...)" },
    level: "B1",
    note: { fr: "ponerse (état temporaire), quedarse (résultat subi), hacerse (progressif), volverse (caractère), sentirse, convertirse en.", en: "ponerse, quedarse, hacerse, volverse, sentirse, convertirse en — each with distinct nuance." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_cambios.json"
  },

  // Catalan A1
  {
    id: "cat_hora",
    title: { fr: "Catalan — L'heure (Quina hora és?)", en: "Catalan — Telling time (Quina hora és?)" },
    level: "A1",
    note: { fr: "Demander et dire l'heure en catalan. És la una / Són les dues / i quart / i mitja / menys quart / en punt.", en: "Asking and telling the time in Catalan." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_hora.json"
  },
  { id: "cat_examen_hora", title: { fr: "Catalan — Examen : dire l'heure (les deux systèmes)", en: "Catalan — Exam: telling the time (both systems)" }, level: "A2",
    note: { fr: "Són les nou i quart / És un quart de deu, dos quarts, tres quarts, del matí, de la tarda, del vespre, cap a, en punt.", en: "Both time systems (i/menys and quarts), times of day, useful expressions." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_hora.json" },
  { id: "cat_examen_persona", title: { fr: "Catalan — Examen : décrire une personne (photo)", en: "Catalan — Exam: describing a person (photo)" }, level: "A2",
    note: { fr: "És alt, té els cabells curts, porta ulleres, deu tenir uns trenta anys, sembla content. Âge, cheveux, vêtements, couleurs.", en: "És / té / porta: age, hair, clothes, colours, impressions." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_persona.json" },
  { id: "cat_examen_situacio", title: { fr: "Catalan — Examen : décrire une situation (photo)", en: "Catalan — Exam: describing a scene (photo)" }, level: "A2",
    note: { fr: "A la foto hi ha, es veu, en primer pla, al fons, a la dreta, està comprant, fa cua, paga amb targeta, sembla que, potser.", en: "Hi ha, es veu, position words, estar + gerund, shopping and street actions." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_situacio.json" },
  { id: "cat_examen_retrat", title: { fr: "Catalan — Examen : décrire quelqu'un (emoji + portrait complet)", en: "Catalan — Exam: describing someone (emoji + full portrait)" }, level: "A2",
    note: { fr: "Portrait en 4 étapes : physique, émotions (estar, tenir son), caractère, comparaisons. Avec dessins emoji.", en: "4-step portrait: looks, feelings, personality, comparisons. With emoji pictures." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_retrat.json" },
  { id: "cat_examen_escenes", title: { fr: "Catalan — Examen : décrire une scène (emoji)", en: "Catalan — Exam: describing a scene (emoji)" }, level: "A2",
    note: { fr: "Lieu, météo, gens en train de faire (estar + gérondif), émotions, hypothèses. Avec dessins emoji.", en: "Place, weather, people doing things (estar + gerund), feelings, guesses. With emoji pictures." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_escenes.json" },
  { id: "cat_examen_temps_verbals", title: { fr: "Catalan — Examen blanc : tous les temps", en: "Catalan — Mock exam: all tenses" }, level: "A2",
    note: { fr: "Présent, perifràstic, perfet, imperfet, plusquamperfet, futur, condicional, subjuntiu, imperatiu mélangés : choisis le temps grâce à l'indice.", en: "All tenses mixed: pick the tense from the time marker." }, country: "all", jsonPath: "/data/grammar_quizz/cat_examen_temps_verbals.json" },

  // Catalan A1-A2
  {
    id: "cat_direccions_lloc",
    title: { fr: "Catalan — Prépositions de lieu et directions (a l'esquerra, a la dreta...)", en: "Catalan — Prepositions of place and directions" },
    level: "A1-A2",
    note: { fr: "Prépositions de lieu avec dessins emoji : sobre, sota, a dalt, a baix, per sobre, per sota, a la dreta, a l'esquerra...", en: "Place prepositions with emoji pictures: sobre, sota, a dalt, a baix, per sobre, per sota..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_direccions_lloc.json"
  },

  // Catalan A2
  {
    id: "cat_present_perfet",
    title: { fr: "Catalan — Passé composé (he, has, ha... + participi)", en: "Catalan — Present perfect (he, has, ha... + participi)" },
    level: "A2",
    note: { fr: "Formation du passé composé catalan avec HAVER + participe. Participes réguliers et irréguliers (fet, dit, vist, vingut...).", en: "Catalan present perfect with HAVER + participle. Regular and irregular past participles." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_perfet.json"
  },

  // Catalan B1
  {
    id: "cat_plusquamperfet",
    title: { fr: "Catalan — Plus-que-parfait (havia + participi) et futur périphrastique (anar a + inf)", en: "Catalan — Pluperfect (havia + participi) and periphrastic future (anar a + inf)" },
    level: "B1",
    note: { fr: "Havia + participi pour l'antériorité dans le passé. Anar a + infinitif pour le futur immédiat.", en: "Havia + participi for past anteriority. Anar a + infinitive for immediate future." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_plusquamperfet.json"
  },

{
    id: "haber_vs_tener",
    title: { fr: "HABER vs TENER – Auxiliaire et possession", en: "HABER vs TENER – Auxiliary and possession" },
    level: "A2",
    note: { fr: "Différence entre HABER (auxiliaire) et TENER (avoir/posséder).", en: "Difference between HABER (auxiliary verb) and TENER (to have/possess)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/haber_vs_tener.json"
  },
{
  id: "relativas_indicativo_subjuntivo_vida",
  title: { fr: "Relatives – Indicatif vs Subjonctif dans la vie quotidienne", en: "Relative clauses – Indicative vs Subjunctive in everyday life" },
  level: "B1",
  note: { fr: "Automatiser le choix indicatif/subjonctif dans des situations réelles.", en: "Automating the indicative/subjunctive choice in real-life situations." },
  country: "all",
  jsonPath: "/data/grammar_quizz/relativas_indicativo_subjuntivo_vida.json"
},
{
    id: "cat_accions_quotidianes",
    title: { fr: "Catalan — Les actions quotidiennes (la routine au présent)", en: "Catalan — Daily actions (daily routine in the present)" },
    level: "A1-A2",
    note: { fr: "Vocabulaire de la routine quotidienne en catalan, conjugué au présent : es lleva, es dutxa, esmorza, fa la migdiada, surt a córrer, llegeix...", en: "Daily routine vocabulary in Catalan, conjugated in the present: es lleva, es dutxa, esmorza, fa la migdiada, surt a córrer, llegeix..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_accions_quotidianes.json"
  },


// ===== grammar.ts — PARTIE 15 / 18  (lignes 1562-1673) =====
{
    id: "cat_present_reflexius",
    title: { fr: "Catalan — Verbes réflexifs au présent (conjugaison complète)", en: "Catalan — Reflexive verbs in the present (full conjugation)" },
    level: "A1-A2",
    note: { fr: "Conjuguer les verbes pronominaux aux 6 personnes : em llevo, et lleves, es lleva, ens llevem, us lleveu, es lleven. Inclut vestir-se (incoatiu) et l'élision m'/t'/s'.", en: "Conjugating reflexive verbs across all 6 persons, including vestir-se (inchoative) and m'/t'/s' elision." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_reflexius.json"
  },
  {
    id: "cat_rutines_diaries",
    title: { fr: "Catalan — Routines quotidiennes II (saisons, météo, AMB, fréquence)", en: "Catalan — Daily routines II (seasons, weather, AMB, frequency)" },
    level: "A2",
    note: { fr: "Mois et saisons, météo (fa fred, neva, plou), préposition AMB (companyia/manera/instrument), adverbes de fréquence et l'horari.", en: "Months and seasons, weather, the preposition AMB, frequency adverbs, and schedules." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_rutines_diaries.json"
  },
{
    id: "cat_pronom_en",
    title: { fr: "Catalan — Le pronom EN / N' (la quantité)", en: "Catalan — The pronoun EN / N' (quantity)" },
    level: "A2",
    note: { fr: "Le pronom EN pour remplacer une quantité (En tinc 25), avec apostrophe devant voyelle ou h muet (N'hi ha dues).", en: "The pronoun EN to replace a quantity, with apostrophe before vowels (N'hi ha dues)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronom_en.json"
  },
  {
    id: "cat_adreca_en_a",
    title: { fr: "Catalan — L'adresse : préposition EN vs A", en: "Catalan — The address: preposition EN vs A" },
    level: "A2",
    note: { fr: "Choisir EN (en un carrer, rue inconnue) ou A (al carrer Major, rue connue) pour dire où on habite.", en: "Choosing EN (unknown street) or A (known street) to say where you live." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_adreca_en_a.json"
  },
  {
    id: "cat_nombres_100_1000",
    title: { fr: "Catalan — Les nombres de 100 à 1000", en: "Catalan — Numbers from 100 to 1000" },
    level: "A1",
    note: { fr: "Les centaines (cent, dos-cents, tres-cents...) et leur combinaison (cent quaranta-tres, dos-cents noranta-u).", en: "Hundreds (cent, dos-cents...) and how to combine them." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_nombres_100_1000.json"
  },
  {
    id: "cat_parts_casa",
    title: { fr: "Catalan — Les parties de la maison et les objets", en: "Catalan — Parts of the house and objects" },
    level: "A1",
    note: { fr: "Vocabulaire des pièces (la cuina, el dormitori, el menjador...) et des objets de la maison (el llit, la nevera...).", en: "Vocabulary for rooms and household objects." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_parts_casa.json"
  },
  {
    id: "cat_habitatge",
    title: { fr: "Catalan — Le logement (types, lieu, caractéristiques)", en: "Catalan — Housing (types, location, characteristics)" },
    level: "A2",
    note: { fr: "Types de logement (de lloguer, pis compartit), localisation (als afores, al centre) et caractéristiques (gran/petit, moblat/buit, amb ascensor).", en: "Housing types, location, and characteristics vocabulary." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_habitatge.json"
  },
{
    id: "verbos_usos_inesperados",
    title: { fr: "Verbes au sens inattendu (tocar, tomar, quedar...)", en: "Verbs with unexpected meanings (tocar, tomar, quedar...)" },
    level: "A2-B1",
    note: { fr: "Verbes courants dont le sens surprend un francophone (tocar = jouer, tomar = boire, quedar = avoir rendez-vous...).", en: "Common verbs with surprising meanings (tocar = to play, tomar = to drink, quedar = to arrange to meet...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_usos_inesperados.json"
  },
{
    id: "voz_pasiva_se_b2",
    title: { fr: "Voix passive et SE (passif / impersonnel) — B2.1", en: "Passive voice and SE (passive / impersonal) — B2.1" },
    level: "B2",
    note: { fr: "Passive avec ser, passive réfléchie (se venden) et se impersonnel.", en: "Passive with ser, reflexive passive (se venden) and impersonal se." },
    country: "all",
    jsonPath: "/data/grammar_quizz/voz_pasiva_se_b2.json"
  },
  {
    id: "opinion_indicativo_subjuntivo_b2",
    title: { fr: "Opinion : indicatif ou subjonctif — B2.1", en: "Opinion: indicative or subjunctive — B2.1" },
    level: "B2",
    note: { fr: "Affirmer (indicatif) vs nier / valoriser / douter (subjonctif).", en: "Asserting (indicative) vs denying / evaluating / doubting (subjunctive)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/opinion_indicativo_subjuntivo_b2.json"
  },
  {
    id: "estilo_indirecto_pasado_b2",
    title: { fr: "Discours rapporté et subjonctif imparfait — B2.1", en: "Reported speech and imperfect subjunctive — B2.1" },
    level: "B2",
    note: { fr: "Recul des temps et subjonctif imparfait (pidió que viniera, si tuviera...).", en: "Tense backshift and imperfect subjunctive (pidió que viniera, si tuviera...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto_pasado_b2.json"
  },
  {
    id: "conectores_argumentacion_b2",
    title: { fr: "Connecteurs et argumentation — B2.1", en: "Connectors and argumentation — B2.1" },
    level: "B2",
    note: { fr: "Opposition, cause/conséquence, ajout : sin embargo, por lo tanto, aunque...", en: "Opposition, cause/effect, addition: sin embargo, por lo tanto, aunque..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/conectores_argumentacion_b2.json"
  },
  {
    id: "perifrasis_verbales_b2",
    title: { fr: "Périphrases verbales — B2.1", en: "Verb periphrases — B2.1" },
    level: "B2",
    note: { fr: "ir a, acabar de, volver a, dejar de, llevar/seguir + gérondif...", en: "ir a, acabar de, volver a, dejar de, llevar/seguir + gerund..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/perifrasis_verbales_b2.json"
  },
{
    id: "examen_b2_repaso",
    title: { fr: "Examen blanc B2.1 — révision transversale", en: "B2.1 mock exam — mixed review" },
    level: "B2",
    note: { fr: "Révision mélangée des 6 thèmes B2.1, format examen.", en: "Mixed review of the 6 B2.1 topics, exam format." },
    country: "all",
    jsonPath: "/data/grammar_quizz/examen_b2_repaso.json"
  },

// ===== grammar.ts — PARTIE 16 / 18  (lignes 1674-1785) =====
  {
    id: "colocaciones_b2",
    title: { fr: "Collocations B2 (verbe + nom)", en: "B2 collocations (verb + noun)" },
    level: "B2",
    note: { fr: "Blocs verbe + nom idiomatiques : tomar una decisión, hacer hincapié...", en: "Idiomatic verb + noun chunks: tomar una decisión, hacer hincapié..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/colocaciones_b2.json"
  },
{
    id: "verbos_usos_inesperados",
    title: { fr: "Verbes au sens inattendu (tocar, tomar, quedar...)", en: "Verbs with unexpected meanings (tocar, tomar, quedar...)" },
    level: "A2-B1",
    note: { fr: "Verbes courants dont le sens surprend un francophone (tocar = jouer, tomar = boire, quedar = avoir rendez-vous...).", en: "Common verbs with surprising meanings (tocar = to play, tomar = to drink, quedar = to arrange to meet...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/verbos_usos_inesperados.json"
  },
  {
    id: "pasados_narracion_b2",
    title: { fr: "Contraste des passés en récit (B2.1)", en: "Past tense contrast in narration (B2.1)" },
    level: "B2",
    note: { fr: "Choisir entre indefinido, imperfecto et pluscuamperfecto dans un récit.", en: "Choosing between indefinido, imperfecto and pluscuamperfecto in a narrative." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pasados_narracion_b2.json"
  },
  {
    id: "voz_pasiva_se_b2",
    title: { fr: "Voix passive et SE (passif / impersonnel) — B2.1", en: "Passive voice and SE (passive / impersonal) — B2.1" },
    level: "B2",
    note: { fr: "Passive avec ser, passive réfléchie (se venden) et se impersonnel.", en: "Passive with ser, reflexive passive (se venden) and impersonal se." },
    country: "all",
    jsonPath: "/data/grammar_quizz/voz_pasiva_se_b2.json"
  },
  {
    id: "opinion_indicativo_subjuntivo_b2",
    title: { fr: "Opinion : indicatif ou subjonctif — B2.1", en: "Opinion: indicative or subjunctive — B2.1" },
    level: "B2",
    note: { fr: "Affirmer (indicatif) vs nier / valoriser / douter (subjonctif).", en: "Asserting (indicative) vs denying / evaluating / doubting (subjunctive)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/opinion_indicativo_subjuntivo_b2.json"
  },
  {
    id: "estilo_indirecto_pasado_b2",
    title: { fr: "Discours rapporté et subjonctif imparfait — B2.1", en: "Reported speech and imperfect subjunctive — B2.1" },
    level: "B2",
    note: { fr: "Recul des temps et subjonctif imparfait (pidió que viniera, si tuviera...).", en: "Tense backshift and imperfect subjunctive (pidió que viniera, si tuviera...)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto_pasado_b2.json"
  },
  {
    id: "conectores_argumentacion_b2",
    title: { fr: "Connecteurs et argumentation — B2.1", en: "Connectors and argumentation — B2.1" },
    level: "B2",
    note: { fr: "Opposition, cause/conséquence, ajout : sin embargo, por lo tanto, aunque...", en: "Opposition, cause/effect, addition: sin embargo, por lo tanto, aunque..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/conectores_argumentacion_b2.json"
  },
  {
    id: "perifrasis_verbales_b2",
    title: { fr: "Périphrases verbales — B2.1", en: "Verb periphrases — B2.1" },
    level: "B2",
    note: { fr: "ir a, acabar de, volver a, dejar de, llevar/seguir + gérondif...", en: "ir a, acabar de, volver a, dejar de, llevar/seguir + gerund..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/perifrasis_verbales_b2.json"
  },
  {
    id: "examen_b2_repaso",
    title: { fr: "Examen blanc B2.1 — révision transversale", en: "B2.1 mock exam — mixed review" },
    level: "B2",
    note: { fr: "Révision mélangée des 6 thèmes B2.1, format examen.", en: "Mixed review of the 6 B2.1 topics, exam format." },
    country: "all",
    jsonPath: "/data/grammar_quizz/examen_b2_repaso.json"
  },
  {
    id: "colocaciones_b2",
    title: { fr: "Collocations B2 (verbe + nom)", en: "B2 collocations (verb + noun)" },
    level: "B2",
    note: { fr: "Blocs verbe + nom idiomatiques : tomar una decisión, hacer hincapié...", en: "Idiomatic verb + noun chunks: tomar una decisión, hacer hincapié..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/colocaciones_b2.json"
  },
  {
    id: "condicional_usos_b2",
    title: { fr: "Usages du conditionnel — B2.1", en: "Uses of the conditional — B2.1" },
    level: "B2",
    note: { fr: "Politesse, conseil, probabilité dans le passé, situations imaginaires.", en: "Politeness, advice, past probability, imaginary situations." },
    country: "all",
    jsonPath: "/data/grammar_quizz/condicional_usos_b2.json"
  },
  {
    id: "condicionales_b2",
    title: { fr: "Phrases conditionnelles — B2.1", en: "Conditional sentences — B2.1" },
    level: "B2",
    note: { fr: "Conditions réelles et irréelles : si + indicatif/subjonctif, a no ser que, siempre que...", en: "Real and unreal conditions: si + indicative/subjunctive, a no ser que, siempre que..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/condicionales_b2.json"
  },
  {
    id: "relativas_subjuntivo_b2",
    title: { fr: "Relatives et subjonctif — B2.1", en: "Relative clauses and subjunctive — B2.1" },
    level: "B2",
    note: { fr: "Indicatif vs subjonctif selon l'antécédent ; que, quien, cuyo.", en: "Indicative vs subjunctive depending on the antecedent; que, quien, cuyo." },
    country: "all",
    jsonPath: "/data/grammar_quizz/relativas_subjuntivo_b2.json"
  },
  {
    id: "por_para_b2",
    title: { fr: "Por et para — B2.1", en: "Por and para — B2.1" },
    level: "B2",
    note: { fr: "Cause, moyen, échange (por) vs but, destinataire, échéance (para).", en: "Cause, means, exchange (por) vs goal, recipient, deadline (para)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/por_para_b2.json"
  },

// ===== grammar.ts — PARTIE 17 / 18  (lignes 1786-1897) =====
  {
    id: "perfecto_subjuntivo_b2",
    title: { fr: "Passé composé du subjonctif et infinitif composé — B2.1", en: "Present perfect subjunctive and compound infinitive — B2.1" },
    level: "B2",
    note: { fr: "haya + participe (no creo que haya llegado) et haber + participe (después de haber comido).", en: "haya + participle (no creo que haya llegado) and haber + participle (después de haber comido)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/perfecto_subjuntivo_b2.json"
  },
{
    id: "temporales_subjuntivo_b2",
    title: { fr: "Subordonnées temporelles + subjonctif — B2.2", en: "Temporal clauses + subjunctive — B2.2" },
    level: "B2",
    note: { fr: "cuando, en cuanto, hasta que... + subjonctif (futur) ou indicatif (habituel/passé).", en: "cuando, en cuanto, hasta que... + subjunctive (future) or indicative (habitual/past)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/temporales_subjuntivo_b2.json"
  },
  {
    id: "condicional_irreal_pasado_b2",
    title: { fr: "Conditionnel irréel du passé — B2.2", en: "Third conditional (past unreal) — B2.2" },
    level: "B2",
    note: { fr: "Si hubiera sabido, habría venido : regret et hypothèse sur le passé.", en: "Si hubiera sabido, habría venido: regret and hypothesis about the past." },
    country: "all",
    jsonPath: "/data/grammar_quizz/condicional_irreal_pasado_b2.json"
  },
  {
    id: "ser_estar_matices_b2",
    title: { fr: "Ser ou estar : nuances qui changent le sens — B2.2", en: "Ser vs estar: meaning-changing nuances — B2.2" },
    level: "B2",
    note: { fr: "ser listo/estar listo, ser rico/estar rico, ser aburrido/estar aburrido...", en: "ser listo/estar listo, ser rico/estar rico, ser aburrido/estar aburrido..." },
    country: "all",
    jsonPath: "/data/grammar_quizz/ser_estar_matices_b2.json"
  },
{
    id: "cat_passat_perifrastic",
    title: { fr: "Catalan : le passé périphrastique", en: "Catalan: periphrastic past" },
    level: "A1-A2",
    note: { fr: "Le passé catalan : vaig/vas/va + infinitif (vaig menjar = j'ai mangé).", en: "Catalan past: vaig/vas/va + infinitive (vaig menjar = I ate)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_passat_perifrastic.json"
  },
  {
    id: "cat_articles_contraccions",
    title: { fr: "Catalan : articles et contractions", en: "Catalan: articles and contractions" },
    level: "A1-A2",
    note: { fr: "el/la/l'/els/les et les contractions al, del, pel.", en: "el/la/l'/els/les and the contractions al, del, pel." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_articles_contraccions.json"
  },
  {
    id: "cat_pronoms_febles_en_hi",
    title: { fr: "Catalan : les pronoms EN et HI", en: "Catalan: the pronouns EN and HI" },
    level: "A1-A2",
    note: { fr: "EN (= en français) et HI (= y français) : en tinc, hi vaig, hi ha.", en: "EN and HI: en tinc, hi vaig, hi ha." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronoms_febles_en_hi.json"
  },
{
    id: "estilo_indirecto_ordenes_b2",
    title: { fr: "Discours rapporté : ordres et questions — B2.2", en: "Reported speech: orders and questions — B2.2" },
    level: "B2",
    note: { fr: "Rapporter un ordre (que + subj imparfait) vs une question (si/qué + indicatif reculé).", en: "Reporting an order (que + imperfect subj) vs a question (si/qué + backshifted indicative)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/estilo_indirecto_ordenes_b2.json"
  },
  {
    id: "cat_pronoms_febles_complements",
    title: { fr: "Catalan : pronoms compléments (el/la/li)", en: "Catalan: object pronouns (el/la/li)" },
    level: "A1-A2",
    note: { fr: "COD el/la/els/les et COI li/els : la veig, els tinc, li dono.", en: "Direct el/la/els/les and indirect li/els: la veig, els tinc, li dono." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_pronoms_febles_complements.json"
  },
  {
    id: "vocab_tramites_barcelona",
    title: { fr: "Vocabulaire : démarches administratives (Espagne)", en: "Vocabulary: admin procedures (Spain)" },
    level: "A2-B1",
    note: { fr: "NIE, cita previa, empadronamiento, extranjería, estancia... le vocab réel de ta vie ici.", en: "NIE, cita previa, empadronamiento, extranjería... real admin vocabulary." },
    country: "all",
    jsonPath: "/data/grammar_quizz/vocab_tramites_barcelona.json"
  },
{
    id: "posicion_arriba_abajo",
    title: { fr: "En haut / en bas : arriba, abajo, encima, debajo", en: "Up / down: arriba, abajo, encima, debajo" },
    level: "A2-B1",
    note: { fr: "arriba/abajo (position générale) vs encima de/debajo de (par rapport à un objet).", en: "arriba/abajo (general position) vs encima de/debajo de (relative to an object)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/posicion_arriba_abajo.json"
  },
{
    id: "pedir_preguntar",
    title: { fr: "Pedir ou preguntar : les deux « demander »", en: "Pedir vs preguntar: two ways to \"ask\"" },
    level: "A2-B1",
    note: { fr: "pedir = demander une chose / commander ; preguntar = poser une question.", en: "pedir = ask for something / order; preguntar = ask a question." },
    country: "all",
    jsonPath: "/data/grammar_quizz/pedir_preguntar.json"
  },
  {
    id: "traer_llevar",
    title: { fr: "Traer ou llevar : apporter ici / emporter là-bas", en: "Traer vs llevar: bring here / take there" },
    level: "A2-B1",
    note: { fr: "traer = vers celui qui parle (apporter) ; llevar = loin d'ici (emporter/porter).", en: "traer = toward the speaker (bring); llevar = away (take/carry/wear)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/traer_llevar.json"
  },
{
    id: "cat_present_verbs",
    title: { fr: "Catalan : le présent des verbes", en: "Catalan: present tense" },
    level: "A1-A2",
    note: { fr: "Présent régulier (parlo, perdo, dormo) + irréguliers clés (sóc, tinc, vaig, faig).", en: "Regular present + key irregulars (sóc, tinc, vaig, faig)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_present_verbs.json"
  },


// ===== grammar.ts — PARTIE 18 / 18  (lignes 1898-1930) =====
  {
    id: "cat_imperfet",
    title: { fr: "Catalan : l'imparfait", en: "Catalan: the imperfect" },
    level: "A1-A2",
    note: { fr: "Actions habituelles et descriptions au passé (parlava, era, feia).", en: "Past habits and descriptions (parlava, era, feia)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_imperfet.json"
  },
  {
    id: "cat_futur",
    title: { fr: "Catalan : le futur", en: "Catalan: the future" },
    level: "A1-A2",
    note: { fr: "Futur régulier (parlaré) et irréguliers (seré, tindré, faré, aniré).", en: "Regular future + irregulars (seré, tindré, faré, aniré)." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_futur.json"
  },
  {
    id: "cat_possessius",
    title: { fr: "Catalan : les possessifs", en: "Catalan: possessives" },
    level: "A1-A2",
    note: { fr: "el meu / la meva / els meus / les meves : le possessif avec article, accordé.", en: "el meu / la meva...: the possessive with article, agreeing." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_possessius.json"
  },
  {
    id: "cat_interrogatius",
    title: { fr: "Catalan : les mots interrogatifs", en: "Catalan: question words" },
    level: "A1-A2",
    note: { fr: "qui, què, on, quan, com, per què, quant, quin/quina.", en: "qui, què, on, quan, com, per què, quant, quin/quina." },
    country: "all",
    jsonPath: "/data/grammar_quizz/cat_interrogatius.json"
  },
];
