(() => {
  'use strict';

  const galleryImages = (folder, title, count) => Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      src: `./assets/work/archive/gallery/${folder}/${number}.jpg`,
      alt: `${title} project image ${index + 1} of ${count}`
    };
  });

  const projects = [
    {
      id: 'jacket', number: '01', category: 'Fashion design / Womenswear outerwear', title: 'Cherry Blossoms', image: './assets/work/archive/cherry-blossoms.jpg', imageAlt: 'Cherry Blossoms jacket style board, flat drawings, colour illustration, and styled photoshoot.',
      deck: 'A tailored jacket in a casual-luxe mood, designed for everyday sophistication and developed from first sketches to a styled finished garment.',
      story: 'Inspired by cherry blossoms and perching birds, this jacket pairs a dusty rose, taupe, grey, and deep brown palette with a clean tailored shape. Curved front panels and a contrast collar and cuffs balance the expressive back: blossom and bird motifs trail below the hem and move with the wearer. The process moved from a style board through silhouette sketches, flat drawings, colour illustration, and a styled photoshoot.',
      notes: [['Inspiration', 'Cherry blossoms · perching birds'], ['Key details', 'Contrast collar · curved panels · back motifs'], ['Development', 'Style board · flats · illustration · photoshoot']],
      gallery: galleryImages('jacket', 'Cherry Blossoms', 6)
    },
    {
      id: 'gown', number: '02', category: 'Fashion design / Occasion wear', title: 'Dragon Wings', image: './assets/work/archive/dragon-wings.jpg', imageAlt: 'Dragon Wings gown and mood board in navy, powder blue, and soft white.',
      deck: 'A fantasy-inspired gown translating the strength and grace of a dragon into an elegant, contemporary silhouette.',
      story: 'Dragon wings and scales shape this design through line, texture, and silhouette rather than literal costume. A fluid navy gown is broken by asymmetric textured panels, while a wide sheer cape suggests the spread of wings. Draped chain details decorate the back. Worn alone, the gown feels refined; with the cape, it becomes a dramatic winged silhouette.',
      notes: [['Inspiration', 'Dragon wings · scales'], ['Key details', 'Textured bodice · sheer cape · draped chains'], ['Colour story', 'Navy · powder blue · soft white']],
      gallery: galleryImages('gown', 'Dragon Wings', 7)
    },
    {
      id: 'repeat', number: '03', category: 'Surface pattern / Fashion design', title: 'Ornamental Rhythm', image: './assets/work/archive/ornamental-rhythm.jpg', imageAlt: 'Ornamental Rhythm colourway and garment application of a damask-inspired repeat print.',
      deck: 'An original repeat print developed from line drawing to a finished garment concept.',
      story: 'Classical damask and floral scrollwork are reimagined in cobalt, red, pale blue, yellow, and black. Three repeat studies compare structure, density, and flow before the most balanced design is developed in colour. The final digital repeat is placed across a bodice and long flowing side panels, balanced with solid black trousers, pale blue sleeves, and fringe at the hem.',
      notes: [['Inspiration', 'Damask · floral scrollwork'], ['Colour story', 'Cobalt · red · pale blue · yellow · black'], ['Application', 'Printed bodice · flowing panels · fringe']],
      gallery: galleryImages('repeat', 'Ornamental Rhythm', 6)
    },
    {
      id: 'tarot', number: '04', category: 'Accessory design', title: 'Tarot Tales', image: './assets/work/archive/tarot-tales.jpg', imageAlt: 'Tarot Tales accessory collection mood board with illustrated cards and celestial motifs.',
      deck: 'A coordinated collection of accessories connected by tarot card imagery, celestial symbols, and a romantic palette.',
      story: 'Tarot Tales brings one visual story across a belt, heart-shaped bag, bandana, necklace, and earrings. Tarot illustrations and celestial symbols in pink, plum, cream, and gold set a mysterious yet romantic mood. Artwork is transferred to fabric for the belt focal panels; satin-finish pink textiles, ruffled trims, pearl-style beads, and crescent charms complete the set.',
      notes: [['Collection', 'Belt · heart-shaped bag · bandana'], ['Jewellery', 'Necklace · earrings'], ['Materials', 'Printed fabric · satin · pearl-style beads · charms']],
      gallery: galleryImages('tarot', 'Tarot Tales', 6)
    },
    {
      id: 'miniature', number: '05', category: 'Visual merchandising / Window display', title: 'Colours in Frame', image: './assets/work/archive/colours-in-frame.jpg', imageAlt: 'Colours in Frame window-display concept with expressive artwork, sarees, and crafted props.',
      deck: 'A window-display concept that presents handcrafted fashion as part of an expressive art installation.',
      story: 'Colours in Frame treats the shop window as a gallery designed to stop passers-by and invite a closer look. Abstract art, expressive faces, organic forms, and a vivid blue, yellow, green, and orange palette create a playful, culturally rich setting. An arched artwork anchors the composition, with sarees, a foreground bag, masks, branches, a sun, and hanging birds building depth around the products.',
      notes: [['Project type', 'Visual merchandising · window display'], ['Visual direction', 'Abstract art · organic forms · vivid colour'], ['Composition', 'Arched artwork · sarees · crafted props']],
      gallery: galleryImages('miniature', 'Colours in Frame', 4)
    },
    {
      id: 'goyna', number: '06', category: 'Jewellery design / Hand-painted craft', title: 'Lotus Muse', image: './assets/work/archive/lotus-muse.jpg', imageAlt: 'Hand-painted Lotus Muse pendant worn with embroidered Bengali textile.',
      deck: 'A hand-painted pendant and earring set celebrating the Bengali feminine figure through wearable storytelling.',
      story: 'Lotus Muse portrays women in profile with a lotus and ornamental flourishes, drawing on the folk art of Bengal. The motif is adapted for both a large circular pendant and smaller earrings, then shaped, painted by hand with fine detailing, assembled with fittings, and photographed against embroidered fabric and on the wearer. Yellow, red, white, and black create high contrast; small metal bells finish the crescent-shaped drops and pendant edge.',
      notes: [['Inspiration', 'Bengali folk art · lotus'], ['Pieces', 'Circular pendant · crescent earrings'], ['Finish', 'Hand painting · blue cord · metal bells']],
      gallery: galleryImages('goyna', 'Lotus Muse', 10)
    },
    {
      id: 'hoop', number: '07', category: 'Textile art / Hand embroidery', title: 'Sky in Bloom', image: './assets/work/archive/sky-in-bloom.jpg', imageAlt: 'Sky in Bloom raised embroidery hoop artwork in vivid sky, cloud, and landscape colours.',
      deck: 'A dimensional landscape in a circular hoop, combining painterly colour with raised, sculpted clouds.',
      story: 'Sky in Bloom builds a vivid sky above colourful fields and water. Blues, pinks, purples, warm yellows, and fresh greens capture changing light across the landscape. Directional satin-style stitches follow the sky and terrain, long upright stitches form the grasses, and soft fibre tufts create clouds that rise from the surface. The result is a tactile wall piece as well as an exploration of colour and texture.',
      notes: [['Composition', 'Sky · fields · water'], ['Techniques', 'Directional stitches · raised fibre clouds'], ['Colour story', 'Blue · pink · purple · yellow · green']],
      gallery: galleryImages('hoop', 'Sky in Bloom', 21)
    },
    {
      id: 'weaving', number: '08', category: 'Textile design / Weave study', title: 'Woven Structures', image: './assets/work/archive/woven-structures.jpg', imageAlt: 'Woven Structures hand-woven samples arranged in a labelled purple, pink, and black display.',
      deck: 'A hand-woven sample panel presenting a range of weave structures as an organised visual study.',
      story: 'Woven Structures turns a technical textile study into a display where samples can be compared side by side. Individual weaves are arranged by size, pattern, and colour within an interlaced framework. Purple, pink, and black ribbon strips clarify the structures against a grey board lattice with handwritten labels and pearl accents. The studies include diaper, bird’s eye, irregular satin, elongated twill, and wadded Bedford cord.',
      notes: [['Project type', 'Hand-woven sample panel'], ['Studies', 'Diaper · bird’s eye · satin · twill · Bedford cord'], ['Presentation', 'Interlaced lattice · handwritten labels']],
      gallery: galleryImages('weaving', 'Woven Structures', 12)
    }
  ];

  // Keep the earlier saree detail route reachable from the homepage gallery.
  const legacyProject = {
    id: 'saree', number: '09', category: 'Saree design', title: 'Abstract Expressionism', image: './assets/work/saree.jpg', imageAlt: 'A model wearing the Abstract Expressionism cream saree with illustrated border and matching bag.',
    deck: 'A hand-painted achol and border paired with block print, tie-dyed paar, and crochet tassels.',
    story: 'Abstract Expressionism layers several textile techniques across a cream muslin saree. A hand-painted achol and border meet block print, a tie-dyed paar, and crochet tassels to make the finish feel considered from edge to edge.',
    notes: [['Base textile', 'Muslin saree'], ['Key details', 'Painted achol · border'], ['Techniques', 'Block print · tie-dye · crochet']],
    gallery: [{ src: './assets/work/saree.jpg', alt: 'Abstract Expressionism saree design project by Hridita Huq' }]
  };
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('project');
  const project = projects.find((item) => item.id === requestedId) || (requestedId === 'saree' ? legacyProject : projects[0]);
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(Math.max(0, index) + projects.length - 1) % projects.length];
  const next = projects[(Math.max(0, index) + 1) % projects.length];

  document.title = `${project.title} — Hridita Huq`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', project.deck);
  document.querySelector('#project-number').textContent = project.number;
  document.querySelector('#project-category').textContent = project.category;
  document.querySelector('#project-title').textContent = project.title;
  document.querySelector('#project-breadcrumb').textContent = project.title;
  document.querySelector('#project-deck').textContent = project.deck;
  document.querySelector('#project-story').textContent = project.story;
  const image = document.querySelector('#project-image');
  image.src = project.image;
  image.alt = project.imageAlt;
  document.querySelector('#image-caption').textContent = `Selected project · ${project.number}`;

  const visualGrid = document.querySelector('#detail-visual-grid');
  const visualIndexes = [...new Set([
    1,
    Math.min(2, project.gallery.length - 1),
    Math.floor((project.gallery.length - 1) / 2),
    project.gallery.length - 1
  ])].filter((itemIndex) => itemIndex > 0);
  if (!visualIndexes.length && project.gallery.length) visualIndexes.push(0);
  visualGrid.dataset.frames = String(visualIndexes.length);
  document.querySelector('#visuals-count').textContent = `${String(visualIndexes.length).padStart(2, '0')} FRAMES`;
  visualIndexes.forEach((itemIndex, visualIndex) => {
    const item = project.gallery[itemIndex];
    const figure = document.createElement('figure');
    figure.className = `detail-visual-card detail-visual-card--${visualIndex + 1}`;
    const imageFrame = document.createElement('div');
    imageFrame.className = 'detail-visual-image';
    const visual = document.createElement('img');
    visual.src = item.src;
    visual.alt = item.alt;
    visual.loading = 'lazy';
    visual.decoding = 'async';
    imageFrame.append(visual);
    const caption = document.createElement('figcaption');
    const number = document.createElement('span');
    number.className = 'detail-visual-number';
    number.textContent = `FRAME ${String(itemIndex + 1).padStart(2, '0')}`;
    const note = project.notes[visualIndex % project.notes.length];
    const captionCopy = document.createElement('span');
    captionCopy.className = 'detail-visual-caption-copy';
    const title = document.createElement('strong');
    title.textContent = note[0];
    const detail = document.createElement('span');
    detail.textContent = note[1];
    captionCopy.append(title, detail);
    caption.append(number, captionCopy);
    figure.append(imageFrame, caption);
    visualGrid.append(figure);
  });

  const galleryTrack = document.querySelector('#detail-gallery-track');
  const galleryStatus = document.querySelector('#detail-gallery-status');
  let activeImage = 0;
  project.gallery.forEach((item, itemIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'detail-gallery-thumb';
    button.setAttribute('aria-label', `Show ${project.title} image ${itemIndex + 1} of ${project.gallery.length}`);
    button.setAttribute('aria-pressed', String(itemIndex === activeImage));
    const thumbnail = document.createElement('img');
    thumbnail.src = item.src;
    thumbnail.alt = '';
    thumbnail.loading = itemIndex < 5 ? 'eager' : 'lazy';
    thumbnail.decoding = 'async';
    button.append(thumbnail);
    button.addEventListener('click', () => showProjectImage(itemIndex));
    galleryTrack.append(button);
  });

  const galleryButtons = [...galleryTrack.querySelectorAll('.detail-gallery-thumb')];
  function showProjectImage(index) {
    activeImage = (index + project.gallery.length) % project.gallery.length;
    const selected = project.gallery[activeImage];
    image.src = selected.src;
    image.alt = selected.alt;
    document.querySelector('#image-caption').textContent = `Selected project · ${project.number} / ${String(activeImage + 1).padStart(2, '0')}`;
    galleryButtons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === activeImage)));
    galleryButtons[activeImage]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    galleryStatus.textContent = `${project.title}, image ${activeImage + 1} of ${project.gallery.length}`;
  }

  document.querySelector('#detail-gallery-previous').addEventListener('click', () => showProjectImage(activeImage - 1));
  document.querySelector('#detail-gallery-next').addEventListener('click', () => showProjectImage(activeImage + 1));
  galleryTrack.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showProjectImage(activeImage + (event.key === 'ArrowRight' ? 1 : -1));
      galleryButtons[activeImage]?.focus();
    }
  });

  const notes = document.querySelector('#project-notes');
  project.notes.forEach(([label, value]) => {
    const item = document.createElement('div');
    item.className = 'detail-note';
    const heading = document.createElement('span');
    heading.textContent = label;
    const description = document.createElement('strong');
    description.textContent = value;
    item.append(heading, description);
    notes.append(item);
  });

  const previousLink = document.querySelector('#previous-project');
  previousLink.href = `./project.html?project=${previous.id}`;
  previousLink.querySelector('strong').textContent = previous.title;
  const nextLink = document.querySelector('#next-project');
  nextLink.href = `./project.html?project=${next.id}`;
  nextLink.querySelector('strong').textContent = next.title;
  document.querySelectorAll('.detail-all-work, .detail-return, .detail-breadcrumb a, .site-footer-nav a:first-child').forEach((link) => {
    link.href = './work-archive.html';
  });
})();
