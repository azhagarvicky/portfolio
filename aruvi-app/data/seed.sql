-- Starting content for data/aruvi.db (created by `npm run db:reset`).
-- Facts only: contact details stay NULL until the shop confirms them.
-- Address, map pin and opening hours come from the shop's own Google Business Profile
-- (https://share.google/196c9OygGvQRs9rBi, checked 30 Nov 2026). No phone is listed there yet.

INSERT INTO shop (id, name, region, locality, address, street, postal_code, latitude, longitude,
                  phone, whatsapp, hours, opens, closes, maps_url, default_wa_message) VALUES
  (1, 'Aruvi Ice Cream & Aari Works', 'Tamil Nadu', 'Ponnamaravathi',
   '84/3, Santhai Veethi, Ponnamaravathi, Tamil Nadu 622407', '84/3, Santhai Veethi', '622407',
   10.2771376, 78.5437855,
   NULL, NULL, 'Daily, 8 am – 9 pm', '08:00', '21:00',
   'https://maps.google.com/?cid=9955215723412081099',
   'Hello Aruvi! I''d like to know which ice creams and dairy products you have today.');

INSERT INTO brands (slug, name, owner, blurb, image, sort) VALUES
  ('arun',   'Arun Icecreams', 'Hatsun Agro Product Ltd', 'Ice creams, Chocolate Ball and ice cream cakes', 'images/brands/arun.webp', 1),
  ('arokya', 'Arokya',         'Hatsun Agro Product Ltd', 'Milk',                                           'images/products/milk.webp', 2),
  ('hatsun', 'Hatsun',         'Hatsun Agro Product Ltd', 'Curd, yogurt, paneer, butter and ghee',          'images/gallery/dairy-spread.webp', 3);

INSERT INTO product_groups (slug, label, sort) VALUES
  ('ice-cream', 'Ice creams & cakes', 1),
  ('dairy',     'Milk & dairy',       2);

INSERT INTO products (name, tamil_name, brand_slug, group_slug, description, image, image_alt, image_kind, width, height, cta_label, wa_message, sort) VALUES
  ('Ice Creams', 'ஐஸ்கிரீம்', 'arun', 'ice-cream',
   'Cool treats for hot afternoons, family evenings and little celebrations. Flavours change, so ask what''s in today.',
   'images/products/ice-creams.webp', 'Scoops of pink, chocolate and vanilla-coloured ice cream with a strawberry and mint', 'representative', 660, 660,
   'Check today''s flavours', 'Hello Aruvi! Which Arun ice creams do you have available today?', 1),
  ('Chocolate Ball', NULL, 'arun', 'ice-cream',
   'Arun''s Chocolate Ball ice cream, a favourite with chocolate lovers.',
   'images/products/chocolate-ball.webp', 'A round scoop of chocolate ice cream with chocolate sauce and nuts', 'representative', 520, 520,
   'Check availability', 'Hello Aruvi! Do you have Arun Chocolate Ball ice cream today?', 2),
  ('Ice Cream Cakes', 'ஐஸ்கிரீம் கேக்', 'arun', 'ice-cream',
   'For birthdays and get-togethers. Message us to check which cakes are available.',
   'images/products/ice-cream-cake.svg', 'Illustration of a chocolate ice cream cake with cream swirls and a cherry on top', 'illustration', 400, 400,
   'Ask about cakes', 'Hello Aruvi! Which Arun ice cream cakes do you have available?', 3),
  ('Milk', 'பால்', 'arokya', 'dairy',
   'For your morning coffee, tea and home cooking.',
   'images/products/milk.webp', 'A glass bottle of milk with a gold cap', 'representative', 520, 520,
   'Check availability', 'Hello Aruvi! Is Arokya milk available today?', 4),
  ('Curd & Yogurt', 'தயிர்', 'hatsun', 'dairy',
   'Curd for everyday meals and curd rice, and yogurt for a light, cool snack.',
   'images/products/curd.webp', 'Two clay bowls of thick white curd, one topped with a mint leaf', 'representative', 520, 520,
   'Check availability', 'Hello Aruvi! Are Hatsun curd and yogurt available today?', 5),
  ('Paneer', 'பனீர்', 'hatsun', 'dairy',
   'For curries, tikkas and quick weekday dishes.',
   'images/products/paneer.webp', 'Cubes of paneer on a wooden board', 'representative', 520, 520,
   'Check availability', 'Hello Aruvi! Is Hatsun paneer available today?', 6),
  ('Butter', 'வெண்ணெய்', 'hatsun', 'dairy',
   'For toast, dosa and everyday cooking.',
   'images/products/butter.webp', 'Blocks of butter in a wooden bowl', 'representative', 520, 520,
   'Check availability', 'Hello Aruvi! Is Hatsun butter available today?', 7),
  ('Ghee', 'நெய்', 'hatsun', 'dairy',
   'For festive sweets, hot rice and everyday cooking.',
   'images/products/ghee.webp', 'A glass jar of golden ghee', 'representative', 440, 440,
   'Check availability', 'Hello Aruvi! Is Hatsun ghee available today?', 8);

INSERT INTO services (slug, name, description, image, image_alt, image_kind, width, height, cta_label, wa_message, sort) VALUES
  ('aari-embroidery', 'Aari Embroidery',
   'Detailed hand embroidery for blouses and festive outfits. Share your design idea and we''ll talk you through the options.',
   'images/aari/embroidery.webp', 'Gold Aari embroidery with green stones on maroon silk, stretched on an embroidery hoop', 'representative', 560, 560,
   'Ask about Aari embroidery', 'Hello Aruvi! I''d like to enquire about Aari embroidery.', 1),
  ('saree-pre-pleating', 'Saree Pre-Pleating',
   'Have your saree neatly pleated and ready to drape, so getting dressed for the big day is quick and easy.',
   'images/aari/saree-pleating.webp', 'A teal silk saree with a gold border, neatly folded into pleats', 'representative', 640, 415,
   'Ask about saree pre-pleating', 'Hello Aruvi! I''d like to enquire about saree pre-pleating.', 2);

INSERT INTO gallery (image, image_alt, caption, kind, layout, width, height, sort) VALUES
  ('images/shop/shop.webp', 'Inside the shop: an ice cream counter with Arun Icecreams branding, Hatsun freezers, shelves and chairs', 'Our shop counter and freezers', 'shop', 'hero', 1080, 1054, 1),
  ('images/hero/ice-creams.webp', 'Scoops of ice cream in waffle cones and a bowl', 'Ice creams', 'illustrative', 'normal', 790, 940, 2),
  ('images/hero/dairy.webp', 'A bottle of milk, a glass of buttermilk and bowls of curd', 'Milk and curd', 'illustrative', 'normal', 600, 600, 3),
  ('images/gallery/banner.webp', 'The Aruvi Ice Cream & Aari Works banner showing ice creams, dairy products, the shop and Aari work', 'Our shop banner', 'banner', 'wide', 1672, 941, 4),
  ('images/aari/embroidery.webp', 'Gold Aari embroidery on maroon silk in an embroidery hoop', 'Aari embroidery', 'illustrative', 'normal', 560, 560, 5),
  ('images/gallery/dairy-spread.webp', 'Paneer cubes, butter, curd, ghee and chocolate on a wooden table', 'Everyday dairy', 'illustrative', 'wide', 1240, 682, 6),
  ('images/aari/saree-pleating.webp', 'A teal silk saree folded into neat pleats', 'Saree pre-pleating', 'illustrative', 'normal', 640, 415, 7);
