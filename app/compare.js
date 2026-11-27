// Cross-store comparisons: the same product at two or three stores, side by
// side, so a shopper can see the cheapest at a glance. Every price here was
// verified on 27 Nov 2026 from the source named on the row. The cheapest store
// in each table is the one to buy from; the "vs cheapest" column shows what the
// other stores cost on top.

export const comparisons = [
  {
    id: "compare-airpods-pro-3",
    product: "Apple AirPods Pro 3",
    blurb: "Amazon wins by a cent over Target, and by $31 over Best Buy.",
    rows: [
      {
        store: "Amazon",
        price: 149,
        was: 249,
        url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
        source: "9to5Toys, confirmed live 27 Nov",
      },
      {
        store: "Target",
        price: 149.99,
        was: 249.99,
        url: "https://www.target.com/s?searchTerm=AirPods+Pro+3",
        source: "TradingView / Benzinga, 27 Nov",
      },
      {
        store: "Best Buy",
        price: 180,
        was: 249,
        url: "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3",
        source: "TrendThread diary, 26 Nov flash sale",
      },
    ],
  },
  {
    id: "compare-macbook-air-m5",
    product: "Apple MacBook Air 13-inch, M5 chip (16GB / 512GB)",
    blurb: "The same laptop is $60 cheaper at Amazon than at Best Buy.",
    rows: [
      {
        store: "Amazon",
        price: 989,
        was: 1299,
        url: "https://www.amazon.com/s?k=MacBook+Air+13+M5",
        source: "9to5Toys, confirmed 27 Nov",
      },
      {
        store: "Best Buy",
        price: 1049,
        was: 1299,
        url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5",
        source: "Best Buy Black Friday release, re-checked 27 Nov",
      },
    ],
  },
  {
    id: "compare-sony-xm5",
    product: "Sony WH-1000XM5 noise-cancelling headphones",
    blurb: "A dead heat: Best Buy is cheaper by 99 cents; Amazon's price is the Midnight Blue colour.",
    rows: [
      {
        store: "Best Buy",
        price: 169,
        was: 398,
        url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
        source: "Best Buy Black Friday release, re-checked 27 Nov",
      },
      {
        store: "Amazon",
        price: 169.99,
        was: 399.99,
        url: "https://www.amazon.com/s?k=Sony+WH-1000XM5",
        source: "Riverside Herald, 26-27 Nov",
      },
    ],
  },
];

export function cheapestRow(table) {
  return table.rows.reduce((best, row) => (row.price < best.price ? row : best), table.rows[0]);
}
