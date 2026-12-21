const commons = (path: string) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}`;

/** Photos on the website itself. Crop photos are stored with each crop in the database. */
export const PHOTOS = {
  hero: { src: commons("0/0d/Mango_orchard_beside_paddy_field.jpg/1280px-Mango_orchard_beside_paddy_field.jpg") },
  farmer: { src: commons("0/05/Farmer_in_the_field_of_Bangladesh.jpg/960px-Farmer_in_the_field_of_Bangladesh.jpg") },
};

/** The licenses of these photos ask for the photographer's name. */
export const CREDITS = [
  { title: "Mango orchard beside paddy field", by: "SyedAminul", license: "CC BY-SA 4.0" },
  { title: "Farmer in the field of Bangladesh", by: "Ashikul Islam Anik", license: "CC BY-SA 4.0" },
  { title: "Himsagar mangoes of West Bengal", by: "Billjones94", license: "CC BY-SA 4.0" },
  { title: "Basket full of mangoes in Rohonpur market", by: "Ferdous", license: "CC BY-SA 4.0" },
  { title: "Lychee fruits and seed", by: "Ivar Leidus", license: "CC BY-SA 4.0" },
  { title: "Guava fruit", by: "Amada44", license: "CC BY 3.0" },
  { title: "Rice grains", by: "IRRI Images", license: "CC BY 2.0" },
  { title: "Bangladeshi Tomato", by: "Jubair Bin Iqbal", license: "CC BY-SA 4.0" },
  { title: "Ilish portrait", by: "Rezowan", license: "CC BY-SA 4.0" },
  { title: "Honey jars", by: "Deerpeter", license: "CC BY-SA 4.0" },
  { title: "Curcuma longa roots", by: "Simon A. Eugster", license: "CC BY-SA 3.0" },
  { title: "Red Chili", by: "Sultan Ahmed Niloy", license: "CC BY-SA 4.0" },
  { title: "Pineapples in Bangladesh", by: "Mashkawat.ahsan", license: "CC BY-SA 4.0" },
  { title: "Sundrying maize on cobs 03", by: "Geossegawa", license: "CC BY 4.0" },
  { title: "Paddy Harvest 01", by: "Zaheed Sarwer Khan", license: "CC BY 4.0" },
  { title: "Black Bengal goats for Eid ul Adha", by: "Ragib Hasan", license: "CC BY-SA 4.0" },
  { title: "Masoor dal", by: "Rydia", license: "CC BY-SA 2.5" },
  { title: "Hühnerhaltung traditionell", by: "Gras-Ober", license: "CC BY-SA 3.0" },
  { title: "Kabale Irish Potato Market in Western Uganda 05", by: "B722N", license: "CC BY-SA 4.0" },
  { title: "View of wheat field, Kurigram, Bangladesh", by: "Tanvir Rahat", license: "CC BY-SA 4.0" },
  { title: "Nolen gur from Kakdwip, West Bengal", by: "Billjones94", license: "CC0" },
];
