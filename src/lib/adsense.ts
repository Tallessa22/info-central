/**
 * Public publisher identifier, not credentials.
 * Accept both formats shown by Google and never use a placeholder.
 */
export function adSensePublisherId(value = process.env.INFOCENTRAL_ADSENSE_PUBLISHER_ID) {
  const digits = value?.trim().match(/^(?:ca-)?pub-([0-9]{16})$/)?.[1]
  if (!digits || digits === '0000000000000000') return undefined
  return `pub-${digits}`
}
