/*
 * Hueluma – color structure (language-neutral): picker order and which
 * eye–hair pairs are a contrast or a harmony type (tartalom-kutatas.md).
 * Silver / gray hair counts as a LIGHT hair color and follows the blonde row
 * (basis: 'mapped'; rule written in tartalom-kutatas.md, "Szürke / ezüst haj + bármely szemszín").
 * The texts live in data/content/<lang>/colors.js.
 */
window.HUELUMA_COLORS = {
  eyeOrder: ['brown', 'darkbrown', 'blue', 'green', 'hazel', 'gray', 'amber'],
  hairOrder: ['black', 'brown', 'blonde', 'red', 'silver'],
  comboTypeMap: {
    brown: {
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' },
      silver: { type: 'contrast', basis: 'mapped' }
    },
    darkbrown: {
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' },
      silver: { type: 'contrast', basis: 'mapped' }
    },
    blue: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'file' },
      red: { type: null, basis: 'file' },
      silver: { type: 'harmony', basis: 'mapped' }
    },
    green: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'file' },
      silver: { type: 'harmony', basis: 'mapped' }
    },
    hazel: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' },
      silver: { type: 'harmony', basis: 'mapped' }
    },
    gray: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'mapped' },
      silver: { type: 'harmony', basis: 'mapped' }
    },
    amber: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' },
      silver: { type: 'harmony', basis: 'mapped' }
    }
  }
};
