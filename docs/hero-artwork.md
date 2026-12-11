# Home hero artwork

Generated with the built-in image generation tool; optimized to a 1200 × 800 JPEG for the website.

Asset: `client/public/images/chinese-ink-landscape.jpg`.

Final generation prompt:

> Create a finished traditional Chinese shan shui ink wash painting for a Chinese learning website hero. Landscape aspect ratio about 3:2. On warm ivory rice paper #faf6eb: elegant misty layered charcoal mountains, delicate pine tree at left, a tiny traditional Chinese pavilion beside a quiet river, two distant birds, small muted vermilion sun in upper right. Authentic expressive brushwork and soft ink bleeding, restrained charcoal, warm grey and subtle red. Art should occupy lower two thirds, with plenty of airy ivory mist above, fade naturally into plain warm ivory at all edges. Sophisticated cultural illustration, serene but visually compelling. No lettering, no calligraphy, no seal, no border, no watermark, no UI. This will be displayed as a standalone wide artwork above homepage headline, not behind text.

The image is decorative, with empty alt text. `HomeHero.jsx` places it beside the headline on wider screens. `HomeHero.css` handles responsive crops and theme blending. `CharacterRain.jsx` renders falling Chinese characters behind the hero. The hero is fixed, and a measured spacer reserves its height so the practice studio scrolls over it.
