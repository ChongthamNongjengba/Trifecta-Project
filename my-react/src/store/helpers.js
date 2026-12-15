export const uid = () => Date.now() + "-" + Math.random().toString(16).slice(2);
export const ASSISTANT_LABELS = { health: "Health", skin: "Skin", nutrition: "Nutrition", mind: "Mind" };