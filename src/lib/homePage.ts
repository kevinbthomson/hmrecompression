import { defineQuery } from 'groq';

export interface HomePageLink {
  label?: string | null;
  href?: string | null;
}

interface SectionContent {
  eyebrow?: string | null;
  heading?: string | null;
  description?: string | null;
}

export interface HeroContent extends SectionContent {
  emphasizedText?: string | null;
  primaryAction?: HomePageLink | null;
  secondaryAction?: HomePageLink | null;
  note?: string | null;
  image?: {
    asset?: { _ref: string } | null;
    crop?: { top: number; bottom: number; left: number; right: number };
    hotspot?: { x: number; y: number; width: number; height: number };
    alt?: string | null;
  } | null;
  imageLabel?: string | null;
  imageStatus?: string | null;
  imageCaption?: string | null;
  imageDescription?: string | null;
}

export interface CredentialsContent {
  heading?: string | null;
  items?: string[] | null;
}

export interface ServiceContent {
  _key: string;
  category?: string | null;
  symbol?: string | null;
  title?: string | null;
  description?: string | null;
  action?: HomePageLink | null;
}

export interface ServicesContent extends SectionContent {
  items?: ServiceContent[] | null;
}

export interface ApproachContent extends SectionContent {
  values?:
    | {
        _key: string;
        title?: string | null;
        description?: string | null;
      }[]
    | null;
}

export interface ContactContent extends SectionContent {
  action?: HomePageLink | null;
  availability?: string | null;
}

export interface HomePage {
  hero?: HeroContent | null;
  credentials?: CredentialsContent | null;
  services?: ServicesContent | null;
  approach?: ApproachContent | null;
  contact?: ContactContent | null;
  seo?: { title?: string | null; description?: string | null } | null;
}

export interface HomePageData {
  home: HomePage | null;
  site: {
    siteTitle?: string | null;
    siteDescription?: string | null;
  } | null;
}

export const HOME_PAGE_QUERY = defineQuery(`{
  "home": *[_type == "homePage"] | order(_updatedAt desc, _id asc)[0] {
    hero {
      eyebrow, heading, description, emphasizedText,
      primaryAction { label, href },
      secondaryAction { label, href },
      note,
      image { asset, crop, hotspot, alt },
      imageLabel, imageStatus, imageCaption, imageDescription
    },
    credentials { heading, items },
    services {
      eyebrow, heading, description,
      items[] { _key, category, symbol, title, description, action { label, href } }
    },
    approach {
      eyebrow, heading, description,
      values[] { _key, title, description }
    },
    contact { eyebrow, heading, description, action { label, href }, availability },
    seo { title, description }
  },
  "site": *[_type == "siteSettings"][0] { siteTitle, siteDescription }
}`);
