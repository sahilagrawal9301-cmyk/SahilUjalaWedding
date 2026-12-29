// Family-specific invitation variants; shared HTML and assets remain the source of truth.
export function renderInvitation(html, side, origin) {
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
  }
  // Versioned, optimized previews are deployed atomically with this middleware.
  const preview = bride ? 'wedding-share-preview-bride-v2.jpg' : 'wedding-share-preview-groom-v2.jpg';
  html = html.replaceAll('/assets/wedding-share-preview-square.jpg', '/assets/' + preview);
  html = html.replace(/(<meta property="og:image:(?:width|height)" content=")[0-9]+(")/g, (_, before, after) => before + '800' + after);
  if (bride) {
    html = html.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")Sahil &amp; Ujala/g, '$1Ujala &amp; Sahil')
      .replace('content="Sahil and Ujala wedding invitation,', 'content="Ujala and Sahil wedding invitation,');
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
  if (/^\/assets\/wedding-share-preview-(?:groom|bride)-v2\.jpg$/.test(url.pathname)) {
    const response = await context.next();
    if (!response.ok || !response.headers.get('content-type')?.includes('image/jpeg')) return response;
    const headers = new Headers(response.headers);
    headers.set('cache-control', 'public, max-age=31536000, immutable');
    return new Response(response.body, {status: response.status, headers});
  }
  const side = url.searchParams.get('side');
  if ((url.pathname !== '/' && url.pathname !== '/index.html') || (side !== 'groom' && side !== 'bride')) return context.next();
  const response = await context.next();
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return response;
  const html = renderInvitation(await response.text(), side, url.origin);
  const headers = new Headers(response.headers);
  for (const name of ['content-length','content-encoding','etag','last-modified']) headers.delete(name);
  headers.set('cache-control','no-cache');
  return new Response(html,{status:response.status,headers});
}
