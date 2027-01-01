"""Builds the service pages (portraits/, maternity/, boudoir/, proposals/, family/, headshots/, elopements/).

They share the homepage's design: css/home.css plus css/pages.css, with js/pages.js.
The header, footer, inquiry form and FAQ answers are copied from index.html, and prices and
reviews from js/content.js, so they never drift. Page copy and photo choices are below.
Run from the repo root after changing any of those (needs Pillow):  python3 tools/service-pages.py
"""
import glob, html, json, os, re, subprocess
from PIL import Image

SITE = 'https://nokaphotography.com/'
home = open('index.html', encoding='utf-8').read()
cfg = json.loads(subprocess.check_output(['node', '-e', '''
const fs=require("fs"),vm=require("vm");const w={};
vm.runInNewContext(fs.readFileSync("js/content.js","utf8"),{window:w});
process.stdout.write(JSON.stringify(w.NOKA));''']))
esc = lambda s: html.escape(s, quote=True)

def between(start, end):
    i = home.index(start); j = home.index(end, i) + len(end)
    return home[i:j]

def from_home(block):
    block = re.sub(r'href="(portraits|maternity|boudoir|proposals|family|headshots|elopements)/"', r'href="../\1/"', block)
    return block.replace('href="#top"', 'href="../"').replace(', top of page"', ', home"')

header = from_home(between('<header class="bar">', '</header>'))
footer = from_home(between('<footer class="foot">', '</footer>'))
form = between('<form class="form" id="inquiryForm"', '</form>')
fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]*>', home).group(0)
faqs = dict(re.findall(r'<details name="faq"><summary>(.*?)</summary><p>(.*?)</p></details>', home))
prices = {p['name']: p for p in cfg['pricing']}
reviews = {(t['name'], t['detail']): t['quote'] for t in cfg['testimonials']}
# Rates that aren't in content.js. Proposal: Zach's rate (2026-10-18).
prices['Proposal'] = dict(prefix='Starting at', price='$600', note="I capture the question and the yes, then 15 minutes of photos of you two right after.")
prices['Team Headshots'] = dict(prefix='Per person', price='$175', note="For teams of 3 or more, and I'll come to your office. Use your headshots anywhere: LinkedIn, your website, résumés and company bios.")
prices['Business Events'] = dict(prefix='Starting at', price='$950', note="3 hours at your event, a minimum of 120 fully edited photos, candids and group shots, and a gallery within 10 days. Or 5 hours and a minimum of 200 photos for $1,450. Extra hours are $175 each.")
prices['Brand & Campaign'] = dict(prefix='From', price='$950', note="Product, campaign and social content, priced around the concept, styling and scope.")

