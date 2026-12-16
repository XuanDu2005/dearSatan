import type {
  HowItWorksStep,
  InspirationPrompt,
  LetterTemplate,
  MusicTrackId,
  SealColor,
  StampEmblem,
} from '../types/letter';

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Viết Lá Thư',
    description:
      'Một kỷ niệm, một lời cảm ơn, hay điều bạn ấp ủ bấy lâu. Hãy bắt đầu bằng vài dòng chân thành.',
  },
  {
    stepNumber: '02',
    title: 'Thêm Chút Phép Màu',
    description:
      'Chọn mẫu giấy thư mùa lễ hội, con dấu sáp và những bức ảnh Polaroid mang dấu ấn của riêng bạn.',
  },
  {
    stepNumber: '03',
    title: 'Gửi Trao Yêu Thương',
    description:
      'Gửi một đường link riêng tư. Người nhận có thể mở thư ngay mà không cần tạo tài khoản.',
  },
];

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: 'evergreen-post',
    name: 'Evergreen Post',
    subtitle: 'Xanh thông cổ điển & nhũ vàng',
    description:
      'Giấy thư xanh thông sâu lắng viền nhũ vàng cổ điển, mang hơi thở bưu thiếp Giáng sinh xưa.',
    badge: 'Cổ Điển Ấm Áp',
    palette: {
      primary: '#102D25',
      secondary: '#D8B978',
      accent: '#702D3C',
      paper: '#F1E5D1',
      ink: '#102D25',
    },
    cardKicker: 'BƯU THIẾP GIÁNG SINH',
    cardHeadline: 'Chút phép màu Giáng sinh',
    sampleSalutation: 'Thương gửi Minh Anh,',
    sampleExcerpt:
      'Mong ánh đèn ấm áp bên cây thông năm nay sẽ mang thật nhiều bình yên và tiếng cười về bên ngôi nhà nhỏ của bạn.',
    sampleSignOff: 'Thương mến',
    postmark: 'BẮC CỰC · 25 THÁNG 12',
  },
  {
    id: 'a-very-merry-letter',
    name: 'A Very Merry Letter',
    subtitle: 'Sắc đỏ rượu vang & sọc vintage',
    description:
      'Gam đỏ burgundy nồng nàn hòa quyện cùng giấy kem dịu mắt và những nét trang trí lễ hội lãng mạn.',
    badge: 'Ngọt Ngào & Lãng Mạn',
    palette: {
      primary: '#702D3C',
      secondary: '#D8B978',
      accent: '#102D25',
      paper: '#F5E8E0',
      ink: '#5A202E',
    },
    cardKicker: 'LỜI CHÚC MÙA ĐÔNG',
    cardHeadline: 'Giáng sinh an lành',
    sampleSalutation: 'Gửi người bạn thương,',
    sampleExcerpt:
      'Chúc chúng ta có những buổi tối bên tách trà ấm, thật nhiều tiếng cười và những ký ức còn mãi sau khi mùa đông đi qua.',
    sampleSignOff: 'Ấm áp từ mình',
    postmark: 'THƯ GIÁNG SINH · SỐ 24',
  },
  {
    id: 'first-snow',
    name: 'First Snow',
    subtitle: 'Xanh tuyết đầu mùa & trắng ngà',
    description:
      'Lấy cảm hứng từ bầu trời đêm tuyết đầu mùa tĩnh lặng với sắc xanh dịu và ánh sao vàng lấp lánh.',
    badge: 'Nhẹ Nhàng & Mơ Mộng',
    palette: {
      primary: '#34505A',
      secondary: '#D8B978',
      accent: '#F6EBDD',
      paper: '#F8F9F8',
      ink: '#283F47',
    },
    cardKicker: 'PHIÊN BẢN MÙA ĐÔNG',
    cardHeadline: 'Gửi chút ấm áp ngày đông',
    sampleSalutation: 'Gửi một người đặc biệt,',
    sampleExcerpt:
      'Như những bông tuyết đầu mùa khẽ rơi, mong lá thư nhỏ này sẽ mang đến cho bạn sự bình yên và niềm vui dịu dàng.',
    sampleSignOff: 'Dưới bầu trời sao mùa đông',
    postmark: 'ĐÊM TUYẾT · 25 THÁNG 12',
  },
];

