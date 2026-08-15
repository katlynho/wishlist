import type {
  WishlistItem,
  WishlistRegistry
} from "../../src/domain/types";

export const TEST_URL = "https://www.freepeople.com/shop/in-this-groove-mini-slip/?color=237&countryCode=US&epik=dj0yJnU9MklaOWJlTHlyZDBXdmZLSzJFQTVEVmptbDEyMlRoMWsmcD0xJm49Y0s2RFJzaWRxdmttVEZhSmlpZEZhZyZ0PUFBQUFBR3AyaEJz&inventoryCountry=US&p_adgroup=2680088914411&p_adid=4260609633074&p_campaign=USCORE_26_PERFORMANCEPLUS_SHOPPING_LOW_FEED&p_campaignid=626757599107&p_keyword=&p_keywordid=0&p_prodgroupid=4672924418248&p_product=96464631&pp=0&utm_campaign=USCORE_26_PERFORMANCEPLUS_SHOPPING_LOW_FEED&utm_content=US_PROSPECTING-PERFORMANCEPLUS&utm_medium=paid_social&utm_source=Pinterest&utm_term=4260609633074&type=REGULAR&size=M&quantity=1";
export const TEST_IMAGE = "../../images/samples/dress.jpeg"; //use for testing only

export const testItem: WishlistItem = {
  id: "000-01",
  title: "In This Groove Mini Slip",
  image: TEST_IMAGE,
  retailer: "Free People",
  price: "$98.00",
  url: TEST_URL,
  size: "M",
  color: "Mint Tea",
  quantity: 1,
  category: "Clothing",
  needType: "Want",
  priority: "High",
  notes: "The soft green color, please. This would be lovely for summer dinners.",
  status: "available",
};

export const testRegistry: WishlistRegistry = {
  id: "fashion",
  name: "Fashion",
  description: "Pieces I’d love to wear and keep for years.",
  visibility: "private",
  image: TEST_IMAGE,
  items: [testItem],
};