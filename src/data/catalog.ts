export type CatalogCategory = 'trai-cay' | 'do-uong' | 'dich-vu';
export type MainTab = 'all' | CatalogCategory;
export type RegionFilter = 'all' | 'Tây Nguyên' | 'Nam Bộ';

export interface CatalogItem {
  id: string;
  name: string;
  name_en: string;
  category: CatalogCategory;
  categoryLabel_vi: string;
  categoryLabel_en: string;
  region: string;
  region_en: string;
  regionTag_vi: string;
  regionTag_en: string;
  unit: string;
  unit_en: string;
  price: number;
  priceLabel?: string;
  priceLabel_en?: string;
  badge: string;
  badge_en: string;
  code: string;
  image: string;
  shortDesc: string;
  shortDesc_en: string;
  fullDesc_vi: string;
  fullDesc_en: string;
  origin_vi: string;
  origin_en: string;
  care_vi: string;
  care_en: string;
  isAlcohol?: boolean;
  isService?: boolean;
}

export interface FounderProfile {
  id: string;
  name: string;
  birth_vi: string;
  birth_en: string;
  role_vi: string;
  role_en: string;
  bio_vi: string;
  bio_en: string;
  quote_vi: string;
  quote_en: string;
  phone: string;
  phoneDisplay: string;
  image: string;
}