PAGES = [
  dict(slug='portraits', color='#e9b79a', session='Signature Session',
    title='Rhode Island Portrait Photographer | Providence | Noka Photography',
    desc="Directed portrait sessions in Providence and across Rhode Island. No modeling experience needed. One hour and 25 edited images for $500, in 5 to 7 days.",
    h1='Rhode&nbsp;Island portrait photography',
    lede="First shoot, birthday shoot, or the wild idea sitting in your camera roll. You bring the personality. I'll handle the rest.",
    hero=('img/redhead', 'Woman with long copper curls and freckles, chin on her hand, in front of blue water', '50% 45%'),
    og='images/portrait-05.jpg',
    service='Portrait photography',
    statement="You don't need to know how to pose. You need to show up.",
    body=["We plan it by DM before the day: mood board, outfits, location. Then I direct you the whole way through, so you're never left guessing what to do with your hands.",
          "Beaches, fields, downtown Providence, a corner store with good light. Pick somewhere that means something to you, or I'll suggest a spot that suits the look. Every final image is fully retouched."],
    steps=['We turn your idea into a mood board, outfits and a location, all by DM.', "On the day I direct every pose. You're never left guessing what to do with your hands.", 'I retouch every final image, and your private gallery lands in 5 to 7 days.'],
    gallery=[('img/curls-close', 'Close portrait of a woman with dark curls in warm light'), ('portrait-05.jpg', 'Curly-haired woman on an ocean cliff'), ('img/smoke-suit', 'Black and white portrait of a man in a pale suit exhaling smoke'), ('portrait-03.jpg', 'Smiling portrait with long blonde waves in a fall field'), ('img/hair-river', 'Woman with purple hair half submerged, her face reflected in dark water'), ('portrait-09.jpg', 'Blowing a bubble gum bubble in a corner store'), ('img/lattice', 'Close portrait with patterned lattice shadow falling across the face'), ('portrait-04.jpg', 'Golden hour portrait in a leather coat, sun flare through trees'), ('portrait-10.jpg', 'Sparkly dress and birthday cake in a glowing hallway')],
    gallery_head='Soft light, loud personality.',
    price_rows=[('Signature Session', 'Signature Session'), ('Editorial Session', 'Editorial Session'), ('Premium Editorial Concept', 'Premium Editorial Concept'), ('Mini Session', 'Mini Session')],
    reviews=[('Danielle', 'First Photoshoot', 'You made me feel so comfortable, confident, and beautiful from start to finish.'), ('Tianna', 'Portrait Session · Narragansett', 'I’ve never felt my vision come to life the way it does with Zach.'), ('Gilana', 'Portrait Session · Narragansett', 'I couldn’t have asked for a better experience or more beautiful photos!')],
    faqs=['Do you help with posing?', 'Can I request a specific concept?', 'Can I choose my own location?', 'How many photos do I receive?', 'How long does editing take?', 'Do you travel?', 'What if I need to reschedule?'],
  ),
  dict(slug='maternity', color='#d9c7a8', session='Maternity',
    title='Rhode Island Maternity Photographer | Noka Photography',
    desc="Maternity photos in Providence and across Rhode Island, on the beach, in a garden or at home. Your partner is included and I direct every pose. From $600.",
    h1='Rhode&nbsp;Island maternity photography',
    lede="You're growing a whole person. The least I can do is make you look as incredible as that is.",
    hero=('maternity-01.jpg', 'Expecting mom in a white floral dress looking down at her bump beneath a stone garden arch', '50% 60%'),
    service='Maternity photography',
    statement="Just you, or the two of you. Soon to be more.",
    body=["Your partner is included, so bring them into the photos. I direct every pose for both of you, and nobody needs modeling experience.",
          "The beach at sunset, a garden, your own kitchen. Pick somewhere that means something to you, or I'll suggest a spot and check the light beforehand. Once the baby's here, <a href=\"../family/\">family and newborn photos</a> are the next chapter."],
    steps=['We pick the location, the outfits and the mood together.', 'On the day I guide every pose, for you and your partner.', 'I retouch every photo you receive, then send your private gallery.'],
    gallery=[('maternity-03.jpg', 'Dad-to-be in a navy cap kneeling with his hands on her bump in a garden'), ('maternity-06.jpg', 'Maternity portrait at sunset, cradling her bump in a white skirt as the waves roll in'), ('maternity-02.jpg', "Couple's hands making a heart over her baby bump on a white floral dress"), ('maternity-07.jpg', 'Black and white maternity photo of a couple on the beach, his hand on her bump'), ('maternity-04.jpg', 'Sunlit maternity portrait in a white crop top and jeans under a stone arch'), ('maternity-08.jpg', 'Maternity portrait on a picnic blanket beneath a clothesline of baby onesies and a sonogram'), ('maternity-05.jpg', 'Expecting couple in their kitchen, her hand on her bump in a white cable-knit dress'), ('family-04.jpg', 'Maternity silhouette against a red sunset'), ('family-05.jpg', 'Maternity portrait on the beach at sunset')],
    gallery_head='The before, beautifully.',
    price_rows=[('Maternity', 'Maternity'), ('Family', 'Family')],
    reviews=[('Mercedes', 'Portrait Sessions · Newport', 'He always makes me feel beautiful, comfortable, and confident in front of the camera.')],
    faqs=[('Can my partner be in the photos?', 'Yes. Your partner is included in every maternity session at no extra charge.'), 'Do you help with posing?', 'Can I choose my own location?', 'Do you travel?', 'What if I need to reschedule?'],
  ),
  dict(slug='boudoir', color='#6b2737', session='Boudoir',
    title='Rhode Island Boudoir Photographer | Noka Photography',
    desc="Boudoir photography in Providence and across Rhode Island. Respectful, fully directed sessions, no experience needed. One hour for $500, two hours for $800.",
    h1='Rhode&nbsp;Island boudoir photography',
    lede="For a partner, for an anniversary, or for absolutely nobody but you.",
    hero=('img/bd-mirror', 'Black lace slip in front of a gold-framed mirror', '50% 45%'),
    og='images/boudoir-08.jpg',
    service='Boudoir photography',
    statement="Nervous is normal. It doesn't last long.",
    body=["I direct every pose, so all you have to do is show up. You decide what you wear and how much you show, and we agree on the mood before the day.",
          "Soft and romantic, dark and moody, a clawfoot tub or a pair of red heels. Send me reference photos and we'll plan around them. Every final image is retouched."],
    steps=['We plan the mood together: outfits, setting, reference photos.', 'On the day I direct every pose, and you set the limits.', 'I retouch every photo you receive, then send your private gallery.'],
    gallery=[('img/bd-bath', 'Laughing in a clawfoot tub by the bathroom window'), ('img/bd-chair', 'Lying back over an armchair in lace, thigh high stockings and black heels'), ('img/bd-kitchen', 'Copper satin slip and robe in a home kitchen'), ('img/bd-heels', 'Red stockings and heels kicked up over a cream sofa'), ('boudoir-01.jpg', 'Red lace lingerie on a red blanket scattered with pink roses'), ('boudoir-05.jpg', 'Black and white, resting on white pillows and sheets'), ('boudoir-04.jpg', 'Glasses and an open black shirt in warm late-day window light'), ('img/bd-shelves', 'White lace, seated on the floor of a bright room with white shelves'), ('boudoir-02.jpg', 'Wrapped in a floral sheet on a bed beside a palm, soft window light')],
    gallery_head='Main character energy.',
    price_rows=[('Boudoir / Glam', 'Boudoir')],
    reviews=[('Brianne', 'Portrait Session · Rhode Island', 'He makes you feel respected, empowered and comfortable, the ENTIRE time, regardless of the content being shot.'), ('Isabella', 'Portrait Sessions · Rhode Island', 'I’ve been lucky to have multiple amazing shoots with him and can’t wait for more!')],
    faqs=[('Will my photos be posted online?', 'Not if you’d rather keep them private. Just let me know and I won’t share them.'), 'Do you help with posing?', 'Can I request a specific concept?', 'Can I choose my own location?', 'Do you travel?', 'What if I need to reschedule?'],
  ),
  dict(slug='proposals', color='#cfd8e4', session='Proposal',
    title='Secret Proposal Photographer in Rhode Island | Noka Photography',
    desc="Planning a proposal in Rhode Island? I help pick the spot and timing, stay hidden, catch the yes in focus, then shoot 15 minutes of you two. From $600.",
    h1='Rhode&nbsp;Island proposal photography',
    lede="You plan the question. I'll be the guy hiding behind a rock, trying not to cry, and making sure the moment is actually in focus.",
    hero=('couple-04.jpg', 'Silhouetted proposal on the beach at sunset in Rhode Island', '50% 60%'),
    service='Proposal photography',
    statement="You only ask once. So someone should be ready for it.",
    body=["We plan it together before the day: the spot, the timing, the light, and where I'll be so they never see me coming. Pick somewhere that means something to you, or I'll suggest spots that suit the look you want. I'll check the light and logistics beforehand.",
          "After the yes, we take 15 minutes for photos of the two of you while you're both still glowing."],
    steps=['We plan the spot, the timing and the light together.', 'I stay out of sight, so they never see me coming.', "You get the yes, in focus. Then 15 minutes of the two of you while you're both still glowing."],
    gallery=[('couple-08.jpg', 'Proposal on the rocks at sunset'), ('couple-09.jpg', 'Her hands and engagement ring cradling his head at sunset on the beach'), ('couple-03.jpg', 'Couple kissing on the beach, engagement ring visible'), ('couple-11.jpg', 'Lifted into a kiss on a tree-lined path'), ('couple-01.jpg', 'Black and white couple kissing beside marble columns'), ('couple-06.jpg', 'Black and white couple on a foggy field')],
    gallery_head='Every yes looks different.',
    price_rows=[('Proposal', 'Proposal')],
    reviews=[('Meghan', 'Engagement & Couples · Narragansett', 'Zach makes you feel so comfortable, so confident, and the pictures are incredible every single time!!'), ('Jessica', 'Couples Sessions · Boston', 'Zach made the photoshoot experience special every time!'), ('Sam', 'Couples Session', 'Extremely kind and always trying to make you look like you’ve done this before!')],
    faqs=['Can I choose my own location?', 'How many photos do I receive?', 'How long does editing take?', 'Do you travel?', 'What if I need to reschedule?'],
  ),
  dict(slug='family', color='#f6d987', session='Family',
    title='Rhode Island Family &amp; Maternity Photographer | Noka Photography',
    desc="Relaxed family, maternity and newborn sessions in Rhode Island. I direct every pose, so nobody has to. 30+ fully edited photos in 7 days. Family from $700.",
    h1='Rhode&nbsp;Island family photography',
    lede="Real hugs, little ones who won't sit still, and photos you'll actually want on the wall.",
    hero=('family-02.jpg', 'Dad with son on his shoulders and mom on a path in Rhode Island', '50% 35%'),
    service='Family photography',
    statement="Nobody has to know how to pose. That's my job.",
    body=["I direct the whole session, so you can stop wrangling and actually be in the photos. You don't need any modeling experience, and neither do the kids.",
          "Beaches, fields, your own neighborhood or the studio. Expecting? <a href=\"../maternity/\">Maternity sessions</a> and newborn photos are part of the family work too."],
    steps=['We plan the location, the outfits and the mood together.', 'On the day I guide every pose, so you can stop wrangling and be in the photos.', 'I retouch every photo you receive, and your private gallery lands within 7 days.'],
    gallery=[('family-03.jpg', 'Young family with two little ones in fall leaves'), ('family-05.jpg', 'Maternity portrait on the beach at sunset'), ('family-08.jpg', 'Newborn asleep in a crib beside a teddy bear'), ('family-01.jpg', 'Mom and daughter walking into the ocean at sunset'), ('family-10.jpg', 'Mom, dad and daughter together in a green field'), ('family-04.jpg', 'Maternity silhouette against a red sunset'), ('family-09.jpg', 'Dad lifting the baby overhead while mom laughs, studio family portrait'), ('family-06.jpg', 'Three kids in matching striped shirts on a stone wall'), ('family-11.jpg', 'Mom and two sons dressed for the holidays on a covered bridge')],
    gallery_head='Your people, at their best.',
    price_rows=[('Family', 'Family'), ('Maternity', 'Maternity')],
    reviews=[('Mercedes', 'Portrait Sessions · Newport', 'He’s great with help for posing & keeps the energy fun!')],
    faqs=['Do you help with posing?', 'Can I choose my own location?', 'How many photos do I receive?', 'How long does editing take?', 'Do you travel?', 'What if I need to reschedule?'],
  ),
  dict(slug='headshots', color='#8fb6c6', session='Headshots',
    title='Headshot, Branding &amp; Business Photographer in Rhode Island | Noka Photography',
    desc="Professional headshots, team headshots at your office, business events and brand photography in Providence and across Rhode Island. Headshots from $200, teams $175 per person.",
    h1='Headshots &amp; business photography in Rhode Island',
    lede="Look like you mean business. Headshots for you or your whole team, events captured with actual energy, and images for your brand.",
    hero=('studio-09.jpg', 'Big natural smile, simple studio headshot by Noka Photography', '50% 30%'),
    service='Headshot and business photography',
    statement="Your photo is the first meeting. Make it a good one.",
    body=["Same direction and full retouching every client gets, whether it's one new headshot for LinkedIn or the whole team at your office.",
          "Restaurants and caf&eacute;s, salons and barbershops, boutiques, auto shops and local brands: I also shoot events and brand content. Businesses can pay by invoice. You get a written quote up front and an itemized invoice, and how you'll use the photos is agreed before the shoot."],
    steps=["Tell me who it's for: just you, or the whole team at your office.", 'On the day I direct you, so nobody has to know how to pose.', 'I retouch every final photo, ready within 7 days.'],
    gallery=[('studio-03.jpg', 'Studio headshot of a man, hand on face'), ('studio-08.jpg', 'Holding nail color swatches over one eye, studio portrait'), ('studio-05.jpg', 'Black and white studio headshot on a stool'), ('studio-01.jpg', 'Laughing studio portrait in ripped jeans'), ('signature-02.jpg', 'Editorial portrait in a leather jacket, looking up at the camera'), ('studio-02.jpg', 'Standing with a guitar in the studio, cream outfit')],
    gallery_head='Clean, confident and actually you.',
    price_rows=[('Headshots', 'Headshots'), ('Team Headshots', 'Headshots'), ('Business Events', 'Event'), ('Brand & Campaign', 'Business / Brand')],
    reviews=[('Jack', 'Portrait Sessions · Westerly', 'It’s impossible for him to take a bad photo.'), ('Brianne', 'Portrait Session · Rhode Island', 'He gets ‘the shot’ every time!')],
    faqs=['How long does editing take?', 'Do you travel?', 'What can I do with my photos?', 'What if I need to reschedule?'],
  ),
  # License rules and places checked 2027-01-01: health.ri.gov marriage license page and checklist, RIGL 15-3-8 (two witnesses),
  # Tiverton clerk (non-resident licenses), riparks.ri.gov, newportri.gov, narragansettri.gov, rwpconservancy.org.
  dict(slug='elopements', color='#c9d6c3', session='Elopement', name='Elopements', ask='Check your date', send='Tell me your date.',
    title='Rhode Island Elopement Photographer | Noka Photography',
    desc="Elope in Rhode Island with a photographer who helps you plan it: the spot, the license, the officiant. Two hours, 125+ edited photos, under 10 guests, $1,600.",
    h1='Rhode&nbsp;Island elopements, planned with&nbsp;you',
    lede="Two hours, 125+ edited photos and under 10 guests, for $1,600. You bring the person. I'll help with the rest.",
    hero=('img/ring-vows', 'Bride and groom kissing in front of a flower covered ring by the water while a guest claps', '50% 68%'),
    service='Elopement photography',
    statement="A small wedding still deserves someone who has it handled.",
    body=["No seating chart, no 200 opinions. Just the two of you, the few people you'd call first, and a spot that feels like yours.",
          "I help you find the place, get the paperwork straight and time it for the best light. On the day I direct when you want it and disappear when you don't, so you can actually be there for it."],
    gallery=[('img/veil', 'Couple beside a classic car on the waterfront, her veil caught by the wind'), ('img/lake-fall', 'Bride smiling at her partner beside a lake in autumn'), ('img/kiss-bw', 'Couple kissing on the beach, in black and white'), ('img/vows-woods', 'Couple facing each other as he reads his vows in the fall woods'), ('img/tree-lift', 'Man lifting a woman with her arm in the air on a tree-lined path'), ('img/mansion', 'Newlyweds kissing beneath a lamplit stone archway at night'), ('img/ring-hands', 'Close-up of her hands and ring around the back of his head at sunset'), ('img/shoes-off', 'Black and white photograph of a bride and groom on a boardwalk with her heels kicked off'), ('img/gold-embrace', 'Newlyweds holding each other in golden light among dark trees'), ('img/beach-coats', 'Couple in dark coats kissing on a quiet beach, her ring showing')],
    wide=('img/veil', 'img/mansion'),
    gallery_head='Small guest list. Big feelings.',
    steps=["Send me your date, or just the season. Once your deposit holds it, we pick the spot and the time of day together.", "On the day you get married. I take care of the light, the timing and where to stand.",
           "I edit 125+ photos and send your gallery online within 3 weeks, ready to share with everyone who wasn't there."],
    extra="""<section class="hours" aria-labelledby="h-t"><h2 id="h-t">What two hours looks like</h2>
  <ol>
  <li><b>First</b><div><h3>The ceremony</h3><p>The walk up, the vows, the rings, the kiss. I stay quiet and out of the way.</p></div></li>
  <li><b>Then</b><div><h3>Hugs with your people</h3><p>The happy crying, then a few group photos before anyone wanders off.</p></div></li>
  <li><b>Next</b><div><h3>Just the two of you</h3><p>The longest stretch. Portraits around your spot, with direction, so you're never left guessing what to do with your hands.</p></div></li>
  <li><b>Last</b><div><h3>A toast</h3><p>Pop something, cut a tiny cake, read a letter. End it however you like.</p></div></li>
  </ol>
  <p class="note">It's your day, so the order can move. We settle the plan together beforehand.</p>
</section>
<section class="plan" aria-labelledby="h-p"><h2 id="h-p">Planning help is included</h2>
  <div>
  <div><h3>A shortlist of spots</h3><p>Tell me the feeling, the season and who's coming. I'll send a few Rhode Island places that fit, with what I know about light, parking and permits.</p></div>
  <div><h3>Officiant and witnesses</h3><p>I don't officiate, but I'll help you find someone who can. Rhode Island also asks for two witnesses. Two of your adult guests can do it, and if it's only you two, I'll help you sort that out.</p></div>
  <div class="list"><h3>Your license checklist</h3><ul>
    <li>Pick your spot first. If you both live out of state, you apply in the city or town where you're marrying, and the license only works there.</li>
    <li>If either of you lives in Rhode Island, apply where that person lives.</li>
    <li>Go together, in person, to the city or town clerk.</li>
    <li>Bring unexpired photo ID, certified birth certificates and the $24 fee.</li>
    <li>Married before? Bring the certified divorce decree or death certificate.</li>
    <li>Marry within 90 days of getting the license.</li>
  </ul><p class="note">Call the clerk before you go, since rules can change. The official version is at the <a href="https://health.ri.gov/vital-records/marriage-licenses" target="_blank" rel="noopener">Rhode Island Department of Health</a>.</p></div>
  </div>
</section>
<section class="spots" aria-labelledby="h-s">{spots_photo}<div><h2 id="h-s">Why elope in Rhode Island</h2>
  <p>Cliffs, beaches and a real city, all in the smallest state in the country. You can marry by the ocean and still make a dinner reservation in Providence.</p>
  <dl>
  <dt>Newport</dt><dd>Brenton Point, where Ocean Drive meets the Atlantic. Or the King Park gazebo, looking over the harbor.</dd>
  <dt>Narragansett</dt><dd>The gazebo across from the sea wall, then a walk along the town beach.</dd>
  <dt>Jamestown</dt><dd>Beavertail State Park: a lighthouse, big rocks and waves on three sides.</dd>
  <dt>Providence</dt><dd>The Temple to Music in Roger Williams Park, white marble columns beside the water.</dd>
  </dl>
  <p class="note">Many public places need a permit or a reservation, and state parks can want more than a month's notice. The earlier you write, the more choices you have.</p>
  <a class="solid" href="#inquire">Check your date</a></div>
</section>
""",
    spots_photo=('img/sun-kiss', 'Couple kissing on the beach with the setting sun behind them', '50% 40%'),
    price_rows=[('Elopement', 'Elopement')],
    rate_note="Two hours of coverage and 125+ edited photos in an online gallery, for celebrations with under 10 guests. Help with the location, the license, the officiant and the witnesses is included.",
    fine="A $100 non-refundable deposit holds your date and comes off your total. The balance is due on the day. Travel is free within 25 miles of Providence.",
    reviews=[('Meghan', 'Engagement & Couples · Narragansett', 'Zach makes you feel so comfortable, so confident, and the pictures are incredible every single time!!'), ('Jessica', 'Couples Sessions · Boston', 'He brings an energy that pumps you up with confidence and comfort, which was huge for my first time in front of the camera.'), ('Sam', 'Couples Session', 'Zach is as professional as it gets.')],
    faqs=[('How many guests can we have?', 'Under 10. That’s what keeps it an elopement, and what leaves time for the two of you. Planning something bigger? Event coverage starts at $950 for three hours, so tell me the number and I’ll point you to the right fit.'),
          ('What if the weather turns?', 'We choose a backup spot while we plan, so rain isn’t a crisis. If it’s truly bad, we’ll work it out together. And grey skies make beautiful photos.'),
          ('Do we need a marriage license?', 'To be legally married, yes. You apply together at a city or town clerk, pay $24 and marry within 90 days. I’ll send you the checklist, and you’ll need an officiant and two witnesses on the day.'),
          ('Can you marry us?', 'No, I’m the one with the camera. I’ll help you find an officiant.'),
          ('When do we get our photos?', 'Within 3 weeks. Your online gallery link arrives by email, with 125+ edited photos.'),
          ('Can we elope on a weekday?', 'Ask me. Popular spots are usually quieter midweek, so if your date is flexible, send me a couple of options and I’ll tell you what’s open.'),
          'Do you travel?'],
  ),
]
NAMES = {'portraits': 'Portraits', 'maternity': 'Maternity', 'boudoir': 'Boudoir', 'proposals': 'Proposals', 'family': 'Family & newborn', 'headshots': 'Headshots & business'}
ASK = {'portraits': 'Ask about portraits', 'maternity': 'Ask about maternity', 'boudoir': 'Ask about boudoir', 'proposals': 'Plan my proposal', 'family': 'Ask about families', 'headshots': 'Ask about headshots'}

