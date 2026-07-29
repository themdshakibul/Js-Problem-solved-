function calculateAiCost(tokensUsed) {
  if (typeof tokensUsed !== "number" || isNaN(tokensUsed) || tokensUsed < 0) {
    return "Invalid";
  }
  if (tokensUsed <= 500) {
    return 0;
  }
  let extra = tokensUsed - 500;
  let blocks = Math.floor(extra / 100);
  return blocks * 5;
}