export const IMAGES = {
  bgHeroHighlands: '/src/assets/images/hero_highlands_bg_1796497890833.jpg',
  heroFarmBounty: '/src/assets/images/hero_farm_bounty_1796497892356.jpg',
  bgProductsOrchard: '/src/assets/images/orchard_delta_bg_1796497892468.jpg',
  bgStoryBasalt: '/src/assets/images/hero_highlands_bg_1796497890833.jpg',
  storyFarmPhoto: '/src/assets/images/agronomy_field_scene_1796497894602.jpg',
  bgReviewsNature: '/src/assets/images/orchard_delta_bg_1796497892468.jpg',
  bgContactFarm: '/src/assets/images/hero_highlands_bg_1796497890833.jpg',
  tuVanCanhTac: '/src/assets/images/agronomy_field_scene_1796497894602.jpg',
  caoIchMau: '/src/assets/images/prod_cao_ich_mau_1796497915387.jpg',
  founderTu: '/src/assets/images/founder_vu_nhat_tu_1796497917973.jpg',
  founderDuc: '/src/assets/images/founder_nguyen_minh_duc_1796497918936.jpg',
};

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cam-sanh-tay-nguyen',
    name: 'Cam Sành / Cam Vinh Tây Nguyên',
    name_en: 'Central Highlands King & Vinh Oranges',
    category: 'trai-cay',
    categoryLabel_vi: 'Trái cây & Nông sản',
    categoryLabel_en: 'Fruits & Produce',
    region: 'Tây Nguyên',
    region_en: 'Central Highlands',
    regionTag_vi: 'Vùng Tây Nguyên',
    regionTag_en: 'Central Highlands Region',
    unit: 'Túi 1 kg',
    unit_en: '1 kg Bag',
    price: 55000,
    badge: 'Tây Nguyên • VietGAP',
    badge_en: 'Central Highlands • VietGAP',
    code: 'VN-TN-042',
    image: '/src/assets/images/prod_cam_sanh_1796497894483.jpg',
    shortDesc:
      'Trồng trên đất đỏ bazan Đắk Lắk, múi mọng nước, vị ngọt thanh và giàu vitamin C.',
    shortDesc_en:
      'Grown on Dak Lak red basalt soil; juicy segments, refreshing sweetness, rich in vitamin C.',
    fullDesc_vi:
      'Trồng trên đất đỏ bazan Đắk Lắk theo quy trình hữu cơ vi sinh. Quả chín tự nhiên trên cây, vỏ xanh bóng, múi cam vàng mọng nước, vị ngọt thanh và hương thơm tinh dầu dịu nhẹ.',
    fullDesc_en:
      'Cultivated on Dak Lak red basalt soil using bio-organic methods. Naturally tree-ripened with glossy green peel, juicy golden segments, balanced sweetness, and delicate citrus aroma.',
    origin_vi:
      'Được canh tác tại nông hộ liên kết Đắk Lắk trên nền đất đỏ bazan giàu khoáng chất, tuân thủ VietGAP: sử dụng phân hữu cơ ủ hoai mục, tưới nhỏ giọt tiết kiệm nước và không dùng chất bảo quản sau thu hoạch.',
    origin_en:
      'Grown by partner family farms in Dak Lak on mineral-rich basalt soil under VietGAP standards using composted organic fertilizer, drip irrigation, and zero post-harvest preservatives.',
    care_vi:
      'Bảo quản nơi thoáng mát 5–7 ngày hoặc ngăn mát tủ lạnh ở 6–10°C đến 14 ngày. Rửa sạch vỏ trước khi cắt múi hoặc vắt nước để giữ trọn hương vị tươi mát.',
    care_en:
      'Store in a cool airy place for 5–7 days or refrigerate at 6–10°C for up to 14 days. Rinse peel thoroughly before slicing or juicing.',
    isAlcohol: false,
  },
  {
    id: 'ca-phe-rang-xay',
    name: 'Cà phê rang xay nguyên chất',
    name_en: 'Pure Roasted & Ground Highland Coffee',
    category: 'trai-cay',
    categoryLabel_vi: 'Trái cây & Nông sản',
    categoryLabel_en: 'Fruits & Produce',
    region: 'Tây Nguyên',
    region_en: 'Central Highlands',
    regionTag_vi: 'Vùng Tây Nguyên',
    regionTag_en: 'Central Highlands Region',
    unit: 'Túi 500g',
    unit_en: '500g Pouch',
    price: 185000,
    badge: 'Buôn Ma Thuột • Hữu cơ',
    badge_en: 'Buon Ma Thuot • Organic',
    code: 'VN-BMT-009',
    image: '/src/assets/images/prod_ca_phe_1796497895326.jpg',
    shortDesc:
      'Phối trộn Arabica Cầu Đất và Robusta chín đỏ hái tay, rang mộc giữ hậu vị ngọt đắng cân bằng.',
    shortDesc_en:
      'Hand-picked Cau Dat Arabica & ripe Robusta blend, clean roast with balanced bittersweet finish.',
    fullDesc_vi:
      'Phối trộn 70% Robusta chín đỏ Buôn Ma Thuột và 30% Arabica Cầu Đất, rang mộc mức vừa giúp giữ trọn hương chocolate, caramel và hậu vị ngọt.',
    fullDesc_en:
      'A 70% ripe Buon Ma Thuot Robusta and 30% Cau Dat Arabica blend, medium clean-roasted to preserve chocolate, caramel notes, and a naturally sweet finish.',
    origin_vi:
      'Hái chọn quả chín đạt tỷ lệ trên 95%, sơ chế honey tự nhiên và phơi giàn cao sạch sẽ tại Đắk Lắk.',
    origin_en:
      'Over 95% ripe red cherries hand-selected, honey-processed naturally, and dried on raised beds in Dak Lak.',
    care_vi:
      'Đậy kín van một chiều sau khi mở túi, bảo quản nơi khô ráo tránh ánh nắng trực tiếp. Ngon nhất khi pha phin truyền thống hoặc espresso.',
    care_en:
      'Reseal the one-way valve pouch after opening and keep in a dry, shaded spot. Ideal for traditional Vietnamese phin or espresso.',
    isAlcohol: false,
  },
  {
    id: 'sau-rieng-monthong',
    name: 'Sầu riêng Monthong / Ri6',
    name_en: 'Monthong & Ri6 Durian',
    category: 'trai-cay',
    categoryLabel_vi: 'Trái cây & Nông sản',
    categoryLabel_en: 'Fruits & Produce',
    region: 'Tây Nguyên',
    region_en: 'Central Highlands',
    regionTag_vi: 'Vùng Tây Nguyên',
    regionTag_en: 'Central Highlands Region',
    unit: 'Quả ~2.5 kg (giá/kg)',
    unit_en: 'Fruit ~2.5 kg (per kg)',
    price: 145000,
    badge: 'Đắk Nông • Chín cây',
    badge_en: 'Dak Nong • Tree-ripened',
    code: 'VN-DN-018',
    image: '/src/assets/images/prod_sau_rieng_1796497895699.jpg',
    shortDesc:
      'Cơm vàng hạt lép, vị béo ngậy thơm nồng đặc trưng, cắt già tự nhiên không nhúng thuốc.',
    shortDesc_en:
      'Creamy golden flesh, small seeds, rich aroma; naturally matured without ripening chemicals.',
    fullDesc_vi:
      'Sầu riêng Monthong và Ri6 cắt già tự nhiên tại vườn Đắk Nông. Cơm vàng óng, hạt lép, vị béo ngậy thơm nồng đặc trưng, cam kết không nhúng thuốc thúc chín.',
    fullDesc_en:
      'Monthong and Ri6 durian harvested at full natural maturity in Dak Nong. Thick golden flesh, flat seeds, rich custard texture, guaranteed free of ripening agents.',
    origin_vi:
      'Thu hoạch từ vườn sầu riêng 8 năm tuổi tại Đắk Mil, Đắk Nông với phân bón hữu cơ sinh học giúp cơm ráo mịn và ngọt hậu.',
    origin_en:
      'Harvested from 8-year-old orchards in Dak Mil, Dak Nong nourished with bio-organic fertilizers for dry, silky, sweet flesh.',
    care_vi:
      'Nếu quả chưa chín hẳn, để nơi thoáng mát 1–2 ngày đến khi dậy mùi thơm. Cơm tách múi bảo quản ngăn mát 3 ngày hoặc cấp đông.',
    care_en:
      'If not fully ripe, keep at room temperature 1–2 days until fragrant. Store peeled segments chilled for 3 days or freeze.',
    isAlcohol: false,
  },
  {
    id: 'chuoi-gia-nam-bo',
    name: 'Chuối già Nam Mỹ / Chuối cau',
    name_en: 'Mekong Cavendish & Lady Finger Bananas',
    category: 'trai-cay',
    categoryLabel_vi: 'Trái cây & Nông sản',
    categoryLabel_en: 'Fruits & Produce',
    region: 'Nam Bộ',
    region_en: 'Southern Delta',
    regionTag_vi: 'Vùng Nam Bộ',
    regionTag_en: 'Southern Delta Region',
    unit: 'Nải ~1.2 kg',
    unit_en: 'Hand ~1.2 kg',
    price: 38000,
    badge: 'Nam Bộ • GlobalGAP',
    badge_en: 'Mekong Delta • GlobalGAP',
    code: 'VN-NB-021',
    image: '/src/assets/images/prod_chuoi_gia_1796497896896.jpg',
    shortDesc:
      'Vỏ mỏng vàng ươm, thịt chuối dẻo ngọt tự nhiên từ vùng phù sa Tiền Giang – Long An.',
    shortDesc_en:
      'Thin golden peel with naturally sweet, chewy flesh from Tien Giang alluvial orchards.',
    fullDesc_vi:
      'Vỏ mỏng vàng ươm, thịt chuối dẻo ngọt tự nhiên từ vùng phù sa Tiền Giang – Long An. Giàu kali và chất xơ, thích hợp cho bữa sáng và trẻ nhỏ.',
    fullDesc_en:
      'Thin golden skin and naturally sweet, tender flesh grown along the alluvial banks of Tien Giang and Long An.',
    origin_vi:
      'Trồng theo tiêu chuẩn GlobalGAP tại vườn chuyên canh Tiền Giang, thu hoạch đúng độ già sinh học.',
    origin_en:
      'Cultivated under GlobalGAP certification in dedicated Tien Giang orchards and harvested at optimal maturity.',
    care_vi:
      'Treo nơi thoáng mát tránh dập, không bỏ tủ lạnh khi chuối còn xanh. Dùng trực tiếp hoặc làm sinh tố.',
    care_en:
      'Hang in a well-ventilated spot to avoid bruising; avoid refrigerating green bananas. Enjoy fresh or blended.',
    isAlcohol: false,
  },
  {
    id: 'mit-thai-sieu-som',
    name: 'Mít Thái siêu sớm / Mít tố nữ',
    name_en: 'Early-Harvest Thai & To Nu Jackfruit',
    category: 'trai-cay',
    categoryLabel_vi: 'Trái cây & Nông sản',
    categoryLabel_en: 'Fruits & Produce',
    region: 'Nam Bộ',
    region_en: 'Southern Delta',
    regionTag_vi: 'Vùng Nam Bộ',
    regionTag_en: 'Southern Delta Region',
    unit: 'Hộp tách múi 1 kg',
    unit_en: '1 kg Peeled Box',
    price: 45000,
    badge: 'Cái Bè • Tươi mỗi sáng',
    badge_en: 'Cai Be • Fresh Daily',
    code: 'VN-NB-034',
    image: '/src/assets/images/prod_mit_thai_1796497914136.jpg',
    shortDesc:
      'Múi dày giòn ngọt, màu vàng cam bắt mắt, được tách sẵn sạch sẽ tiện thưởng thức ngay.',
    shortDesc_en:
      'Thick, crisp, honey-sweet golden bulbs, freshly peeled and ready to serve.',
    fullDesc_vi:
      'Múi dày giòn ngọt, màu vàng cam bắt mắt, được tách sẵn sạch sẽ trong phòng lạnh tiện thưởng thức ngay.',
    fullDesc_en:
      'Thick, crisp, vibrant golden-orange jackfruit bulbs hygienically peeled and packed chilled each morning.',
    origin_vi:
      'Thu hoạch từ vườn mít Cái Bè, Tiền Giang; sơ chế đóng hộp bảo ôn trong phòng lạnh sạch.',
    origin_en:
      'Picked from Cai Be orchards in Tien Giang and packed in insulated food-safe containers inside a cold room.',
    care_vi:
      'Giữ lạnh ở 4–8°C và dùng ngon nhất trong 3 ngày để giữ độ giòn ngọt tự nhiên của múi mít.',
    care_en:
      'Keep refrigerated at 4–8°C and consume within 3 days for peak crispness and natural honey aroma.',
    isAlcohol: false,
  },
  {
    id: 'cao-ich-mau',
    name: 'Cao ích mẫu nguyên chất',
    name_en: 'Pure Motherwort Herbal Extract',
    category: 'do-uong',
    categoryLabel_vi: 'Đồ uống & Dược liệu',
    categoryLabel_en: 'Beverages & Herbs',
    region: 'Nam Bộ',
    region_en: 'Southern Delta',
    regionTag_vi: 'Vùng Nam Bộ',
    regionTag_en: 'Southern Delta Region',
    unit: 'Hũ thủy tinh 150g',
    unit_en: '150g Glass Jar',
    price: 160000,
    badge: 'Nam Bộ • Thảo dược sạch',
    badge_en: 'Mekong • Clean Herbs',
    code: 'VN-DL-012',
    image: IMAGES.caoIchMau,
    shortDesc:
      'Nấu cô đặc từ cây ích mẫu trồng sạch vùng Đồng Tháp, hỗ trợ điều hòa khí huyết và bồi bổ.',
    shortDesc_en:
      'Slow-simmered extract from clean Dong Thap motherwort herbs to support wellness and vitality.',
    fullDesc_vi:
      'Nấu cô đặc từ cây ích mẫu trồng sạch vùng Đồng Tháp, hỗ trợ điều hòa khí huyết và bồi bổ cơ thể.',
    fullDesc_en:
      'Concentrated extract crafted from organically grown Dong Thap motherwort to support circulation and natural balance.',
    origin_vi:
      'Thảo dược trồng hữu cơ tại Đồng Tháp, nấu cô đặc bằng nồi gốm gia truyền giữ trọn dược tính.',
    origin_en:
      'Organic herbs harvested in Dong Thap and slow-reduced in traditional ceramic pots to retain active compounds.',
    care_vi:
      'Pha 1 thìa cà phê với 150ml nước ấm mỗi ngày. Đậy nắp kín, bảo quản nơi khô ráo hoặc ngăn mát.',
    care_en:
      'Dissolve 1 teaspoon in 150ml warm water daily. Keep tightly sealed in a cool dry place or refrigerator.',
    isAlcohol: false,
  },
  {
    id: 'ruou-dinh-lang',
    name: 'Rượu đinh lăng điêu khắc lâu năm',
    name_en: 'Aged Sculpted Polyscias Herbal Wine',
    category: 'do-uong',
    categoryLabel_vi: 'Đồ uống & Dược liệu',
    categoryLabel_en: 'Beverages & Herbs',
    region: 'Tây Nguyên',
    region_en: 'Central Highlands',
    regionTag_vi: 'Vùng Tây Nguyên',
    regionTag_en: 'Central Highlands Region',
    unit: 'Bình thủy tinh 2 lít',
    unit_en: '2L Glass Decanter',
    price: 650000,
    badge: 'Dành cho người trên 18 tuổi',
    badge_en: 'Adults 18+ Only',
    code: 'VN-DL-077',
    image: '/src/assets/images/prod_ruou_dinh_lang_1796497915288.jpg',
    shortDesc:
      'Củ đinh lăng nếp 7 năm tuổi tạo dáng nghệ thuật, ngâm ủ cùng rượu nếp men lá truyền thống.',
    shortDesc_en:
      '7-year Polyscias fruticosa root artistically carved and aged in traditional leaf-fermented rice wine.',
    fullDesc_vi:
      'Củ đinh lăng nếp lá nhỏ 7 năm tuổi được nghệ nhân điêu khắc tinh xảo, ngâm ủ cùng rượu nếp men lá truyền thống trong thời gian dài.',
    fullDesc_en:
      '7-year small-leaf Polyscias fruticosa root hand-sculpted by artisans and aged in heritage leaf-fermented sticky rice wine.',
    origin_vi:
      'Nguyên liệu củ đinh lăng trồng sạch tại vùng đồi Tây Nguyên, rượu nền chưng cất thủ công và khử andehit đạt chuẩn an toàn.',
    origin_en:
      'Clean-grown highland Polyscias roots infused in artisan-distilled rice spirit filtered for safety.',
    care_vi:
      'Bảo quản nơi thoáng mát, tránh ánh nắng trực tiếp. Chỉ dành cho người trên 18 tuổi, thưởng thức điều độ 1–2 ly nhỏ trong bữa ăn.',
    care_en:
      'Store in a cool place away from direct sunlight. Strictly for adults 18+; enjoy responsibly.',
    isAlcohol: true,
  },
  {
    id: 'ruou-nep-cam',
    name: 'Rượu nếp cẩm truyền thống',
    name_en: 'Traditional Purple Sticky Rice Wine',
    category: 'do-uong',
    categoryLabel_vi: 'Đồ uống & Dược liệu',
    categoryLabel_en: 'Beverages & Herbs',
    region: 'Nam Bộ',
    region_en: 'Southern Delta',
    regionTag_vi: 'Vùng Nam Bộ',
    regionTag_en: 'Southern Delta Region',
    unit: 'Chai gốm 750ml',
    unit_en: '750ml Ceramic Bottle',
    price: 135000,
    badge: 'Dành cho người trên 18 tuổi',
    badge_en: 'Adults 18+ Only',
    code: 'VN-DL-088',
    image: '/src/assets/images/prod_ruou_nep_cam_1796497916091.jpg',
    shortDesc:
      'Lên men tự nhiên từ gạo nếp cẩm tím và men thuốc bắc cổ truyền, vị êm dịu thơm nồng.',
    shortDesc_en:
      'Naturally fermented from purple glutinous rice with heritage herbal starter; smooth and aromatic.',
    fullDesc_vi:
      'Lên men tự nhiên từ gạo nếp cẩm tím và men thuốc bắc cổ truyền, vị êm dịu thơm nồng, đóng chai gốm sang trọng.',
    fullDesc_en:
      'Naturally fermented purple glutinous rice with heritage botanical starter, offering a velvety aroma in a ceramic bottle.',
    origin_vi:
      'Ủ men truyền thống từ gạo nếp cẩm mùa vụ mới tại Đồng bằng sông Cửu Long.',
    origin_en:
      'Traditionally fermented from fresh-harvest Mekong Delta purple sticky rice.',
    care_vi:
      'Lắc nhẹ trước khi rót, ngon hơn khi ướp lạnh nhẹ. Chỉ dành cho người trên 18 tuổi, không lái xe sau khi uống.',
    care_en:
      'Swirl gently before pouring; best served lightly chilled. Adults 18+ only; do not drink and drive.',
    isAlcohol: true,
  },
  {
    id: 'tu-van-canh-tac',
    name: 'Tư vấn kỹ thuật canh tác nông nghiệp sạch',
    name_en: 'Clean & Sustainable Farming Advisory',
    category: 'dich-vu',
    categoryLabel_vi: 'Dịch vụ nông nghiệp',
    categoryLabel_en: 'Agronomy Services',
    region: 'Tây Nguyên & Nam Bộ',
    region_en: 'Highlands & Delta',
    regionTag_vi: 'Tây Nguyên & Nam Bộ',
    regionTag_en: 'Highlands & Delta',
    unit: 'Gói đồng hành theo vụ',
    unit_en: 'Seasonal Package',
    price: 0,
    priceLabel: 'Miễn phí khảo sát đầu vào',
    priceLabel_en: 'Free Initial Site Survey',
    badge: 'Kỹ sư nông nghiệp',
    badge_en: 'Agronomist Team',
    code: 'SV-AG-001',
    image: IMAGES.tuVanCanhTac,
    shortDesc:
      'Khảo sát đất, lên phác đồ dinh dưỡng hữu cơ, phòng trừ sâu bệnh sinh học cho vườn cây ăn trái và cà phê.',
    shortDesc_en:
      'Soil testing, organic nutrition planning, and biological pest management for orchards and coffee farms.',
    fullDesc_vi:
      'Khảo sát đất, lên phác đồ dinh dưỡng hữu cơ và phòng trừ sâu bệnh sinh học tận vườn.',
    fullDesc_en:
      'On-site soil assessment, organic fertilization schedules, and biological pest control programs.',
    origin_vi: 'Thực hiện bởi đội ngũ kỹ sư Nông Sản Tú Đức.',
    origin_en: 'Delivered by the Nông Sản Tú Đức agronomy team.',
    care_vi: 'Theo dõi định kỳ qua Zalo & khảo sát thực địa.',
    care_en: 'Ongoing follow-ups via Zalo and field visits.',
    isService: true,
  },
  {
    id: 'giong-cay-trong',
    name: 'Cung cấp & tư vấn chọn giống cây trồng năng suất cao',
    name_en: 'High-Yield Seedling Supply & Selection',
    category: 'dich-vu',
    categoryLabel_vi: 'Dịch vụ nông nghiệp',
    categoryLabel_en: 'Agronomy Services',
    region: 'Tây Nguyên & Nam Bộ',
    region_en: 'Highlands & Delta',
    regionTag_vi: 'Tây Nguyên & Nam Bộ',
    regionTag_en: 'Highlands & Delta',
    unit: 'Theo diện tích vườn',
    unit_en: 'By Farm Acreage',
    price: 0,
    priceLabel: 'Báo giá theo diện tích',
    priceLabel_en: 'Custom Acreage Quote',
    badge: 'Vườn ươm chuẩn giống',
    badge_en: 'Certified Nursery',
    code: 'SV-SD-002',
    image: '/src/assets/images/prod_giong_cay_1796497918116.jpg',
    shortDesc:
      'Cung cấp cây giống sầu riêng, cam sành, mít Thái, cà phê ghép khỏe mạnh, sạch bệnh và phù hợp thổ nhưỡng.',
    shortDesc_en:
      'Disease-free grafted durian, orange, jackfruit, and coffee seedlings tailored to your soil.',
    fullDesc_vi:
      'Cung cấp cây giống sầu riêng, cam sành, mít Thái, cà phê ghép sạch bệnh từ vườn ươm chuẩn.',
    fullDesc_en:
      'Certified disease-free grafted durian, orange, jackfruit, and coffee seedlings.',
    origin_vi: 'Vườn ươm liên kết tại Đắk Lắk và Bến Tre.',
    origin_en: 'Partner nurseries in Dak Lak and Ben Tre.',
    care_vi: 'Bảo hành tỷ lệ sống và hướng dẫn kỹ thuật xuống giống.',
    care_en: 'Includes survival guarantee and planting guide.',
    isService: true,
  },
];

