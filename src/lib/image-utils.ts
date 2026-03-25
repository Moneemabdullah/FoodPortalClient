export function getImageWithFallback(
  imageUrl: string | undefined | null,
  fallbackType: "meal" | "user" | "provider" = "meal",
): string {
  void fallbackType;

  if (!imageUrl || imageUrl.trim() === "") {
    return "";
  }

  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  if (imageUrl.startsWith("/") || imageUrl.startsWith(".")) {
    return imageUrl;
  }

  return imageUrl;
}

export function getPlaceholderEmoji(type: "meal" | "user" | "provider"): string {
  switch (type) {
    case "meal":
      return "🍽️";
    case "user":
      return "👤";
    case "provider":
      return "🏪";
    default:
      return "📷";
  }
}

export function isValidImageUrl(url: string | undefined | null): boolean {
  if (!url || url.trim() === "") {
    return false;
  }

  try {
    const urlObj = new URL(url);
    return urlObj.protocol === "http:" || urlObj.protocol === "https:";
  } catch {
    return false;
  }
}

export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  type: "meal" | "user" | "provider" = "meal",
): void {
  const target = event.currentTarget;
  target.style.display = "none";
  const parent = target.parentElement;
  if (parent) {
    const placeholder = document.createElement("div");
    placeholder.className =
      "w-full h-full flex items-center justify-center bg-base-200";
    placeholder.innerHTML = `<span class="text-4xl">${getPlaceholderEmoji(type)}</span>`;
    placeholder.style.display = "flex";
    parent.appendChild(placeholder);
  }
}
