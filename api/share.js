export default async function handler(req, res) {
  const { deal } = req.query;
  const baseUrl = 'https://team2buy-storefront.vercel.app';
  const defaultImage = `${baseUrl}/hero-share.jpg`;
  const defaultTitle = 'Team2buy | Shop Together, Save Together';
  const defaultDesc = 'Reserve slots in active buyer teams of 10–15 to unlock bulk deals directly from verified sellers. ₹0 upfront payment.';

  if (!deal) {
    return res.redirect(302, baseUrl);
  }

  const redirectUrl = `${baseUrl}/?deal=${encodeURIComponent(deal)}`;

  try {
    const SUPABASE_URL = 'https://meorfnbrtumltqoftyxg.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_JCJcmGfqIzyfcHaz8MGgow_0f27iK1o';

    let product = null;

    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(deal)}&select=*`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        product = data[0];
      }
    }

    const title = product?.title
      ? `Unlock Deal: ${product.title} | Team2buy`
      : defaultTitle;

    const discount = product?.retail_price && product?.team_price
      ? Math.round(((Number(product.retail_price) - Number(product.team_price)) / Number(product.retail_price)) * 100)
      : 60;

    const description = product?.title
      ? `Save ${discount}% on ${product.title}! Lock your slot with ₹0 upfront payment.`
      : defaultDesc;

    let imageUrl = defaultImage;
    if (product?.images) {
      if (Array.isArray(product.images) && product.images.length > 0) {
        imageUrl = product.images[0];
      } else if (typeof product.images === 'string') {
        try {
          const parsed = JSON.parse(product.images);
          imageUrl = Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : product.images;
        } catch {
          imageUrl = product.images;
        }
      }
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <meta name="description" content="${description}" />

  <!-- Open Graph / WhatsApp Preview Meta Tags -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${redirectUrl}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:image:alt" content="${title}" />

  <!-- Instant Browser Redirect for Real Visitors -->
  <meta http-equiv="refresh" content="0;url=${redirectUrl}" />
</head>
<body style="background:#090d16;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;">
  <p>Redirecting to deal...</p>
  <script>
    window.location.replace("${redirectUrl}");
  </script>
</body>
</html>`);
  } catch (err) {
    return res.redirect(302, redirectUrl);
  }
}