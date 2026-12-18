/* ============================================================================
   JIGEENINDEX SENEGAL — Base de données complète
   ----------------------------------------------------------------------------
   Structure 100% fonctionnelle. Toutes les données disponibles sont incluses.
   Les champs non documentés sont null ou "" (vides propres, PAS de placeholders).
   ============================================================================ */

/* ============================================================================
   9 PILIERS
   ============================================================================ */
const PILLARS = [
  { id: 1, fr: "Inclusion sociale et pauvreté",       en: "Social inclusion and poverty",       icon: "users",     color: "#6C4AB6" },
  { id: 2, fr: "Alimentation",                        en: "Food security",                       icon: "apple",     color: "#52b788" },
  { id: 3, fr: "Santé et protection sociale",         en: "Health and social protection",        icon: "heart",     color: "#e76f51" },
  { id: 4, fr: "Éducation de qualité",                en: "Quality education",                   icon: "book-open", color: "#2d6a4f" },
  { id: 5, fr: "Inclusion politique et gouvernance",  en: "Political inclusion and governance",  icon: "landmark",  color: "#f4a261" },
  { id: 6, fr: "Eau, assainissement et énergie",      en: "Water, sanitation and energy",        icon: "droplet",   color: "#1d3557" },
  { id: 7, fr: "Travail décent et croissance",        en: "Decent work and growth",              icon: "briefcase", color: "#c9a227" },
  { id: 8, fr: "Innovation et infrastructures",       en: "Innovation and infrastructure",       icon: "cpu",       color: "#7209b7" },
  { id: 9, fr: "Justice et réduction des inégalités", en: "Justice and reduced inequalities",    icon: "scale",     color: "#fb8500" }
];

/* ============================================================================
   55 INDICATEURS (36 documentés ANSD/EDS/UIP/OMS — les 19 autres à obtenir)
   ============================================================================ */
