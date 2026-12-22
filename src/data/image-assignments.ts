export function assignedImage(...segments: string[]) {
  return `/images/assigned/${segments.join("/")}.jpg`;
}
