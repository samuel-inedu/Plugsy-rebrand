// Stand-in photographs (Unsplash licence, free to use). Replace with Plugsy's own as they arrive.
export const PHOTO = {
  // creators
  seyi: "photo-1596529257881-85dfcdc8f880",
  amaka: "photo-1645736353780-e70a7d508088",
  tunde: "photo-1565148343401-5e4aa8f9c2cf",
  halima: "photo-1614174756993-80e8a9ca854b",
  kelechi: "photo-1531384698654-7f6e477ca221",
  bisola: "photo-1662850886700-4ec19bd30d11",
  // work and products
  editing: "photo-1744686909710-37b9531cbb60",
  editingDark: "photo-1490810194309-344b3661ba39",
  laptopBraids: "photo-1604933762021-54a5858c9832",
  laptopSofa: "photo-1573495612522-d994e72e5f56",
  laptopWindow: "photo-1573496358007-6fe62e3d9010",
  writing: "photo-1758876201901-68f8f413bf4c",
  swatches: "photo-1561070791-2526d30994b5",
  uiScreen: "photo-1558655146-d09347e92766",
  tablet: "photo-1572044162444-ad60f128bdea",
  adobe: "photo-1626785774625-ddcddc3445e9",
  goldenPortrait: "photo-1507152927179-bc4ebfef7103",
  greenPortrait: "photo-1529123202249-4f6224196c9b",
  camerawoman: "photo-1761370980985-c743df189375",
  clapper: "photo-1761370980993-3ec8c23709fc",
  photographer: "photo-1596923322832-ada855ab1a61",
  shooter: "photo-1567531708788-4c44105d00ff",
  bwCamera: "photo-1735032726027-3e6c26f2ece8",
  codeNight: "photo-1634476229089-6bd012e97189",
  studioDesk: "photo-1546663250-e28569a9706d",
  headphones: "photo-1647712452980-64c0d5bf5dbc",
  group: "photo-1655720357872-ce227e4164ba",
  typingHands: "photo-1705579608433-25fba5aa1fdf",
  // sign-in screen, one per hour
  authDesk: "photo-1765648763848-665267cf9929",
  authLaptop: "photo-1612299273045-362a39972259",
  authFilming: "photo-1695866648623-2b5ff0430414",
  authPhone: "photo-1758611972971-1c8b9c6d7822",
  authCelebrate: "photo-1680879275304-bbe20f7e28fb",
  // places
  phoneSmile: "photo-1662988836971-aefba0a7907a",
  lekkiBridge: "photo-1719314073622-9399d167725b",
  lagosAerial: "photo-1618828665011-0abd973f7bb8",
  lagosStreets: "photo-1785094165691-643aa8db87ca",
} as const;

export type PhotoKey = keyof typeof PHOTO;

export const photoSrc = (key: PhotoKey) => `https://images.unsplash.com/${PHOTO[key]}`;
