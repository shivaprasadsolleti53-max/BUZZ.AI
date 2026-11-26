export type InputChannel = 'Voice' | 'Photo' | 'Text';

export type DraftPOStatus = 'Confirmed' | 'Flagged for Confirmation';

export interface StructuredOrderRow {
  id: number;
  rawLine: string;
  inputChannel: InputChannel;
  productName: string;
  quantity: string;
  unit: string;
  status: DraftPOStatus;
  flagReason: string | null;
}

const KNOWN_UNITS = new Set([
  'kg', 'kgs', 'kilogram', 'kilograms',
  'g', 'gm', 'gms', 'gram', 'grams',
  'mg',
  'l', 'ltr', 'ltrs', 'liter', 'liters', 'litre', 'litres',
  'ml',
  'pc', 'pcs', 'piece', 'pieces',
  'pack', 'packs', 'pkt', 'pkts', 'packet', 'packets',
  'box', 'boxes', 'bx',
  'ctn', 'ctns', 'carton', 'cartons',
  'case', 'cases', 'cs',
  'bag', 'bags', 'sack', 'sacks',
  'btl', 'btls', 'bottle', 'bottles',
  'can', 'cans', 'tin', 'tins', 'jar', 'jars',
  'doz', 'dozen', 'dozens',
  'tray', 'trays', 'bundle', 'bundles', 'roll', 'rolls',
  'strip', 'strips', 'pouch', 'pouches', 'crate', 'crates',
]);

const AMBIGUOUS_QTY_WORDS = new Set([
  'some', 'few', 'little', 'many', 'several', 'couple', 'extra',
  'more', 'less', 'half', 'quarter', 'same', 'usual', 'regular',
  'loose', 'small', 'medium', 'large', 'big',
]);

const AMBIGUOUS_MARKERS = ['?', 'approx', 'around', 'maybe', 'either', ' or ', 'etc'];

function normalizeUnit(token: string): string {
  return token.toLowerCase().replace(/[.,;:]+$/, '');
}

export function parseOrderLines(
  rawText: string,
  channel: InputChannel,
): StructuredOrderRow[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  return lines.map((rawLine, index) => {
    const cleaned = rawLine.replace(/^[-*•\d.)\s]+(?=[a-zA-Z])/, '').trim();
    const lower = cleaned.toLowerCase();
    const hasAmbiguousMarker = AMBIGUOUS_MARKERS.some((marker) =>
      lower.includes(marker),
    );

    const tokens = cleaned.split(/\s+/).filter(Boolean);

    let quantity = '';
    let unit = '';
    let hasAmbiguousQty = false;
    const productTokens: string[] = [];

    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      const stripped = token.replace(/[.,;:!?]+$/, '');
      const strippedLower = stripped.toLowerCase();

      // Match attached quantity + unit like "25kg" or "500ml"
      const attachedMatch = stripped.match(/^(\d+(?:\.\d+)?)([a-zA-Z]+)$/);
      if (attachedMatch && !quantity && KNOWN_UNITS.has(attachedMatch[2].toLowerCase())) {
        quantity = attachedMatch[1];
        unit = attachedMatch[2].toLowerCase();
        continue;
      }

      // Match standalone numeric quantity like "10" or "2.5"
      if (!quantity && /^\d+(?:\.\d+)?$/.test(stripped)) {
        quantity = stripped;
        const nextToken = tokens[i + 1];
        if (nextToken && KNOWN_UNITS.has(normalizeUnit(nextToken))) {
          unit = normalizeUnit(nextToken);
          i += 1;
        }
        continue;
      }

      // Match unit if quantity was already found or standalone unit
      if (!unit && KNOWN_UNITS.has(strippedLower)) {
        unit = strippedLower;
        continue;
      }

      // Track ambiguous quantity qualifiers
      if (AMBIGUOUS_QTY_WORDS.has(strippedLower)) {
        hasAmbiguousQty = true;
        if (!quantity) {
          quantity = stripped;
        }
        continue;
      }

      productTokens.push(stripped);
    }

    const productName = productTokens.join(' ').trim();

    let status: DraftPOStatus = 'Confirmed';
    let flagReason: string | null = null;

    if (!productName) {
      status = 'Flagged for Confirmation';
      flagReason = 'Missing product name';
    } else if (hasAmbiguousMarker) {
      status = 'Flagged for Confirmation';
      flagReason = 'Uncertain specification in order line';
    } else if (!quantity) {
      status = 'Flagged for Confirmation';
      flagReason = 'Missing quantity';
    } else if (hasAmbiguousQty) {
      status = 'Flagged for Confirmation';
      flagReason = 'Ambiguous quantity expression';
    } else if (!unit) {
      status = 'Flagged for Confirmation';
      flagReason = 'Missing unit';
    }

    return {
      id: index + 1,
      rawLine,
      inputChannel: channel,
      productName: productName || 'Unidentified item',
      quantity: quantity || 'Unspecified',
      unit: unit || 'Unspecified',
      status,
      flagReason,
    };
  });
}
