function topRatedRestaurant(restaurants) {
  if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid";
  }
  let maxRating = restaurants[0].rating;
  let topName = restaurants[0].name;
  for (let i = 1; i < restaurants.length; i++) {
    if (restaurants[i].rating > maxRating) {
      maxRating = restaurants[i].rating;
      topName = restaurants[i].name;
    }
  }
  return topName.toUpperCase();
}
