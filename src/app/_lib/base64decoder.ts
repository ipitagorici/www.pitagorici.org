type Media = "image";
type Subtype = "png" | "jpeg";
type MimeType = `${Media}/${Subtype}`

export function buildDataURI(mimeType: MimeType, base64Data: string): string {
  return `data:${mimeType};base64,${base64Data}`;
}