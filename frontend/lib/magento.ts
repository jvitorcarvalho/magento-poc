import { GraphQLClient, gql } from "graphql-request";

const MAGENTO_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_MAGENTO_GRAPHQL_URL ||
  "http://localhost:8081/graphql";

export const client = new GraphQLClient(MAGENTO_GRAPHQL_URL);

export const PRODUCTS_QUERY = gql`
  {
    products(search: "", pageSize: 10) {
      items {
        name
        sku
        price {
          regularAmount {
            value
            currency
          }
        }
        small_image {
          url
        }
      }
      total_count
    }
  }
`;

export async function getProducts(pageSize = 10) {
  try {
    const data = await client.request<{ products: { items: any[]; total_count: number } }>(
      PRODUCTS_QUERY
    );
    return data.products;
  } catch (err) {
    console.error("Erro ao buscar produtos do Magento:", err);
    return { items: [], total_count: 0 };
  }
}
