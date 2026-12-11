type PendoMetadataValue = string | number | boolean | string[];

interface PendoMetadata {
  id: string;
  [key: string]: PendoMetadataValue;
}

interface PendoIdentifyOptions {
  visitor: PendoMetadata;
  account?: PendoMetadata;
}

interface PendoInitializeOptions extends PendoIdentifyOptions {
  buildId?: string;
}

interface Pendo {
  initialize: (options: PendoInitializeOptions) => void;
  identify: (options: PendoIdentifyOptions) => void;
  // Not stubbed by the install snippet, so it only exists once the agent script has loaded.
  clearSession?: () => void;
}

// Defined on window by the install snippet in index.html.
declare const pendo: Pendo;
