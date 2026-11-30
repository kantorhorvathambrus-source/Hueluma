/*
 * Hueluma – color structure (language-neutral): picker order and which
 * eye–hair pairs are a contrast or a harmony type (tartalom-kutatas.md).
 * The texts live in data/content/<lang>/colors.js.
 */
window.HUELUMA_COLORS = {
  eyeOrder: ['brown', 'darkbrown', 'blue', 'green', 'hazel', 'gray', 'amber'],
  hairOrder: ['black', 'brown', 'blonde', 'red'],
  comboTypeMap: {
    brown: {
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' }
    },
    darkbrown: {
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' }
    },
    blue: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'file' },
      red: { type: null, basis: 'file' }
    },
    green: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'file' }
    },
    hazel: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' }
    },
    gray: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'mapped' }
    },
    amber: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' }
    }
  }
};
