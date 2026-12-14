import { HomeIcon } from '@sanity/icons/Home';
import { LinkIcon } from '@sanity/icons/Link';
import { defineArrayMember, defineField, defineType } from 'sanity';

const headingFields = [
  defineField({
    name: 'eyebrow',
    type: 'string',
  }),
  defineField({
    name: 'heading',
    type: 'text',
    rows: 2,
    description: 'Use a line break where the heading should wrap.',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'description',
    type: 'text',
    rows: 3,
    validation: (rule) => rule.required(),
  }),
];

const linkFields = [
  defineField({
    name: 'label',
    type: 'string',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'href',
    title: 'Link destination',
    type: 'url',
    description: 'A page path, section anchor, https:// URL, tel:, or mailto: link.',
    validation: (rule) =>
      rule.required().uri({
        allowRelative: true,
        scheme: ['http', 'https', 'tel', 'mailto'],
      }),
  }),
];

const sectionPreview = {
  select: { title: 'heading', subtitle: 'eyebrow' },
};

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'credentials', title: 'Credentials' },
    { name: 'services', title: 'Services' },
    { name: 'approach', title: 'Approach' },
    { name: 'contact', title: 'Contact' },
    { name: 'seo', title: 'SEO' },
    { name: 'legacy', title: 'Legacy content' },
  ],
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      icon: HomeIcon,
      group: 'hero',
      validation: (rule) => rule.required(),
      fields: [
        ...headingFields,
        defineField({
          name: 'emphasizedText',
          type: 'string',
          description: 'Text within the heading to emphasize, e.g. “PRESSURE.”',
        }),
        defineField({
          name: 'primaryAction',
          type: 'object',
          icon: LinkIcon,
          fields: linkFields,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'secondaryAction',
          type: 'object',
          icon: LinkIcon,
          fields: linkFields,
        }),
        defineField({
          name: 'note',
          type: 'text',
          rows: 2,
        }),
        defineField({
          name: 'image',
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
              description: 'Describe the image, or leave empty if decorative.',
            }),
          ],
        }),
        defineField({
          name: 'imageLabel',
          type: 'string',
          description: 'The image’s operations label.',
        }),
        defineField({
          name: 'imageStatus',
          type: 'string',
        }),
        defineField({
          name: 'imageCaption',
          type: 'string',
        }),
        defineField({
          name: 'imageDescription',
          type: 'string',
        }),
      ],
      preview: sectionPreview,
    }),
    defineField({
      name: 'credentials',
      type: 'object',
      icon: HomeIcon,
      group: 'credentials',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'heading',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'items',
          type: 'array',
          of: [defineArrayMember({ type: 'string' })],
          validation: (rule) => rule.required().min(1).unique(),
        }),
      ],
      preview: { select: { title: 'heading' } },
    }),
    defineField({
      name: 'services',
      type: 'object',
      icon: HomeIcon,
      group: 'services',
      validation: (rule) => rule.required(),
      fields: [
        ...headingFields,
        defineField({
          name: 'items',
          type: 'array',
          validation: (rule) => rule.required().min(1),
          of: [
            defineArrayMember({
              name: 'service',
              type: 'object',
              icon: HomeIcon,
              fields: [
                defineField({
                  name: 'category',
                  type: 'string',
                  description: 'The card label, e.g. “01 / EQUIPMENT”.',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'symbol',
                  type: 'string',
                  description: 'The service’s identifying symbol, e.g. “◎”.',
                }),
                defineField({
                  name: 'title',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'description',
                  type: 'text',
                  rows: 3,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'action',
                  type: 'object',
                  icon: LinkIcon,
                  fields: linkFields,
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'category' } },
            }),
          ],
        }),
      ],
      preview: sectionPreview,
    }),
    defineField({
      name: 'approach',
      type: 'object',
      icon: HomeIcon,
      group: 'approach',
      validation: (rule) => rule.required(),
      fields: [
        ...headingFields,
        defineField({
          name: 'values',
          type: 'array',
          description: 'Values appear in this order; numbering is automatic.',
          validation: (rule) => rule.required().min(1),
          of: [
            defineArrayMember({
              name: 'companyValue',
              type: 'object',
              icon: HomeIcon,
              fields: [
                defineField({
                  name: 'title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'description',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            }),
          ],
        }),
      ],
      preview: sectionPreview,
    }),
    defineField({
      name: 'contact',
      type: 'object',
      icon: HomeIcon,
      group: 'contact',
      validation: (rule) => rule.required(),
      fields: [
        ...headingFields,
        defineField({
          name: 'action',
          type: 'object',
          icon: LinkIcon,
          fields: linkFields,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'availability',
          type: 'string',
        }),
      ],
      preview: sectionPreview,
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      icon: HomeIcon,
      group: 'seo',
      description: 'Homepage metadata. Shared defaults remain in Site Settings.',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
        }),
        defineField({
          name: 'description',
          type: 'text',
          rows: 3,
          validation: (rule) =>
            rule.max(160).warning('Aim for 160 characters or fewer.'),
        }),
      ],
    }),
    defineField({
      name: 'aboutTitle',
      type: 'string',
      title: 'About Title',
      group: 'legacy',
      deprecated: { reason: 'Use the Approach section heading instead.' },
      readOnly: true,
      hidden: ({ value }) => value === undefined,
    }),
    defineField({
      name: 'aboutText',
      type: 'text',
      title: 'About Text',
      group: 'legacy',
      deprecated: { reason: 'Use the Approach section description instead.' },
      readOnly: true,
      hidden: ({ value }) => value === undefined,
    }),
  ],
  initialValue: {
    hero: {
      eyebrow: 'On-site hyperbaric & diving medical support',
      heading: 'READY FOR\nTHE PRESSURE.',
      emphasizedText: 'PRESSURE.',
      description:
        'Turnkey hyperbaric chambers. Experienced Diver Medics. Around-the-clock physician support. The resources your operation needs, right where you need them.',
      primaryAction: { label: 'Plan your mobilization', href: '#contact' },
      secondaryAction: { label: 'Explore our services', href: '#services' },
      note: 'Commercial diving. Hyperbaric interventions.\nBuilt around your job site.',
      imageLabel: 'HM / FIELD OPERATIONS',
      imageStatus: '01 — ON SITE',
      imageCaption: 'YOUR SITE. OUR SUPPORT.',
      imageDescription: 'Ready to mobilize. Prepared to respond.',
    },
    credentials: {
      heading: 'Operational confidence.',
      items: [
        'ADCI audited member',
        'Fully insured',
        'Rapid mobilization',
        'TWIC ready',
      ],
    },
    services: {
      eyebrow: '01 / What we do',
      heading: 'SPECIALIZED SUPPORT.\nONE TRUSTED TEAM.',
      description:
        'From planning through field operations, we bring hyperbaric equipment and diving medical expertise together.',
      items: [
        {
          _key: 'equipment',
          _type: 'service',
          category: '01 / EQUIPMENT',
          symbol: '◎',
          title: 'On-site\nrecompression',
          description:
            'Turnkey hyperbaric chamber solutions with Diver Medics and 24-hour physician support at your job site.',
          action: { label: 'Discuss your requirements', href: '#contact' },
        },
        {
          _key: 'operations',
          _type: 'service',
          category: '02 / OPERATIONS',
          symbol: '≋',
          title: 'Diving &\ntunneling support',
          description:
            'Support for mixed-gas diving, surface decompression on oxygen, and tunneling hyperbaric interventions.',
          action: { label: 'Plan operational support', href: '#contact' },
        },
        {
          _key: 'expertise',
          _type: 'service',
          category: '03 / EXPERTISE',
          symbol: '+',
          title: 'Training &\nconsultation',
          description:
            'Dive medicine training, phone consultation, altitude diving guidance, and custom diving tables.',
          action: { label: 'Speak with our team', href: '#contact' },
        },
      ],
    },
    approach: {
      eyebrow: '02 / What drives us',
      heading: 'NO SHORTCUTS.\nNO COMPROMISE.',
      description: 'Your operation depends on doing things right. So does ours.',
      values: [
        {
          _key: 'integrity',
          _type: 'companyValue',
          title: 'Integrity, without exception.',
          description: 'Honest communication and transparency in every engagement.',
        },
        {
          _key: 'safety',
          _type: 'companyValue',
          title: 'Safety, before everything.',
          description: 'We never cut corners or take risks for the sake of profit.',
        },
        {
          _key: 'responsibility',
          _type: 'companyValue',
          title: 'Responsibility, from day one.',
          description:
            'We take ownership of issues and work quickly toward resolution.',
        },
      ],
    },
    contact: {
      eyebrow: '03 / Let’s get to work',
      heading: 'YOUR NEXT OPERATION.\nOUR NEXT PRIORITY.',
      description: 'Tell us about your job site, schedule, and support requirements.',
      action: { label: 'Call 407 782 8336', href: 'tel:+14077828336' },
      availability: '24-hour emergency service available',
    },
    seo: {
      title: 'HM Recompression Services | Ready for the Pressure',
      description:
        'On-site hyperbaric chambers, Diver Medics, and 24-hour physician support. HM Recompression Services supports commercial diving and hyperbaric operations.',
    },
  },
  preview: {
    prepare() {
      return { title: 'Home Page', subtitle: 'Homepage content and metadata' };
    },
  },
});