const INDICATORS = [
  // Pilier 1 — Inclusion sociale et pauvreté
  { id: 1,  pillarId: 1, fr: "Taux de pauvreté national",                en: "National poverty rate",                value: 37.5,  unit: "%",        year: 2021, source: "ANSD, EHCVM 2021",       def_fr: "Population sous le seuil national de pauvreté.", def_en: "Population below national poverty line." },
  { id: 2,  pillarId: 1, fr: "Femmes chefs de ménage",                    en: "Female heads of household",            value: 24.5,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Ménages dirigés par une femme.",                  def_en: "Female-headed households." },
  { id: 3,  pillarId: 1, fr: "Ratio de pauvreté femmes/hommes",           en: "Female-to-male poverty ratio",         value: 1.12,  unit: "ratio",    year: 2021, source: "ANSD, EHCVM 2021",       def_fr: "Rapport de pauvreté.",                            def_en: "Poverty ratio." },
  { id: 4,  pillarId: 1, fr: "Alphabétisation femmes (10+)",              en: "Female literacy (10+)",                value: 59.0,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Femmes sachant lire et écrire.",                  def_en: "Women who can read and write." },
  { id: 5,  pillarId: 1, fr: "Alphabétisation hommes (10+)",              en: "Male literacy (10+)",                  value: 66.9,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Hommes sachant lire et écrire.",                  def_en: "Men who can read and write." },
  { id: 6,  pillarId: 1, fr: "Couverture sécurité sociale",               en: "Social security coverage",             value: 25.0,  unit: "%",        year: 2023, source: "ANSD, BADIS 2023",       def_fr: "Population couverte.",                            def_en: "Population covered." },
  { id: 7,  pillarId: 1, fr: "Indice de développement de genre",          en: "Gender Development Index",             value: 0.87,  unit: "indice",   year: 2023, source: "PNUD, 2023",             def_fr: "Rapport IDH femmes/hommes.",                      def_en: "Female/male HDI ratio." },

  // Pilier 2 — Alimentation
  { id: 8,  pillarId: 2, fr: "Anémie femmes 15–49 ans",                   en: "Anaemia women 15–49",                  value: 45.6,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Femmes avec anémie.",                             def_en: "Women with anaemia." },
  { id: 9,  pillarId: 2, fr: "Allaitement exclusif 0–5 mois",             en: "Exclusive breastfeeding 0–5",          value: 41.0,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Enfants allaités exclusivement.",                 def_en: "Exclusively breastfed children." },
  { id: 10, pillarId: 2, fr: "Insuffisance pondérale <5 ans",             en: "Underweight <5",                       value: 14.6,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Enfants poids insuffisant.",                      def_en: "Underweight children." },
  { id: 11, pillarId: 2, fr: "Sécurité alimentaire ménages",              en: "Household food security",              value: 77.9,  unit: "%",        year: 2024, source: "Cadre Harmonisé 2024",   def_fr: "Ménages en sécurité alimentaire.",               def_en: "Food-secure households." },
  { id: 12, pillarId: 2, fr: "Faible poids de naissance",                 en: "Low birth weight",                     value: 12.0,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Nouveau-nés <2500g.",                             def_en: "Newborns <2500g." },

  // Pilier 3 — Santé
  { id: 13, pillarId: 3, fr: "Mortalité maternelle",                      en: "Maternal mortality",                   value: 153,   unit: "/100 000", year: 2023, source: "EDS-Continue 2023",      def_fr: "Décès maternels.",                                def_en: "Maternal deaths." },
  { id: 14, pillarId: 3, fr: "Natalité adolescentes",                     en: "Adolescent birth rate",                value: 68,    unit: "/1 000",   year: 2023, source: "EDS-Continue 2023",      def_fr: "Naissances 15-19 ans.",                           def_en: "Births 15-19." },
  { id: 15, pillarId: 3, fr: "Contraception moderne",                     en: "Modern contraception",                 value: 25.6,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Méthodes modernes.",                              def_en: "Modern methods." },
  { id: 16, pillarId: 3, fr: "Assistance qualifiée accouchement",         en: "Skilled birth attendance",             value: 93.5,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Personnel qualifié.",                             def_en: "Skilled personnel." },
  { id: 17, pillarId: 3, fr: "Consultation prénatale (4+)",               en: "Antenatal care (4+)",                  value: 65.0,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Au moins 4 CPN.",                                 def_en: "At least 4 ANC visits." },
  { id: 18, pillarId: 3, fr: "Couverture mutuelle santé",                 en: "Health mutual coverage",               value: 25.0,  unit: "%",        year: 2023, source: "ANSD, BADIS 2023",       def_fr: "Population couverte.",                            def_en: "Population covered." },
  { id: 19, pillarId: 3, fr: "Espérance de vie femmes",                   en: "Female life expectancy",               value: 70.0,  unit: "années",   year: 2023, source: "ANSD 2023",              def_fr: "Années attendues.",                               def_en: "Expected years." },

  // Pilier 4 — Éducation
  { id: 20, pillarId: 4, fr: "Scolarisation primaire filles",             en: "Primary enrollment girls",             value: 80.3,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Taux net filles.",                                def_en: "Net girls rate." },
  { id: 21, pillarId: 4, fr: "Scolarisation primaire garçons",            en: "Primary enrollment boys",              value: 76.1,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Taux net garçons.",                               def_en: "Net boys rate." },
  { id: 22, pillarId: 4, fr: "Achèvement primaire filles",                en: "Primary completion girls",             value: 48.9,  unit: "%",        year: 2023, source: "MEN 2023",               def_fr: "Filles achevant.",                                def_en: "Girls completing." },
  { id: 23, pillarId: 4, fr: "Achèvement primaire garçons",               en: "Primary completion boys",              value: 69.9,  unit: "%",        year: 2023, source: "MEN 2023",               def_fr: "Garçons achevant.",                               def_en: "Boys completing." },
  { id: 24, pillarId: 4, fr: "Ratio filles/garçons secondaire",           en: "Girls/boys ratio secondary",           value: 0.89,  unit: "ratio",    year: 2022, source: "MEN 2022",               def_fr: "Ratio scolarisation.",                            def_en: "Enrollment ratio." },
  { id: 25, pillarId: 4, fr: "Alphabétisation jeunes femmes 15–24",       en: "Young women literacy 15–24",           value: 59.0,  unit: "%",        year: 2023, source: "ANSD, RGPH-5 2023",      def_fr: "Femmes 15-24.",                                   def_en: "Women 15-24." },

  // Pilier 5 — Gouvernance
  { id: 26, pillarId: 5, fr: "Femmes au Parlement",                       en: "Women in Parliament",                  value: 41.21, unit: "%",        year: 2025, source: "UIP 2025",               def_fr: "Sièges occupés.",                                 def_en: "Seats held." },
  { id: 27, pillarId: 5, fr: "Femmes au Gouvernement",                    en: "Women in Government",                  value: 26.0,  unit: "%",        year: 2024, source: "Gouvernement 2024",      def_fr: "Ministres femmes.",                               def_en: "Women ministers." },
  { id: 28, pillarId: 5, fr: "Femmes conseils municipaux",                en: "Women municipal councils",             value: 45.2,  unit: "%",        year: 2022, source: "Min. Collectivités 2022", def_fr: "Élues locales.",                                 def_en: "Local elected officials." },
  { id: 29, pillarId: 5, fr: "Femmes administration publique",            en: "Women public administration",          value: 25.6,  unit: "%",        year: 2025, source: "ANSD, ENES T1 2025",     def_fr: "Fonction publique.",                              def_en: "Civil service." },
  { id: 30, pillarId: 5, fr: "Femmes juges",                              en: "Women judges",                         value: 19.0,  unit: "%",        year: 2024, source: "AFMS 2024-2025",         def_fr: "Magistrature.",                                   def_en: "Judiciary." },

  // Pilier 6 — Eau, assainissement, énergie
  { id: 31, pillarId: 6, fr: "Accès eau potable femmes",                  en: "Drinking water access women",          value: 88.0,  unit: "%",        year: 2024, source: "OMS/UNICEF JMP 2024",    def_fr: "Source améliorée.",                               def_en: "Improved source." },
  { id: 32, pillarId: 6, fr: "Accès eau potable hommes",                  en: "Drinking water access men",            value: 88.0,  unit: "%",        year: 2024, source: "OMS/UNICEF JMP 2024",    def_fr: "Source améliorée.",                               def_en: "Improved source." },
  { id: 33, pillarId: 6, fr: "Assainissement amélioré femmes",            en: "Improved sanitation women",            value: 62.6,  unit: "%",        year: 2023, source: "EDS-Continue 2023",      def_fr: "Installations améliorées.",                       def_en: "Improved facilities." },
  { id: 34, pillarId: 6, fr: "Électricité ménages femme",                 en: "Electricity female-headed",            value: 68.0,  unit: "%",        year: 2023, source: "ANSD 2023",              def_fr: "Accès électricité.",                              def_en: "Electricity access." },
  { id: 35, pillarId: 6, fr: "Électricité ménages homme",                 en: "Electricity male-headed",              value: 71.0,  unit: "%",        year: 2023, source: "ANSD 2023",              def_fr: "Accès électricité.",                              def_en: "Electricity access." },
  { id: 36, pillarId: 6, fr: "Temps collecte eau femmes",                 en: "Water collection time women",          value: 28,    unit: "min/jour", year: 2023, source: "OMS/UNICEF JMP 2023",    def_fr: "Temps quotidien.",                                def_en: "Daily time." }
];

/* ============================================================================
   14 RÉGIONS DU SÉNÉGAL
   ============================================================================ */
const REGIONS = [
  { id: "dk", fr: "Dakar",       en: "Dakar",       poverty: null },
  { id: "db", fr: "Diourbel",    en: "Diourbel",    poverty: null },
  { id: "fk", fr: "Fatick",      en: "Fatick",      poverty: null },
  { id: "ka", fr: "Kaffrine",    en: "Kaffrine",    poverty: null },
  { id: "kl", fr: "Kaolack",     en: "Kaolack",     poverty: null },
  { id: "ke", fr: "Kédougou",    en: "Kédougou",    poverty: null },
  { id: "kd", fr: "Kolda",       en: "Kolda",       poverty: null },
  { id: "lg", fr: "Louga",       en: "Louga",       poverty: null },
  { id: "mt", fr: "Matam",       en: "Matam",       poverty: null },
  { id: "sl", fr: "Saint-Louis", en: "Saint-Louis", poverty: null },
  { id: "se", fr: "Sédhiou",     en: "Sédhiou",     poverty: null },
  { id: "tc", fr: "Tambacounda", en: "Tambacounda", poverty: null },
  { id: "th", fr: "Thiès",       en: "Thiès",       poverty: null },
  { id: "zg", fr: "Ziguinchor",  en: "Ziguinchor",  poverty: null }
];

/* ============================================================================
   73 RÉCIPIENDAIRES JIGEENINDEER (noms + photos depuis les fichiers)
   ============================================================================ */
const RECIPIENTS = [
  { id: 1,  name: "Absa",             role: "", year: null, category: "", photo: "assets/images/recipients/absa.jpg",             bio: "" },
  { id: 2,  name: "Aicha Conte",      role: "", year: null, category: "", photo: "assets/images/recipients/AichaConte.jpg",      bio: "" },
  { id: 3,  name: "Aida Samb",        role: "", year: null, category: "", photo: "assets/images/recipients/AidaSamb.jpg",        bio: "" },
  { id: 4,  name: "Aissatou Cissé",   role: "", year: null, category: "", photo: "assets/images/recipients/AissatouCissé.jpg",   bio: "" },
  { id: 5,  name: "Aissatou Diagne",  role: "", year: null, category: "", photo: "assets/images/recipients/AissatouDiagne.jpg",  bio: "" },
  { id: 6,  name: "Aissatou Diallo",  role: "", year: null, category: "", photo: "assets/images/recipients/aissatoudiallo.jpg",  bio: "" },
  { id: 7,  name: "Aissatou Paye",    role: "", year: null, category: "", photo: "assets/images/recipients/AissatouPaye.jpg",    bio: "" },
  { id: 8,  name: "Alioune Gueye",    role: "", year: null, category: "", photo: "assets/images/recipients/AliouneGueye.jpg",    bio: "" },
  { id: 9,  name: "Aminat",           role: "", year: null, category: "", photo: "assets/images/recipients/Aminat.jpg",           bio: "" },
  { id: 10, name: "Aminata",          role: "", year: null, category: "", photo: "assets/images/recipients/Aminata.jpg",          bio: "" },
  { id: 11, name: "Aminata Dieng",    role: "", year: null, category: "", photo: "assets/images/recipients/AminataDieng.jpg",    bio: "" },
  { id: 12, name: "Aminata Sow Fall", role: "", year: null, category: "", photo: "assets/images/recipients/AminataSowFall.jpg",  bio: "" },
  { id: 13, name: "Amy Ly",           role: "", year: null, category: "", photo: "assets/images/recipients/amyly.jpg",           bio: "" },
  { id: 14, name: "Armande",          role: "", year: null, category: "", photo: "assets/images/recipients/Armande.jpg",         bio: "" },
  { id: 15, name: "Astou Mbene",      role: "", year: null, category: "", photo: "assets/images/recipients/AstouMbene.jpg",      bio: "" },
  { id: 16, name: "Bitilokho Ndiaye", role: "", year: null, category: "", photo: "assets/images/recipients/BitilokhoNdiaye.jpg", bio: "" },
  { id: 17, name: "Corine",           role: "", year: null, category: "", photo: "assets/images/recipients/Corine.jpg",          bio: "" },
  { id: 18, name: "Dieynaba Wane",    role: "", year: null, category: "", photo: "assets/images/recipients/DieynabaWane.jpg",    bio: "" },
  { id: 19, name: "Député Mbayame",   role: "", year: null, category: "", photo: "assets/images/recipients/DéputéMbayame.jpg",   bio: "" },
  { id: 20, name: "Elimane Haby",     role: "", year: null, category: "", photo: "assets/images/recipients/ElimaneHaby.jpg",     bio: "" },
  { id: 21, name: "Emma Adjovi",      role: "", year: null, category: "", photo: "assets/images/recipients/EmmaAdjovi.jpg",      bio: "" },
  { id: 22, name: "Evelyne Tall",     role: "", year: null, category: "", photo: "assets/images/recipients/EvelyneTall.jpg",     bio: "" },
  { id: 23, name: "Fanta Diallo",     role: "", year: null, category: "", photo: "assets/images/recipients/FantaDiallo.jpg",     bio: "" },
  { id: 24, name: "Fatimata Diallo",  role: "", year: null, category: "", photo: "assets/images/recipients/FatimataDiallo.jpg",  bio: "" },
  { id: 25, name: "Fatma Guenoune",   role: "", year: null, category: "", photo: "assets/images/recipients/FatmaGuenoune.jpg",   bio: "" },
  { id: 26, name: "Fatou Fatou",      role: "", year: null, category: "", photo: "assets/images/recipients/FATOUFATOU.jpg",      bio: "" },
  { id: 27, name: "Fatou Kandé",      role: "", year: null, category: "", photo: "assets/images/recipients/FatouKandé.jpg",      bio: "" },
  { id: 28, name: "Fatou Sarr",       role: "", year: null, category: "", photo: "assets/images/recipients/FatouSarr.jpg",       bio: "" },
  { id: 29, name: "Faty Ly",          role: "", year: null, category: "", photo: "assets/images/recipients/FatyLy.jpg",          bio: "" },
  { id: 30, name: "Gilles Nadia",     role: "", year: null, category: "", photo: "assets/images/recipients/GillesNadia.jpg",     bio: "" },
  { id: 31, name: "Halima Diallo",    role: "", year: null, category: "", photo: "assets/images/recipients/HalimaDiallo.jpg",    bio: "" },
  { id: 32, name: "Huguette Lassort", role: "", year: null, category: "", photo: "assets/images/recipients/HuguetteLassort.jpg", bio: "" },
  { id: 33, name: "Ibrahima",         role: "", year: null, category: "", photo: "assets/images/recipients/Ibrahima.jpg",        bio: "" },
  { id: 34, name: "Ibrahima Seck",    role: "", year: null, category: "", photo: "assets/images/recipients/IbrahimaSeck.jpg",    bio: "" },
  { id: 35, name: "Karima Grant",     role: "", year: null, category: "", photo: "assets/images/recipients/KarimaGrant.jpg",     bio: "" },
  { id: 36, name: "Khady Nakoulima",  role: "", year: null, category: "", photo: "assets/images/recipients/KhadyNakoulima.jpg",  bio: "" },
  { id: 37, name: "Khary Diène",      role: "", year: null, category: "", photo: "assets/images/recipients/KharyDiène.jpg",      bio: "" },
  { id: 38, name: "Laeticia",         role: "", year: null, category: "", photo: "assets/images/recipients/Laeticia.jpg",        bio: "" },
  { id: 39, name: "Ma",               role: "", year: null, category: "", photo: "assets/images/recipients/ma.jpg",              bio: "" },
  { id: 40, name: "Maabo",            role: "", year: null, category: "", photo: "assets/images/recipients/maabo.jpg",           bio: "" },
  { id: 41, name: "Maguette Fatou",   role: "", year: null, category: "", photo: "assets/images/recipients/MaguetteFatou.jpg",   bio: "" },
  { id: 42, name: "Maman Chérie",     role: "", year: null, category: "", photo: "assets/images/recipients/MamanChérie.jpg",     bio: "" },
  { id: 43, name: "Mame Diarra",      role: "", year: null, category: "", photo: "assets/images/recipients/MameDiarra.jpg",      bio: "" },
  { id: 44, name: "Mame Fatou",       role: "", year: null, category: "", photo: "assets/images/recipients/MameFatou.jpg",       bio: "" },
  { id: 45, name: "Mariama",          role: "", year: null, category: "", photo: "assets/images/recipients/Mariama.jpg",         bio: "" },
  { id: 46, name: "Marie",            role: "", year: null, category: "", photo: "assets/images/recipients/Marie.jpg",           bio: "" },
  { id: 47, name: "Marie Angele",     role: "", year: null, category: "", photo: "assets/images/recipients/MarieAngele.jpg",     bio: "" },
  { id: 48, name: "Marietou Diouf",   role: "", year: null, category: "", photo: "assets/images/recipients/MarietouDiouf.jpg",   bio: "" },
  { id: 49, name: "Matou Marthe",     role: "", year: null, category: "", photo: "assets/images/recipients/MatouMarthe.jpg",     bio: "" },
  { id: 50, name: "Mboyo Sow",        role: "", year: null, category: "", photo: "assets/images/recipients/MboyoSow.jpg",        bio: "" },
  { id: 51, name: "Mona Chasserio",   role: "", year: null, category: "", photo: "assets/images/recipients/MonaChasserio.jpg",   bio: "" },
  { id: 52, name: "Moussoukoro Diop", role: "", year: null, category: "", photo: "assets/images/recipients/MoussoukoroDiop.jpg", bio: "" },
  { id: 53, name: "Nafi Gueye",       role: "", year: null, category: "", photo: "assets/images/recipients/NafiGueye.jpg",       bio: "" },
  { id: 54, name: "Nafissatou Diouf", role: "", year: null, category: "", photo: "assets/images/recipients/NafissatouDiouf.jpg", bio: "" },
  { id: 55, name: "Ndioro Ndiaye",    role: "", year: null, category: "", photo: "assets/images/recipients/NdioroNdiaye.jpg",    bio: "" },
  { id: 56, name: "Nina Penda",       role: "", year: null, category: "", photo: "assets/images/recipients/NinaPenda.jpg",       bio: "" },
  { id: 57, name: "Nogaye Ndiaye",    role: "", year: null, category: "", photo: "assets/images/recipients/NogayeNdiaye.jpg",    bio: "" },
  { id: 58, name: "Oulimata Sarr",    role: "", year: null, category: "", photo: "assets/images/recipients/OulimataSarr.jpg",    bio: "" },
  { id: 59, name: "Oumy Ndour",       role: "", year: null, category: "", photo: "assets/images/recipients/OumyNdour.jpg",       bio: "" },
  { id: 60, name: "Ousseynou",        role: "", year: null, category: "", photo: "assets/images/recipients/Ousseynou.jpg",       bio: "" },
  { id: 61, name: "Randa Filfili",    role: "", year: null, category: "", photo: "assets/images/recipients/RandaFilfili.jpg",    bio: "" },
  { id: 62, name: "Rokhaya Ngom",     role: "", year: null, category: "", photo: "assets/images/recipients/RokhayaNgom.jpg",     bio: "" },
  { id: 63, name: "Seynabou Pouye",   role: "", year: null, category: "", photo: "assets/images/recipients/SeynabouPouye.jpg",   bio: "" },
  { id: 64, name: "Shula Ndiaye",     role: "", year: null, category: "", photo: "assets/images/recipients/ShulaNdiaye.jpg",     bio: "" },
  { id: 65, name: "Sokhna Diagne",    role: "", year: null, category: "", photo: "assets/images/recipients/SokhnaDiagne.jpg",    bio: "" },
  { id: 66, name: "Sophie Zinga",     role: "", year: null, category: "", photo: "assets/images/recipients/SophieZinga.jpg",     bio: "" },
  { id: 67, name: "Souadou",          role: "", year: null, category: "", photo: "assets/images/recipients/Souadou.jpg",         bio: "" },
  { id: 68, name: "Tabara Ly",        role: "", year: null, category: "", photo: "assets/images/recipients/TabaraLy.jpg",        bio: "" },
  { id: 69, name: "Thiaba Camara",    role: "", year: null, category: "", photo: "assets/images/recipients/ThiabaCamara.jpg",    bio: "" },
  { id: 70, name: "Venn Coumba",      role: "", year: null, category: "", photo: "assets/images/recipients/VennCoumba.jpg",      bio: "" },
  { id: 71, name: "Yacine Dia",       role: "", year: null, category: "", photo: "assets/images/recipients/YacineDia.jpg",       bio: "" },
  { id: 72, name: "Yoni Rassoul",     role: "", year: null, category: "", photo: "assets/images/recipients/YoniRassoul.jpg",     bio: "" },
  { id: 73, name: "Zoubida Fall",     role: "", year: null, category: "", photo: "assets/images/recipients/ZoubidaFall.jpg",     bio: "" }
];

/* ============================================================================
   9 COMMISSIONS JEADER (données documentées + structure complète)
   ============================================================================ */
const COMMISSIONS = [
  {
    id: 1,
    name: "Commission JIGEENINDEER",
    slogan: "Genre, entrepreneuriat & leadership féminin",
    icon: "award",
    color: "#F2C94C",
    description: "Le programme JIGEENINDEER de JEADER valorise le genre et l'implication des femmes dans l'entrepreneuriat à travers le WOMEN ENTREPRENEURSHIP DAY (WED) tous les deux ans en novembre depuis 2015, et le SUPER WOMEN LEADERSHIP CONFERENCE (SWLC) chaque mois de mars en marge de la Journée internationale des droits des femmes.",
    members: [],
    recipients: []
  },
  {
    id: 2,
    name: "Commission BEAUTIFUL ROSES",
    slogan: "Entrepreneuriat & soutien aux malades du cancer",
    icon: "heart",
    color: "#e76f51",
    description: "En partenariat avec la LISCA depuis 2017, JEADER dispense des cours en entrepreneuriat aux malades du cancer à travers l'initiative BEAUTIFUL ROSES.",
    members: [],
    recipients: []
  },
  {
    id: 3,
    name: "Commission WED",
    slogan: "Women Entrepreneurship Day",
    icon: "calendar-heart",
    color: "#6C4AB6",
    description: "Événement phare organisé tous les deux ans en novembre depuis 2015 — célébration et promotion de l'entrepreneuriat féminin au Sénégal.",
    members: [],
    recipients: []
  },
  {
    id: 4,
    name: "Commission SWLC",
    slogan: "Super Women Leadership Conference",
    icon: "users",
    color: "#0B3C5D",
    description: "Conférence organisée chaque mars en marge de la Journée internationale des droits des femmes — leadership féminin, réseautage et partage d'expériences.",
    members: [],
    recipients: []
  },
  {
    id: 5,
    name: "Commission Communication",
    slogan: "Faire entendre la voix des femmes",
    icon: "megaphone",
    color: "#2d6a4f",
    description: "Communication institutionnelle, médias et diffusion des actions JEADER.",
    members: [],
    recipients: []
  },
  {
    id: 6,
    name: "Commission Plaidoyer",
    slogan: "Défendre les droits des femmes",
    icon: "scale",
    color: "#fb8500",
    description: "Plaidoyer auprès des institutions pour l'égalité de genre et l'autonomisation économique des femmes.",
    members: [],
    recipients: []
  },
  {
    id: 7,
    name: "Commission Formation",
    slogan: "Renforcer les capacités",
    icon: "book-open",
    color: "#7209b7",
    description: "Formations, ateliers et renforcement des capacités des femmes entrepreneures.",
    members: [],
    recipients: []
  },
  {
    id: 8,
    name: "Commission Partenariats",
    slogan: "Construire des alliances",
    icon: "handshake",
    color: "#1d3557",
    description: "Développement des partenariats nationaux et internationaux.",
    members: [],
    recipients: []
  },
  {
    id: 9,
    name: "Commission Jeunesse",
    slogan: "Préparer la relève",
    icon: "graduation-cap",
    color: "#52b788",
    description: "Mentorat et accompagnement des jeunes filles et femmes en début de parcours.",
    members: [],
    recipients: []
  }
];

/* ============================================================================
   ÉVÉNEMENTS
   ============================================================================ */
const EVENTS = [
  { id: 1, title: "Women Entrepreneurship Day (WED)",           date: "Novembre (biennal)", year: 2025, image: "assets/images/events/women-entrepreneurship.jpg", description: "Célébration et promotion de l'entrepreneuriat féminin au Sénégal, organisée tous les deux ans depuis 2015." },
  { id: 2, title: "Super Women Leadership Conference (SWLC)",   date: "Mars (annuel)",      year: 2026, image: "assets/images/events/super-women.jpg",             description: "Conférence annuelle en marge de la Journée internationale des droits des femmes." },
  { id: 3, title: "BEAUTIFUL ROSES",                            date: "Continu",            year: 2026, image: "assets/images/events/beautiful-roses.jpg",        description: "Programme d'entrepreneuriat destiné aux malades du cancer en partenariat avec la LISCA depuis 2017." },
  { id: 4, title: "Missions de terrain",                        date: "Tout au long de l'année", year: 2026, image: "assets/images/events/transmission.jpg",       description: "Missions de terrain pour rencontrer les femmes entrepreneures dans les 14 régions." },
  { id: 5, title: "Célébration Tabaski",                        date: "Tabaski",            year: 2026, image: "assets/images/events/tabaski-ly.jpg",              description: "Actions sociales et festives autour de la Tabaski." },
  { id: 6, title: "Excellence JEADER",                          date: "Annuel",             year: 2026, image: "assets/images/events/excellent.jpg",               description: "Cérémonie de distinction des femmes d'exception." },
  { id: 7, title: "Safari solidaire",                           date: "Annuel",             year: 2026, image: "assets/images/events/safari.jpg",                  description: "Sortie solidaire avec les membres de la communauté JEADER." },
  { id: 8, title: "Rwanda — Mission régionale",                 date: "2025",               year: 2025, image: "assets/images/events/rwanda.jpg",                  description: "Mission de renforcement des capacités au Rwanda." },
  { id: 9, title: "Communauté JEADER",                          date: "Continu",            year: 2026, image: "assets/images/events/annie-spratt.jpg",            description: "Actions de la communauté JEADER au quotidien." }
];

/* ============================================================================
   10 PARTENAIRES
   ============================================================================ */
const PARTNERS = [
  { id: 1,  name: "ANSD — Agence Nationale de la Statistique et de la Démographie", logo: "assets/images/partners/ansd.jpg",           url: "https://www.ansd.sn",  description: "Source officielle de toutes les statistiques nationales utilisées." },
  { id: 2,  name: "Banque Mondiale",                                                  logo: "assets/images/partners/banque-mondiale.jpg",url: "https://www.banquemondiale.org", description: "Référence internationale pour les indicateurs de développement." },
  { id: 3,  name: "DGPREBATUS",                                                       logo: "assets/images/partners/dgprebatus.jpg",     url: "",                     description: "Direction Générale de la Prévision et des Études / BAT-USA." },
  { id: 4,  name: "JEADER",                                                           logo: "assets/images/partners/jeader.jpg",         url: "https://www.jeader.defarsci.fr/", description: "Organisation porteuse du projet JIGEENINDEX." },
  { id: 5,  name: "OIT — Organisation Internationale du Travail",                     logo: "assets/images/partners/oit.jpg",            url: "https://www.ilo.org",  description: "Référence pour les indicateurs de travail décent." },
  { id: 6,  name: "OMS — Organisation Mondiale de la Santé",                          logo: "assets/images/partners/oms.jpg",            url: "https://www.who.int",  description: "Référence pour les indicateurs de santé." },
  { id: 7,  name: "ONU — Nations Unies",                                              logo: "assets/images/partners/onu.jpg",            url: "https://www.un.org",   description: "Cadre international des droits des femmes." },
  { id: 8,  name: "ONU Femmes",                                                       logo: "assets/images/partners/onu-femmes.jpg",     url: "https://www.unwomen.org", description: "Agence dédiée à l'égalité de genre et l'autonomisation des femmes." },
  { id: 9,  name: "UNICEF",                                                           logo: "assets/images/partners/unicef.jpg",         url: "https://www.unicef.org", description: "Fonds des Nations Unies pour l'enfance." },
  { id: 10, name: "UNFPA",                                                            logo: "assets/images/partners/unfpa.jpg",          url: "https://www.unfpa.org", description: "Fonds des Nations Unies pour la population." }
];

/* ============================================================================
   BIBLIOTHÈQUE / PUBLICATIONS
   ============================================================================ */
const LIBRARY = [
  { id: 1, title: "RGPH-5 2023 — Recensement Général de la Population et de l'Habitat", author: "ANSD", year: 2023, category: "Recensement", description: "Cinquième Recensement Général de la Population et de l'Habitat — données de référence pour la population et les conditions de vie." },
  { id: 2, title: "EDS-Continue 2023 — Enquête Démographique et de Santé",              author: "ANSD / ICF", year: 2023, category: "Santé", description: "Enquête démographique et de santé continue — indicateurs de santé maternelle, infantile et de nutrition." },
  { id: 3, title: "EHCVM 2021 — Enquête Harmonisée sur les Conditions de Vie des Ménages", author: "ANSD", year: 2021, category: "Conditions de vie", description: "Enquête harmonisée sur les conditions de vie des ménages — pauvreté et inégalités." },
  { id: 4, title: "ESPS 2018 — Enquête Sénégalaise Auprès des Ménages",                author: "ANSD", year: 2018, category: "Conditions de vie", description: "Enquête sénégalaise auprès des ménages — référence pour les taux de pauvreté régionaux." },
  { id: 5, title: "ENES — Enquête Nationale sur l'Emploi au Sénégal",                  author: "ANSD", year: 2025, category: "Emploi", description: "Enquête nationale sur l'emploi — marché du travail et statistiques d'emploi." },
  { id: 6, title: "ENR-VFFS 2023-2024 — Enquête Nationale sur les Violences Faites aux Femmes et aux Filles", author: "ANSD / ONU Femmes", year: 2024, category: "Violences", description: "Enquête nationale de référence sur les violences basées sur le genre au Sénégal." },
  { id: 7, title: "ENREVG 2025 — Enquête Nationale sur les Revenus et les Violences Basées sur le Genre", author: "ANSD", year: 2025, category: "Violences", description: "Enquête nationale sur les revenus et les violences basées sur le genre." },
  { id: 8, title: "BADIS 2023 — Base de Données Intégrée pour le Suivi des Indicateurs Sociaux", author: "ANSD", year: 2023, category: "Indicateurs sociaux", description: "Base de données intégrée des indicateurs sociaux pour le suivi des ODD." }
];

/* ============================================================================
   OPPORTUNITÉS
   ============================================================================ */
const OPPORTUNITIES = [
  { id: 1, title: "Bénévolat",              icon: "heart",       description: "Rejoignez la communauté JEADER et participez aux actions de terrain au service des femmes.",              action: "contact" },
  { id: 2, title: "Stage",                  icon: "briefcase",   description: "Stages rémunérés ou académiques dans les domaines de la communication, du plaidoyer et de la formation.", action: "contact" },
  { id: 3, title: "Partenariat",            icon: "handshake",   description: "Vous êtes une organisation et souhaitez contribuer à JIGEENINDEX ? Proposez un partenariat.",             action: "contact" },
  { id: 4, title: "Don",                    icon: "gift",        description: "Soutenez financièrement les programmes JEADER.",                                                           action: "contact" },
  { id: 5, title: "Proposer un projet",     icon: "lightbulb",   description: "Vous avez une idée ? Proposez-la à la communauté JEADER.",                                                  action: "contact" },
  { id: 6, title: "Rejoindre une commission", icon: "users",     description: "Participez aux activités d'une des 9 commissions JEADER.",                                                   action: "commissions" }
];

/* ============================================================================
   EXPORT GLOBAL
   ============================================================================ */
window.JIGEEN = { PILLARS, INDICATORS, REGIONS, RECIPIENTS, COMMISSIONS, EVENTS, PARTNERS, LIBRARY, OPPORTUNITIES };