/** Ink code theme used in both color schemes. */
export const codeTheme = {
  name: 'rassul-ink',
  displayName: 'Rassul Ink',
  type: 'dark',
  colors: {
    'editor.background': '#1C1D21',
    'editor.foreground': '#C7D3DD',
  },
  tokenColors: [
    {
      settings: {
        foreground: '#C7D3DD',
      },
    },
    {
      // #627264 is 3.30:1 on ink. #84998B is the same sage, lifted to 5.54:1.
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: {
        foreground: '#84998B',
      },
    },
    {
      scope: [
        'keyword.control',
        'keyword.other',
        'keyword.declaration',
        'storage.type',
        'storage.modifier',
        'variable.language',
        'constant.language',
        'keyword.operator.new',
        'keyword.operator.expression',
        'keyword.operator.word',
        'keyword.operator.instanceof',
        'keyword.operator.typeof',
      ],
      settings: {
        foreground: '#EF767A',
      },
    },
    {
      scope: [
        'string',
        'entity.name.type',
        'entity.name.class',
        'support.type',
        'support.class',
      ],
      settings: {
        foreground: '#F4D35E',
      },
    },
    {
      scope: ['keyword.operator', 'punctuation'],
      settings: {
        foreground: '#C7D3DD',
      },
    },
  ],
};
