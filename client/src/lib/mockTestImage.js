// Published drafts and saved attempts can still contain bundled JPEG or PNG URLs.
export function mockTestImage(url) {
  const webp = url.replace(/^(\/hsk1\/h\d{5}\/(?:[\w-]+\/)?[\w-]+)\.(?:jpg|png)(?=$|[?#])/u, '$1.webp');
  return webp.replace(/^\/hsk1\/h11226\/([\w-]+\.webp)(?=$|[?#])/u, '/hsk1/h11226/color/$1');
}
