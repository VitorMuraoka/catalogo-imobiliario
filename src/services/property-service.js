import properties from "../data/properties.json"; //recebo os dados fictícios como variável

const categoryLabels = {
  residencial: "Residencial",
  terreno: "Terreno",
  comercial: "Comercial",
  galpao: "Galpão",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency", //o número deve ser formatdo como moeda
    currency: "BRL", //moeda brasileira
    maximumFractionDigits: 0, //remove os centavos e arredonda o valor.
  }).format(value); //aplica a formatação e retorna uma string.
}

function getPriceLabel(property) {
  if (property.finalidade === "venda") {
    return property.exibirPrecoVenda && typeof property.precoVenda === "number" //ambos devem ser true
      ? formatCurrency(property.precoVenda)
      : "Preço sob consulta";
  }

  if (property.finalidade === "aluguel") {
    return property.exibirPrecoAluguel &&
      typeof property.precoAluguel === "number"
      ? `${formatCurrency(property.precoAluguel)}/mês`
      : "Preço sob consulta";
  }

  return "Consulte condições";
}

function adaptProperty(property) {
  const features = [
    property.areaConstruida ? `${property.areaConstruida} m² construídos` : "",

    property.areaTotal ? `${property.areaTotal} m² de terreno` : "",

    property.quartos ? `${property.quartos} quartos` : "",

    property.vagas ? `${property.vagas} vagas` : "",
  ].filter((feature) => feature !== ""); //retorna um array dos elementos com dados disponíveis

  return {
    slug: property.slug,
    title: property.titulo,
    categoryLabel: categoryLabels[property.categoria] || "Imóvel",
    purposeLabel: property.finalidade === "venda" ? "À venda" : "Para alugar",
    city: property.cidade,
    neighborhood: property.bairro,
    priceLabel: getPriceLabel(property),
    image: property.imagemCapa,
    imageAlt: property.titulo,
    destaque: property.destaque,
    features,
  }; //o retorno
}

export function getPublishedProperties() {
  return properties
    .filter((property) => property.statusPublicacao === "publicado") //filtro as propriedades apenas publicadas
    .map(adaptProperty); //.map((property) => adaptProperty(property))).
}

export function getFeaturedProperties() {
  //funçõa para exibir os imóveis em destaque
  return getPublishedProperties().filter(
    (property) => property.destaque === true,
  );
}

export function filterProperties(filters = {}) {
  //filters inicia como um objeto vazio caso argumentos não sejam passados;
  console.log("Filtros recebidos pelo serviço:", filters);
  const searchTerm = (filters.localizacao ?? "").trim().toLowerCase();

  const filteredProperties = getPublishedProperties(properties).filter(
    (property) => {
      const matchesPurpose =
        !filters.finalidade || property.finalidade === filters.finalidade;

      const matchesCategory =
        !filters.categoria || property.categoria === filters.categoria;

      const matchesLocation =
        !searchTerm ||
        property.city.toLowerCase().includes(searchTerm) ||
        property.neighborhood.toLowerCase().includes(searchTerm);

      return matchesPurpose && matchesCategory && matchesLocation; //o imóvel só passa no resultado se
      //passar nos três critérios ao mesmo tempo
    },
  );

  console.log("Imóveis após filtragem:", filteredProperties);

  return filteredProperties; //adapta o retorno para o padrão de recebimento do card
}

console.log(
  filterProperties({
    finalidade: "venda",
    categoria: "residencial",
    localizacao: "Bairro exemplo",
  }),
);
