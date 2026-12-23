// delivery.js - ითვლის მიტანის საფასურს და ადგენს ფასიანია თუ არა მიტანა. Rules: უფასოა წევრებისთვის ან შეკვეთა >= 50;

// data
const orderTotal = 33;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;

// decision
let isFreeDelivery;
let deliveryFee;

if (isMember || orderTotal >= 50) {
  isFreeDelivery = true;
  deliveryFee = 0;
} else {
  isFreeDelivery = false;
  deliveryFee = calculatedFee;
}

// result
if (isFreeDelivery) {
  console.log(`შეკვეთა ${orderTotal} ლარი, მანძილი ${distanceKm} კმ -> უფასო მიტანა.`);
} else {
  console.log(`შეკვეთა ${orderTotal} ლარი, მანძილი ${distanceKm} კმ -> მიტანის საფასური: ${deliveryFee} ლარი.`);
}