export const PURCHASABLE_PRODUCTS = CATALOG_ITEMS.filter((item) => !item.isService);

export const CATALOG_BY_ID: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG_ITEMS.map((item) => [item.id, item])
);

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'vu-nhat-tu',
    name: 'Vũ Nhật Tú',
    birth_vi: 'Sinh năm 1990',
    birth_en: 'Born 1990',
    role_vi: 'Đồng sáng lập & Chuyên gia Kỹ thuật Canh tác',
    role_en: 'Co-Founder & Senior Agronomy Specialist',
    bio_vi:
      'Hơn 12 năm kinh nghiệm quản lý vùng nguyên liệu Tây Nguyên, chuyên sâu về cây ăn trái lâu năm (sầu riêng, cam sành) và quy trình chế biến cà phê sạch đạt chuẩn VietGAP & Hữu cơ.',
    bio_en:
      'Over 12 years managing Central Highlands raw-material zones, specializing in perennial fruit trees (durian, oranges) and VietGAP/Organic clean coffee processing.',
    quote_vi:
      '"Đất khỏe thì cây mới bền, trái mới ngọt thật và an toàn cho gia đình."',
    quote_en:
      '"Healthy soil builds resilient trees, sweeter fruit, and safer harvests for every family."',
    phone: '0908654190',
    phoneDisplay: '0908 654 190',
    image: IMAGES.founderTu,
  },
  {
    id: 'nguyen-minh-duc',
    name: 'Nguyễn Minh Đức',
    birth_vi: 'Sinh năm 1997',
    birth_en: 'Born 1997',
    role_vi: 'Đồng sáng lập & Chuyên gia Giống cây trồng & Dược liệu',
    role_en: 'Co-Founder & Seedlings & Herbal Specialist',
    bio_vi:
      'Chuyên nghiên cứu lai tạo giống cây năng suất cao, phát triển vùng trồng trái cây Nam Bộ cùng quy trình chiết xuất cao dược liệu và ngâm ủ rượu truyền thống chuẩn sạch.',
    bio_en:
      'Focused on high-yield cultivar selection, Mekong Delta fruit orchard development, clean herbal extract processing, and heritage rice-wine aging.',
    quote_vi:
      '"Chọn đúng giống khỏe ngay từ đầu là giúp nhà nông tiết kiệm nửa chặng đường."',
    quote_en:
      '"Choosing vigorous, clean seedlings from day one saves growers half the journey."',
    phone: '0908654197',
    phoneDisplay: '0908 654 197',
    image: IMAGES.founderDuc,
  },
];

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}
