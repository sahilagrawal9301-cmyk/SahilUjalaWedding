// Family-specific invitation variants; shared HTML and assets remain the source of truth.
const isFamilySide = side => side === 'groom' || side === 'bride';
// The combined invitation uses the same artwork as the groom variant.
const previewFile = side => 'wedding-share-preview-' + (side === 'bride' ? 'bride' : 'groom') + '-v3.jpg';
const invitationPath = side => isFamilySide(side) ? '/?side=' + side : '/';
const fullViewPath = side => isFamilySide(side) ? '/?side=' + side + '&amp;view=full' : '/?view=full';
const previewSize = 640;
const previewDescription = 'A journey of love — A celebration of togetherness — Join us on 10–11 February 2027';

// Only explicit link-preview user agents get a compact document.
// Browser and in-app WebView user agents still receive the complete invitation.
export function isPreviewCrawler(userAgent) {
  return /^(?:WhatsApp(?:\/|\s|$)|facebookexternalhit(?:\/|\s|$)|Facebot(?:\/|\s|$))/i.test(userAgent)
    || /\(compatible;\s*facebookexternalhit\//i.test(userAgent);
}

export function renderCrawlerPreview(side, origin) {
  const bride = side === 'bride';
  const names = bride ? 'Ujala &amp; Sahil' : 'Sahil &amp; Ujala';
  const alt = (bride ? 'Ujala and Sahil' : 'Sahil and Ujala') + ' wedding invitation, 10–11 February 2027';
  const title = names + ' | The Wedding Invitation';
  const url = origin + invitationPath(side);
  const image = origin + '/assets/' + previewFile(side);
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' + title + '</title>'
    + '<meta property="og:type" content="website"><meta property="og:url" content="' + url + '">'
    + '<meta property="og:title" content="' + title + '"><meta property="og:description" content="' + previewDescription + '">'
    + '<meta property="og:image" content="' + image + '"><meta property="og:image:secure_url" content="' + image + '">'
    + '<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="' + previewSize + '">'
    + '<meta property="og:image:height" content="' + previewSize + '"><meta property="og:image:alt" content="' + alt + '">'
    + '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + title + '">'
    + '<meta name="twitter:description" content="' + previewDescription + '"><meta name="twitter:image" content="' + image + '">'
    + '<meta name="description" content="' + previewDescription + '"></head>'
    + '<body><h1>' + title + '</h1><p>' + previewDescription + '</p><a href="' + fullViewPath(side) + '">Open invitation</a></body></html>';
}

export function renderInvitation(html, side, origin) {
  if (!isFamilySide(side)) {
    // Keep both family columns; the combined share message is from the couple.
    return html.replaceAll('/assets/wedding-share-preview-square.jpg', '/assets/' + previewFile(side))
      .replace(/(<meta property="og:image:(?:width|height)" content=")[0-9]+(")/g, (_, before, after) => before + previewSize + after)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, (_, before, after) => before + origin + invitationPath(side) + after)
      .replace("url.searchParams.delete('v');", "url.searchParams.delete('v');url.searchParams.delete('view');")
      .replace(/we invite you and your family to celebrate the wedding of our beloved Sahil & Ujala\.?/, 'we invite you and your family to join us in celebrating our wedding')
      .replace('With warm regards,\\nThe Kadambiya & Bhojania Families\\n\\n#FromTrekToUS', 'With love,\\nSahil & Ujala\\n\\n#FromTrekToUS');
  }
  const bride = side === 'bride';
  const family = bride ? 'Bhojania' : 'Kadambiya';
  const removeLabel = bride ? 'Groom family' : 'Bride family';
  html = html.replace(new RegExp('<div aria-label="' + removeLabel + '">[\\s\\S]*?</div>'), '');
  html = html.replace('<p class="final-families">The Kadambiya &amp; Bhojania Families</p>', '<p class="final-families">The ' + family + ' Family</p>');
  let css = '.final-parents{grid-template-columns:minmax(0,1fr);max-width:520px}.final-parents>div{gap:5px}';
  if (bride) {
    html = html.replace('SAHIL &amp; UJALA</p>', 'UJALA &amp; SAHIL</p>')
      .replace('id="coupleIntro" class="visually-hidden">Sahil &amp; Ujala', 'id="coupleIntro" class="visually-hidden">Ujala &amp; Sahil')
      .replace('textContent=groom+\' & \'+bride;', 'textContent=bride+\' & \'+groom;')
      .replace('Sahil <span class="amp">&</span> Ujala', 'Ujala <span class="amp">&</span> Sahil')
      .replace('<div class="final-names">Sahil &amp; Ujala</div>', '<div class="final-names">Ujala &amp; Sahil</div>');
    html = html.replace(/(<div class="family-wing groom-wing">[\s\S]*?<\/div>\s*<\/div>)(\s*<div class="names couple-amp"[^>]*>[\s\S]*?<\/div>\s*)(<div class="family-wing bride-wing">[\s\S]*?<\/div>\s*<\/div>)/, '$3$2$1');
    html = html.replace(/(<div class="forever-parents"[^>]*>)(<div>[\s\S]*?<\/div>)(<div>[\s\S]*?<\/div>)(<\/div>)/, '$1$3$2$4');
    css += '#invitation.welcome-arrived #welcome .bride-wing{animation-delay:.95s}#invitation.welcome-arrived #welcome .groom-wing{animation-delay:1.45s}';
  }
  // Only family invitations use the approved family-authored logo-cover text.
  // Keep the two existing animation slots: invitation line first, couple names second.
  html = html.replace(/<div class="intro-inviting">We, Sahil and Ujala<\/div>\s*<div class="sub">Invite you to celebrate our wedding<\/div>/,
    '<div class="intro-inviting family-cover-lead">We invite you to celebrate the wedding of our beloved</div><div class="sub family-cover-names">' + (bride ? 'Ujala &amp; Sahil' : 'Sahil &amp; Ujala') + '</div>');
  css += ".intro .family-cover-lead{font-family:Cinzel,Georgia,serif;font-size:clamp(14px,1.8vw,18px);font-style:normal;line-height:1.5;letter-spacing:.08em;text-transform:none;max-width:min(420px,100%);margin:7px auto 3px;text-wrap:balance}.intro .family-cover-names{font-family:'Great Vibes','Brush Script MT',cursive;font-size:clamp(42px,7vw,72px);font-style:normal;line-height:1.15;letter-spacing:0;text-transform:none;max-width:100%;margin:3px auto 8px}@media(max-width:767px) and (orientation:portrait){.intro .family-cover-lead{font-size:clamp(12px,3.4vw,15px);line-height:1.45;letter-spacing:.055em}.intro .family-cover-names{font-size:clamp(26px,7vw,36px)}}";
  // Versioned, optimized previews are deployed atomically with this middleware.
  const preview = previewFile(side);
  html = html.replaceAll('/assets/wedding-share-preview-square.jpg', '/assets/' + preview);
  html = html.replace(/(<meta property="og:image:(?:width|height)" content=")[0-9]+(")/g, (_, before, after) => before + previewSize + after);
  if (bride) {
    html = html.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")Sahil &amp; Ujala/g, '$1Ujala &amp; Sahil')
      .replace('content="Sahil and Ujala wedding invitation,', 'content="Ujala and Sahil wedding invitation,');
  }
  // Customize only the share payload; retain the current invitation URL.
  html = html.replace("url.searchParams.delete('v');", "url.searchParams.delete('v');url.searchParams.delete('view');");
  html = html.replace(/our beloved Sahil & Ujala\.?/, 'our beloved ' + (bride ? 'Ujala & Sahil' : 'Sahil & Ujala'));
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
  if (/^\/assets\/wedding-share-preview-(?:groom|bride)-v[23]\.jpg$/.test(url.pathname)) {
    const response = await context.next();
    if (!response.ok || !response.headers.get('content-type')?.includes('image/jpeg')) return response;
    const headers = new Headers(response.headers);
    headers.set('cache-control', 'public, max-age=31536000, immutable');
    return new Response(response.body, {status: response.status, headers});
  }
  const side = url.searchParams.get('side');
  if (url.pathname !== '/' && url.pathname !== '/index.html') return context.next();
  if ((context.request.method === 'GET' || context.request.method === 'HEAD')
      && url.searchParams.get('view') !== 'full'
      && isPreviewCrawler(context.request.headers.get('user-agent') || '')) {
    const html = renderCrawlerPreview(side, url.origin);
    return new Response(context.request.method === 'HEAD' ? null : html, {
      headers: {'content-type':'text/html; charset=utf-8','cache-control':'private, max-age=300','vary':'User-Agent','x-content-type-options':'nosniff'}
    });
  }
  const response = await context.next();
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return response;
  const html = renderInvitation(await response.text(), side, url.origin);
  const headers = new Headers(response.headers);
  for (const name of ['content-length','content-encoding','etag','last-modified']) headers.delete(name);
  headers.set('cache-control','no-cache');
  headers.append('vary','User-Agent');
  return new Response(html,{status:response.status,headers});
}