def photo(name, alt, sizes, pos='50% 50%', lazy=True):
    """'img/x' is a homepage photo in several widths; anything else is a single file in images/."""
    if name.startswith('img/'):
        widths = sorted(int(re.search(r'-(\d+)\.webp$', f).group(1)) for f in glob.glob(name + '-*.webp'))
        src = '%s-%d.webp' % (name, min(widths, key=lambda w: abs(w - 1200)))
        srcset = ' srcset="%s" sizes="%s"' % (', '.join('../%s-%d.webp %dw' % (name, w, w) for w in widths), sizes)
    else:
        src, srcset = 'images/' + name, ''
    w, h = Image.open(src).size
    return src, '<img src="../%s"%s width="%d" height="%d" style="object-position:%s" alt="%s" %s decoding="async">' % (
        src, srcset, w, h, pos, esc(alt), 'loading="lazy"' if lazy else 'fetchpriority="high"')

def cost(name, session, note=None, ask='Ask about this'):
    p = dict(prices[name], **({'note': note} if note else {}))
    return ('  <li><h3>%s</h3><div><b>%s%s</b><p>%s</p><a class="solid" href="#inquire" data-session="%s">%s</a></div></li>' % (
        esc(name), esc(p['prefix']).lower() + ' ' if p.get('prefix') else '', esc(p['price']), esc(p['note']), esc(html.unescape(session)),
        'Get a quote' if name == 'Brand & Campaign' else ask))

