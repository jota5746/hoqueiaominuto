import { getStore } from "@netlify/blobs";

export default async () => {
  const url = "https://hp.fpp.pt/agenda";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Não foi possível consultar a agenda da FPP.");
  }

  const html = await response.text();

  const store = getStore("hoqueiaominuto");

  await store.setJSON("agenda", {
    fonte: url,
    atualizadoEm: new Date().toISOString(),
    html
  });
};

export const config = {
  schedule: "0 * * * *"
};
