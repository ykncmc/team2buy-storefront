// Hardcoded demo catalog matching App.tsx INITIAL_PRODUCTS
const FALLBACK_PRODUCTS = {
  'prod-1': {
    title: 'AcousticMax Pro ANC Studio Wireless Headphones',
    retail_price: 14999,
    team_price: 4499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80',
  },
  'prod-2': {
    title: 'Dual-Zone Rapid Vortex Air Fryer XXL (8.5L)',
    retail_price: 12499,
    team_price: 4299,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=1200&auto=format&fit=crop&q=80',
  },
  'prod-3': {
    title: 'DeepSleep Cloud Memory Foam Orthopedic Pillows (Set of 2)',
    retail_price: 4999,
    team_price: 1599,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=1200&auto=format&fit=crop&q=80',
  },
};

export default async function handler(req, res) {
  const { deal } = req.query;
  const baseUrl = 'https://team2buy-storefront.vercel.app';
  const defaultImage = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&auto=format&fit=crop&q=80';
  const defaultTitle = 'Team2buy | Shop Together, Save Together';
  const defaultDesc = 'Reserve slots in active buyer teams of 10–15 to unlock bulk deals directly from verified sellers. ₹0 upfront payment.';

  if (!deal) {
    return res.redirect(302, baseUrl);
  }

  const redirectUrl = `${baseUrl}/?deal=${encodeURIComponent(deal)}`;

  try {
    let product = null;

    // 1. Check fallback catalog first (prod-1, prod-2, prod-3)
    if (FALLBACK_PRODUCTS[deal]) {
      product = FALLBACK_PRODUCTS[deal];
    } else {
      // 2. Otherwise query Supabase for live items
      const SUPABASE_URL = 'https://meorfnbrtumltqoftyxg.supabase.co';
      const SUPABASE_KEY = 'sb_publishable_JCJcmGfqIzyfcHaz8MGgow_0f27iK1o';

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
    }

    const title = product?.title || product?.name
      ? `Join Deal: ${product.title || product.name} | Team2buy`
      : defaultTitle;

    const discount = product?.retail_price && product?.team_price
      ? Math.round(((Number(product.retail_price) - Number(product.team_price)) / Number(product.retail_price)) * 100)
      : 60;

    const description = product?.title || product?.name
      ? `Unlock ${discount}% OFF together! Lock your slot with ₹0 upfront payment.`
      : defaultDesc;

    // Resolve Image URL
    let imageUrl = defaultImage;
    const rawImages = product?.image || product?.images || product?.image_url;

    if (Array.isArray(rawImages) && rawImages.length > 0) {
      imageUrl = rawImages[0];
    } else if (typeof rawImages === 'string') {
      try {
        const parsed = JSON.parse(rawImages);
        imageUrl = Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : rawImages;
      } catch {
        imageUrl = rawImages;
      }
    }

    if (imageUrl.startsWith('//')) {
      imageUrl = `https:${imageUrl}`;
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <meta name="description" content="${description}">

  <!-- Open Graph / WhatsApp Preview Meta Tags -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Team2buy">
  <meta property="og:url" content="${redirectUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">

  <!-- Instant Browser Redirect -->
  <meta http-equiv="refresh" content="0;url=${redirectUrl}">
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