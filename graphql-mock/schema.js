// Schema compatível com Adobe Commerce / Magento Open Source GraphQL
const typeDefs = `
  type Price {
    regularAmount: PriceAmount
  }

  type PriceAmount {
    value: Float
    currency: String
  }

  type Image {
    url: String
  }

  type Product {
    name: String
    sku: String
    price: Price
    small_image: Image
  }

  type Products {
    items: [Product]
    total_count: Int
  }

  type Query {
    products(search: String, pageSize: Int): Products
    product(sku: String!): Product
  }
`;

const produtos = [
  {
    name: "Camiseta Básica Algodão",
    sku: "TSHIRT-001",
    price: { regularAmount: { value: 49.9, currency: "BRL" } },
    small_image: { url: "/media/catalog/product/t/0/tshirt-001.jpg" },
  },
  {
    name: "Calça Jeans Slim",
    sku: "JEANS-002",
    price: { regularAmount: { value: 129.9, currency: "BRL" } },
    small_image: { url: "/media/catalog/product/j/0/jeans-002.jpg" },
  },
  {
    name: "Tênis Esportivo",
    sku: "SNEAKER-003",
    price: { regularAmount: { value: 249.9, currency: "BRL" } },
    small_image: { url: "/media/catalog/product/s/0/sneaker-003.jpg" },
  },
  {
    name: "Moletom Capuz",
    sku: "HOODIE-004",
    price: { regularAmount: { value: 89.9, currency: "BRL" } },
    small_image: { url: "/media/catalog/product/h/0/hoodie-004.jpg" },
  },
  {
    name: "Boné Esportivo",
    sku: "CAP-005",
    price: { regularAmount: { value: 39.9, currency: "BRL" } },
    small_image: { url: "/media/catalog/product/c/0/cap-005.jpg" },
  },
];

const resolvers = {
  Query: {
    products: (_, { search = "", pageSize = 10 }) => {
      const filtrados = produtos.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase())
      );
      return {
        items: filtrados.slice(0, pageSize),
        total_count: filtrados.length,
      };
    },
    product: (_, { sku }) => {
      return produtos.find((p) => p.sku === sku) || null;
    },
  },
};

module.exports = { typeDefs, resolvers };
