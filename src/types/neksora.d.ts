type NeksoraCommand =
  | [command: "track", name: string, properties: Record<string, string | number | boolean>]
  | [command: "setConsent", granted: boolean];

interface Window {
  neksora?: {
    (...args: NeksoraCommand): void;
    q?: NeksoraCommand[];
  };
}
