-- Seed the new theme lineup: 5 free + 6 paid themes, priced 0.50–0.80.
-- Also corrects the two legacy premium prices into the new range.

INSERT INTO templates (key, name, description, is_premium, price, is_active)
VALUES
  ('bold',      'Bold',      'High-contrast neo-brutalist layout with punchy blocks.',              false, 0,    true),
  ('air',       'Air',       'Light, airy centred layout with soft teal cards.',                    false, 0,    true),
  ('executive', 'Executive', 'Sophisticated dark-accent card built for senior professionals.',      true,  0.8,  true),
  ('creative',  'Creative',  'Vibrant layout with personality for designers and creators.',         true,  0.6,  true),
  ('elegant',   'Elegant',   'Editorial serif styling with a refined magazine feel.',               true,  0.8,  true),
  ('corporate', 'Corporate', 'Crisp navy-and-blue structure built for business roles.',             true,  0.7,  true),
  ('tech',      'Tech',      'Dark developer-console styling for engineers and coders.',            true,  0.6,  true),
  ('timeline',  'Timeline',  'A warm career story told along a vivid timeline.',                    true,  0.5,  true)
ON CONFLICT (key) DO UPDATE
  SET name = EXCLUDED.name,
      description = EXCLUDED.description,
      is_premium = EXCLUDED.is_premium,
      price = EXCLUDED.price,
      is_active = EXCLUDED.is_active;
