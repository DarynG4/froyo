const userAnswer =
  "french vanilla,french vanilla,french vanilla,french vanilla,espresso chip,cookies & cream,cookies & cream,peaches & cream,sweet cream,sweet cream,sweet cream,key lime,key lime,key lime,key lime,key lime,key lime,white chocolate raspberry,white chocolate raspberry,caramel swirl,wild blueberry,wild blueberry,wild blueberry,wild blueberry,alphonso mango,alphonso mango,alphonso mango,alphonso mango";

// prompt(
//   "What froyo flavor(s) would you like? (Comma-separated please): French Vanilla, Oregon Strawberry, Dutch Chocolate, Espresso Chip, Cookies & Cream, Peaches & Cream, Sweet Cream, Key Lime, White Chocolate Raspberry, Caramel Swirl, Wild Blueberry, Alphonso Mango"
// );

const userFlavors = userAnswer.split(",");
/*
.split puts the new separated strings into an array
use console.log(typeof userFlavors); to return the type of variable userFlavors is
this returns 'object' which is correct as arrays are a type of object in Javascript
*/
