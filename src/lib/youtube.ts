// YouTube links for video fields that also accept an uploaded file. No imports: used by the admin screens and the page builders.
/** The 11-character id of a youtube.com / youtu.be link, or "" when the text is not one. */
export const ytId = (u: unknown) => /(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(String(u ?? ""))?.[1] ?? "";
/** The player address (privacy-friendly domain, no related videos from other channels). Built from the id only, never from the pasted text. */
export const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
/** A YouTube Short (a /shorts/ link) is vertical: its player is 9:16. Any other link is shown 16:9, since a link alone does not say what shape the video is. */
export const ytShort = (u: unknown) => /youtube\.com\/shorts\//.test(String(u ?? ""));
