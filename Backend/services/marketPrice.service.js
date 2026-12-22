import "dotenv/config";

const BASE_URL = process.env.AGMARKNET_BASE_URL;

// Convert a value into a safe number.
const toNumber = (value) => {
  const number = Number(value);

  return Number.isFinite(number) ? number : null;
};

// Normalize text for reliable matching.
const normalizeText = (value) => {
  return String(value || "")
    .trim()
    .toLowerCase();
};

// Convert government mandi prices (INR/quintal)
// into INR/kg.
const quintalToKg = (price) => {
  const value = toNumber(price);

  if (value === null || value < 0) {
    return null;
  }

  return Number((value / 100).toFixed(2));
};

// Fetch prices from the government API
export const getMarketPrices = async ({
  state,
  district,
  commodity,
  limit = 20,
  offset = 0,
}) => {
  try {
    const apiKey = process.env.AGMARKNET_API_KEY;

    if (!apiKey) {
      throw new Error("API key is missing");
    }

    const params = new URLSearchParams({
      "api-key": apiKey,
      format: "json",
      limit: String(limit),
      offset: String(offset),
    });

    if (state) {
      params.append("filters[state]", state);
    }

    if (district) {
      params.append("filters[district]", district);
    }

    if (commodity) {
      params.append("filters[commodity]", commodity);
    }

    const response = await fetch(`${BASE_URL}?${params.toString()}`, {
      method: "GET",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Government API error: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.records)) {
      throw new Error("Invalid government API response");
    }

    // Apply local filtering too. This prevents unrelated
    // records from being returned if provider filters fail.
    let records = data.records;

    // if (state) {
    //   records = records.filter(
    //     (record) => normalizeText(record.state) === normalizeText(state),
    //   );
    // }

    // if (district) {
    //   records = records.filter(
    //     (record) => normalizeText(record.district) === normalizeText(district),
    //   );
    // }

    // if (commodity) {
    //   records = records.filter(
    //     (record) =>
    //       normalizeText(record.commodity) === normalizeText(commodity),
    //   );
    //}

    return {
      providerTotal: Number(data.total || 0),
      total: records.length,
      count: records.length,
      records,
    };
  } catch (error) {
    console.error("Market price service:", error.message);

    throw new Error("Unable to retrieve market prices");
  }
};

// Normalize a government API record.
export const normalizeMarketPrice = (record) => {
  const minPrice = toNumber(record.min_price);
  const maxPrice = toNumber(record.max_price);
  const modalPrice = toNumber(record.modal_price);

  return {
    state: record.state?.trim(),
    district: record.district?.trim(),
    market: record.market?.trim(),
    commodity: record.commodity?.trim(),
    variety: record.variety?.trim(),
    grade: record.grade?.trim(),

    arrivalDate: record.arrival_date,

    minPricePerQuintal: minPrice,
    maxPricePerQuintal: maxPrice,
    modalPricePerQuintal: modalPrice,

    minPricePerKg: quintalToKg(minPrice),
    maxPricePerKg: quintalToKg(maxPrice),
    modalPricePerKg: quintalToKg(modalPrice),

    priceUnit: "INR/kg",
  };
};

// Compare a listing against one mandi record.
export const compareListingWithMarket = (listing, marketRecord) => {
  const listingPrice = toNumber(listing.pricePerUnit);

  if (listingPrice === null || listingPrice < 0) {
    throw new Error("Invalid crop listing price");
  }

  const unit = normalizeText(listing.unit);

  let listingPricePerKg;

  switch (unit) {
    case "kg":
      listingPricePerKg = listingPrice;
      break;

    case "quintal":
      listingPricePerKg = listingPrice / 100;
      break;

    case "ton":
      listingPricePerKg = listingPrice / 1000;
      break;

    default:
      return {
        comparable: false,
        reason: `The listing unit "${listing.unit}" cannot be compared without knowing its weight.`,
      };
  }

  const mandiPricePerKg = quintalToKg(marketRecord.modal_price);

  if (mandiPricePerKg === null || mandiPricePerKg <= 0) {
    return {
      comparable: false,
      reason: "A valid mandi modal price is unavailable.",
    };
  }

  const difference = listingPricePerKg - mandiPricePerKg;

  const percentageDifference = (difference / mandiPricePerKg) * 100;

  return {
    comparable: true,

    listingPricePerKg: Number(listingPricePerKg.toFixed(2)),

    mandiPricePerKg,

    differencePerKg: Number(difference.toFixed(2)),

    percentageDifference: Number(percentageDifference.toFixed(2)),

    comparison:
      difference > 0
        ? "above_market"
        : difference < 0
          ? "below_market"
          : "at_market_price",
  };
};
