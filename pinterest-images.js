/* ============================================
   FurEver Care — Pinterest Image Loader
   Fetches images from Pinterest pins via
   client-side fetching + CORS proxy fallback
   ============================================ */

const PINTEREST_PINS = [
  { id: '4J6Dn3XV4', img: 'https://i.pinimg.com/736x/26/f8/03/26f80384e4ae786b36dd38e75cade576.jpg', desc: 'Beautiful Golden Dog' },
  { id: '4covjLVAI', img: 'https://i.pinimg.com/736x/8d/83/46/8d8346fe2f9d8c4309772e1a2dbc7be5.jpg', desc: 'Cutest Pomeranian' },
  { id: 'uZMRTowFe', img: 'https://i.pinimg.com/736x/cc/64/70/cc6470476c801d321c5895e4b65b4c3c.jpg', desc: 'Bichon Frise Puppy' },
  { id: '3Um4SdaCB', img: 'https://i.pinimg.com/736x/33/8a/19/338a194693af1b28d77b58e69892b114.jpg', desc: 'White Dog' },
  { id: '492nMNPYC', img: 'https://i.pinimg.com/736x/ba/d5/0b/bad50b763505eace44f2d7b0ce40626a.jpg', desc: 'Poodle Pink' },
  { id: '3hoFaXmoU', img: 'https://i.pinimg.com/736x/c3/d3/1d/c3d31dc8afc6877df1b140cee4dbdea1.jpg', desc: 'Beautiful Puppy' },
  { id: '7vp1u0gf3', img: 'https://i.pinimg.com/736x/cb/6a/b4/cb6ab49a349372120535a83338c8df56.jpg', desc: 'Siberian Husky Winter' },
  { id: '2HXuZ8IGm', img: 'https://i.pinimg.com/736x/78/11/46/7811460229f3c0bbc2ccfea95cec8192.jpg', desc: 'Husky Long Hair' },
  { id: '2vZ6OoC7F', img: 'https://i.pinimg.com/736x/57/5f/57/575f57ce97d26cc74e9758384a9f0fe1.jpg', desc: 'Husky in Snow' },
  { id: '2p4K2Q8zk', img: 'https://i.pinimg.com/736x/a9/1f/d2/a91fd2f69e3ab21afb69a6c6529cbb70.jpg', desc: 'Siberian Husky' },
  { id: 'csWYO1RBV', img: 'https://i.pinimg.com/736x/11/60/83/11608310b1df5c719cb926bfe1acb343.jpg', desc: 'Red Husky' },
  { id: '4smlUNEjY', img: 'https://i.pinimg.com/736x/cc/07/b2/cc07b29ab6ac6f408eefd171d10f7334.jpg', desc: 'White Kitten' },
  { id: '4QQdnXvpG', img: 'https://i.pinimg.com/736x/2a/02/86/2a0286386908ed9d0ab82a76f807a2c2.jpg', desc: 'Cute Pink Kitty' },
  { id: '1XTJEAcwX', img: 'https://i.pinimg.com/736x/63/c1/ed/63c1ed204e6a3beba455e982e302ad60.jpg', desc: 'Pink Aesthetic Cat' },
  { id: '4puPpGl14', img: 'https://i.pinimg.com/736x/46/7b/4f/467b4fad36fe65ad9fd92b3586c87093.jpg', desc: 'Three Cute Cats' },
];

const PINBANK = {
  dogs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  cats: [11, 12, 13, 14],
  all: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
};

const pinCache = {};

async function prefetchPinImages() {
  const checks = PINTEREST_PINS.map(pin => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { pinCache[pin.id] = pin.img; resolve(true); };
      img.onerror = () => resolve(false);
      img.src = pin.img;
    });
  });
  await Promise.allSettled(checks);
}

function getPinImage(index, fallback) {
  const pin = PINTEREST_PINS[index];
  if (pin && pinCache[pin.id]) return pin.img;
  return fallback || (pin ? pin.img : '');
}

function getPinByCategory(category, fallback) {
  const indices = PINBANK[category] || PINBANK.all;
  const randomIdx = indices[Math.floor(Math.random() * indices.length)];
  return getPinImage(randomIdx, fallback);
}

function getRandomPin(fallback) {
  const idx = Math.floor(Math.random() * PINTEREST_PINS.length);
  return getPinImage(idx, fallback);
}

function applyPinterestImages() {
  document.querySelectorAll('[data-pin]').forEach(el => {
    const pinIdx = parseInt(el.getAttribute('data-pin'));
    if (!isNaN(pinIdx) && PINTEREST_PINS[pinIdx]) {
      if (el.tagName === 'IMG') {
        el.src = PINTEREST_PINS[pinIdx].img;
        el.alt = PINTEREST_PINS[pinIdx].desc;
      } else {
        el.style.backgroundImage = `url(${PINTEREST_PINS[pinIdx].img})`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      }
    }
  });

  document.querySelectorAll('[data-pin-random]').forEach(el => {
    const category = el.getAttribute('data-pin-random') || 'all';
    const img = getPinByCategory(category);
    if (el.tagName === 'IMG') {
      el.src = img;
    } else {
      el.style.backgroundImage = `url(${img})`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  prefetchPinImages().then(() => {
    applyPinterestImages();
  });
  setTimeout(applyPinterestImages, 2000);
  setTimeout(applyPinterestImages, 5000);
});

window.PinterestImages = {
  pins: PINTEREST_PINS,
  pinbank: PINBANK,
  prefetch: prefetchPinImages,
  get: getPinImage,
  getByCategory: getPinByCategory,
  random: getRandomPin,
  apply: applyPinterestImages,
};