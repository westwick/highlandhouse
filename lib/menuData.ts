export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "espresso",
    name: "Espresso Classics",
    icon: "Coffee",
    items: [
      {
        name: "Espresso",
        description: "A bold, single-origin shot pulled to perfection",
        price: "$3.50",
      },
      {
        name: "Americano",
        description: "Espresso stretched with hot water for a smooth, full-bodied cup",
        price: "$4.00",
      },
      {
        name: "Latte",
        description: "Velvety steamed milk poured over a double shot of espresso",
        price: "$5.00",
      },
      {
        name: "Cappuccino",
        description: "Equal parts espresso, steamed milk, and thick, creamy foam",
        price: "$5.00",
      },
      {
        name: "Flat White",
        description: "A double ristretto topped with silky microfoam",
        price: "$5.00",
      },
      {
        name: "Macchiato",
        description: "Espresso \"stained\" with just a kiss of foam",
        price: "$4.00",
      },
    ],
  },
  {
    id: "highland-specials",
    name: "Highland Specials",
    icon: "Sparkles",
    items: [
      {
        name: "The Bonnie Latte",
        description: "Lavender and honey swirled into a creamy latte — bonnie in every sip",
        price: "$6.00",
      },
      {
        name: "Highland Fog",
        description: "Our take on the London Fog: Earl Grey, vanilla, and steamed milk with a misty finish",
        price: "$5.50",
      },
      {
        name: "Thistle Mocha",
        description: "Dark chocolate and a touch of raspberry over espresso — prickly, sweet, unforgettable",
        price: "$6.00",
      },
      {
        name: "The Highland Dram",
        description: "Rich espresso with butterscotch caramel and a whisper of vanilla — no whisky, all warmth",
        price: "$6.00",
      },
      {
        name: "Glen Mist Matcha",
        description: "Ceremonial matcha with oat milk and a touch of heather honey",
        price: "$5.50",
      },
      {
        name: "Braveheart Mocha",
        description: "A triple-shot mocha with dark chocolate — courage in a cup",
        price: "$6.50",
      },
    ],
  },
  {
    id: "brewed-cold",
    name: "Brewed & Cold",
    icon: "Snowflake",
    items: [
      {
        name: "Highland Drip",
        description: "Our rotating single-origin drip coffee, brewed fresh all day",
        price: "$3.00",
      },
      {
        name: "Cold Brew",
        description: "Steeped for 20 hours — smooth, bold, and dangerously drinkable",
        price: "$5.00",
      },
      {
        name: "Iced Coffee",
        description: "Our drip coffee poured over ice with a splash of cream",
        price: "$4.00",
      },
      {
        name: "Iced Latte",
        description: "Espresso and cold milk over ice — simple and refreshing",
        price: "$5.50",
      },
    ],
  },
  {
    id: "non-coffee",
    name: "Non-Coffee",
    icon: "CupSoda",
    items: [
      {
        name: "Hot Chocolate",
        description: "Rich, dark chocolate melted into steamed milk, topped with whipped cream",
        price: "$4.50",
      },
      {
        name: "Chai Latte",
        description: "Spiced chai concentrate with steamed milk — warming and aromatic",
        price: "$5.00",
      },
      {
        name: "Steamer",
        description: "Steamed milk with your choice of flavor — perfect for the little ones",
        price: "$3.50",
      },
      {
        name: "Apple Cider",
        description: "Warm spiced apple cider — like a Highland autumn in a mug",
        price: "$4.00",
      },
    ],
  },
  {
    id: "extras",
    name: "Extras",
    icon: "Plus",
    items: [
      {
        name: "Extra Espresso Shot",
        description: "Add another shot to any drink",
        price: "$1.00",
      },
      {
        name: "Flavor Shot",
        description: "Vanilla, caramel, hazelnut, lavender, or seasonal",
        price: "$0.75",
      },
      {
        name: "Alt Milk",
        description: "Oat, almond, or coconut milk",
        price: "$0.75",
      },
      {
        name: "Whipped Cream",
        description: "A generous crown of house-made whip",
        price: "$0.50",
      },
    ],
  },
];
