-- Aruvi Ice Cream & Aari Works: content database (SQLite).
-- The site reads this at build time. Edit the data, push, and UAT rebuilds.
-- Leave a contact field NULL until the detail is confirmed: the page then shows
-- "Being added" and its button explains the detail is coming, instead of guessing.

PRAGMA foreign_keys = ON;

CREATE TABLE shop (
  id                 INTEGER PRIMARY KEY CHECK (id = 1),     -- one row only
  name               TEXT NOT NULL,
  region             TEXT NOT NULL,                           -- state, e.g. Tamil Nadu
  locality           TEXT,                                    -- town shown on the page, e.g. Ponnamaravathi
  address            TEXT,                                    -- full postal address, exactly as on Google
  street             TEXT,                                    -- door number and street (for search engines)
  postal_code        TEXT,
  latitude           REAL,                                    -- map pin, from the Google listing
  longitude          REAL,
  phone              TEXT,                                    -- include +91
  whatsapp           TEXT,                                    -- include +91
  hours              TEXT,                                    -- as shown on the page, e.g. "Daily, 8 am – 9 pm"
  opens              TEXT CHECK (opens IS NULL OR opens GLOB '[0-2][0-9]:[0-5][0-9]'),   -- every day, 24-hour, e.g. 08:00
  closes             TEXT CHECK (closes IS NULL OR closes GLOB '[0-2][0-9]:[0-5][0-9]'), -- e.g. 21:00
  maps_url           TEXT,                                    -- the shop's Google Maps / Business Profile listing
  default_wa_message TEXT NOT NULL
);

CREATE TABLE brands (
  slug  TEXT PRIMARY KEY,          -- used by the brand filter
  name  TEXT NOT NULL,             -- official spelling
  owner TEXT NOT NULL,
  blurb TEXT NOT NULL,             -- what the shop sells from this brand
  image TEXT NOT NULL,             -- round tile picture, path under public/
  sort  INTEGER NOT NULL
);

CREATE TABLE product_groups (
  slug  TEXT PRIMARY KEY,          -- used by the filters
  label TEXT NOT NULL,
  sort  INTEGER NOT NULL
);

CREATE TABLE products (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,       -- exact name printed on the pack
  tamil_name  TEXT,
  brand_slug  TEXT NOT NULL REFERENCES brands(slug),
  group_slug  TEXT NOT NULL REFERENCES product_groups(slug),
  description TEXT NOT NULL,
  image       TEXT NOT NULL,       -- path under public/
  image_alt   TEXT NOT NULL,
  image_kind  TEXT NOT NULL CHECK (image_kind IN ('photo', 'representative', 'illustration')),
  width       INTEGER NOT NULL,
  height      INTEGER NOT NULL,
  cta_label   TEXT NOT NULL,
  wa_message  TEXT NOT NULL,
  sort        INTEGER NOT NULL,
  active      INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
);

CREATE TABLE services (
  slug        TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  image       TEXT NOT NULL,
  image_alt   TEXT NOT NULL,
  image_kind  TEXT NOT NULL CHECK (image_kind IN ('photo', 'representative', 'illustration')),
  width       INTEGER NOT NULL,
  height      INTEGER NOT NULL,
  cta_label   TEXT NOT NULL,
  wa_message  TEXT NOT NULL,
  sort        INTEGER NOT NULL
);

CREATE TABLE gallery (
  id        INTEGER PRIMARY KEY,
  image     TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  caption   TEXT NOT NULL,
  kind      TEXT NOT NULL CHECK (kind IN ('shop', 'work', 'banner', 'illustrative')),
  layout    TEXT NOT NULL DEFAULT 'normal' CHECK (layout IN ('hero', 'wide', 'normal')),
  width     INTEGER NOT NULL,
  height    INTEGER NOT NULL,
  sort      INTEGER NOT NULL
);
