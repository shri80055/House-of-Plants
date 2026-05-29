import cate1 from '../Image/cate1.jpg';
import cate2 from '../Image/cate2.jpg';
import cate3 from '../Image/cate3.jpg';
import cate4 from '../Image/cate4.jpg';
import cate5 from '../Image/cate5.jpg';
import cate6 from '../Image/hero1.jpg';
import cate7 from '../Image/hero2.jpg';
import cate8 from '../Image/hero3.jpg';


export const blogPosts = [
  {
    id: 1,
    slug: 'ultimate-guide-watering-indoor-plants',
    title: 'The Ultimate Guide to Watering Your Indoor Plants',
    excerpt: 'Overwatering is the most common way to kill an indoor plant. Learn the perfect balance.',
    image: cate1,
      coverImage: cate1,
      date: 'May 12, 2026',
    readTime: '6 min read',
    author: 'Sarah Jenkins',
    authorRole: 'Senior Horticulturist',
    authorAvatar: cate1,
    category: 'Watering',
    tags: ['Watering', 'Beginners', 'Plant Care'],
    content: [
      {
        type: 'intro',
        text: 'Watering seems simple — pour water, watch it grow. But overwatering kills more houseplants than any pest or disease. The good news? Once you understand why plants need water (and when they don\'t), you\'ll never lose another plant to soggy roots.'
      },
      {
        type: 'heading',
        text: 'The Golden Rule: Water the Soil, Not the Schedule'
      },
      {
        type: 'paragraph',
        text: 'Most plant parents water on a fixed schedule — every Sunday, every three days. Plants don\'t read calendars. Your Monstera might need water every 5 days in a sunny summer window, but every 14 days in a north-facing room in winter. The only reliable method is checking the soil.'
      },
      {
        type: 'tip',
        label: 'Pro Tip',
        text: 'Push your finger 2 inches into the soil. If it feels dry at that depth, water thoroughly. If it still feels moist, wait two more days and check again.'
      },
      {
        type: 'heading',
        text: 'Signs You\'re Overwatering'
      },
      {
        type: 'list',
        items: [
          'Yellowing leaves (especially lower leaves)',
          'Soft, mushy stems at the base',
          'Soil that stays wet for more than 2 weeks',
          'Fungus gnats hovering around the pot',
          'Mold growing on the soil surface',
          'Root rot — brown, slimy roots with a foul smell'
        ]
      },
      {
        type: 'heading',
        text: 'Signs You\'re Underwatering'
      },
      {
        type: 'list',
        items: [
          'Bone-dry, cracked soil pulling away from pot edges',
          'Wilting or drooping leaves (especially in morning)',
          'Crispy brown leaf tips or edges',
          'Leaves curling inward',
          'Lightweight pot (water adds significant weight)'
        ]
      },
      {
        type: 'heading',
        text: 'Water Quality Matters More Than You Think'
      },
      {
        type: 'paragraph',
        text: 'Tap water in most cities contains chlorine and fluoride. While not immediately harmful, these chemicals can accumulate in soil over time and cause leaf tip burn — particularly in sensitive plants like Spider Plants, Peace Lilies, and Dracaenas. The fix is simple: fill a jug with tap water and let it sit uncovered overnight. The chlorine evaporates naturally. Alternatively, collect rainwater or use filtered water.'
      },
      {
        type: 'tip',
        label: 'Quick Hack',
        text: 'Room temperature water is always better than cold. Cold water can shock tropical plant roots, especially in winter.'
      },
      {
        type: 'heading',
        text: 'The Bottom Watering Method'
      },
      {
        type: 'paragraph',
        text: 'Instead of pouring water from the top, place your pot in a tray or basin filled with 2–3 inches of water. Let the plant drink from the bottom for 20–30 minutes, then remove. This method encourages roots to grow downward (creating a stronger root system) and prevents fungal issues on the soil surface. It\'s particularly great for succulents, cacti, and plants prone to crown rot.'
      },
      {
        type: 'heading',
        text: 'Seasonal Adjustments'
      },
      {
        type: 'paragraph',
        text: 'Plant metabolism slows dramatically in winter. Most tropical houseplants enter a semi-dormant state when light levels drop. Reduce watering frequency by 30–50% from October through February. Resume normal watering when you see fresh new growth emerging in spring — nature\'s signal that the plant is actively growing again.'
      }
    ],
    relatedIds: [2, 4]
  },
  {
    id: 2,
    slug: '5-best-air-purifying-plants-bedroom',
    title: '5 Best Air-Purifying Plants for Your Bedroom',
    excerpt: 'Improve your sleep quality and breathe easier with these natural air purifiers.',
    image: cate2,
    coverImage: cate2,
    date: 'May 8, 2026',
    readTime: '5 min read',
    author: 'Dr. Emily Chen',
    authorRole: 'Environmental Botanist',
    authorAvatar: cate2,
    category: 'Wellness',
    tags: ['Air Purifying', 'Bedroom', 'Wellness', 'Sleep'],
    content: [
      {
        type: 'intro',
        text: 'NASA\'s landmark 1989 Clean Air Study proved what plant lovers have always known: indoor plants genuinely remove toxins from the air. Benzene, formaldehyde, trichloroethylene — common chemicals off-gassed by furniture, paint, and cleaning products — are actively absorbed by certain plant species.'
      },
      {
        type: 'heading',
        text: '1. Snake Plant (Sansevieria Laurentii)'
      },
      {
        type: 'paragraph',
        text: 'The undisputed champion of bedroom plants. Unlike most plants that release CO₂ at night, Snake Plants perform Crassulacean Acid Metabolism (CAM) photosynthesis — meaning they continue producing oxygen after dark. This makes them uniquely suited for bedrooms. They also tolerate extremely low light and need watering only once every 2–3 weeks.'
      },
      {
        type: 'tip',
        label: 'Placement',
        text: 'Position near the headboard or on a bedside table. One 6–8 inch plant per 100 sq ft is the recommended ratio for noticeable air quality improvement.'
      },
      {
        type: 'heading',
        text: '2. Peace Lily (Spathiphyllum)'
      },
      {
        type: 'paragraph',
        text: 'One of the few flowering air purifiers, Peace Lilies remove ammonia, benzene, formaldehyde, and trichloroethylene. They also act as natural humidifiers, releasing moisture through transpiration — beneficial for respiratory health during dry winters. Their drooping leaves clearly signal when they need water, making them excellent for beginners.'
      },
      {
        type: 'heading',
        text: '3. Golden Pothos (Epipremnum aureum)'
      },
      {
        type: 'paragraph',
        text: 'Arguably the most forgiving plant on earth. Pothos thrives in low light, tolerates irregular watering, and is remarkably effective at removing carbon monoxide and formaldehyde. Its trailing vines look stunning from a high shelf or hanging planter. One caveat: keep away from pets, as it\'s mildly toxic to cats and dogs.'
      },
      {
        type: 'heading',
        text: '4. Aloe Vera'
      },
      {
        type: 'paragraph',
        text: 'Like the Snake Plant, Aloe produces oxygen at night. It\'s also practical — the gel inside the leaves provides instant relief for minor burns and skin irritation. Place it in a sunny windowsill (it needs at least 6 hours of indirect light) and water only when the soil is completely dry.'
      },
      {
        type: 'heading',
        text: '5. Spider Plant (Chlorophytum comosum)'
      },
      {
        type: 'paragraph',
        text: 'One of NASA\'s top performers for removing formaldehyde and carbon monoxide. Spider Plants are also one of the very few plants proven to reduce carbon monoxide — a silent danger in homes with gas appliances or attached garages. They\'re non-toxic to pets, making them ideal for pet-friendly bedrooms.'
      },
      {
        type: 'tip',
        label: 'Remember',
        text: 'For meaningful air quality improvement, aim for 1–2 medium plants per 100 square feet. A single plant in a large room is more aesthetic than functional.'
      }
    ],
    relatedIds: [1, 3]
  },
  {
    id: 3,
    slug: 'how-to-propagate-monstera-deliciosa',
    title: 'How to Propagate Your Monstera Deliciosa',
    excerpt: 'Turn one plant into many! A step-by-step guide to water propagation.',
    image: cate3,
    coverImage: cate3,
    date: 'May 3, 2026',
    readTime: '8 min read',
    author: 'Mark Rivera',
    authorRole: 'Plant Propagation Specialist',
    authorAvatar: cate3,
    category: 'Propagation',
    tags: ['Monstera', 'Propagation', 'Intermediate', 'DIY'],
    content: [
      {
        type: 'intro',
        text: 'Propagating Monstera Deliciosa is one of the most satisfying things a plant parent can do. In 4–8 weeks, you\'ll go from a single cutting to a rooted new plant — ready to gift, sell, or expand your collection. Here\'s the definitive guide to doing it right.'
      },
      {
        type: 'heading',
        text: 'What You Need'
      },
      {
        type: 'list',
        items: [
          'A healthy Monstera with at least 3 leaves',
          'Sharp, clean scissors or pruning shears (sterilised with rubbing alcohol)',
          'A clear glass jar or propagation vessel',
          'Room temperature water (let tap water sit overnight)',
          'Optional: rooting hormone powder or liquid',
          'Bright, indirect light location'
        ]
      },
      {
        type: 'heading',
        text: 'Step 1: Identify the Node'
      },
      {
        type: 'paragraph',
        text: 'This is the most critical step. A node is the brown, nub-like bump on the stem — this is where roots will emerge. Without a node, your cutting cannot root, no matter how healthy the leaf looks. Look for a stem section that has: one leaf, one node (the brown bump), and ideally an aerial root (the spiky brown root already growing from the stem).'
      },
      {
        type: 'tip',
        label: 'Important',
        text: 'A leaf without a node is just a leaf — it will stay green for weeks in water but will never develop roots. Always cut below the node.'
      },
      {
        type: 'heading',
        text: 'Step 2: Take the Cutting'
      },
      {
        type: 'paragraph',
        text: 'Using sterilised scissors, cut the stem about 1–2 inches below the node. Make a clean cut at a 45-degree angle — this increases the surface area for root development. If your cutting has multiple leaves, remove the lower ones, leaving only 1–2 at the top. This reduces moisture loss through transpiration while the plant focuses energy on root development.'
      },
      {
        type: 'heading',
        text: 'Step 3: Water Propagation'
      },
      {
        type: 'paragraph',
        text: 'Place the cutting in a clear glass or jar, submerging the node (and aerial root if present) in water, but keeping the leaves above water. Position in bright indirect light — a north or east-facing window is ideal. A south-facing window in direct sun will stress the cutting. Change the water every 5–7 days to prevent bacterial growth.'
      },
      {
        type: 'heading',
        text: 'Step 4: Transplanting to Soil'
      },
      {
        type: 'paragraph',
        text: 'Once roots are 2–3 inches long (typically 4–8 weeks), your cutting is ready to be potted. Prepare a pot with well-draining potting mix. Make a hole in the center, place the cutting, and firm the soil gently around it. Water lightly and place in the same bright indirect light spot. Expect some leaf droop for the first week as the plant adjusts from water to soil — this is completely normal.'
      },
      {
        type: 'tip',
        label: 'Pro Tip',
        text: 'Don\'t rush the transition. Roots that develop in water are structurally different from soil roots. Some people add a thin layer of perlite or horticultural grit to the transition pot to ease the adjustment.'
      }
    ],
    relatedIds: [1, 4]
  },
  {
    id: 4,
    slug: 'lighting-101-bright-indirect-light',
    title: 'Lighting 101: What "Bright Indirect Light" Actually Means',
    excerpt: 'Demystifying the most common and confusing plant care instruction.',
    image: cate4,
    coverImage: cate4,
    date: 'April 28, 2026',
    readTime: '5 min read',
    author: 'Sarah Jenkins',
    authorRole: 'Senior Horticulturist',
    authorAvatar: cate4,
    category: 'Light',
    tags: ['Light', 'Beginners', 'Plant Care', 'Indoors'],
    content: [
      {
        type: 'intro',
        text: '"Bright indirect light." It\'s on almost every plant tag, yet it\'s somehow the most misunderstood instruction in plant care. Is a sheer curtain enough? What counts as "bright"? Does it matter which direction my window faces? Here\'s everything you need to know.'
      },
      {
        type: 'heading',
        text: 'Direct vs. Indirect Light: The Simple Definition'
      },
      {
        type: 'paragraph',
        text: 'Direct light means sunlight falls directly on the plant\'s leaves — you can see the sun\'s beam hitting the foliage. Indirect light means the plant receives light from the sun, but the sun\'s rays are diffused, reflected, or blocked before reaching the leaves. A plant 3 feet from a sunny window, shielded by a sheer curtain, receives bright indirect light.'
      },
      {
        type: 'tip',
        label: 'The Shadow Test',
        text: 'Hold your hand 12 inches above the plant during peak daylight. Sharp, defined shadow = direct light. Soft, blurry shadow = bright indirect. Faint or no shadow = low light.'
      },
      {
        type: 'heading',
        text: 'Window Direction Guide'
      },
      {
        type: 'list',
        items: [
          'South-facing: Brightest light, full sun most of the day. Perfect for succulents, cacti, and sun-loving plants. Too intense for most tropicals.',
          'East-facing: Gentle morning sun, indirect afternoon. The ideal "bright indirect" window for Monsteras, Pothos, and Ferns.',
          'West-facing: Intense afternoon sun. Great for many tropicals but can scorch sensitive plants in summer.',
          'North-facing: Lowest light. Suitable for Snake Plants, ZZ Plants, and Pothos — not much else.'
        ]
      },
      {
        type: 'heading',
        text: 'Signs Your Plant Isn\'t Getting Enough Light'
      },
      {
        type: 'list',
        items: [
          'Etiolation — long, spindly growth as the plant stretches toward light',
          'Smaller new leaves than older leaves',
          'Leggy stems with large gaps between leaves',
          'Loss of variegation (leaves becoming plain green)',
          'No new growth for months during growing season'
        ]
      },
      {
        type: 'heading',
        text: 'Signs Your Plant Is Getting Too Much Direct Sun'
      },
      {
        type: 'list',
        items: [
          'Bleached or washed-out patches on leaves',
          'Crispy brown patches that appear suddenly',
          'Leaf curl away from the light source',
          'Rapid soil drying (daily or every other day)'
        ]
      },
      {
        type: 'heading',
        text: 'Supplementing with Grow Lights'
      },
      {
        type: 'paragraph',
        text: 'If your home has limited natural light, full-spectrum LED grow lights are a game-changer. They\'ve become affordable, energy-efficient, and surprisingly stylish. Position the light 6–12 inches above the plant and run it for 12–14 hours per day. A simple timer plug makes this effortless. Brands like Soltech and GroLux offer grow lights that look like regular pendant lamps.'
      },
      {
        type: 'tip',
        label: 'Seasonal Note',
        text: 'Light levels drop by 50–70% in winter even in the same spot. Consider moving light-hungry plants closer to windows or supplementing with grow lights from October through March.'
      }
    ],
    relatedIds: [1, 2]
  },
  {
    id: 5,
    slug: 'vastu-plants-for-home-office',
    title: 'Vastu Plants for Home & Office: Where to Place What',
    excerpt: 'Align your space with traditional wisdom — the best plants for each direction and room.',
    image: cate5,
    coverImage: cate5,
    date: 'April 22, 2026',
    readTime: '7 min read',
    author: 'Priya Sharma',
    authorRole: 'Vastu & Wellness Consultant',
    authorAvatar: cate5,
    category: 'Vastu',
    tags: ['Vastu', 'Placement', 'Wellness', 'Home'],
    content: [
      {
        type: 'intro',
        text: 'Vastu Shastra views plants as living energy that can balance the five elements in your home. Placement matters as much as species — a thriving Money Plant in the wrong corner may do less good than a modest Snake Plant in an auspicious spot.'
      },
      {
        type: 'heading',
        text: 'North-East: Growth & Clarity'
      },
      {
        type: 'paragraph',
        text: 'The north-east is associated with water and spiritual clarity. Low-maintenance greens like Peace Lily and Bamboo Palm work well here. Avoid thorny or spiky plants in this zone — they are traditionally linked to conflict energy.'
      },
      {
        type: 'heading',
        text: 'South-East: Wealth & Abundance'
      },
      {
        type: 'paragraph',
        text: 'Jade Plant, Chinese Money Plant, and healthy Pothos are classic choices for the wealth corner. Keep leaves clean and soil nourished — wilting plants in this area are said to reflect stagnant prosperity.'
      },
      {
        type: 'tip',
        label: 'Vastu Tip',
        text: 'Never place dried or artificial plants in wealth zones. Living, vibrant foliage signals active growth.'
      },
      {
        type: 'heading',
        text: 'Office Desk Essentials'
      },
      {
        type: 'list',
        items: [
          'ZZ Plant or Snake Plant for focus without high maintenance',
          'Small Jade on the north shelf for steady growth symbolism',
          'Avoid cacti directly facing your chair — sharp energy at your back',
          'Rotate plants quarterly so all sides receive light evenly'
        ]
      }
    ],
    relatedIds: [2, 6]
  },
  {
    id: 6,
    slug: 'winter-plant-care-india',
    title: 'Winter Plant Care Guide for Indian Homes',
    excerpt: 'Protect tropical houseplants when temperatures drop and heaters dry the air.',
    image: cate6,
    coverImage: cate6,
    date: 'April 15, 2026',
    readTime: '6 min read',
    author: 'Sarah Jenkins',
    authorRole: 'Senior Horticulturist',
    authorAvatar: cate6,
    category: 'Seasonal',
    tags: ['Winter', 'Seasonal', 'Plant Care', 'India'],
    content: [
      {
        type: 'intro',
        text: 'North Indian winters can surprise tropical plants accustomed to year-round warmth. Dry heater air, shorter days, and cold window drafts are the three biggest threats from November through February.'
      },
      {
        type: 'heading',
        text: 'Reduce Watering — But Do Not Stop'
      },
      {
        type: 'paragraph',
        text: 'Most houseplants need 30–50% less water in winter. Soil stays wet longer when growth slows. Always check the top two inches before watering. Succulents may go a full month between drinks.'
      },
      {
        type: 'heading',
        text: 'Humidity Hacks'
      },
      {
        type: 'list',
        items: [
          'Group plants together to create a micro-climate',
          'Place pebble trays filled with water beneath pots',
          'Mist Calatheas and Ferns in the morning only',
          'Keep plants away from direct heater vents'
        ]
      },
      {
        type: 'tip',
        label: 'Warning',
        text: 'Yellow leaves in winter are often overwatering, not lack of nutrients. Hold off on fertilizer until you see new spring growth.'
      }
    ],
    relatedIds: [1, 4]
  },
  {
    id: 7,
    slug: 'best-pet-safe-plants-for-cat-owners',
    title: 'Best Pet-Safe Plants for Cat & Dog Owners',
    excerpt: 'Beautiful greenery that will not harm curious paws — our top non-toxic picks.',
    image: cate7,
    coverImage: cate7,
    date: 'April 10, 2026',
    readTime: '5 min read',
    author: 'Dr. Emily Chen',
    authorRole: 'Environmental Botanist',
    authorAvatar: cate7,
    category: 'Pet Friendly',
    tags: ['Pet Friendly', 'Safety', 'Cats', 'Dogs'],
    content: [
      {
        type: 'intro',
        text: 'Many popular houseplants — Pothos, Monstera, Peace Lily — are toxic to cats and dogs if chewed. If your pet nibbles leaves, choose from ASPCA-listed non-toxic species and keep risky plants on high shelves.'
      },
      {
        type: 'heading',
        text: 'Top Non-Toxic Choices'
      },
      {
        type: 'list',
        items: [
          'Spider Plant — safe and fun for cats to bat at (hang it high)',
          'Parlor Palm — compact, elegant, fully pet-safe',
          'Cast Iron Plant — tough in low light, zero toxicity concerns',
          'Boston Fern — lush but needs humidity',
          'Bamboo Palm — great air purifier for pet-friendly homes'
        ]
      },
      {
        type: 'heading',
        text: 'Plants to Avoid With Pets'
      },
      {
        type: 'list',
        items: [
          'Pothos and Philodendron (calcium oxalate crystals)',
          'Snake Plant (mild toxicity, common chewer target)',
          'Fiddle Leaf Fig (irritating sap)',
          'Lilies — extremely toxic to cats even in small amounts'
        ]
      },
      {
        type: 'tip',
        label: 'Pro Tip',
        text: 'Sprinkle citrus peel or use pet-safe bitter spray on pot rims to deter chewing without harming plants.'
      }
    ],
    relatedIds: [2, 5]
  },
  {
    id: 8,
    slug: 'repotting-guide-when-and-how',
    title: 'Repotting 101: When and How to Upgrade Your Plant',
    excerpt: 'Root-bound? Slow growth? Here is how to repot without shock or stress.',
    image: cate8,
    coverImage: cate8,
    date: 'April 5, 2026',
    readTime: '6 min read',
    author: 'Mark Rivera',
    authorRole: 'Plant Propagation Specialist',
    authorAvatar: cate8,
    category: 'Repotting',
    tags: ['Repotting', 'Soil', 'Intermediate', 'DIY'],
    content: [
      {
        type: 'intro',
        text: 'Repotting gives roots fresh soil and room to grow — but timing and technique matter. Repot in spring when plants are entering active growth, not mid-winter when they are resting.'
      },
      {
        type: 'heading',
        text: 'Signs Your Plant Needs a Bigger Pot'
      },
      {
        type: 'list',
        items: [
          'Roots circling the bottom or poking through drainage holes',
          'Water runs straight through without absorbing',
          'Soil dries out within a day or two',
          'Visible slowdown in new leaves during growing season',
          'Plant is top-heavy and tips easily'
        ]
      },
      {
        type: 'heading',
        text: 'Step-by-Step Repotting'
      },
      {
        type: 'paragraph',
        text: 'Choose a pot only 1–2 inches wider in diameter. Water lightly the day before. Gently loosen the root ball, trim any black mushy roots, and place in fresh mix at the same depth as before. Water thoroughly once, then wait a week before fertilizing.'
      },
      {
        type: 'tip',
        label: 'Remember',
        text: 'It is normal for leaves to droop for 3–7 days after repotting. Keep in bright indirect light and avoid direct sun until the plant settles.'
      }
    ],
    relatedIds: [3, 1]
  }
];