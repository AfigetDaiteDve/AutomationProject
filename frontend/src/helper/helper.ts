type SettingElement = { id?: string; class?: string[] };

export function el<T extends keyof HTMLElementTagNameMap>(
  tag: T,
  settings: SettingElement = {},
): HTMLElementTagNameMap[T] {
  const element = document.createElement(tag);
  if (settings.class?.length) element.classList.add(...settings.class);
  if (settings.id) element.id = settings.id;
  return element;
}