def ink(c):
    r, g, b = [(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (int(c[i:i + 2], 16) / 255 for i in (1, 3, 5))]
    return '#000' if .2126 * r + .7152 * g + .0722 * b > .179 else '#fff'

def build(pg):
    url = SITE + pg['slug'] + '/'
    hero_src, hero = photo(pg['hero'][0], pg['hero'][1], '(max-width:1000px) 100vw, 46vw', pg['hero'][2], lazy=False)
    og = pg.get('og', hero_src)
    first = prices[pg['price_rows'][0][0]]['price'].strip('$').replace(',', '')
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "Service", "name": pg['service'], "serviceType": pg['service'], "url": url,
         "provider": {"@id": SITE + "#business"}, "areaServed": {"@type": "State", "name": "Rhode Island"},
         "image": SITE + og, "description": html.unescape(pg['desc']),
         "offers": {"@type": "Offer", "priceCurrency": "USD", "price": first, "url": url}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Noka Photography", "item": SITE},
            {"@type": "ListItem", "position": 2, "name": pg.get('name') or NAMES[pg['slug']], "item": url}]}]}
    wide = pg.get('wide', ())
    shots = '\n'.join('  <li%s><button type="button">%s</button></li>' % (' class="wide"' if f in wide else '', photo(f, a, '(max-width:700px) 100vw, 66vw' if f in wide else '(max-width:700px) 50vw, 33vw')[1]) for f, a in pg['gallery'])
    extra = pg.get('extra', '')
    if extra:
        f, a, pos = pg['spots_photo']
        extra = extra.replace('{spots_photo}', '<picture>%s</picture>' % photo(f, a, '(max-width:1000px) 100vw, 42vw', pos)[1])
    said = []
    for name, detail, line in pg['reviews']:
        assert line in reviews[name, detail], (name, line)  # excerpts must be the client's exact words
        said.append('  <li><blockquote><p>“%s”</p><footer>%s</footer></blockquote></li>' % (esc(line), esc(name)))
    faq = '\n'.join('  <details name="faq"><summary>%s</summary><p>%s</p></details>' % (q, a)
                    for q, a in ((x, faqs[x]) if isinstance(x, str) else x for x in pg['faqs']))
    option = '<option>%s</option>' % pg['session']
    assert option in form, pg['session']
    own_form = form.replace(option, option.replace('<option>', '<option selected>'), 1)
    body = '\n'.join('<p>%s</p>' % p for p in pg['body'])
    steps = ''.join('<li><i aria-hidden="true">%d</i><p>%s</p></li>' % (3 - i, t) for i, t in enumerate(pg['steps']))
    nl = '\n'
    lockin = '' if extra else '  <p class="note" data-until="2027-01-01">2027 pricing starts January 1. Book any 2027 date by December 31 and keep 2026 rates.</p>\n'
    fine = pg.get('fine', 'A non-refundable deposit holds your date and comes off your total. The balance is due the day of your session. Travel is free within 25 miles of Providence.')
    return f'''<!doctype html>
<html lang="en" style="--pg:{pg['color']};--on:{ink(pg['color'])}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Built by tools/service-pages.py. Edit the copy there and re-run it, so prices, reviews and FAQs stay in step with the homepage. -->

  <title>{pg['title']}</title>
  <meta name="description" content="{pg['desc']}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Noka Photography">
  <meta property="og:title" content="{pg['title']}">
  <meta property="og:description" content="{pg['desc']}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}{og}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../favicon.ico" sizes="48x48">
  <link rel="icon" href="../favicon-96.png" type="image/png" sizes="96x96">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../apple-touch-icon.png">
  <script type="application/ld+json">
{json.dumps(schema, indent=2, ensure_ascii=False)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  {fonts}
  <link rel="stylesheet" href="../css/home.css">
  <link rel="stylesheet" href="../css/pages.css">
</head>
<body class="page">
<a class="skip" href="#rates">Skip to rates</a>
{header}
<main id="top">
<section class="open"><div class="open-text"><h1>{pg['h1']}</h1><p>{pg['lede']}</p><div><a class="solid" href="#inquire">{pg.get('ask') or ASK[pg['slug']]}</a><a class="plain" href="#work">See the work</a></div></div><picture>{hero}</picture></section>
<section class="lead"><h2>{pg['statement']}</h2><div>
{body}
</div></section>
<section class="work" id="work" aria-labelledby="h-g"><h2 id="h-g">{pg['gallery_head']}</h2><ul{' class="odd"' if len(pg['gallery']) % 2 else ''}>
{shots}
</ul></section>
<section class="how3" aria-labelledby="h-w"><h2 id="h-w">How it goes</h2>
  <ol>{steps}</ol>
</section>
{extra}<section class="cost" id="rates" aria-labelledby="h-r"><h2 id="h-r">What it costs in 2027</h2>
{lockin}  <ul>
{nl.join(cost(n, s, pg.get('rate_note'), pg.get('ask', 'Ask about this')) for n, s in pg['price_rows'])}
  </ul>
  <p class="note">{fine}</p>
</section>
<section class="words" aria-label="What clients say"><ul class="said" tabindex="0">
{nl.join(said)}
</ul><div class="who"></div></section>
<section class="faq" id="faq" aria-labelledby="h-f"><h2 id="h-f">Before you ask</h2><div>
{faq}
</div></section>
<section class="send" id="inquire" aria-labelledby="h-i"><div class="to"><h2 id="h-i">{pg.get('send', 'Ready when you are.')}</h2></div>{own_form}</section>
</main>
{footer}
<script src="../js/pages.js"></script>
  <script>
    if (/(^|\\.)nokaphotography\\.com$/.test(location.hostname)) {{
      var gc = document.createElement('script');
      gc.async = true;
      gc.src = 'https://gc.zgo.at/count.js';
      gc.setAttribute('data-goatcounter', 'https://nokaphotography.goatcounter.com/count');
      document.body.appendChild(gc);
    }}
  </script>
</body>
</html>
'''

for pg in PAGES:
    os.makedirs(pg['slug'], exist_ok=True)
    open(pg['slug'] + '/index.html', 'w', encoding='utf-8').write(build(pg))
    print('built', pg['slug'] + '/index.html')
