import { UserIcon } from '@sanity/icons/User';
import { defineField, defineType } from 'sanity';

export const teamMemberType = defineType({
  name: 'teamMember',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'active',
      type: 'boolean',
      description: 'Show this team member on the People page.',
      initialValue: false,
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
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
          description: 'Describe the image. Defaults to the team member’s name.',
        }),
      ],
    }),
    defineField({
      name: 'role',
      type: 'string',
      description: 'Job title and credentials, for example “President · RN, DMT”.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Leadership', value: 'LEADERSHIP' },
          { title: 'Medicine', value: 'MEDICINE' },
          { title: 'Operations', value: 'OPERATIONS' },
          { title: 'Field', value: 'FIELD' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Biography',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      description: 'Position in the team list and the number shown on the card.',
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'sortOrderAsc',
      by: [
        { field: 'sortOrder', direction: 'asc' },
        { field: 'name', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'image',
    },
  },
});
