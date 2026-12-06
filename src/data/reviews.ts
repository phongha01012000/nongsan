export interface ReviewItem {
  name: string;
  initials: string;
  product_vi: string;
  product_en: string;
  text_vi: string;
  text_en: string;
}

export const REVIEWS_DATA: ReviewItem[] = [
  {
    name: 'Hà Trung Phong',
    initials: 'HP',
    product_vi: 'Cà phê rang xay nguyên chất',
    product_en: 'Pure Roasted & Ground Coffee',
    text_vi:
      'Cà phê Buôn Ma Thuột của Nông Sản Tú Đức rang mộc rất thơm, hậu vị ngọt tự nhiên không bị khét. Quán mình nhập sỉ đều mỗi tuần và khách khen rất nhiều.',
    text_en:
      'The Buon Ma Thuot coffee is cleanly roasted with a naturally sweet aftertaste. My cafe orders wholesale weekly and customers love it.',
  },
  {
    name: 'Nguyễn Trần Sôn Làng',
    initials: 'SL',
    product_vi: 'Sầu riêng Monthong / Ri6',
    product_en: 'Monthong & Ri6 Durian',
    text_vi:
      'Sầu riêng cắt già chín cây thật sự khác biệt, cơm vàng dày béo ngậy và không hề sượng. Đóng thùng cẩn thận gửi ra tận nơi vẫn còn thơm lừng.',
    text_en:
      'Truly tree-ripened durian with thick, creamy golden flesh and zero hard spots. Carefully packed and arrived fragrant.',
  },
  {
    name: 'Nguyễn Đăng Khoa',
    initials: 'ĐK',
    product_vi: 'Cam Sành / Cam Vinh Tây Nguyên',
    product_en: 'Central Highlands Oranges',
    text_vi:
      'Cam hái mới nên cuống còn xanh tươi, vắt nước ngọt thanh chứ không chua gắt. Gia đình tôi đặt định kỳ 5kg mỗi cuối tuần cho các bé uống.',
    text_en:
      'Super fresh oranges with green stems still intact; naturally sweet juice without harsh acidity. My family orders 5kg every weekend.',
  },
  {
    name: 'Lý Văn Quyền',
    initials: 'VQ',
    product_vi: 'Tư vấn kỹ thuật canh tác sạch',
    product_en: 'Clean Farming Advisory',
    text_vi:
      'Anh Vũ Nhật Tú xuống tận vườn ở Đắk Lắk đo pH đất và hướng dẫn chuyển sang phân vi sinh. Sau một vụ cây khỏe hẳn, chi phí thuốc giảm rõ rệt.',
    text_en:
      'Mr. Vu Nhat Tu visited our Dak Lak orchard to test soil pH and guide our organic transition. Trees are visibly healthier with lower input costs.',
  },
  {
    name: 'Nguyễn Lương Nhật Quý',
    initials: 'NQ',
    product_vi: 'Rượu đinh lăng điêu khắc lâu năm',
    product_en: 'Aged Sculpted Polyscias Wine',
    text_vi:
      'Bình rượu đinh lăng tạo dáng rất đẹp và sang trọng, mình mua biếu bố dịp lễ ai cũng ưng ý. Vị rượu êm, thơm dịu mùi thảo mộc tự nhiên.',
    text_en:
      'Beautifully sculpted herbal decanter—made an impressive family gift. Smooth palate with a gentle, authentic herbal aroma.',
  },
  {
    name: 'Phạm Thị Minh Châu',
    initials: 'MC',
    product_vi: 'Chuối già Nam Mỹ & Mít Thái',
    product_en: 'Mekong Bananas & Jackfruit',
    text_vi:
      'Mít tách múi sạch sẽ, giòn ngọt, chuối chín vàng tự nhiên không bị thâm. Dịch vụ giao hàng nhanh và nhân viên tư vấn rất nhiệt tình.',
    text_en:
      'Crisp, clean pre-peeled jackfruit and naturally ripened bananas. Fast delivery and attentive customer support.',
  },
];
