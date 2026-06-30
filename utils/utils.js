export const findPriceByCurrency = (priceArray, targetCurrency) => {
    // Input validation
    if (!Array.isArray(priceArray) || priceArray.length === 0) {
      console.warn("findPriceByCurrency: Invalid or empty priceArray provided.");
      return null;
    }
    if (typeof targetCurrency !== 'string' || targetCurrency.trim().length === 0) {
      console.warn("findPriceByCurrency: Invalid targetCurrency provided.");
      return null;
    }
  
    // Normalize target currency for case-insensitive comparison
    const normalizedTargetCurrency = targetCurrency.toUpperCase().trim();
  
    // Use Array.prototype.find() to get the first match
    const foundPrice = priceArray.find(priceObject => {
      // Check if the object has a currency property and it's a string
      if (priceObject && typeof priceObject.currency === 'string') {
        // Compare currencies case-insensitively
        return priceObject.currency.toUpperCase().trim() === normalizedTargetCurrency;
      }
      return false; // Skip objects without a valid currency property
    });
  
    // Return the found object or null if find() returned undefined
    return foundPrice || null;
  };