// 10 modèles déclinés en 3 couleurs. L'ordre correspond aux fichiers
// public/produits/produit_1.png à produit_30.png.
const MODELS = [
  { model: "Arête", tag: "shell", price: "420" },
  { model: "Moraine", tag: "shell", price: "540" },
  { model: "Névé", tag: "mid", price: "390" },
  { model: "Cairn", tag: "mid", price: "180" },
  { model: "Sérac", tag: "mid", price: "210" },
  { model: "Couloir", tag: "shell", price: "290" },
  { model: "Combe", tag: "base", price: "160" },
  { model: "Vire", tag: "shell", price: "380" },
  { model: "Brume", tag: "shell", price: "240" },
  { model: "Refuge", tag: "base", price: "195" },
];

const COLORS = [
  { color: "Ice", label: "Glacier" },
  { color: "Black", label: "Nuit" },
  { color: "Grey", label: "Ardoise" },
  { color: "White", label: "Neige" },
  { color: "Stone", label: "Sable" },
];

const COLOR_STEPS = [0, 1, 3];

export const products = COLOR_STEPS.flatMap((step) =>
  MODELS.map(({ model, tag, price }, index) => {
    const { color, label } = COLORS[(index + step) % COLORS.length];
    return {
      name: `${model} ${label}`,
      model,
      price,
      color,
      tag,
      sizes: ["S", "M", "L", "XL"],
    };
  })
);
