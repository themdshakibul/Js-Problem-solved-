function isElevatorSafe(weights) {
  if (!Array.isArray(weights)) {
    return "Invalid";
  }
  let total = 0;
  for (let i = 0; i < weights.length; i++) {
    total = total + weights[i];
  }
  if (total <= 400) {
    return true;
  } else {
    return false;
  }
}