export const SEAL_OPTIONS: Array<{
  id: SealColor;
  label: string;
  hex: string;
  ringHex: string;
}> = [
  { id: 'burgundy', label: 'Sáp Đỏ Rượu', hex: '#702D3C', ringHex: '#531E2A' },
  { id: 'gold', label: 'Sáp Vàng Cổ Điển', hex: '#C7A35A', ringHex: '#9C7B38' },
  { id: 'forest', label: 'Sáp Xanh Thông', hex: '#122E26', ringHex: '#0A1C17' },
];

export const STAMP_OPTIONS: Array<{ id: StampEmblem; label: string }> = [
  { id: 'tree', label: 'Cây Thông Noel' },
  { id: 'snowflake', label: 'Bông Tuyết' },
  { id: 'star', label: 'Ngôi Sao Bắc Đẩu' },
];

export const MUSIC_TRACKS: Array<{
  id: MusicTrackId;
  title: string;
  description: string;
}> = [
  {
    id: 'silent-night',
    title: 'Hộp Nhạc Đêm Thánh',
    description: 'Những nốt nhạc celesta dịu dàng như đêm Giáng sinh tĩnh lặng.',
  },
  {
    id: 'winter-chimes',
    title: 'Chuông Gió Mùa Đông',
    description: 'Hòa âm ấm áp, nhẹ nhàng như tiếng chuông bên lò sưởi.',
  },
  {
    id: 'none',
    title: 'Đọc Thư Tĩnh Lặng (Không Nhạc)',
    description: 'Mở thư trong không gian yên tĩnh—tiện đọc ở bất cứ đâu.',
  },
];

export const INSPIRATION_PROMPTS: InspirationPrompt[] = [
  {
    id: 'partner',
    audience: 'Gửi Người Yêu',
    salutation: 'Người thương của anh/em,',
    message:
      'Một năm nữa lại sắp khép lại, cảm ơn vì đã luôn ở bên, sẻ chia từng buổi tối bình yên, từng niềm vui nhỏ bé và khiến cả mùa đông này trở nên ấm áp hơn bao giờ hết.',
    signOff: 'Thương thật nhiều',
  },
  {
    id: 'friend',
    audience: 'Gửi Bạn Thân',
    salutation: 'Gửi đứa bạn thân nhất,',
    message:
      'Dù cuộc sống có bận rộn đến đâu, có cậu bên cạnh vẫn luôn là món quà tuyệt vời nhất trong năm nay. Chúc cậu một mùa Giáng sinh thật bình yên, thật nhiều tiếng cười và những điều tốt đẹp nhất.',
    signOff: 'Mãi là bạn tốt nhé',
  },
  {
    id: 'family',
    audience: 'Gửi Gia Đình',
    salutation: 'Gia đình thân yêu,',
    message:
      'Cảm ơn gia đình vì luôn là bến đỗ bình yên nhất sau mọi bộn bề. Dù đi đâu, hơi ấm của nhà vẫn luôn theo con. Gửi cả nhà một cái ôm Giáng sinh thật chặt!',
    signOff: 'Yêu cả nhà thật nhiều',
  },
  {
    id: 'colleague',
    audience: 'Gửi Đồng Nghiệp / Thầy Cô',
    salutation: 'Thân gửi anh/chị,',
    message:
      'Cảm ơn vì sự đồng hành, tận tâm và những lời động viên quý giá suốt một năm qua. Chúc anh/chị một mùa Giáng sinh an lành, ấm áp bên gia đình và những người thân yêu.',
    signOff: 'Trân trọng',
  },
];
