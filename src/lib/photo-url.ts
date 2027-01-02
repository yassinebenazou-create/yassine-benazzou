export const photoWidths = [640, 1080, 1600] as const;

export const photoUrl = (name: string, width: (typeof photoWidths)[number]) => `/photos/${name}-${width}.jpg`;
