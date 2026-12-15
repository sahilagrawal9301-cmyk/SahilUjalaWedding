// Family-specific invitation variants; shared HTML and assets remain the source of truth.
export function renderInvitation(html, side, origin, brideImageAvailable = false) {
  if (side !== 'groom' && side !== 'bride') return html;
  const bride = side === 'bride';
  const family = bride ? 'Bhojania' : 'Kadambiya';
  const removeLabel = bride ? 'Groom family' : 'Bride family';
  html = html.replace(new RegExp('<div aria-label="' + removeLabel + '">[\\s\\S]*?</div>'), '');
  html = html.replace('<p class="final-families">The Kadambiya &amp; Bhojania Families</p>', '<p class="final-families">The ' + family + ' Family</p>');
  let css = '.final-parents{grid-template-columns:minmax(0,1fr);max-width:520px}.final-parents>div{gap:5px}';
  if (bride) {
    html = html.replace('SAHIL &amp; UJALA</p>', 'UJALA &amp; SAHIL</p>')
      .replace('id="coupleIntro" class="visually-hidden">Sahil &amp; Ujala', 'id="coupleIntro" class="visually-hidden">Ujala &amp; Sahil')
      .replace('We, Sahil and Ujala</div>', 'We, Ujala and Sahil</div>')
      .replace('textContent=groom+\' & \'+bride;', 'textContent=bride+\' & \'+groom;')
      .replace('Sahil <span class="amp">&</span> Ujala', 'Ujala <span class="amp">&</span> Sahil')
      .replace('<div class="final-names">Sahil &amp; Ujala</div>', '<div class="final-names">Ujala &amp; Sahil</div>');
    html = html.replace(/(<div class="family-wing groom-wing">[\s\S]*?<\/div>\s*<\/div>)(\s*<div class="names couple-amp"[^>]*>[\s\S]*?<\/div>\s*)(<div class="family-wing bride-wing">[\s\S]*?<\/div>\s*<\/div>)/, '$3$2$1');
    html = html.replace(/(<div class="forever-parents"[^>]*>)(<div>[\s\S]*?<\/div>)(<div>[\s\S]*?<\/div>)(<\/div>)/, '$1$3$2$4');
    css += '#invitation.welcome-arrived #welcome .bride-wing{animation-delay:.95s}#invitation.welcome-arrived #welcome .groom-wing{animation-delay:1.45s}';
    if (brideImageAvailable) html = html.replaceAll('/assets/wedding-share-preview-square.jpg','/assets/wedding-share-preview-bride.jpg');
  }
  // Customize only the share payload; retain the current invitation URL.
  html = html.replace('our beloved Sahil & Ujala.', 'our beloved ' + (bride ? 'Ujala & Sahil' : 'Sahil & Ujala') + '.');
  html = html.replace('With warm regards,\\nThe Kadambiya & Bhojania Families\\n\\n#FromTrekToUS', 'With warm regards,\\n' + (bride ? 'Shyam Sundar Bhojania\\nPriti Bhojania' : 'Deepak Agrawal\\nRashmi Agrawal') + '\\n\\n#FromTrekToUS');
  // Final-page hosts, without changing the couple names on other screens.
  html = html.replace(/<div class="final-names">[^<]*<\/div>/, '<div class="final-names">' + (bride ? 'Sitaram Bhojania' : 'Gayatri Devi Agrawal') + '</div>');
  html = html.replace(bride
    ? '<span class="final-family-pair">Shyam Sundar Bhojania <span class="final-parent-amp">&amp;</span> Priti Bhojania</span>'
    : '<span class="final-family-pair">Deepak Agrawal <span class="final-parent-amp">&amp;</span> Rashmi Agrawal</span>', '');
  html = html.replace('</head>', '<style>'+css+'</style></head>');
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, '$1'+origin+'/?side='+side+'$2');
  return html;
}
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const side = url.searchParams.get('side');
  if ((url.pathname !== '/' && url.pathname !== '/index.html') || (side !== 'groom' && side !== 'bride')) return context.next();
  const response = await context.next();
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return response;
  let brideImageAvailable = false;
  if (side === 'bride') {
    try {
      const image = await context.env.ASSETS.fetch(new Request(new URL('/assets/wedding-share-preview-bride.jpg', url), {method:'HEAD'}));
      brideImageAvailable = image.ok && image.headers.get('content-type')?.includes('image/jpeg');
    } catch {}
  }
  const html = renderInvitation(await response.text(), side, url.origin, brideImageAvailable);
  const headers = new Headers(response.headers);
  for (const name of ['content-length','content-encoding','etag','last-modified']) headers.delete(name);
  headers.set('cache-control','no-cache');
  return new Response(html,{status:response.status,headers});
}
