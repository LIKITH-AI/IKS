/**
 * AyurVeda Botanical Knowledge Archive
 * Dataset of 20 traditional Indian medicinal plants compiled for educational
 * and Indian Knowledge System (IKS) preservation purposes.
 *
 * Note: All entries reflect traditional Ayurvedic and folk knowledge and are
 * presented strictly for cultural and educational reference.
 */
const plants = [
  {
    id: 1,
    commonName: "Tulsi",
    scientificName: "Ocimum tenuiflorum",
    indianName: "Tulsi (Hindi), Tulasi / Surasa (Sanskrit), Holy Basil",
    categories: ["Traditional Ayurvedic Plants", "Medicinal Herbs"],
    shortDescription:
      "Aromatic sacred herb traditionally revered in Indian households and classical Ayurvedic texts for balance and vitality.",
    description:
      "Tulsi is a fragrant perennial herb native to the Indian subcontinent and widely cultivated in home courtyards. Known as the 'Queen of Herbs' in traditional Indian lore, its green (Rama) and purple (Krishna) varieties are central to daily household rituals and classical herbal preparations.",
    traditionalUses: [
      "Traditionally used in warm herbal infusions during seasonal weather changes",
      "Traditionally believed to support respiratory comfort and throat soothing",
      "Historically valued in Ayurvedic traditions as a Rasayana (rejuvenative) botanical",
      "Traditionally used to promote calmness and mental clarity"
    ],
    culturalSignificance:
      "Revered across India as a sacred plant associated with purity, hospitality, and wellness, Tulsi is traditionally grown in courtyard planters (Tulsi Vrindavan) and mentioned extensively in the Charaka Samhita and Puranic literature.",
    image: "images/tulsi.jpg",
    fallbackColor: "#2d5a3d"
  },
  {
    id: 2,
    commonName: "Neem",
    scientificName: "Azadirachta indica",
    indianName: "Neem (Hindi), Nimba / Arishta (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Resilient evergreen tree whose leaves, bark, and seeds have been documented for centuries in traditional cleansing practices.",
    description:
      "Neem is a fast-growing evergreen tree native to the Indian subcontinent, capable of thriving in arid regions. Nearly every part of the tree—leaves, twigs, bark, flowers, and seed oil—holds a prominent place in rural Indian traditions and classical botanical treatises.",
    traditionalUses: [
      "Traditionally used in topical pastes and washes for skin cleansing",
      "Young twigs (datun) have been historically used for traditional oral hygiene",
      "Traditionally believed to help purify and protect stored grains from pests",
      "Traditionally used in seasonal bitter preparations in classical Ayurveda"
    ],
    culturalSignificance:
      "Known in Sanskrit as 'Sarva Roga Nivarini' (the reliever of ailments) in folk proverbs, Neem blossoms are eaten with jaggery during Ugadi and Gudi Padwa to symbolize embracing life's bittersweet moments.",
    image: "images/neem.jpg",
    fallbackColor: "#3a6b48"
  },
  {
    id: 3,
    commonName: "Ashwagandha",
    scientificName: "Withania somnifera",
    indianName: "Ashwagandha (Hindi/Sanskrit), Indian Winter Cherry",
    categories: ["Traditional Ayurvedic Plants", "Medicinal Herbs"],
    shortDescription:
      "A foundational root herb in classical Ayurveda traditionally associated with resilience, strength, and restful balance.",
    description:
      "Ashwagandha is a small woody shrub of the Solanaceae family cultivated in drier regions of India such as Rajasthan and Madhya Pradesh. Its Sanskrit name translates to 'scent of a horse,' reflecting both the aroma of its fresh roots and its traditional association with vigor.",
    traditionalUses: [
      "Traditionally used in Ayurvedic Rasayana formulations to support general vitality",
      "Traditionally believed to help the body adapt to everyday physical and mental exertion",
      "Historically used in warm milk-based preparations for restful sleep traditions",
      "Traditionally valued for supporting strength during recovery and aging"
    ],
    culturalSignificance:
      "Documented for over three millennia in foundational Ayurvedic texts like the Charaka Samhita and Sushruta Samhita, Ashwagandha remains one of the most recognized botanicals in India's living herbal heritage.",
    image: "images/ashwagandha.jpg",
    fallbackColor: "#5c6f47"
  },
  {
    id: 4,
    commonName: "Aloe Vera",
    scientificName: "Aloe vera (Aloe barbadensis miller)",
    indianName: "Ghritkumari / Gwarpatha (Hindi), Kumari (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Succulent desert plant prized in Indian homes for its cooling, hydrating inner leaf gel.",
    description:
      "Aloe Vera is a stemless succulent with thick, fleshy, serrated green leaves filled with clear mucilaginous gel. Referred to as 'Kumari' in Sanskrit—meaning youthful maiden—it is widely grown in Indian kitchen gardens for both culinary and soothing household applications.",
    traditionalUses: [
      "Traditionally applied externally to soothe minor sun-exposed or dry skin",
      "Traditionally believed to have cooling (Sheeta) properties in Ayurvedic classification",
      "Historically used in traditional scalp and hair care preparations",
      "Traditionally incorporated into classical fermented herbal tonics such as Kumariasava"
    ],
    culturalSignificance:
      "Known across rural India as a resilient household companion, Aloe Vera bridges folk home remedies and formal Ayurvedic pharmacology, symbolizing renewal and gentle cooling balance.",
    image: "images/aloe-vera.jpg",
    fallbackColor: "#4f7d52"
  },
  {
    id: 5,
    commonName: "Amla",
    scientificName: "Phyllanthus emblica",
    indianName: "Amla (Hindi), Amalaki / Dhatri (Sanskrit), Indian Gooseberry",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Deciduous tree bearing nutrient-rich sour berries considered a cornerstone fruit in classical Ayurvedic rejuvenation.",
    description:
      "Amla is a medium-sized deciduous tree with feathery leaves and translucent, pale-green spherical fruits. In Ayurvedic tradition, Amalaki is celebrated as the primary ingredient of Chyawanprash and one of the three fruits in the renowned Triphala combination.",
    traditionalUses: [
      "Traditionally used in Chyawanprash and Triphala as a classic rejuvenative fruit",
      "Traditionally believed to nourish hair, skin, and digestive harmony",
      "Historically preserved as murabba (sweet preserve) and pickles for seasonal nourishment",
      "Traditionally valued for balancing Pitta dosha due to its cooling post-digestive effect"
    ],
    culturalSignificance:
      "Called 'Dhatri' (the nurturing mother) in Sanskrit, the Amla tree is honored during Amla Navami in autumn, when families gather beneath its shade to share meals and celebrate nature's abundance.",
    image: "images/amla.jpg",
    fallbackColor: "#657d44"
  },
  {
    id: 6,
    commonName: "Turmeric",
    scientificName: "Curcuma longa",
    indianName: "Haldi (Hindi), Haridra (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Golden rhizome central to Indian cuisine, sacred ceremonies, and classical traditional wellness practices.",
    description:
      "Turmeric is a flowering herbaceous plant of the ginger family whose bright orange-yellow underground rhizomes are dried and ground into the familiar golden spice. Native to South Asia, Haridra holds an irreplaceable role in Indian kitchens, textiles, rituals, and traditional healing texts.",
    traditionalUses: [
      "Traditionally blended with warm milk (Haldi Doodh) for seasonal comfort",
      "Traditionally applied in paste form (ubtan) for ceremonial skin care",
      "Traditionally used as an everyday culinary spice believed to aid digestion",
      "Historically documented in classical texts for supporting tissue comfort and radiance"
    ],
    culturalSignificance:
      "Auspicious and deeply woven into Indian life, turmeric is central to wedding Haldi ceremonies, temple offerings, and harvest festivals like Pongal, symbolizing warmth, prosperity, and protection.",
    image: "images/turmeric.jpg",
    fallbackColor: "#b5892e"
  },
  {
    id: 7,
    commonName: "Brahmi",
    scientificName: "Bacopa monnieri",
    indianName: "Brahmi (Hindi/Sanskrit), Jalabrahmi",
    categories: ["Traditional Ayurvedic Plants", "Medicinal Herbs"],
    shortDescription:
      "Creeping marsh herb historically celebrated in Ayurveda as a traditional tonic for memory and serene focus.",
    description:
      "Brahmi is a small, creeping perennial herb with succulent leaves and delicate white-to-pale-violet flowers that thrives in damp wetlands across India. Named after Brahma, the cosmic principle of knowledge, it has been revered by scholars and traditional practitioners for centuries.",
    traditionalUses: [
      "Traditionally categorized as a Medhya Rasayana (herb associated with intellect and memory)",
      "Traditionally used in herbal oils (Brahmi Taila) for soothing head massages",
      "Traditionally believed to support calm focus and mental tranquility",
      "Historically prepared in clarified butter (Brahmi Ghrita) in classical texts"
    ],
    culturalSignificance:
      "Closely associated with Vedic learning and contemplative traditions, Brahmi was historically used by students and scholars memorizing extensive oral scriptures in ancient Indian gurukuls.",
    image: "images/brahmi.jpg",
    fallbackColor: "#3f704d"
  },
  {
    id: 8,
    commonName: "Giloy",
    scientificName: "Tinospora cordifolia",
    indianName: "Giloy / Guduchi (Hindi), Amrita (Sanskrit)",
    categories: ["Traditional Ayurvedic Plants", "Medicinal Herbs"],
    shortDescription:
      "Heart-leaved climbing shrub known as 'Amrita' in Sanskrit for its enduring vitality and traditional protective role.",
    description:
      "Giloy is a large, glabrous climbing shrub with distinctive heart-shaped leaves and succulent stems that often grows up Neem or Mango trees. In Ayurveda, Giloy growing on a Neem tree (Neem-Giloy) is traditionally regarded as especially prized.",
    traditionalUses: [
      "Traditionally prepared as decoctions (kwath) during seasonal transitions",
      "Traditionally believed to support natural resilience and general immunity",
      "Historically used in classical texts as a balancing herb for all three doshas",
      "Traditionally valued for supporting healthy digestion and metabolic warmth"
    ],
    culturalSignificance:
      "Known in Sanskrit as 'Amrita' (root of immortality), Giloy appears in Indian mythological narratives as a botanical blessed with drops of celestial nectar, reflecting the high esteem of classical physicians.",
    image: "images/giloy.jpg",
    fallbackColor: "#4a6b3b"
  },
  {
    id: 9,
    commonName: "Ginger",
    scientificName: "Zingiber officinale",
    indianName: "Adrak (fresh) / Sonth (dried) (Hindi), Ardraka / Shunthi (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Pungent aromatic rhizome celebrated as the 'universal medicine' (Vishwabheshaja) in classical Ayurvedic literature.",
    description:
      "Ginger is a leafy reed-like plant cultivated throughout tropical India for its aromatic subterranean rhizomes. Both fresh ginger (Ardraka) and dried ginger (Shunthi) are staples of Indian spice boxes and foundational ingredients in classical herbal formulations like Trikatu.",
    traditionalUses: [
      "Traditionally brewed in spiced teas (adrak chai) and herbal decoctions",
      "Traditionally believed to kindle digestive fire (Agni) before or after meals",
      "Historically used in monsoon and winter home remedies for throat comfort",
      "Traditionally combined with black pepper and long pepper in classical Trikatu"
    ],
    culturalSignificance:
      "Referred to in Sanskrit texts as 'Vishwabheshaja'—meaning universal remedy—ginger illustrates the Indian culinary-medicinal continuum where everyday kitchen spices serve as gentle daily wellness allies.",
    image: "images/ginger.jpg",
    fallbackColor: "#9c7a44"
  },
  {
    id: 10,
    commonName: "Garlic",
    scientificName: "Allium sativum",
    indianName: "Lahsun (Hindi), Rasona / Lashuna (Sanskrit)",
    categories: ["Spices", "Medicinal Herbs"],
    shortDescription:
      "Pungent bulbous herb documented in classical treatises for warming properties, culinary richness, and seasonal vitality.",
    description:
      "Garlic is a bulbous perennial related to onions and shallots, cultivated across India for millennia. Its Sanskrit name 'Rasona' literally means 'lacking one taste,' because classical scholars noted it encompasses five of the six Ayurvedic tastes (all except sour).",
    traditionalUses: [
      "Traditionally used in winter culinary dishes for its warming nature",
      "Traditionally infused in warm mustard or sesame oil for traditional joint and ear care",
      "Historically documented in classical texts for supporting circulatory and digestive vigor",
      "Traditionally used in fermented and spiced chutneys across regional Indian diets"
    ],
    culturalSignificance:
      "Featured in the Bower Manuscript—one of the oldest surviving Indian medical texts (c. 4th–6th century CE)—garlic carries an entire chapter of praise in ancient Indian botanical history.",
    image: "images/garlic.jpg",
    fallbackColor: "#8c7d65"
  },
  {
    id: 11,
    commonName: "Mint",
    scientificName: "Mentha spicata",
    indianName: "Pudina (Hindi), Putiha (Sanskrit), Spearmint",
    categories: ["Medicinal Herbs", "Spices"],
    shortDescription:
      "Refreshing, fast-growing aromatic herb valued in Indian summers for cooling chutneys, drinks, and digestive comfort.",
    description:
      "Mint (Pudina) is a fragrant perennial herb with square stems, serrated leaves, and a bright cooling aroma. Grown effortlessly in pots and kitchen gardens across India, it is indispensable in summer beverages like jaljeera and refreshing green chutneys.",
    traditionalUses: [
      "Traditionally used in cooling summer drinks and digestive chutneys",
      "Traditionally believed to soothe occasional stomach discomfort and heaviness",
      "Historically used in aromatic steam infusions for nasal freshness",
      "Traditionally valued for freshening breath and uplifting the senses"
    ],
    culturalSignificance:
      "A beloved symbol of Indian hospitality during hot summer afternoons, freshly crushed pudina leaves are steeped into spiced coolers offered to guests to beat the heat.",
    image: "images/mint.jpg",
    fallbackColor: "#3d7a55"
  },
  {
    id: 12,
    commonName: "Curry Leaves",
    scientificName: "Murraya koenigii",
    indianName: "Kadi Patta / Meetha Neem (Hindi), Kaidarya (Sanskrit)",
    categories: ["Medicinal Herbs", "Spices", "Medicinal Trees"],
    shortDescription:
      "Fragrant subtropical leaf-tree essential to South and West Indian tempering and traditional hair and digestive tonics.",
    description:
      "Murraya koenigii is a small aromatic tree or shrub native to India and Sri Lanka, bearing glossy, compound leaves rich in natural essential oils. Known affectionately as 'Meetha Neem' (sweet neem) in northern India, its leaves are tempered in hot oil or ghee to anchor countless regional dishes.",
    traditionalUses: [
      "Traditionally infused in coconut oil for classical hair-nourishing preparations",
      "Traditionally used in buttermilk (chaas) and daily tempering to support digestion",
      "Traditionally believed to support healthy appetite and post-meal comfort",
      "Historically used in South Indian folk pastes and chutneys for everyday nourishment"
    ],
    culturalSignificance:
      "Found growing outside homes across South India, Kadi Patta exemplifies the Indian Knowledge System tradition of embedding medicinal botanicals seamlessly into everyday family cooking.",
    image: "images/curry-leaves.jpg",
    fallbackColor: "#3b6e3c"
  },
  {
    id: 13,
    commonName: "Arjuna",
    scientificName: "Terminalia arjuna",
    indianName: "Arjun (Hindi), Arjuna / Kakubha (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Majestic riverbank tree whose pale, smooth bark has been revered in classical Ayurveda as a traditional heart tonic.",
    description:
      "Terminalia arjuna is a towering, buttressed deciduous tree commonly found along riverbanks and streams across central and northern India. Its thick, light-gray bark naturally sheds in thin flakes and has been documented since the Vedic and Samhita eras.",
    traditionalUses: [
      "Traditionally prepared as a bark decoction with milk (Arjuna Ksheerapaka)",
      "Traditionally believed in Ayurveda to support cardiovascular strength and endurance",
      "Historically used in astringent pastes for traditional skin and wound care",
      "Traditionally valued for balancing Kapha and Pitta energies"
    ],
    culturalSignificance:
      "Named after the Mahabharata hero Arjuna for its noble stature and protective qualities, the tree was highlighted by the ancient physician Vagbhata in the Ashtanga Hridaya and remains a major riverside shade tree in India.",
    image: "images/arjuna.jpg",
    fallbackColor: "#5c6e4e"
  },
  {
    id: 14,
    commonName: "Shatavari",
    scientificName: "Asparagus racemosus",
    indianName: "Shatavari (Hindi/Sanskrit), Satmuli",
    categories: ["Traditional Ayurvedic Plants", "Medicinal Herbs"],
    shortDescription:
      "Climbing plant with clustered tuberous roots traditionally honored as a nurturing, cooling Rasayana botanical.",
    description:
      "Shatavari is a spiny, woody climbing plant with delicate pine-needle-like cladodes and clusters of fleshy white tuberous roots found in rocky soils and forests throughout India. Its Sanskrit name translates poetically to 'she who possesses a hundred roots.'",
    traditionalUses: [
      "Traditionally used as a nurturing Rasayana tonic in classical Ayurvedic formulations",
      "Traditionally believed to support women's wellness across different life stages",
      "Historically valued for its cooling, moisturizing nature in soothing Pitta imbalance",
      "Traditionally prepared in medicated ghee (Shatavari Ghrita) and milk infusions"
    ],
    culturalSignificance:
      "Celebrated in classical Ayurvedic compendia alongside Ashwagandha as a complementary botanical pair, Shatavari holds a vital place in India's biodiversity and forest-gathered medicinal heritage.",
    image: "images/shatavari.jpg",
    fallbackColor: "#4c7856"
  },
  {
    id: 15,
    commonName: "Lemongrass",
    scientificName: "Cymbopogon citratus",
    indianName: "Gavati Chaha (Marathi), Bhutrina (Sanskrit), Citronella Grass",
    categories: ["Medicinal Herbs"],
    shortDescription:
      "Citrus-scented tropical grass traditionally steeped in aromatic herbal teas for relaxation and refreshing warmth.",
    description:
      "Lemongrass is a tall, clumping perennial grass with long, arching blades releasing a bright lemon aroma due to its natural citral content. Popular in western and southern Indian home gardens, it is cherished in traditional morning teas and aromatic bath infusions.",
    traditionalUses: [
      "Traditionally steeped in hot tea (Gavati Chaha) to refresh and soothe the senses",
      "Traditionally believed to support gentle digestion after rich meals",
      "Historically used in steam baths and aromatic oils for seasonal comfort",
      "Traditionally valued in rural gardens as a natural aromatic insect-deterrent grass"
    ],
    culturalSignificance:
      "In Maharashtra and Kerala, offering freshly brewed Gavati Chaha—often paired with ginger and black tea—is a cherished monsoon ritual that brings warmth during coastal rains.",
    image: "images/lemongrass.jpg",
    fallbackColor: "#6e8747"
  },
  {
    id: 16,
    commonName: "Hibiscus",
    scientificName: "Hibiscus rosa-sinensis",
    indianName: "Gudhal (Hindi), Japa Pushpa (Sanskrit), Shoe Flower",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Vibrant crimson flowering shrub deeply rooted in Indian temple offerings and traditional herbal hair-care oils.",
    description:
      "Hibiscus rosa-sinensis is an evergreen ornamental shrub bearing large, velvety five-petaled blossoms in rich shades of red, pink, and coral. Thriving in tropical gardens across India, both its petals and glossy green leaves are treasured in traditional cosmetic and cooling recipes.",
    traditionalUses: [
      "Traditionally infused with coconut or sesame oil for lustrous hair-care traditions",
      "Traditionally brewed into ruby-red cooling herbal infusions during summer",
      "Traditionally believed to support gentle scalp nourishment and natural conditioning",
      "Historically noted in classical texts as Japa for its soothing and cooling nature"
    ],
    culturalSignificance:
      "Known as Japa Pushpa, the bright red hibiscus flower is traditionally offered in prayers to Goddess Kali and Lord Ganesha, linking sacred botanical symbolism with everyday household wellness.",
    image: "images/hibiscus.jpg",
    fallbackColor: "#9e3b46"
  },
  {
    id: 17,
    commonName: "Cinnamon",
    scientificName: "Cinnamomum verum",
    indianName: "Dalchini (Hindi), Twak (Sanskrit)",
    categories: ["Spices", "Medicinal Trees"],
    shortDescription:
      "Sweet, fragrant inner bark of a tropical evergreen tree treasured in Indian spice blends and warming herbal teas.",
    description:
      "True cinnamon (Cinnamomum verum) is obtained from the dried inner bark of a small evergreen tree native to southern India and Sri Lanka. Known as 'Twak' in Sanskrit, it forms one of the aromatic 'Chaturjata' (four fragrant spices) in classical Ayurvedic pharmacy.",
    traditionalUses: [
      "Traditionally used in masala chai, kadha, and warming spice blends (garam masala)",
      "Traditionally believed to support healthy digestive warmth and appetite",
      "Historically used in classical herbal powders to enhance taste and aroma",
      "Traditionally valued during cold, damp weather for comforting respiratory teas"
    ],
    culturalSignificance:
      "Traded along India's historic Malabar Coast for over two thousand years, Dalchini connected ancient Indian botanical knowledge with global spice routes and culinary traditions.",
    image: "images/cinnamon.jpg",
    fallbackColor: "#8a5636"
  },
  {
    id: 18,
    commonName: "Clove",
    scientificName: "Syzygium aromaticum",
    indianName: "Laung (Hindi), Lavanga (Sanskrit)",
    categories: ["Spices", "Medicinal Trees"],
    shortDescription:
      "Aromatic dried flower buds of an evergreen tree renowned in traditional Indian oral care and winter spice infusions.",
    description:
      "Cloves are the unopened, sun-dried aromatic flower buds of Syzygium aromaticum, a slender evergreen tree cultivated in the humid hills of southern India such as Tamil Nadu and Kerala. Rich in aromatic oils, a single bud delivers intense warmth and fragrance.",
    traditionalUses: [
      "Traditionally used in folk practices and herbal tooth powders for oral freshness",
      "Traditionally chewed or steeped in herbal teas to soothe the throat",
      "Traditionally believed to aid digestion when paired with cardamom and ginger",
      "Historically included in Ayurvedic aromatic blends like Lavangadi Vati"
    ],
    culturalSignificance:
      "Presented in traditional 'Tambula' (betel leaf preparations) after festive meals as a digestive and mouth freshener, Laung symbolizes warmth, refinement, and celebratory hospitality.",
    image: "images/clove.jpg",
    fallbackColor: "#6e4736"
  },
  {
    id: 19,
    commonName: "Fenugreek",
    scientificName: "Trigonella foenum-graecum",
    indianName: "Methi (Hindi), Methika (Sanskrit)",
    categories: ["Spices", "Medicinal Herbs"],
    shortDescription:
      "Golden-amber seeds and tender green leaves cherished in Indian kitchens for digestive balance and postpartum nourishment.",
    description:
      "Fenugreek is an annual clover-like herb grown extensively across northern and western India for both its fresh leafy greens (Methi saag) and its diamond-shaped, bitter-sweet golden seeds. It bridges daily regional cooking and time-tested domestic traditions.",
    traditionalUses: [
      "Traditionally soaked overnight and consumed in traditional morning routines",
      "Traditionally cooked into warming winter laddus (Methi Pak) for postpartum nourishment",
      "Traditionally believed to support healthy digestion and joint comfort",
      "Historically ground into pastes for traditional hair conditioning and scalp care"
    ],
    culturalSignificance:
      "No Indian pickle jar or winter kitchen is complete without Methi; its widespread use across Gujarati, Punjabi, and Rajasthani cuisines demonstrates how traditional nutrition preserves seasonal health.",
    image: "images/fenugreek.jpg",
    fallbackColor: "#a6853c"
  },
  {
    id: 20,
    commonName: "Bael",
    scientificName: "Aegle marmelos",
    indianName: "Bel / Bael (Hindi), Bilva (Sanskrit), Wood Apple",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Sacred trifoliate tree bearing hard-shelled aromatic fruits traditionally valued for cooling summer drinks and gut harmony.",
    description:
      "Bael (Bilva) is a slow-growing, thorny deciduous tree native to India, distinguished by its trifoliate leaves and large, woody-shelled golden fruits filled with sweet, fragrant orange pulp. It thrives in dry plains and temple groves across the subcontinent.",
    traditionalUses: [
      "Traditionally blended into cooling summer sherbets (Bel ka Sharbat)",
      "Traditionally used in classical Ayurvedic formulations such as Dashamoola",
      "Traditionally believed to soothe and tone the digestive tract",
      "Historically documented in both unripe (Grahi) and ripe forms for gut balance"
    ],
    culturalSignificance:
      "Revered as one of India's most sacred trees, the trifoliate Bilva leaf is intimately associated with Lord Shiva and protected in temple groves (Devrai), serving as a living example of cultural conservation.",
    image: "images/bael.jpg",
    fallbackColor: "#7a8450"
  },
  {
    id: 21,
    commonName: "Moringa (Drumstick)",
    scientificName: "Moringa oleifera",
    synonyms: ["Moringa pterygosperma"],
    indianName: "Sahjan / Munga (Hindi), Shigru / Sobhanjana (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Fast-growing nutrient-dense tree valued across Indian kitchens and classical texts for its tender pods, leaves, and seeds.",
    description:
      "Moringa oleifera is a slender deciduous tree native to the Indian subcontinent and widely cultivated in home backyards across South and Central India. Known as Shigru in Sanskrit, its feathery leaves and long drumstick pods are cherished in regional soups, sambar, and traditional nutritional preparations.",
    traditionalUses: [
      "Traditionally used in home-cooked broths and leaf stir-fries for everyday nourishment",
      "Traditionally believed to support natural energy and seasonal vitality",
      "Historically valued in classical Ayurvedic texts for warming and invigorating qualities",
      "Traditionally prepared as leaf pastes and warm compresses in folk traditions"
    ],
    culturalSignificance:
      "Called 'Shigru' (meaning arrow-like or swift in action) in classical treatises such as the Charaka Samhita and Sushruta Samhita, Moringa has long been a staple backyard tree across rural India.",
    image: "images/moringa.jpg",
    fallbackColor: "#4b7542"
  },
  {
    id: 22,
    commonName: "Haritaki",
    scientificName: "Terminalia chebula",
    synonyms: [],
    indianName: "Harad / Haritaki (Hindi), Abhaya / Pathya (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Revered deciduous forest tree bearing ribbed fruits celebrated as the 'King of Medicines' in classical Ayurvedic compendia.",
    description:
      "Terminalia chebula is a tall deciduous tree native to South Asia that produces oval, ribbed greenish-yellow fruits which dry to a dark brown hue. As one of the three fruits in Triphala, Haritaki occupies an esteemed position at the opening of classical Ayurvedic pharmacopoeias.",
    traditionalUses: [
      "Traditionally used as a cornerstone fruit of the classical Triphala formulation",
      "Traditionally believed to support gentle digestive regularity and tissue nourishment",
      "Historically valued in Ayurvedic texts as a premier Rasayana (rejuvenative) botanical",
      "Traditionally paired with seasonal carriers such as rock salt, jaggery, or honey in classical Ritu-Haritaki customs"
    ],
    culturalSignificance:
      "Documented extensively in the Charaka Samhita and Ashtanga Hridaya, Haritaki carries the Sanskrit epithet 'Abhaya' (fearless) and is revered across both Ayurvedic and Tibetan botanical traditions.",
    image: "images/haritaki.jpg",
    fallbackColor: "#6e5c3b"
  },
  {
    id: 23,
    commonName: "Bibhitaki",
    scientificName: "Terminalia bellirica",
    synonyms: ["Terminalia bellerica"],
    indianName: "Baheda (Hindi), Bibhitaki / Aksha (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Towering woodland tree bearing velvety oval fruits that complete the classic Ayurvedic Triphala triad.",
    description:
      "Terminalia bellirica is a large deciduous tree common in deciduous forests across India, recognizable by its broad leaves and velvety brownish-gray fruits. Known as Bibhitaki—'the fearless one'—it forms one-third of Triphala alongside Amalaki and Haritaki.",
    traditionalUses: [
      "Traditionally used in Triphala alongside Amalaki and Haritaki",
      "Traditionally believed to support comfortable breathing and throat clarity",
      "Historically valued for balancing Kapha dosha and supporting vocal ease",
      "Traditionally used in classical hair oils and natural dye traditions"
    ],
    culturalSignificance:
      "Mentioned in ancient Sanskrit literature and the Charaka Samhita, the hard nuts of Bibhitaki (Aksha) were even historically used as dice in ancient Indian board games.",
    image: "images/bibhitaki.jpg",
    fallbackColor: "#756544"
  },
  {
    id: 24,
    commonName: "Guggul",
    scientificName: "Commiphora wightii",
    synonyms: ["Commiphora mukul", "Balsamodendron mukul"],
    indianName: "Guggul (Hindi), Guggulu / Devadhupa (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Thorny arid-region shrub-tree yielding an aromatic golden resin foundational to classical Ayurvedic formulations.",
    description:
      "Commiphora wightii is a slow-growing, thorny small tree native to arid regions of Rajasthan and Gujarat. During winter, incisions in its papery bark yield a fragrant oleo-gum-resin known as Guggulu, which undergoes traditional purification before entering classical formulations.",
    traditionalUses: [
      "Traditionally used as the binding resin in classical formulations like Triphala Guggulu",
      "Traditionally believed to support joint comfort and healthy metabolic balance",
      "Historically burned as aromatic temple and household incense (Devadhupa)",
      "Traditionally valued in Ayurvedic texts for scraping excess Kapha and supporting mobility"
    ],
    culturalSignificance:
      "Known as 'Devadhupa' (incense of the gods) and described in the Sushruta Samhita and Bhavaprakasha, Guggul is also a focus of modern botanical conservation in western India.",
    image: "images/guggul.jpg",
    fallbackColor: "#8a6843"
  },
  {
    id: 25,
    commonName: "Kalmegh",
    scientificName: "Andrographis paniculata",
    synonyms: [],
    indianName: "Kalmegh / Chirayta (Hindi), Bhunimba / Kirata (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Intensely bitter herbaceous plant known as the 'King of Bitters' in rural Indian folk and classical botanical traditions.",
    description:
      "Andrographis paniculata is an annual erect herb with slender dark-green stems, lance-shaped leaves, and small white flowers streaked with purple. Thriving in shaded plains across eastern and central India, it is famed for its distinctively crisp bitter taste (Tikta rasa).",
    traditionalUses: [
      "Traditionally used in bitter herbal decoctions during monsoon and seasonal changes",
      "Traditionally believed to support natural seasonal resilience and digestive clarity",
      "Historically valued in eastern Indian households for maintaining liver and gut harmony",
      "Traditionally used in classical bitter formulations balancing Pitta and Kapha"
    ],
    culturalSignificance:
      "Widely grown in home gardens across Bengal, Odisha, and central India, Kalmegh reflects the traditional Indian respect for bitter greens (Tikta) in maintaining seasonal balance.",
    image: "images/kalmegh.jpg",
    fallbackColor: "#386342"
  },
  {
    id: 26,
    commonName: "Gotu Kola (Mandukaparni)",
    scientificName: "Centella asiatica",
    synonyms: ["Hydrocotyle asiatica"],
    indianName: "Mandukaparni (Sanskrit/Hindi), Thankuni (Bengali), Vallarai (Tamil)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Low-growing fan-leaved herb celebrated in classical Ayurveda as a premier Medhya Rasayana for calm focus.",
    description:
      "Centella asiatica is a creeping perennial herb with kidney-shaped scalloped leaves that thrives in moist, shady soils across India. Often paired in scholarship with Brahmi, Mandukaparni—meaning 'frog-leaved'—is cherished both as a delicate leafy green in regional diets and as a classical botanical.",
    traditionalUses: [
      "Traditionally categorized among the Medhya Rasayanas associated with intellect and calm focus",
      "Traditionally prepared as fresh leaf chutneys and mild herbal infusions in South and East India",
      "Traditionally believed to support skin comfort and gentle tissue renewal",
      "Historically valued for cooling Pitta and soothing mental restlessness"
    ],
    culturalSignificance:
      "Highlighted by Charaka among the four principal Medhya Rasayana herbs in the Charaka Samhita, Centella asiatica remains a beloved culinary-medicinal green from Assam to Tamil Nadu.",
    image: "images/gotu-kola.jpg",
    fallbackColor: "#487a4e"
  },
  {
    id: 27,
    commonName: "Black Pepper",
    scientificName: "Piper nigrum",
    synonyms: [],
    indianName: "Kali Mirch (Hindi), Maricha (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Iconic climbing vine of India's Malabar Coast yielding pungent dried peppercorns prized in cuisine and Trikatu.",
    description:
      "Piper nigrum is a perennial woody climbing vine native to the Western Ghats of southern India. Its harvested green berries are sun-dried into wrinkled black peppercorns—historically called 'black gold'—and remain indispensable in Indian spice boxes and classical Ayurvedic blends.",
    traditionalUses: [
      "Traditionally combined with ginger and long pepper in the classical Trikatu blend",
      "Traditionally believed to kindle digestive warmth and enhance spice assimilation",
      "Historically steeped in warm kadha decoctions with tulsi and honey during winter",
      "Traditionally used in everyday culinary tempering for aromatic depth"
    ],
    culturalSignificance:
      "Cultivated along Kerala's Malabar Coast since antiquity and referenced in the Charaka Samhita as Maricha, black pepper shaped India's maritime spice heritage.",
    image: "images/black-pepper.jpg",
    fallbackColor: "#44473d"
  },
  {
    id: 28,
    commonName: "Long Pepper (Pippali)",
    scientificName: "Piper longum",
    synonyms: [],
    indianName: "Pippali / Pippli (Hindi/Sanskrit), Magadhi",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Slender aromatic pepper vine producing catkin-like spikes foundational to classical Ayurvedic respiratory and digestive blends.",
    description:
      "Piper longum is a creeping flowering vine native to the Indo-Malayan region and the foothills of the Himalayas. Unlike round black peppercorns, its fruits grow as compact elongated spikes that turn dark brown upon drying, offering a warm, subtly sweet-pungent aroma.",
    traditionalUses: [
      "Traditionally included in Trikatu, Sitopaladi Churna, and Chyawanprash",
      "Traditionally believed to support comfortable breathing and seasonal throat ease",
      "Historically valued in classical Vardhamana Pippali Rasayana traditions",
      "Traditionally used in spice blends to support digestive warmth"
    ],
    culturalSignificance:
      "Named 'Magadhi' after the ancient kingdom of Magadha where it was traded, Pippali is praised in the Charaka Samhita and Sushruta Samhita as a Rasayana spice.",
    image: "images/long-pepper.jpg",
    fallbackColor: "#5b4a3a"
  },
  {
    id: 29,
    commonName: "Cardamom",
    scientificName: "Elettaria cardamomum",
    synonyms: [],
    indianName: "Chhoti Elaichi (Hindi), Ela / Sukshma Ela (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Fragrant 'Queen of Spices' native to South India's Western Ghats, treasured in sweets, masala chai, and digestive blends.",
    description:
      "Elettaria cardamomum is a lush, reed-like perennial herb growing beneath the shaded forest canopy of Kerala, Karnataka, and Tamil Nadu. Its pale-green three-sided pods enclose tiny aromatic black seeds prized across India for their sweet, cooling, citrusy perfume.",
    traditionalUses: [
      "Traditionally chewed after meals as a natural mouth freshener and digestive aid",
      "Traditionally included in Sitopaladi Churna, Avipattikara Churna, and spiced chai",
      "Traditionally believed to soothe occasional digestive heaviness and freshen breath",
      "Historically valued in classical texts for cooling, aromatic, and balancing properties"
    ],
    culturalSignificance:
      "Integral to Indian festival sweets, temple prasad, and welcoming guests with spiced tea, green cardamom is documented in the Charaka Samhita and Bhavaprakasha as 'Ela'.",
    image: "images/cardamom.jpg",
    fallbackColor: "#6e8750"
  },
  {
    id: 30,
    commonName: "Coriander",
    scientificName: "Coriandrum sativum",
    synonyms: [],
    indianName: "Dhaniya (Hindi), Dhanyaka / Kustumburu (Sanskrit)",
    categories: ["Spices", "Medicinal Herbs"],
    shortDescription:
      "Dual-purpose aromatic herb whose fresh leaves and warm toasted seeds bring cooling balance to Indian cooking.",
    description:
      "Coriandrum sativum is a delicate annual herb grown throughout India for both its bright green foliage (hara dhaniya) and its spherical, ribbed golden-brown seeds. In Ayurveda, coriander seeds are uniquely respected for supporting digestion without overheating Pitta.",
    traditionalUses: [
      "Traditionally steeped overnight as coriander-seed water (Dhanyaka Hima) for cooling hydration",
      "Traditionally used in daily spice blends alongside cumin and fennel",
      "Traditionally believed to soothe mild digestive heat and support urinary comfort",
      "Historically garnished fresh atop Indian dishes to cool and brighten flavors"
    ],
    culturalSignificance:
      "Present in nearly every Indian kitchen from Kashmir to Kanyakumari, Dhaniya is noted in the Bhavaprakasha Nighantu as a gentle, tridoshic culinary spice.",
    image: "images/coriander.jpg",
    fallbackColor: "#577d48"
  },
  {
    id: 31,
    commonName: "Cumin",
    scientificName: "Cuminum cyminum",
    synonyms: [],
    indianName: "Jeera (Hindi), Jiraka / Ajaji (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Earthy, aromatic seeds forming the backbone of Indian tempering (tadka) and traditional post-meal digestive drinks.",
    description:
      "Cuminum cyminum is a small, slender annual herb cultivated widely in Gujarat and Rajasthan for its boat-shaped, ridged aromatic seeds. Its Sanskrit name 'Jiraka' comes from 'Jirana'—meaning that which aids digestion.",
    traditionalUses: [
      "Traditionally roasted and powdered into buttermilk (chaas) and jaljeera",
      "Traditionally used in Hingvashtak Churna and daily spice tempering",
      "Traditionally believed to kindle digestive fire and ease occasional bloating",
      "Historically steeped as warm jeera water in Indian household wellness customs"
    ],
    culturalSignificance:
      "Called 'Jiraka' in classical treatises including the Charaka Samhita and Bhavaprakasha, cumin anchors everyday Indian culinary wisdom.",
    image: "images/cumin.jpg",
    fallbackColor: "#87724d"
  },
  {
    id: 32,
    commonName: "Fennel",
    scientificName: "Foeniculum vulgare",
    synonyms: [],
    indianName: "Saunf (Hindi), Mishreya / Madhurika (Sanskrit)",
    categories: ["Spices", "Medicinal Herbs"],
    shortDescription:
      "Sweet, licorice-scented aromatic seeds traditionally served after Indian meals to refresh the palate and calm digestion.",
    description:
      "Foeniculum vulgare is a tall, feathery perennial herb producing clusters of pale-green, sweet-tasting ridged seeds. In India, both plain and lightly roasted Saunf are household staples kept in small bowls for guests after meals.",
    traditionalUses: [
      "Traditionally chewed after meals (mukhwas) to freshen breath and aid comfort",
      "Traditionally steeped as mild fennel tea for cooling digestive harmony",
      "Traditionally believed to soothe Pitta heat without dulling appetite",
      "Historically used in regional spiced syrups and summer coolers"
    ],
    culturalSignificance:
      "Named 'Madhurika' (the sweet one) in classical Sanskrit texts like the Bhavaprakasha, fennel exemplifies India's hospitality tradition of offering digestive seeds after dining.",
    image: "images/fennel.jpg",
    fallbackColor: "#6f8a4b"
  },
  {
    id: 33,
    commonName: "Ajwain (Carom seeds)",
    scientificName: "Trachyspermum ammi",
    synonyms: ["Carum copticum", "Ammi copticum"],
    indianName: "Ajwain (Hindi), Yavani / Deepyaka (Sanskrit)",
    categories: ["Spices", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Pungent thyme-scented tiny seeds renowned in Indian home kitchens for warming digestive comfort in parathas and decoctions.",
    description:
      "Trachyspermum ammi is an annual herb of the Apiaceae family grown extensively across northern and central India for its tiny, olive-green ridged fruits commonly called carom seeds. Rich in natural thymol, even a pinch lends unmistakable warmth to fried snacks and lentils.",
    traditionalUses: [
      "Traditionally paired with legumes, flatbreads, and Hingvashtak Churna",
      "Traditionally steeped in warm water or chewed with a pinch of rock salt after heavy meals",
      "Traditionally believed to ease occasional gas, heaviness, and coldness",
      "Historically used in warm dry-roasted cloth bundles (potli) for seasonal comfort"
    ],
    culturalSignificance:
      "Documented as 'Yavani' in the Sushruta Samhita and Ashtanga Hridaya, Ajwain is a trusted fixture in Indian mothers' and grandmothers' kitchen spice boxes.",
    image: "images/ajwain.jpg",
    fallbackColor: "#756a42"
  },
  {
    id: 34,
    commonName: "Licorice (Yashtimadhu)",
    scientificName: "Glycyrrhiza glabra",
    synonyms: [],
    indianName: "Mulethi (Hindi), Yashtimadhu / Madhuka (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Sweet woody root traditionally steeped to soothe the throat and harmonize classical Ayurvedic herbal blends.",
    description:
      "Glycyrrhiza glabra is a perennial leguminous herb whose sweet, fibrous yellow roots have been cherished across ancient trade routes and classical Indian pharmacy. Its Sanskrit name 'Yashtimadhu' literally means 'sweet stick.'",
    traditionalUses: [
      "Traditionally brewed in warm herbal teas or chewed slowly for throat comfort",
      "Traditionally used as a soothing, harmonizing root in classical polyherbal formulas",
      "Traditionally believed to cool Pitta and support vocal clarity",
      "Historically valued in classical Medhya and Rasayana preparations"
    ],
    culturalSignificance:
      "Described extensively in the Charaka Samhita and Sushruta Samhita as Yashtimadhu, licorice has been treasured for centuries by classical musicians and storytellers for vocal care.",
    image: "images/licorice.jpg",
    fallbackColor: "#8f7545"
  },
  {
    id: 35,
    commonName: "Sandalwood (Chandan)",
    scientificName: "Santalum album",
    synonyms: [],
    indianName: "Safed Chandan (Hindi), Shweta Chandana (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Fragrant heartwood tree revered across India for cooling sandalwood pastes, sacred rituals, and serene aromatherapy.",
    description:
      "Santalum album is a slow-growing, hemiparasitic evergreen tree native to southern India, especially Karnataka and Tamil Nadu. Its dense golden heartwood retains a rich, creamy woody fragrance for decades and yields prized sandalwood paste when rubbed on wet stone.",
    traditionalUses: [
      "Traditionally ground with rosewater into a cooling forehead and skin paste",
      "Traditionally believed to calm Pitta heat and promote meditative tranquility",
      "Historically used in classical aromatic oils and cooling summer waters",
      "Traditionally valued in soothing skin care rituals during hot seasons"
    ],
    culturalSignificance:
      "Sacred across Hindu, Buddhist, and Jain traditions as a symbol of coolness and devotion, Chandana is documented in the Charaka Samhita and Ashtanga Hridaya.",
    image: "images/sandalwood.jpg",
    fallbackColor: "#9c7c52"
  },
  {
    id: 36,
    commonName: "Vetiver (Khus)",
    scientificName: "Chrysopogon zizanioides",
    synonyms: ["Vetiveria zizanioides", "Andropogon muricatus"],
    indianName: "Khus / Khas (Hindi), Ushira (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Deep-rooted aromatic grass prized in Indian summers for woven cooling mats, fragrant sherbets, and earthy root infusions.",
    description:
      "Chrysopogon zizanioides is a tall, densely tufted perennial grass native to India, anchoring riverbanks and embankments with fibrous roots up to three meters deep. Its dried roots release a cool, earthy forest fragrance when dampened.",
    traditionalUses: [
      "Traditionally steeped in earthen water pots (matka) during peak Indian summers",
      "Traditionally woven into damp window screens (khus tattis) to cool hot breezes",
      "Traditionally believed to soothe excess body heat and calm Pitta",
      "Historically distilled into natural khus attar for soothing aromatic oils"
    ],
    culturalSignificance:
      "Called 'Ushira' in the Charaka Samhita and Sushruta Samhita, Khus grass illustrates traditional Indian ecological design—cooling homes and preventing soil erosion simultaneously.",
    image: "images/vetiver.jpg",
    fallbackColor: "#637345"
  },
  {
    id: 37,
    commonName: "Punarnava",
    scientificName: "Boerhavia diffusa",
    synonyms: ["Boerhaavia diffusa"],
    indianName: "Punarnava / Gadahpurna (Hindi), Punarnava / Shothaghni (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Resilient spreading herb whose Sanskrit name means 'that which renews the body' after seasonal dormancy.",
    description:
      "Boerhavia diffusa is a sprawling perennial groundcover herb with small oval leaves and tiny pink-magenta flowers that bursts back to life each monsoon across India. Both its tender greens and stout taproots have long been documented in regional and classical herbals.",
    traditionalUses: [
      "Traditionally prepared as classical herbal decoctions and Punarnavasava infusions",
      "Traditionally believed to support natural fluid balance and healthy kidney harmony",
      "Historically valued as a gentle rejuvenative (Rasayana) green in rural diets",
      "Traditionally used for balancing Kapha and Pitta doshas"
    ],
    culturalSignificance:
      "Poetically named 'Punarnava' (again new) in the Charaka Samhita because the plant regenerates vigorously with the rains, symbolizing renewal in Ayurvedic philosophy.",
    image: "images/punarnava.jpg",
    fallbackColor: "#5e6e48"
  },
  {
    id: 38,
    commonName: "Bhringraj",
    scientificName: "Eclipta prostrata",
    synonyms: ["Eclipta alba"],
    indianName: "Bhringraj (Hindi), Bhringaraja / Kesharaja (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Moist-soil flowering herb known as 'Kesharaja' (ruler of hair) in classical Indian herbal oil traditions.",
    description:
      "Eclipta prostrata is a low-growing herbaceous plant of the sunflower family bearing small white daisy-like flowers along streams and paddy fields throughout India. When crushed, its fresh leaves yield a dark-green juice famously infused into coconut or sesame hair oils.",
    traditionalUses: [
      "Traditionally slow-cooked with sesame or coconut oil into Bhringraj Taila for hair and scalp care",
      "Traditionally believed to support dark, lustrous hair and restful scalp massage",
      "Historically valued in classical texts for supporting liver and digestive harmony",
      "Traditionally used in seasonal leaf preparations balancing Kapha and Vata"
    ],
    culturalSignificance:
      "Celebrated as 'Kesharaja' (king of hair) in the Bhavaprakasha and Ashtanga Hridaya, Bhringraj remains one of the most recognized herbs in traditional Indian self-care.",
    image: "images/bhringraj.jpg",
    fallbackColor: "#3e6945"
  },
  {
    id: 39,
    commonName: "Kutki",
    scientificName: "Picrorhiza kurroa",
    synonyms: ["Neopicrorhiza scrophulariiflora"],
    indianName: "Kutki / Katuka (Hindi), Katurohini / Tikta (Sanskrit)",
    categories: ["Medicinal Herbs", "Traditional Ayurvedic Plants"],
    shortDescription:
      "High-altitude Himalayan alpine herb prized in classical Ayurveda for its intensely bitter rhizomes and cooling properties.",
    description:
      "Picrorhiza kurroa is a small perennial herb growing in rocky alpine meadows of the northwestern Himalayas between 3,000 and 5,000 meters. Its gnarled, bitter rhizomes have been carefully gathered and documented in classical Indian texts for centuries.",
    traditionalUses: [
      "Traditionally used in classical bitter formulations such as Arogyavardhini traditions",
      "Traditionally believed to support healthy digestion and Pitta-Kapha balance",
      "Historically valued in Himalayan and Ayurvedic traditions for seasonal liver support",
      "Traditionally paired with cooling spices in carefully balanced classical blends"
    ],
    culturalSignificance:
      "Mentioned as 'Katurohini' in the Charaka Samhita and Sushruta Samhita, Kutki is now protected under Himalayan sustainable-harvesting and conservation initiatives.",
    image: "images/kutki.jpg",
    fallbackColor: "#4c6352"
  },
  {
    id: 40,
    commonName: "Ashoka",
    scientificName: "Saraca asoca",
    synonyms: ["Saraca indica"],
    indianName: "Ashoka / Sita Ashoka (Hindi), Ashoka / Hempushpa (Sanskrit)",
    categories: ["Medicinal Trees", "Traditional Ayurvedic Plants"],
    shortDescription:
      "Graceful evergreen tree adorned with vibrant orange-scarlet blossom clusters, honored in Indian literature and sacred groves.",
    description:
      "Saraca asoca is a rain-forest evergreen tree native to the Western Ghats, eastern Himalayas, and central India, famed for its pendulous new coppery foliage and fragrant orange-red flower clusters. Its bark has long been documented in classical Ayurvedic compendia.",
    traditionalUses: [
      "Traditionally prepared as classical bark decoctions and fermented Ashokarishta infusions",
      "Traditionally believed to support women's comfort and cyclical balance",
      "Historically valued in Ayurvedic texts for cooling and soothing tissue properties",
      "Traditionally planted in temple gardens and sacred groves for shade and beauty"
    ],
    culturalSignificance:
      "Meaning 'remover of sorrow,' the Ashoka tree appears prominently in the Ramayana, Kalidasa's poetry, Buddhist tradition, and the Charaka Samhita.",
    image: "images/ashoka.jpg",
    fallbackColor: "#a14c3a"
  }
];
