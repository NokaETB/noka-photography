/* ==========================================================================
   NOKA PHOTOGRAPHY — EDITABLE CONTENT
   This is the one file you edit for: contact settings, gallery photos,
   investment/pricing and testimonials. No coding knowledge needed —
   just change the text between the quotation marks and save.
   ========================================================================== */

window.NOKA = {

  /* ------------------------------------------------------------------
     1. SITE SETTINGS
     ------------------------------------------------------------------ */
  site: {
    email: "nokaphotographyllc@gmail.com",
    instagram: "nokakodaks",

    // INQUIRY FORM
    // "/" sends inquiries to Netlify Forms, which emails them to you (set the
    // email under Netlify > Forms > Form notifications). If sending ever fails,
    // the form opens the visitor's email app with the message pre-filled instead.
    // Leave it as "" to always use the email-app version.
    formEndpoint: "/"
  },

  /* ------------------------------------------------------------------
     2. INVESTMENT / PRICING
     2027 rates (Zach's approved list, Dec 22, 2026).
     For a custom quote, set prefix to "" and price to "Custom Quote".
     session: the inquiry-form option the "Inquire" link picks (defaults to name).
     cta: false hides the "Inquire" link (used for add-ons).
     Add, remove or reorder rows freely.
     ------------------------------------------------------------------ */
  pricing: [
    {
      name: "Signature Session",
      note: "Best for a fresh profile shot, a birthday or your first shoot. 1 hour at one location, concept planning by DM before the shoot (mood board, outfits, location), 25 edited images and an online gallery delivered in 5–7 days.",
      prefix: "",
      price: "$500"
    },
    {
      name: "Editorial Session",
      note: "Best for a full editorial story with real variety. 2 hours with multiple locations or looks, concept planning by DM plus a shot list, 40 edited images and an online gallery delivered in 5–7 days.",
      prefix: "",
      price: "$750"
    },
    {
      name: "Premium Editorial Concept",
      note: "A fully styled creative shoot built around your idea. Ask for the offer sheet.",
      prefix: "From",
      price: "$1,200"
    },
    {
      name: "Concept Studio Session",
      note: "Winter studio days only. 25 minutes in studio. Bring your concept, I bring the light. 10 edited images. Dates announced on Instagram.",
      prefix: "",
      price: "$250"
    },
    {
      name: "Mini Session",
      note: "Seasonal outdoor dates only. 25 minutes, 10 edited images. Dates announced on Instagram.",
      prefix: "",
      price: "$300"
    },
    {
      name: "Portrait Add-ons",
      note: "+5 edited images $75. Full edited gallery $150. Extra look or outfit change (Signature only) $75. Rush delivery in 72 hours $50. Hair and makeup arranged on request, paid to the artist directly.",
      prefix: "From",
      price: "$50",
      cta: false
    },
    {
      name: "Couples",
      note: "Best for anniversaries, engagements and date-night portraits. 1 hour at one location of your choice, a minimum of 25 fully edited photos, full retouching and an online gallery in 7 days. Or, for save-the-dates and a full story of the two of you: 2 hours, two locations of your choice and a minimum of 40 photos for $1,200.",
      prefix: "Starting at",
      price: "$850"
    },
    {
      name: "Elopement",
      note: "For small ceremonies with fewer than 10 people. 2 hours of coverage and 125+ photos.",
      prefix: "",
      price: "$1,600"
    },
    {
      name: "Family",
      note: "Best for your yearly family photos and holiday cards. 1 hour at one location of your choice for up to 5 people, a minimum of 30 fully edited photos and an online gallery in 7 days. Or, for multi-generation photos and more variety: 2 hours, two locations and a minimum of 50 photos for $1,000. Both cover up to 5 people, and each extra person is $30.",
      prefix: "Starting at",
      price: "$700"
    },
    {
      name: "Maternity",
      note: "1 hour, or 2 hours for $900. Your partner is included, so bring them into the photos.",
      prefix: "Starting at",
      price: "$600"
    },
    {
      name: "Boudoir / Glam",
      note: "1 hour, or 2 hours for $800. I direct every pose, so all you have to do is show up.",
      prefix: "Starting at",
      price: "$500",
      session: "Boudoir"
    },
    {
      name: "Graduation",
      note: "Best for announcements, grad party displays and a quick milestone. 1 hour at one location of your choice, cap & gown plus 2 outfits, a minimum of 25 fully edited photos and an online gallery in 7 days. Or tell the whole story: 2 hours, two locations, cap & gown plus 3 outfits and a minimum of 40 photos for $800. Want a friend or family member in a few shots? Add them for $50.",
      prefix: "Starting at",
      price: "$550"
    },
    {
      name: "Graduation Groups",
      note: "Rates are per person. Solo: $550 for 1 hour at the location of your choice, with a minimum of 25 fully edited photos. Small group (2–4): $325 per person for 1.5 hours at the location of your choice, with a minimum of 5 solo + 10 group photos each. Large group (5+): $200 per person for 2 hours at the location(s) of your choice, with a minimum of 5 solo + 10 group photos each. A non-refundable $50 deposit holds your date (refunded if I have to cancel due to weather).",
      prefix: "Per person, from",
      price: "$200",
      session: "Graduation Group"
    },
    {
      name: "Headshots",
      note: "Best for a quick LinkedIn, résumé or profile update: 30 minutes, one look and a minimum of 5 fully retouched photos, on location indoors or out, ready within 7 days. For founders, creatives and a full personal-brand refresh: 60 minutes, up to 3 looks and a minimum of 12 photos for $375. Teams of 3 or more are $175 per person, and I'll come to your office.",
      prefix: "Starting at",
      price: "$200"
    },
    {
      name: "Events",
      note: "Best for birthdays, showers and smaller gatherings: 3 hours at your event, a minimum of 120 fully edited photos, candids and group shots, and a gallery within 10 days. For milestone parties and business events: 5 hours and a minimum of 200 photos for $1,450. Need more time? Extra hours are $175 each.",
      prefix: "Starting at",
      price: "$950",
      session: "Event"
    }
  ],

  /* ------------------------------------------------------------------
     3. TESTIMONIALS
     Real client reviews, shared with permission (first name only).
     Add more by copying a block. The site shows 3 at a time (1 on phones)
     and rotates through all of them. A blank line in a quote starts a new
     paragraph.
     placeholder: true  shows a "Placeholder" label, so keep it false.
     ------------------------------------------------------------------ */
  testimonials: [
    {
      quote: "I’ve had such a great experience working with him! I still remember my very first photoshoot — I was super nervous, but he made me feel comfortable right away and had me laughing the entire time. He has such a great personality and knows exactly how to make you feel confident and relaxed in front of the camera.\n\nHe’s located in Rhode Island, and I literally travel all the way from New York to work with him because he’s THAT good! Every photoshoot has been worth the trip. He’s talented, professional, creative, and makes every experience fun and memorable. You can tell he genuinely loves what he does, and it shows in his work.\n\nIf you’re looking for a photographer who will make you feel comfortable, bring your vision to life, and capture amazing photos, I 100% recommend him! Trust me, the trip from New York to Rhode Island is worth it!",
      name: "Ana",
      detail: "Photo Sessions · Travels from New York",
      placeholder: false
    },
    {
      quote: "Noka is absolutely incredible behind the lens! He brings every vision to life no matter how big or small and brings such a skill to the table! Absolutely an incredible experience everytime, he handles each shoot with professionalism and skill bringing every concept to life! 10/10 would recommend to anyone and everyone looking for the right photographer!",
      name: "Layla",
      detail: "Photo Sessions · Rhode Island",
      placeholder: false
    },
    {
      quote: "I’ve never felt my vision come to life the way it does with Zach. He makes you feel so comfortable, and will be your hype man along the way. He works efficiently, and you can trust that you’ll be more than happy when you receive your photos. He also doesn’t keep you out of the dark during the process, and is so open to knowing what it is you want to capture during your shoot with him. Then he makes it happen! 10’s across the board, book him!",
      name: "Tianna",
      detail: "Portrait Session · Narragansett",
      placeholder: false
    },
    {
      quote: "Zach is a true professional! He makes you feel respected, empowered and comfortable, the ENTIRE time, regardless of the content being shot. He gets ‘the shot’ every time!",
      name: "Brianne",
      detail: "Portrait Session · Rhode Island",
      placeholder: false
    },
    {
      quote: "Such an amazing effortless experience every time. Photographers sometimes don’t go out of their way to make you as comfortable as possible and Zach has always made that his priority and treats you like a best friend while he’s at it. I’ve been lucky to have multiple amazing shoots with him and can’t wait for more!",
      name: "Isabella",
      detail: "Portrait Sessions · Rhode Island",
      placeholder: false
    },
    {
      quote: "Zach is one of the only photographers I bring all my special ideas to, his work is 1000% worth the investment & he’s a great guy to be around. It’s impossible for him to take a bad photo. I look forward to working with him many more times.",
      name: "Jack",
      detail: "Portrait Sessions · Westerly",
      placeholder: false
    },
    {
      quote: "My first ever photoshoot experience was better than I could’ve imagined! You made me feel so comfortable, confident, and beautiful from start to finish. Your talent is incredible, but the way you make people feel is what truly sets you apart. Thank you for making this experience so special and capturing such amazing photos. I can’t wait to work with you again!",
      name: "Danielle",
      detail: "First Photoshoot",
      placeholder: false
    },
    {
      quote: "I’ve been working with Zach since 2023, and I truly couldn’t recommend him more! Every session has been such a great experience, and he has a way of making me feel confident, comfortable, and completely myself in front of the camera. The photos always come out absolutely beautiful, and he consistently captures exactly what I’m looking for even the detail shots!! If you’re looking for someone talented, professional, and easy to work with, he’s the one! 🤍",
      name: "Meghan",
      detail: "Portrait Sessions · Providence",
      placeholder: false
    },
    {
      quote: "Zach is so incredible to work with. I’ve done so many shoots beyond our engagement shoot and the result is always the same. Zach makes you feel so comfortable, so confident, and the pictures are incredible every single time!! I look forward to working with Zach in the future and he will hands down always be my number one choice!",
      name: "Meghan",
      detail: "Engagement & Couples · Narragansett",
      placeholder: false
    },
    {
      quote: "I’ve been working with Zach since 2021, so at this point we’re five years deep in creating absolute cinema.\n\nEvery time I come to him with a vision, somehow he makes it look even more expensive than what was in my head. The man does not take pictures he creates art.\n\nI drive THREE HOURS just to work with him. Three. Hours. In New York traffic. That alone should tell you the level of trust here, because I’m not doing all that for anybody with a camera and a Lightroom subscription.\n\nThe experience is always top tier, the execution is insane, and the final product speaks for itself every single time.",
      name: "Saint",
      detail: "Portrait Sessions · Rhode Island",
      placeholder: false
    },
    {
      quote: "The BEST of the best. Genuinely so good at what he does and makes you feel comfortable. He creates a positive environment and I always have so much fun!! Would 1000% recommend booking with him!!",
      name: "Skylar",
      detail: "Portrait Sessions · Rhode Island",
      placeholder: false
    },
    {
      quote: "I’ve shot with Zach for over 6 years now!! He creates such a comfortable environment. He always has the next idea/pose ready to go and you can tell he truly cares and loves shooting. 10/10!!!",
      name: "Brianna",
      detail: "Photo Sessions · 6+ Years",
      placeholder: false
    },
    {
      quote: "The photoshoot turned out amazing, and I’m so happy with the results! He made me feel comfortable throughout the shoot and was flexible and understanding. He was knowledgeable about poses and lighting, which made the whole experience feel easy and natural. Communication was excellent both before and after the shoot. I couldn’t have asked for a better experience or more beautiful photos!",
      name: "Gilana",
      detail: "Portrait Session · Narragansett",
      placeholder: false
    },
    {
      quote: "Noka is truly the best! Always super professional and patient, playlist is always a vibe as well. Just overall, the photography talent is insane. Editing skills are unmatched, you will always get a wow moment when looking at results. I’m sure anyone who has worked with him can agree to that!",
      name: "Madelyn",
      detail: "Portrait Sessions · Boston",
      placeholder: false
    },
    {
      quote: "Zach made the photoshoot experience special every time! He brings an energy that pumps you up with confidence and comfort, which was huge for my first time in front of the camera. Even living in MA I’ll forever seek out Zach for my shoots knowing the photos are perfect every time.",
      name: "Jessica",
      detail: "Couples Sessions · Boston",
      placeholder: false
    },
    {
      quote: "Zach is truly the best!! I’ve known him for over 7 years, and we’ve done so many different shoots together, from lifestyle to maternity and everything in between. He always makes me feel beautiful, comfortable, and confident in front of the camera. He’s great with help for posing & keeps the energy fun! All while being professional and genuinely such a great person. I seriously can not recommend Zach enough 💙",
      name: "Mercedes",
      detail: "Portrait Sessions · Newport",
      placeholder: false
    },
    {
      quote: "Zach is super kind & helped me feel confident throughout my photoshoot. He’s extremely talented, has a fast turn around time, and is overall a fantastic professional to work with!",
      name: "Amanda",
      detail: "Photoshoot",
      placeholder: false
    },
    {
      quote: "Zach is hands down my favorite photographer, and I genuinely can’t recommend him enough! He was the photographer I chose for my very first photoshoot, and from the beginning, he made me feel completely comfortable and confident in front of the camera. He is amazing at working with beginners because he sends concepts and pose ideas beforehand, talks you through what to do during the shoot, and is always there to help with posing. He even has music playing and keeps the entire experience so chill and fun.\n\nI’ve now worked with Zach multiple times, including for my graduation photos and several other shoots, and every experience has been amazing. He is incredibly creative, gets SO many photos, and has a great eye for different editing styles. His turnaround time is also super fast!\n\nWhat I appreciate most is how personable and trustworthy he is. We’ve become friends over the years, and he is genuinely one of the only photographers I feel completely comfortable going to without bringing someone with me. He always hypes you up, makes you feel confident, and makes the shoot feel more like creating together than just taking pictures. He’s also an amazing family man, which says a lot about the kind of person he is.\n\nI truly love the work we create together, and I will choose Zach for my photoshoots for years to come. If you’re looking for a photographer who is talented, creative, professional, and actually makes you feel comfortable in front of the camera, book with him! You will not regret it!",
      name: "Savannah",
      detail: "Graduation & Modeling · Newport & more",
      placeholder: false
    },
    {
      quote: "Zach is as professional as it gets. Extremely kind and always trying to make you look like you’ve done this before!",
      name: "Sam",
      detail: "Couples Session",
      placeholder: false
    },
    {
      quote: "Zach is so fun to work with! I love how he’s just as excited as I am about our shoot. He always has just as many ideas as I do. He’s incredibly professional to work with. Zach has a way of making you feel comfortable and confident during shooting. I always feel so beautiful and happy leaving a shoot. I can’t wait to continue creating together!",
      name: "Alexandra",
      detail: "Beach, Fitness & Creative · Rhode Island",
      placeholder: false
    }
  ],

  /* ------------------------------------------------------------------
     4. PORTFOLIO CATEGORIES
     "id" is used by the gallery below. "label" is what visitors see.
     ------------------------------------------------------------------ */
  categories: [
    { id: "portraits", label: "Portraits" },
    { id: "editorial", label: "Editorial" },
    { id: "couples",   label: "Couples" },
    { id: "beauty",    label: "Beauty" },
    { id: "boudoir",   label: "Boudoir" },
    { id: "lifestyle", label: "Lifestyle" },
    { id: "family",    label: "Family" },
    { id: "maternity", label: "Maternity" },
    { id: "studio",    label: "Studio" },
    { id: "swimwear",  label: "Swimwear" },
    { id: "business",  label: "Business" }
  ],

  /* ------------------------------------------------------------------
     5. GALLERY
     To swap a photo: save your image into the /images folder using the
     same filename (e.g. portrait-01.jpg) — nothing else to change.
     To ADD a photo: copy one line, change src / cat / ratio / alt.
     To REMOVE a photo: delete its line.

       src   = file path in /images
       cat   = one of the category ids above
       ratio = shape the photo is shown in: "4/5" (vertical), "2/3" (tall),
               "1/1" (square), "3/2" (horizontal). Best to match your photo.
       alt   = short description for accessibility + Google. Describe
               what's in the photo (e.g. "Couple walking on a Newport beach at golden hour").

     TIP: the FIRST photo of each category (…-01) is also used as that
     category's large cover on the homepage, so make it your best one.
     ------------------------------------------------------------------ */
  gallery: [
    { src: "images/portrait-01.jpg"    , cat: "portraits" , ratio: "4/5", alt: "Sun flare and a big smile, golden hour portrait" },
    { src: "images/editorial-01.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Hot pink room with a vintage phone, styled editorial set" },
    { src: "images/couple-01.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Black and white couple kissing beside marble columns" },
    { src: "images/beauty-01.jpg"      , cat: "beauty"    , ratio: "4/5", alt: "Close beauty portrait, curly hair and golden skin" },
    { src: "images/lifestyle-01.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Teal knit dress lying in the surf" },
    { src: "images/family-01.jpg"      , cat: "family"    , ratio: "2/3", alt: "Mom and daughter walking into the ocean at sunset" },
    { src: "images/studio-01.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Laughing studio portrait in ripped jeans" },
    { src: "images/portrait-02.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Curly-haired woman in a leopard dress between white columns" },
    { src: "images/editorial-02.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Red smoke and red light concept portrait" },
    { src: "images/couple-02.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Couple kissing, reflected in a vintage truck mirror" },
    { src: "images/beauty-02.jpg"      , cat: "beauty"    , ratio: "2/3", alt: "Red lip print on the cheek, studio beauty portrait" },
    { src: "images/lifestyle-02.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Three friends in satin slips walking on the beach" },
    { src: "images/family-02.jpg"      , cat: "family"    , ratio: "2/3", alt: "Dad with son on his shoulders and mom on a path" },
    { src: "images/studio-02.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Standing with a guitar in the studio, cream outfit" },
    { src: "images/portrait-03.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Smiling portrait with long blonde waves in a fall field" },
    { src: "images/editorial-03.jpg"   , cat: "editorial" , ratio: "2/3", alt: "High kick in an elevator in a fur coat and heels" },
    { src: "images/couple-03.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Couple kissing on the beach, engagement ring visible" },
    { src: "images/beauty-03.jpg"      , cat: "beauty"    , ratio: "2/3", alt: "Fur hat, bangs and a bold lip in winter" },
    { src: "images/lifestyle-03.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "White knit set in the surf" },
    { src: "images/family-03.jpg"      , cat: "family"    , ratio: "2/3", alt: "Young family with two little ones in fall leaves" },
    { src: "images/studio-03.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Studio portrait of a man, hand on face" },
    { src: "images/portrait-04.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Golden hour portrait in a leather coat, sun flare through trees" },
    { src: "images/editorial-04.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Crouching in a long black coat in front of a red brick building" },
    { src: "images/couple-04.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Silhouetted proposal on the beach at sunset" },
    { src: "images/beauty-04.jpg"      , cat: "beauty"    , ratio: "4/5", alt: "Curly blonde hair in warm light, close portrait" },
    { src: "images/lifestyle-04.jpg"   , cat: "lifestyle" , ratio: "4/5", alt: "Curly hair profile at the ocean in golden light" },
    { src: "images/family-04.jpg"      , cat: "maternity" , ratio: "2/3", alt: "Maternity silhouette against a red sunset" },
    { src: "images/studio-04.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Studio portrait in a black top and tights" },
    { src: "images/portrait-05.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Curly-haired woman on an ocean cliff" },
    { src: "images/editorial-05.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Dark fairy with white hair and a jeweled crown behind iron gates" },
    { src: "images/couple-05.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Couple with a rusty blue vintage truck" },
    { src: "images/beauty-05.jpg"      , cat: "beauty"    , ratio: "2/3", alt: "Black and white portrait with hoop earrings" },
    { src: "images/lifestyle-05.jpg"   , cat: "lifestyle" , ratio: "3/2", alt: "Five friends in satin slips posed together against autumn trees" },
    { src: "images/family-05.jpg"      , cat: "maternity" , ratio: "2/3", alt: "Maternity portrait on the beach at sunset" },
    { src: "images/studio-05.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Black and white studio portrait on a stool" },
    { src: "images/portrait-06.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Tattooed woman in orange glasses leaning on a chair" },
    { src: "images/editorial-06.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Blue and purple light projection portrait" },
    { src: "images/couple-06.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Black and white couple on a foggy field" },
    { src: "images/beauty-06.jpg"      , cat: "beauty"    , ratio: "4/5", alt: "Lace gloves over the eyes, laughing, butterfly tattoo" },
    { src: "images/lifestyle-06.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Yellow dress in a golden-hour field" },
    { src: "images/family-06.jpg"      , cat: "family"    , ratio: "2/3", alt: "Three kids in matching striped shirts on a stone wall" },
    { src: "images/studio-06.jpg"      , cat: "studio"    , ratio: "3/4", alt: "Black and white studio portrait in lace gloves" },
    { src: "images/portrait-07.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Window-light portrait holding lemons" },
    { src: "images/editorial-07.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Lounging on stacked vintage TVs" },
    { src: "images/couple-07.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Bride dancing under string lights at the reception" },
    { src: "images/beauty-07.jpg"      , cat: "beauty"    , ratio: "2/3", alt: "Five faces clustered close, natural beauty group portrait" },
    { src: "images/lifestyle-07.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Blue one-piece and sun hat on the beach" },
    { src: "images/family-07.jpg"      , cat: "family"    , ratio: "4/5", alt: "Toddler running through a field at golden hour" },
    { src: "images/editorial-08.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Red cape caught in the wind, winter trees" },
    { src: "images/couple-08.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Proposal on the rocks at sunset" },
    { src: "images/lifestyle-08.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "White outfit in golden grass" },
    { src: "images/family-08.jpg"      , cat: "family"    , ratio: "4/5", alt: "Newborn asleep in a crib beside a teddy bear" },
    { src: "images/editorial-09.jpg"   , cat: "editorial" , ratio: "4/5", alt: "Boxer with wrapped hands and gloves under gym lights" },
    { src: "images/lifestyle-09.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Hanging from a basketball hoop in a red set" },
    { src: "images/portrait-08.jpg"    , cat: "portraits" , ratio: "4/5", alt: "Wide striped sun hat and winged liner by the water" },
    { src: "images/editorial-10.jpg"   , cat: "editorial" , ratio: "4/5", alt: "Man holding a flaming umbrella at dusk" },
    { src: "images/couple-09.jpg"      , cat: "couples"   , ratio: "4/5", alt: "Her hands and engagement ring cradling his head at sunset on the beach" },
    { src: "images/beauty-08.jpg"      , cat: "beauty"    , ratio: "2/3", alt: "Hair wrapped in a towel, laughing behind her hand" },
    { src: "images/lifestyle-10.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Posing between two yellow school buses by the stop sign" },
    { src: "images/family-09.jpg"      , cat: "family"    , ratio: "4/5", alt: "Dad lifting the baby overhead while mom laughs, studio family portrait" },
    { src: "images/studio-07.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Black and white studio duo with a magazine, a guitar and a clarinet" },
    { src: "images/portrait-09.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Blowing a bubble gum bubble in a corner store" },
    { src: "images/editorial-11.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Name-tag stickers over the mouth and jacket against a blue wall" },
    { src: "images/couple-10.jpg"      , cat: "couples"   , ratio: "2/3", alt: "Bride and groom reading vows in the fall woods" },
    { src: "images/beauty-09.jpg"      , cat: "beauty"    , ratio: "4/5", alt: "Three friends close together, glowing skin and soft glam" },
    { src: "images/lifestyle-11.jpg"   , cat: "lifestyle" , ratio: "2/3", alt: "Gold crown, sunglasses and a bulldog in her lap" },
    { src: "images/family-10.jpg"      , cat: "family"    , ratio: "4/5", alt: "Mom, dad and daughter together in a green field" },
    { src: "images/studio-08.jpg"      , cat: "studio"    , ratio: "2/3", alt: "Holding nail color swatches over one eye, studio portrait" },
    { src: "images/portrait-10.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Sparkly dress and birthday cake in a glowing hallway" },
    { src: "images/editorial-12.jpg"   , cat: "editorial" , ratio: "2/3", alt: "Floating in deep teal water, looking up at the camera" },
    { src: "images/couple-11.jpg"      , cat: "couples"   , ratio: "4/5", alt: "Lifted into a kiss on a tree-lined path" },
    { src: "images/beauty-10.jpg"      , cat: "beauty"    , ratio: "4/5", alt: "Black and white portrait with net shadows across the face" },
    { src: "images/lifestyle-12.jpg"   , cat: "lifestyle" , ratio: "4/5", alt: "Arms out on a playground swing set" },
    { src: "images/family-11.jpg"      , cat: "family"    , ratio: "4/5", alt: "Mom and two sons dressed for the holidays on a covered bridge" },
    { src: "images/studio-09.jpg"      , cat: "studio"    , ratio: "4/5", alt: "Big natural smile, simple studio headshot" },
    { src: "images/portrait-11.jpg"    , cat: "portraits" , ratio: "2/3", alt: "Curly red hair and a teddy bear in golden hour light" },
    { src: "images/swimwear-01.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Red bikini, white towel held overhead on the beach" },
    { src: "images/swimwear-02.jpg"    , cat: "swimwear"  , ratio: "4/5", alt: "Orange bikini, arms raised in front of a breaking wave" },
    { src: "images/swimwear-03.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Green bikini against a mossy rock wall" },
    { src: "images/swimwear-04.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Peach bikini on the sand under a clear blue sky" },
    { src: "images/swimwear-05.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Brown bikini under a dramatic slanted rock ledge" },
    { src: "images/swimwear-06.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Brown bikini, cowboy hat and boots in a coastal meadow at golden hour" },
    { src: "images/swimwear-07.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Blue bikini, walking out of the surf" },
    { src: "images/swimwear-08.jpg"    , cat: "swimwear"  , ratio: "2/3", alt: "Black bikini on the shoreline rocks" },
    { src: "images/swimwear-09.jpg"    , cat: "swimwear"  , ratio: "4/5", alt: "On a floating white mattress in calm water at sunset" },
    { src: "images/lifestyle-13.jpg"   , cat: "lifestyle" , ratio: "3/2", alt: "Arms open to the waves at sunset on the beach" },
    { src: "images/business-01.jpg"    , cat: "business"  , ratio: "3/2", alt: "Kids exploring an indoor play space with wooden play houses" },
    { src: "images/business-02.jpg"    , cat: "business"  , ratio: "3/2", alt: "Wide view of a bright indoor play space and play cafe" },
    { src: "images/business-03.jpg"    , cat: "business"  , ratio: "2/3", alt: "Black and white concept shot, reading a salon newspaper in an armchair" },
    { src: "images/business-04.jpg"    , cat: "business"  , ratio: "2/3", alt: "Three women at an anniversary party in front of a balloon arch" },
    { src: "images/business-05.jpg"    , cat: "business"  , ratio: "2/3", alt: "Tattoo artist at work under a ring light" },
    { src: "images/business-06.jpg"    , cat: "business"  , ratio: "2/3", alt: "Iced coffee with fall decor and sprinkles, cafe product photo" },
    { src: "images/business-07.jpg"    , cat: "business"  , ratio: "2/3", alt: "Smiling brand portrait with arms crossed in a hallway" },
    { src: "images/business-08.jpg"    , cat: "business"  , ratio: "4/5", alt: "Packing a quilted tote bag on a running track, lifestyle product photo" },
    { src: "images/business-09.jpg"    , cat: "business"  , ratio: "2/3", alt: "Studio headshot in a branded fitness tank top" },
    { src: "images/business-10.jpg"    , cat: "business"  , ratio: "3/2", alt: "Auto shop front desk with the logo on a navy wall" },
    { src: "images/business-11.jpg"    , cat: "business"  , ratio: "4/5", alt: "Mechanic working under the hood in a busy auto shop" },
    { src: "images/business-12.jpg"    , cat: "business"  , ratio: "4/5", alt: "Four-person team in front of a painted ocean mural storefront" },
    { src: "images/boudoir-01.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Red lace lingerie on a red blanket scattered with pink roses" },
    { src: "images/boudoir-02.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Wrapped in a floral sheet on a bed beside a palm, soft window light" },
    { src: "images/boudoir-03.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Black lace slip in front of a gold-framed mirror" },
    { src: "images/boudoir-04.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Glasses and an open black shirt in warm late-day window light" },
    { src: "images/boudoir-05.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Black and white, resting on white pillows and sheets" },
    { src: "images/boudoir-06.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Lingerie in a timber-framed cabin interior" },
    { src: "images/boudoir-07.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Laughing in a clawfoot tub by the bathroom window" },
    { src: "images/boudoir-08.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Copper satin slip and robe in a home kitchen" },
    { src: "images/boudoir-09.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Black bodysuit, kneeling on a bed in soft window light" },
    { src: "images/boudoir-10.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Red stockings and heels kicked up over a cream sofa" },
    { src: "images/boudoir-11.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "Black bra and open jacket against city lights at night" },
    { src: "images/boudoir-12.jpg"     , cat: "boudoir"   , ratio: "2/3", alt: "White lace, seated on the floor of a bright room with white shelves" },
    { src: "images/maternity-01.jpg"   , cat: "maternity" , ratio: "2/3", alt: "Expecting mom in a white floral dress looking down at her bump beneath a stone garden arch" },
    { src: "images/maternity-02.jpg"   , cat: "maternity" , ratio: "4/5", alt: "Couple's hands making a heart over her baby bump on a white floral dress" },
    { src: "images/maternity-03.jpg"   , cat: "maternity" , ratio: "2/3", alt: "Dad-to-be in a navy cap kneeling with his hands on her bump in a garden" },
    { src: "images/maternity-04.jpg"   , cat: "maternity" , ratio: "2/3", alt: "Sunlit maternity portrait in a white crop top and jeans under a stone arch" },
    { src: "images/maternity-05.jpg"   , cat: "maternity" , ratio: "7/8", alt: "Expecting couple in their kitchen, her hand on her bump in a white cable-knit dress" },
    { src: "images/maternity-06.jpg"   , cat: "maternity" , ratio: "2/3", alt: "Maternity portrait at sunset, cradling her bump in a white skirt as the waves roll in" },
    { src: "images/maternity-07.jpg"   , cat: "maternity" , ratio: "2/3", alt: "Black and white maternity photo of a couple on the beach, his hand on her bump" },
    { src: "images/maternity-08.jpg"   , cat: "maternity" , ratio: "4/5", alt: "Maternity portrait on a picnic blanket beneath a clothesline of baby onesies and a sonogram" }
  ]
};
