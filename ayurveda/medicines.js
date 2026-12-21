/**
 * AyurVeda Traditional Medicines Dataset
 * Covers classical polyherbal formulations, minerals & natural substances,
 * and traditional Ayurvedic therapies & practices.
 *
 * Note: All descriptions reflect classical texts and traditional Indian knowledge
 * and are presented strictly for educational and cultural preservation purposes.
 */
const medicines = [
  {
    id: 1,
    name: "Triphala",
    indianName: "Triphala Churna (Sanskrit/Hindi — 'Three Fruits')",
    type: "Formulations",
    shortDescription:
      "Classical three-fruit herbal blend combining Amalaki, Bibhitaki, and Haritaki, revered as a foundational Rasayana formulation.",
    description:
      "Triphala is one of the best-known polyherbal preparations in classical Ayurveda, composed of three dried native fruits: Amalaki (Phyllanthus emblica), Bibhitaki (Terminalia bellirica), and Haritaki (Terminalia chebula). Documented in foundational treatises like the Charaka Samhita and Sushruta Samhita, it exemplifies the Ayurvedic principle of synergistic formulation.",
    origin:
      "Blend of three dried fruits: Amalaki (Indian Gooseberry), Bibhitaki, and Haritaki",
    traditionalUses: [
      "Traditionally used in classical routines to support gentle digestive harmony",
      "Traditionally believed to help balance all three doshas (Vata, Pitta, and Kapha)",
      "Historically valued in Ayurvedic texts as a Rasayana (rejuvenative) preparation",
      "Traditionally prepared as warm herbal decoctions for external washes and cleansing"
    ],
    culturalSignificance:
      "Reflecting the Ayurvedic emphasis on holistic balance rather than single-ingredient isolation, Triphala has been handed down across generations as a household staple mentioned in medieval and classical Indian compendia.",
    image: "images/triphala.jpg",
    fallbackColor: "#6d5c38"
  },
  {
    id: 2,
    name: "Chyawanprash",
    indianName: "Chyavanaprasha Avaleha (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Traditional dark spiced herbal jam centered around Amla pulp, ghee, honey, and aromatic botanicals.",
    description:
      "Chyawanprash is a traditional Ayurvedic avaleha (nutritive herbal jam) whose base is cooked Amla (Indian gooseberry) pulp combined with clarified butter (ghee), sesame oil, honey, jaggery or cane sugar, and dozens of aromatic herbs and spices such as cardamom, cinnamon, and ashwagandha.",
    origin:
      "Amla fruit pulp base blended with ghee, honey, jaggery, and classical herbs and spices",
    traditionalUses: [
      "Traditionally used during autumn and winter seasons as a daily nutritive tonic",
      "Traditionally believed to support natural vitality, stamina, and seasonal resilience",
      "Historically valued in classical texts as a rejuvenative preparation for all ages",
      "Traditionally paired with warm milk in Indian household winter routines"
    ],
    culturalSignificance:
      "Named after the Vedic sage Chyavana in ancient lore recorded in the Charaka Samhita, Chyawanprash remains one of the most enduring culinary-medicinal traditions still prepared in Indian homes and pharmacies today.",
    image: "images/chyawanprash.jpg",
    fallbackColor: "#5c3b28"
  },
  {
    id: 3,
    name: "Trikatu",
    indianName: "Trikatu Churna (Sanskrit/Hindi — 'Three Pungents')",
    type: "Formulations",
    shortDescription:
      "Warming three-spice formulation combining dried ginger, black pepper, and Indian long pepper.",
    description:
      "Trikatu—literally meaning 'three acrids' or 'three pungents'—is a classic warming spice trio made from equal parts of Shunthi (dried ginger), Maricha (black pepper), and Pippali (long pepper). It frequently appears in traditional Indian kitchen spice lore and classical Ayurvedic compendia.",
    origin:
      "Equal blend of Shunthi (Zingiber officinale), Maricha (Piper nigrum), and Pippali (Piper longum)",
    traditionalUses: [
      "Traditionally used to kindle digestive warmth (Agni) in classical dietary traditions",
      "Traditionally believed to support respiratory comfort during cold and damp weather",
      "Historically included in multi-herb blends to enhance bio-assimilation of other botanicals",
      "Traditionally mixed with honey or warm water in folk winter preparations"
    ],
    culturalSignificance:
      "Trikatu highlights the close connection between Indian spice trade heritage and Ayurveda—combining Malabar black pepper, Himalayan-foothill long pepper, and ginger into a single pan-Indian formulation.",
    image: "images/trikatu.jpg",
    fallbackColor: "#7a4e2d"
  },
  {
    id: 4,
    name: "Dashamoola",
    indianName: "Dashamoola Kwatha (Sanskrit/Hindi — 'Ten Roots')",
    type: "Formulations",
    shortDescription:
      "Classical ten-root decoction blend traditionally prepared from five tree roots and five shrub roots.",
    description:
      "Dashamoola ('ten roots') is a major classical Ayurvedic group comprising Brihat Panchamoola (roots of five large medicinal trees including Bilva/Bael, Agnimantha, Shyonaka, Patala, and Gambhari) and Laghu Panchamoola (roots of five smaller herbs and shrubs including Shalaparni, Prishniparni, Brihati, Kantakari, and Gokshura).",
    origin:
      "Classical combination of roots from five medicinal trees (Brihat Panchamoola) and five shrubs (Laghu Panchamoola)",
    traditionalUses: [
      "Traditionally prepared as decoctions (kwatha) and medicated oils in classical practice",
      "Traditionally believed in Ayurveda to soothe and ground elevated Vata dosha",
      "Historically valued in traditional postpartum rest and comfort routines",
      "Traditionally used as a base ingredient in classical herbalized oils and enema therapies"
    ],
    culturalSignificance:
      "Mentioned in the Charaka Samhita and Ashtanga Hridaya, Dashamoola reflects ancient Indian botanical taxonomy and sustainable forest knowledge connecting tree and shrub ecosystems.",
    image: "images/dashamoola.jpg",
    fallbackColor: "#6e5c42"
  },
  {
    id: 5,
    name: "Shilajit",
    indianName: "Shilajatu / Shilajit (Sanskrit/Hindi — 'Conqueror of Mountains')",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Dark mineral-rich natural exudate historically gathered from high-altitude Himalayan rock crevices.",
    description:
      "Shilajit is a tar-like, mineral-rich organic-humic substance that oozes during warm summer months from sedimentary rock layers in high mountain ranges such as the Himalayas, Karakoram, and Altai. Formed over centuries from decomposed plant matter and minerals, it undergoes traditional purification (Shodhana) before use in classical Rasa Shastra.",
    origin:
      "Natural mineral-humic exudate collected from high-altitude Himalayan rock formations",
    traditionalUses: [
      "Traditionally valued in classical Rasayana literature as a mineral-rich rejuvenative substance",
      "Traditionally believed to support stamina, endurance, and general vitality",
      "Historically referenced in Sushruta Samhita and Charaka Samhita after traditional purification",
      "Traditionally combined with milk or herbal decoctions in classical preparations"
    ],
    culturalSignificance:
      "Known poetically in Sanskrit as 'Shilajatu' (rock-born) and referenced in ancient treatises as a gift of the Himalayas, Shilajit illustrates traditional Indian mineral-botanical classification (Rasa Shastra).",
    safetyNote:
      "Important Safety Note: Raw or unpurified Shilajit can vary widely in quality, purity, and heavy-metal content. It should only be considered in properly purified form and under the guidance of a qualified healthcare or Ayurvedic professional.",
    image: "images/shilajit.jpg",
    fallbackColor: "#3e3a35"
  },
  {
    id: 6,
    name: "Honey / Madhu",
    indianName: "Madhu / Shahad (Sanskrit/Hindi)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Natural floral nectar revered in classical texts as both a nourishing food and a traditional herbal carrier (Anupana).",
    description:
      "Madhu (raw natural honey) holds a distinct place in Ayurveda as a precious natural substance collected from forest and meadow blossoms. Classical treatises classify eight varieties of honey based on bee species and floral origin, emphasizing that honey should never be heated or cooked.",
    origin:
      "Natural floral nectar gathered and transformed by honeybees across forests and meadows",
    traditionalUses: [
      "Traditionally used as an Anupana (carrier substance) mixed with herbal powders like Trikatu or Sitopaladi",
      "Traditionally believed to soothe throat dryness and seasonal irritation",
      "Historically used externally in classical cleansing and soothing preparations",
      "Traditionally valued for balancing Kapha when consumed raw and unheated"
    ],
    culturalSignificance:
      "Celebrated as one of the five sacred nectars in Panchamrita offerings during Indian ceremonies, Madhu symbolizes sweetness, purity, and the ancient Indian reverence for pollinators and forest biodiversity.",
    image: "images/honey.jpg",
    fallbackColor: "#b87a24"
  },
  {
    id: 7,
    name: "Cow Ghee / Go Ghrita",
    indianName: "Go Ghrita / Desi Ghee (Sanskrit/Hindi)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Clarified butter traditionally infused with herbs (Ghrita) and esteemed in Ayurveda as a nourishing lipid medium.",
    description:
      "Go Ghrita—clarified butter traditionally prepared from cultured cow milk curd—is prized in both Indian kitchens and Ayurvedic pharmaceutics. In classical texts, ghee serves as a lipophilic base for medicated preparations (Ghrita kalpana) such as Brahmi Ghrita and Triphala Ghrita.",
    origin:
      "Clarified butter prepared from cultured cow milk (often infused with decoctions in classical Ghrita)",
    traditionalUses: [
      "Traditionally used as a carrier base (Sneha) to infuse lipid-soluble botanical compounds",
      "Traditionally believed to nourish digestion, memory, and bodily tissues (Ojas)",
      "Historically used in Nasya (nasal drops) and Abhyanga routines in classical care",
      "Traditionally applied to soothe dry lips, skin, and tired eyes in folk households"
    ],
    culturalSignificance:
      "Sacred in Vedic rituals, temple lamps, and festive feasts, Go Ghrita embodies the traditional Indian reverence for pastoral ecology and the synergy between daily cuisine and restorative care.",
    image: "images/ghee.jpg",
    fallbackColor: "#c49b33"
  },
  {
    id: 8,
    name: "Rock Salt / Saindhava Lavana",
    indianName: "Sendha Namak (Hindi), Saindhava Lavana (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Unrefined crystalline mineral salt from the Sindh/Punjab salt ranges, prized in Ayurveda as the mildest culinary salt.",
    description:
      "Saindhava Lavana—literally 'salt from the region of Sindhu'—is a natural pink-to-white crystalline halite mineral mined from ancient evaporite deposits in the Indian subcontinent. Among the five classical salts (Panchalavana) listed in Ayurveda, Saindhava is uniquely regarded as cooling and gentle.",
    origin:
      "Naturally occurring crystalline halite rock salt historically sourced from the Sindhu region",
    traditionalUses: [
      "Traditionally used in Indian fasting (Vrat) meals and everyday digestive spice mixes",
      "Traditionally believed to support appetite and digestion without aggravating Pitta",
      "Historically dissolved in warm water for traditional throat gargles and foot soaks",
      "Traditionally combined with ginger or lemon juice before meals in folk customs"
    ],
    culturalSignificance:
      "Prepared for centuries in festival fasting cuisines across India, Sendha Namak demonstrates the careful mineral taxonomy preserved in classical Ayurvedic pharmacology.",
    image: "images/rock-salt.jpg",
    fallbackColor: "#b57c74"
  },
  {
    id: 9,
    name: "Panchakarma",
    indianName: "Panchakarma (Sanskrit/Hindi — 'Five Actions')",
    type: "Therapies & Practices",
    shortDescription:
      "Classical five-fold Ayurvedic cleansing and restorative therapy system practiced under trained supervision.",
    description:
      "Panchakarma ('five actions') is Ayurveda's classical system of seasonal and restorative purification therapies, preceded by preparatory oilation (Snehana) and gentle steam (Swedana). The five traditional procedures—Vamana, Virechana, Basti, Nasya, and Raktamokshana—were systematically documented in the Charaka and Sushruta Samhitas.",
    origin:
      "Classical five-part therapeutic framework developed within traditional Ayurvedic clinical lineages",
    traditionalUses: [
      "Traditionally practiced during seasonal transitions (Ritucharya) to restore bodily equilibrium",
      "Traditionally believed to support deep relaxation, digestive reset, and doshic harmony",
      "Historically preceded by warm oil therapies (Snehana) and herbal steam (Swedana)",
      "Traditionally tailored individually to a person's constitution (Prakriti) by trained Vaidyas"
    ],
    culturalSignificance:
      "Preserved vividly in Kerala's Ashtavaidya lineage and Ayurvedic institutions across India, Panchakarma represents one of the world's oldest continuous holistic therapeutic traditions.",
    image: "images/panchakarma.jpg",
    fallbackColor: "#4b6948"
  },
  {
    id: 10,
    name: "Abhyanga",
    indianName: "Abhyanga / Taila Abhyanga (Sanskrit/Hindi)",
    type: "Therapies & Practices",
    shortDescription:
      "Traditional daily or seasonal warm herbal-oil body massage celebrated in Dinacharya (daily wellness routines).",
    description:
      "Abhyanga is the traditional practice of massaging warm sesame, coconut, or herb-infused oil over the body using rhythmic, soothing strokes before bathing. Recommended in classical texts like the Ashtanga Hridaya as part of Dinacharya (daily routine), it emphasizes self-care and sensory grounding.",
    origin:
      "Warm sesame, coconut, or herbalized oils applied through traditional rhythmic massage techniques",
    traditionalUses: [
      "Traditionally practiced in the morning or during festivals like Diwali (Abhyanga Snana)",
      "Traditionally believed to nourish skin suppleness, soothe fatigue, and calm Vata",
      "Historically used in newborn and postpartum family care traditions across India",
      "Traditionally followed by a warm herbal bath to support restful sleep and comfort"
    ],
    culturalSignificance:
      "Deeply embedded in Indian family life—from Naraka Chaturdashi morning oil baths to grandmothers' traditional baby massages—Abhyanga preserves preventive wellness as an accessible household ritual.",
    image: "images/abhyanga.jpg",
    fallbackColor: "#8c693e"
  },
  {
    id: 11,
    name: "Sitopaladi Churna",
    indianName: "Sitopaladi Churna (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Sweet, aromatic five-ingredient classical powder blending rock sugar, bamboo manna, long pepper, cardamom, and cinnamon.",
    description:
      "Sitopaladi Churna is a classic, gentle-tasting Ayurvedic powder formulation composed of Mishri (crystallized sugar), Vanshalochan (bamboo manna), Pippali (long pepper), Elaichi (green cardamom), and Dalchini (cinnamon). Known for its pleasant aroma and mild warmth, it has been passed down in Indian family wellness traditions for generations.",
    origin:
      "Five-part herbal-spice blend: Mishri (rock candy sugar), Vanshalochan, Pippali, Cardamom, and Cinnamon",
    traditionalUses: [
      "Traditionally mixed with raw honey or ghee during seasonal weather transitions",
      "Traditionally believed to soothe throat dryness and support comfortable breathing",
      "Historically valued as a gentle formulation suitable for seasonal Kapha balance",
      "Traditionally used in household winter care routines"
    ],
    culturalSignificance:
      "Recorded in classical Ayurvedic compendia such as the Sharangadhara Samhita, Sitopaladi Churna reflects the art of balancing warming spices with soothing sweet carriers.",
    image: "images/sitopaladi.jpg",
    fallbackColor: "#9c7c52"
  },
  {
    id: 12,
    name: "Hingvashtak Churna",
    indianName: "Hingvashtak Churna (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Savory eight-spice digestive powder combining roasted asafoetida (hing) with Trikatu, cumin, ajwain, and rock salt.",
    description:
      "Hingvashtak Churna is a time-tested eight-ingredient spice powder containing Shuddha Hingu (ghee-roasted asafoetida), dried ginger, black pepper, long pepper, ajwain, white cumin, black cumin, and Saindhava Lavana (rock salt). Its savory aroma mirrors everyday Indian dal tempering.",
    origin:
      "Eight-ingredient blend of roasted Hing (asafoetida), Trikatu, Ajwain, Cumin, Black Cumin, and Rock Salt",
    traditionalUses: [
      "Traditionally paired with the first morsel of warm rice and ghee at mealtimes",
      "Traditionally believed to kindle digestive fire (Agni) and ease occasional bloating",
      "Historically valued for supporting comfortable digestion of heavy or legume-rich meals",
      "Traditionally used in classical Vata-balancing dietary practices"
    ],
    culturalSignificance:
      "Documented in classical Ayurvedic manuals such as the Bhaishajya Ratnavali, Hingvashtak showcases how Indian culinary spices double as traditional digestive allies.",
    image: "images/hingvashtak.jpg",
    fallbackColor: "#8c693c"
  },
  {
    id: 13,
    name: "Avipattikara Churna",
    indianName: "Avipattikara Churna (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Cooling spiced herbal powder blending clove, cardamom, Triphala, ginger, and rock sugar to soothe excess digestive heat.",
    description:
      "Avipattikara Churna is a well-known classical Ayurvedic powder formulation containing clove (Lavanga), cardamom, bay leaf, Triphala, Trikatu, Trivrit, nutgrass, and Mishri (rock sugar). Unlike purely heating spice mixes, it is thoughtfully balanced to cool and soothe Pitta.",
    origin:
      "Multi-herb cooling blend including Clove, Cardamom, Triphala, Trikatu, Trivrit, and Mishri",
    traditionalUses: [
      "Traditionally used in classical routines aimed at soothing excess Pitta and acidity",
      "Traditionally believed to support calm, comfortable post-meal digestion",
      "Historically valued for promoting gentle regularity without harsh heating",
      "Traditionally taken with cool or room-temperature water in traditional customs"
    ],
    culturalSignificance:
      "Compiled in classical post-Samhita pharmacopoeias like the Bhaishajya Ratnavali, Avipattikara Churna illustrates Ayurveda's nuanced approach to balancing digestive warmth and coolness.",
    image: "images/avipattikara.jpg",
    fallbackColor: "#755a44"
  },
  {
    id: 14,
    name: "Mahasudarshan Churna",
    indianName: "Mahasudarshan Churna (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Complex multi-herb bitter powder featuring Chirayta, Guduchi, Turmeric, Triphala, and aromatic roots.",
    description:
      "Mahasudarshan Churna is one of Ayurveda's most comprehensive polyherbal bitter powders, traditionally uniting over forty dried botanicals centered around Swertia chirata (Kiratatikta), Giloy, Neem bark, Turmeric, Kutki, and Triphala. Its crisp bitter profile embodies the classical Tikta taste.",
    origin:
      "Classical polyherbal bitter blend centered around Kiratatikta (Chirayta), Giloy, Neem, Kutki, and Triphala",
    traditionalUses: [
      "Traditionally used during monsoon and seasonal transitions to support natural resilience",
      "Traditionally believed to cool excess Pitta heat and balance all three doshas",
      "Historically valued in classical texts for maintaining seasonal comfort",
      "Traditionally prepared as warm herbal infusions or decoctions"
    ],
    culturalSignificance:
      "Named 'Sudarshana' (auspicious vision) in classical texts such as the Sharangadhara Samhita, this formulation preserves centuries of synergistic Indian herb blending.",
    image: "images/mahasudarshan.jpg",
    fallbackColor: "#576840"
  },
  {
    id: 15,
    name: "Triphala Guggulu",
    indianName: "Triphala Guggulu (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Classical resinous preparation combining Triphala fruits and Pippali bound into purified Guggul resin.",
    description:
      "Triphala Guggulu unites the rejuvenative three-fruit blend of Triphala and warming Pippali (long pepper) with Shuddha Guggulu (purified Commiphora wightii oleo-gum-resin). In classical pharmacology, pounding the dry powders with warm softened Guggul creates a cohesive herbal preparation.",
    origin:
      "Combination of Triphala (Amalaki, Bibhitaki, Haritaki), Pippali, and purified Guggul resin",
    traditionalUses: [
      "Traditionally used in classical Ayurveda to support joint comfort and tissue clarity",
      "Traditionally believed to assist healthy metabolic flow and Kapha balance",
      "Historically valued in classical surgical and restorative treatises",
      "Traditionally paired with warm water or herbal decoctions in classical routines"
    ],
    culturalSignificance:
      "Described in the Sharangadhara Samhita and classical surgical traditions, Triphala Guggulu demonstrates the traditional craft of combining aromatic tree resins with dried fruits.",
    image: "images/triphala-guggulu.jpg",
    fallbackColor: "#634b35"
  },
  {
    id: 16,
    name: "Ashwagandharishta",
    indianName: "Ashwagandharishta (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Traditional fermented herbal tonic prepared from Ashwagandha root decoction, jaggery, and Dhataki flowers.",
    description:
      "Ashwagandharishta is a classical Ayurvedic fermented liquid preparation (Arishta) brewed from Ashwagandha roots, Safed Musli, Manjistha, Haritaki, Turmeric, and aromatic spices sweetened with jaggery or honey. Note: Traditional arishtas undergo natural self-fermentation using Dhataki (Woodfordia fruticosa) flowers and therefore contain a mild level of naturally generated alcohol.",
    origin:
      "Fermented decoction of Ashwagandha roots, supporting botanicals, jaggery, and Dhataki blossoms",
    traditionalUses: [
      "Traditionally used in classical Rasayana routines to support stamina and steadiness",
      "Traditionally believed to soothe everyday fatigue and promote restful balance",
      "Historically valued as a restorative tonic following periods of exertion",
      "Traditionally prepared by natural fermentation for long shelf stability without synthetic preservatives"
    ],
    culturalSignificance:
      "Recorded in the Bhaishajya Ratnavali, Ashwagandharishta showcases the ancient Indian fermentation science of Sandhana Kalpana—where natural yeast on Dhataki flowers gently transforms herbal decoctions.",
    image: "images/ashwagandharishta.jpg",
    fallbackColor: "#5e3d2d"
  },
  {
    id: 17,
    name: "Arjunarishta",
    indianName: "Arjunarishta / Parthadyarishta (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Classical fermented tonic brewed from Terminalia arjuna bark, dried grapes, Mahua flowers, and jaggery.",
    description:
      "Arjunarishta (also called Parthadyarishta) is a traditional liquid preparation made by boiling Arjuna tree bark with raisins (Draksha) and Mahua flowers, then fermenting the cooled decoction with jaggery and Dhataki blossoms. Note: Like all traditional arishtas, it is self-fermented and naturally contains a small percentage of fermentation-derived alcohol.",
    origin:
      "Fermented decoction of Terminalia arjuna bark, dried grapes, Madhuka flowers, and jaggery",
    traditionalUses: [
      "Traditionally used in classical Ayurveda as a supportive tonic for heart strength and vitality",
      "Traditionally believed to support healthy circulation and physical endurance",
      "Historically valued for soothing fatigue and supporting respiratory comfort",
      "Traditionally fermented in earthen or wooden vessels for natural preservation"
    ],
    culturalSignificance:
      "Preserved in the Bhaishajya Ratnavali, Arjunarishta links riverside Arjuna forestry with India's classical Sandhana Kalpana fermentation heritage.",
    image: "images/arjunarishta.jpg",
    fallbackColor: "#6e4234"
  },
  {
    id: 18,
    name: "Brahmi Ghrita",
    indianName: "Brahmi Ghrita (Sanskrit/Hindi)",
    type: "Formulations",
    shortDescription:
      "Traditional medicated cow ghee slow-simmered with fresh Brahmi juice, Vacha, Kushtha, and Shankhapushpi.",
    description:
      "Brahmi Ghrita is a classical Ayurvedic Sneha Kalpana (medicated lipid preparation) made by gently simmering cultured cow ghee with fresh Brahmi (Bacopa monnieri) juice and herbs like Shankhapushpi and Vacha until all moisture evaporates, infusing the botanical essence into the clarified butter.",
    origin:
      "Clarified cow ghee slow-infused with fresh Brahmi juice, Shankhapushpi, Vacha, and aromatic herbs",
    traditionalUses: [
      "Traditionally used in classical Medhya Rasayana routines to support memory and focus",
      "Traditionally believed to calm mental agitation and nourish nervous system tissues",
      "Historically valued for supporting clear speech and contemplative steadiness",
      "Traditionally incorporated into warm milk or morning dietary customs"
    ],
    culturalSignificance:
      "Documented in the Charaka Samhita and Ashtanga Hridaya, Brahmi Ghrita exemplifies the classical Ayurvedic technique of using ghee as a lipid carrier for delicate herbs.",
    image: "images/brahmi-ghrita.jpg",
    fallbackColor: "#8f853b"
  },
  {
    id: 19,
    name: "Jaggery / Guda",
    indianName: "Gud (Hindi), Guda (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Unrefined golden-brown sugarcane sweetener prized in Indian kitchens and classical formulations for gentle warmth and minerals.",
    description:
      "Guda (jaggery) is a traditional non-centrifugal sweetener produced by boiling and clarifying fresh sugarcane juice in wide iron pans without chemical bleaching. Retaining trace natural molasses and minerals, aged jaggery (Purana Guda) holds a special place in Ayurveda over refined white sugar.",
    origin:
      "Unrefined evaporated sugarcane (or palm) juice traditionally clarified in wide pans",
    traditionalUses: [
      "Traditionally eaten in small pieces after meals to support comfortable digestion",
      "Traditionally blended with ginger, sesame seeds, or Neem blossoms during seasonal festivals",
      "Traditionally used as a natural base in fermented arishtas and herbal laddus",
      "Historically valued in classical texts for nourishing strength and soothing Vata"
    ],
    culturalSignificance:
      "Referenced in the Sushruta Samhita and Bhavaprakasha, Gud is integral to harvest festivals like Makar Sankranti (til-gul) and Ugadi, symbolizing warmth and goodwill.",
    image: "images/jaggery.jpg",
    fallbackColor: "#9c6228"
  },
  {
    id: 20,
    name: "Sesame Oil / Tila Taila",
    indianName: "Til ka Tel (Hindi), Tila Taila (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Warming, nutrient-rich oil pressed from sesame seeds, considered the gold-standard base oil in Ayurvedic bodywork.",
    description:
      "Tila Taila—cold-pressed oil from black or white sesame seeds—is so foundational to classical Ayurveda that the very Sanskrit word for oil ('Taila') derives from 'Tila' (sesame). Warm, penetrating, and grounding, it serves as the primary base for classical herbalized massage oils.",
    origin:
      "Cold-pressed oil extracted from Sesamum indicum (sesame) seeds",
    traditionalUses: [
      "Traditionally used warm for Abhyanga body massage and seasonal Vata grounding",
      "Traditionally used for Kavala and Gandusha (oil swishing) oral care rituals",
      "Historically chosen as the chief lipid carrier for medicated Ayurvedic tailas",
      "Traditionally believed to nourish dry skin, joints, and hair roots"
    ],
    culturalSignificance:
      "Praised in the Charaka Samhita as the supreme vegetable oil for external and classical therapeutic preparations, Tila Taila remains ubiquitous in Indian homes and temples.",
    image: "images/sesame-oil.jpg",
    fallbackColor: "#9e7c38"
  },
  {
    id: 21,
    name: "Coconut Oil / Narikela Taila",
    indianName: "Nariyal ka Tel (Hindi), Narikela Taila (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Cooling, fragrant tropical oil pressed from mature coconuts, central to South Indian hair care and soothing skin traditions.",
    description:
      "Narikela Taila is extracted from the white kernel of mature coconuts (Cocos nucifera) grown abundantly along India's coastal belts. Naturally cooling and mild, it is widely used both in coastal regional cooking and as a soothing base for summer herbal infusions with hibiscus or curry leaves.",
    origin:
      "Pressed oil from mature Cocos nucifera (coconut) kernels",
    traditionalUses: [
      "Traditionally infused with hibiscus, curry leaves, or Bhringraj for scalp and hair nourishment",
      "Traditionally used for cooling Abhyanga massages in warm coastal climates",
      "Traditionally believed to soothe sun-warmed, sensitive, or dry skin",
      "Historically used in South Indian oil pulling and infant skin-care traditions"
    ],
    culturalSignificance:
      "Known as 'Kalpavriksha' (tree of abundance), the coconut palm supplies Narikela Taila across Kerala, Tamil Nadu, and coastal Karnataka as an everyday wellness essential.",
    image: "images/coconut-oil.jpg",
    fallbackColor: "#75825e"
  },
  {
    id: 22,
    name: "Takra (traditional buttermilk)",
    indianName: "Chaas / Mattha (Hindi), Takra (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Lightly churned yogurt-and-water beverage seasoned with cumin and rock salt, hailed in Ayurveda as a digestive nectar.",
    description:
      "Takra is freshly churned curd diluted with water (with butterfat removed) and traditionally seasoned with roasted cumin, coriander leaves, ginger, or rock salt. Unlike heavy milk or cold yogurt, churned Takra is light, hydrating, and easily assimilated.",
    origin:
      "Freshly churned cultured milk curd diluted with water and seasoned with digestive spices",
    traditionalUses: [
      "Traditionally consumed at lunchtime to support comfortable post-meal digestion",
      "Traditionally believed to cool summer heat while remaining light on the stomach",
      "Historically used as an Anupana (carrier) in classical gut-soothing diets",
      "Traditionally seasoned with cumin and curry leaves across regional Indian households"
    ],
    culturalSignificance:
      "Classical proverbs cited in Ayurvedic traditions compare Takra on earth to celestial nectar, and it appears prominently in the Charaka Samhita and Bhavaprakasha.",
    image: "images/takra.jpg",
    fallbackColor: "#9c977b"
  },
  {
    id: 23,
    name: "Multani Mitti (Fuller's earth)",
    indianName: "Multani Mitti (Hindi), Mrittika (Sanskrit)",
    type: "Minerals & Natural Substances",
    shortDescription:
      "Fine mineral-rich sedimentary clay traditionally blended with rosewater or sandalwood for cooling skin packs.",
    description:
      "Multani Mitti (literally 'clay from Multan') is a naturally occurring hydrous aluminum silicate mineral clay prized across South Asia for its soft texture and oil-absorbing properties. When mixed into a smooth paste with rosewater, curd, or turmeric, it cools and refreshes the skin.",
    origin:
      "Natural mineral-rich sedimentary clay (Fuller's earth) historically sourced from South Asian deposits",
    traditionalUses: [
      "Traditionally applied as cooling facial and body packs mixed with rosewater or sandalwood",
      "Traditionally believed to absorb excess oil and refresh tired, sun-exposed skin",
      "Historically used in rural Indian hair-washing and bathing traditions before commercial soaps",
      "Traditionally paired with turmeric in pre-ceremonial ubtan skin rituals"
    ],
    culturalSignificance:
      "Passed down through South Asian household beauty lore for centuries, Multani Mitti represents natural earth-mineral self-care using zero synthetic additives.",
    image: "images/multani-mitti.jpg",
    fallbackColor: "#9e8e74"
  },
  {
    id: 24,
    name: "Shirodhara",
    indianName: "Shirodhara (Sanskrit/Hindi — 'Head Flow')",
    type: "Therapies & Practices",
    shortDescription:
      "Serene classical practice of pouring a gentle, continuous stream of warm herbalized oil across the forehead.",
    description:
      "Shirodhara ('shira' meaning head, 'dhara' meaning steady stream) is an iconic Ayurvedic relaxation therapy in which lukewarm sesame oil, herb-infused milk, or medicated buttermilk is poured slowly from a suspended earthen or brass vessel onto the center of the forehead.",
    origin:
      "Classical Kerala and Ayurvedic therapeutic practice using warm herbalized oil, milk, or buttermilk",
    traditionalUses: [
      "Traditionally practiced in quiet, dimly lit settings to encourage deep mental relaxation",
      "Traditionally believed to calm agitated Vata and Pitta and support restful sleep",
      "Historically paired with preparatory body Abhyanga in classical restorative retreats",
      "Traditionally customized with herbalized liquids chosen by trained Ayurvedic practitioners"
    ],
    culturalSignificance:
      "Preserved and refined in Kerala's classical Ashtavaidya tradition, Shirodhara has become a globally recognized emblem of India's mind-body wellness heritage.",
    image: "images/shirodhara.jpg",
    fallbackColor: "#6b5a3e"
  },
  {
    id: 25,
    name: "Nasya (nasal oil therapy)",
    indianName: "Nasya Karma (Sanskrit/Hindi)",
    type: "Therapies & Practices",
    shortDescription:
      "Classical Ayurvedic practice of gently instilling warm herbalized oil or ghee into the nasal passages.",
    description:
      "Nasya is one of the five classical Panchakarma procedures as well as a gentle daily self-care practice (Pratimarsha Nasya) using sesame oil, cow ghee, or classical Anu Taila. Classical treatises describe the nostrils as the gateway to the head and sensory organs.",
    origin:
      "Classical Ayurvedic sensory care using warm sesame oil, cow ghee, or herbalized taila",
    traditionalUses: [
      "Traditionally practiced as part of Dinacharya (daily morning care) with mild oil",
      "Traditionally believed to lubricate dry nasal passages during dusty or cold weather",
      "Historically included in classical Panchakarma routines for head, sinus, and sensory comfort",
      "Traditionally accompanied by gentle facial massage and warm steam inhalation"
    ],
    culturalSignificance:
      "Described in detail in the Charaka Samhita and Ashtanga Hridaya, Nasya demonstrates the traditional Indian focus on preventive care of the sensory pathways.",
    image: "images/nasya.jpg",
    fallbackColor: "#5c704c"
  },
  {
    id: 26,
    name: "Swedana (herbal steam therapy)",
    indianName: "Swedana Karma (Sanskrit/Hindi — 'Sweating Therapy')",
    type: "Therapies & Practices",
    shortDescription:
      "Traditional warm herbal steam bath practiced after oil massage to encourage gentle perspiration and relaxation.",
    description:
      "Swedana is a preparatory Ayurvedic therapy in which warm steam infused with aromatic leaves—such as Dashamoola, eucalyptus, or Nirgundi—is gently applied to the body following oilation (Snehana). It aims to soften tissues and ease stiffness without overheating the head.",
    origin:
      "Classical herbalized steam practice performed after Abhyanga oil massage",
    traditionalUses: [
      "Traditionally practiced immediately after Abhyanga to promote deep muscular relaxation",
      "Traditionally believed to ease seasonal stiffness and cold heaviness",
      "Historically used as a preparatory step before classical Panchakarma cleansing",
      "Traditionally performed using herbal leaf decoctions in wooden steam chambers (Bashpa Sweda)"
    ],
    culturalSignificance:
      "Detailed in the Charaka Samhita (listing thirteen classic methods of fomentation), Swedana pairs naturally with India's oil-massage traditions.",
    image: "images/swedana.jpg",
    fallbackColor: "#4f6e59"
  },
  {
    id: 27,
    name: "Udvartana (dry herbal powder massage)",
    indianName: "Udvartana (Sanskrit/Hindi)",
    type: "Therapies & Practices",
    shortDescription:
      "Invigorating upward massage using dry or lightly oiled herbal powders like chickpea flour, Triphala, and turmeric.",
    description:
      "Udvartana is a classical Ayurvedic dry or paste powder massage performed using brisk upward strokes against the direction of body hair. Blends typically feature finely milled Triphala, chickpea flour (besan), turmeric, sandalwood, and aromatic roots.",
    origin:
      "Invigorating bodywork using finely milled herbal powders such as Triphala, besan, and turmeric",
    traditionalUses: [
      "Traditionally practiced in Dinacharya and seasonal Kapha-balancing routines",
      "Traditionally believed to invigorate circulation, exfoliate skin, and reduce sluggishness",
      "Historically adapted into celebratory pre-wedding Ubtan rituals with turmeric and sandalwood",
      "Traditionally followed by a warm bath to leave skin smooth and refreshed"
    ],
    culturalSignificance:
      "Recorded in the Ashtanga Hridaya and Sushruta Samhita, Udvartana lives on in almost every Indian wedding through the joyful Haldi-Ubtan ceremony.",
    image: "images/udvartana.jpg",
    fallbackColor: "#a37b3b"
  },
  {
    id: 28,
    name: "Kavala & Gandusha (oil pulling / gargling)",
    indianName: "Kavala & Gandusha (Sanskrit/Hindi)",
    type: "Therapies & Practices",
    shortDescription:
      "Traditional morning oral hygiene ritual of holding or swishing warm sesame or coconut oil in the mouth.",
    description:
      "Kavala (swishing a comfortable mouthful of warm oil or herbal decoction) and Gandusha (holding liquid steadily until mild tearing appears) are classical oral-care practices recommended in Ayurvedic daily routines. Typically performed before breakfast using warm sesame or coconut oil, the oil is spat out afterward and followed by warm water rinsing.",
    origin:
      "Classical morning oral-care practice using warm sesame oil, coconut oil, or Triphala decoction",
    traditionalUses: [
      "Traditionally practiced each morning as part of Dinacharya oral hygiene",
      "Traditionally believed to support gum comfort, clean teeth, and fresh breath",
      "Historically valued for soothing dry throat and jaw tension",
      "Traditionally paired with tongue scraping (Jihwa Nirlekhana) and warm water gargles"
    ],
    culturalSignificance:
      "Documented in the Charaka Samhita and Ashtanga Hridaya millennia before modern 'oil pulling' trends, Kavala & Gandusha highlight India's holistic preventive oral care.",
    image: "images/gandusha.jpg",
    fallbackColor: "#8c7442"
  },
  {
    id: 29,
    name: "Pranayama (traditional breathing practices)",
    indianName: "Pranayama (Sanskrit/Hindi — 'Breath Regulation')",
    type: "Therapies & Practices",
    shortDescription:
      "Ancient Indian discipline of mindful, rhythmic breathing techniques supporting calm awareness and respiratory harmony.",
    description:
      "Pranayama ('prana' meaning vital life breath, 'ayama' meaning expansion or regulation) encompasses classical breathing practices such as Nadi Shodhana (alternate-nostril breathing), Bhramari (humming breath), and Sheetali (cooling breath). Practiced gently in a quiet seated posture, it bridges Yoga and Ayurveda.",
    origin:
      "Classical Indian yogic and Ayurvedic discipline of conscious breath regulation",
    traditionalUses: [
      "Traditionally practiced at dawn in fresh air to foster calm focus and mental clarity",
      "Traditionally believed to support steady breathing and emotional composure",
      "Historically adapted seasonally—such as cooling Sheetali in summer or warming Kapalabhati in winter",
      "Traditionally paired with gentle posture and meditation in holistic wellness routines"
    ],
    culturalSignificance:
      "Codified in Patanjali's Yoga Sutras and intertwined with Ayurvedic mind-body balance, Pranayama remains one of India's most widely shared living knowledge systems.",
    image: "images/pranayama.jpg",
    fallbackColor: "#42695e"
  },
  {
    id: 30,
    name: "Dinacharya (Ayurvedic daily routine)",
    indianName: "Dinacharya (Sanskrit/Hindi — 'Daily Rhythm')",
    type: "Therapies & Practices",
    shortDescription:
      "Classical Ayurvedic blueprint for aligning waking, hygiene, movement, meals, and rest with natural solar rhythms.",
    description:
      "Dinacharya is Ayurveda's foundational lifestyle framework outlining simple daily habits tuned to the body's circadian rhythm—rising early near dawn, rinsing the eyes, scraping the tongue, oil swishing (Gandusha), self-massage (Abhyanga), gentle movement, mindful midday meals, and early restful sleep.",
    origin:
      "Classical Ayurvedic lifestyle framework harmonizing daily habits with natural circadian cycles",
    traditionalUses: [
      "Traditionally practiced as a preventive daily rhythm rather than a crisis intervention",
      "Traditionally believed to support steady digestion, clear senses, and restful sleep",
      "Historically taught in households through tongue scraping, warm water drinking, and timely meals",
      "Traditionally paired with Ritucharya (seasonal adjustments) throughout the year"
    ],
    culturalSignificance:
      "Detailed in the opening chapters of the Ashtanga Hridaya and Charaka Samhita, Dinacharya captures the core Indian Knowledge System ideal that daily rhythm is the foundation of wellness.",
    image: "images/dinacharya.jpg",
    fallbackColor: "#5e7548"
  }
];
