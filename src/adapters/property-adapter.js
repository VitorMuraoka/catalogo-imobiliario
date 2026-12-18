
const categoryLabels = {
  residencial: "Residencial",
  terreno: "Terreno",
  comercial: "Comercial",
  galpao: "Galpão",
};

const purposeLabels = {
  venda: "À venda",
  aluguel: "Para alugar",
  ambos: "Venda e locação",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

function getPriceLabel(property) {
  if (property.finalidade === "venda") {
    return property.exibirPrecoVenda && property.precoVenda != null
      ? formatCurrency(property.precoVenda)
      : "Preço sob consulta";
  }

  if (property.finalidade === "aluguel") {
    return property.exibirPrecoAluguel && property.precoAluguel != null
      ? `${formatCurrency(property.precoAluguel)}/mês`
      : "Aluguel sob consulta";
  }

  return "Consulte os valores";
}

function getFeatures(property) {
  const features = [];

  if (property.areaConstruida != null) {
    features.push(`${property.areaConstruida} m² construídos`);
  } else if (property.areaTotal != null) {
    features.push(`${property.areaTotal} m² de terreno`);
  }

  if (property.quartos != null) {
    features.push(`${property.quartos} quartos`);
  }

  if (property.vagas != null) {
    features.push(`${property.vagas} vagas`);
  }

  return features;
}

export function adaptPropertyToCard(property) {
  return {
    slug: property.slug,
    title: property.titulo,
    categoryLabel: categoryLabels[property.categoria] ?? "Imóvel",
    purposeLabel: purposeLabels[property.finalidade] ?? "Consulte",
    city: property.cidade,
    neighborhood: property.bairro,
    priceLabel: getPriceLabel(property),
    image: property.imagemCapa,
    imageAlt: `Imagem de ${property.titulo}`,
    features: getFeatures(property),
  };
}
