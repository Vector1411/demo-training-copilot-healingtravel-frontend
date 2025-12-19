import { Tour, Registration } from '../App';

export const tours: Tour[] = [
  {
    id: '1',
    name: 'Thiền Định Núi Rừng Tây Bắc',
    location: 'Sapa, Lào Cai',
    description: 'Hành trình 5 ngày thiền định giữa núi rừng Tây Bắc, kết nối với thiên nhiên và tìm về bình yên nội tâm.',
    duration: '5 ngày 4 đêm',
    price: 8500000,
    startDate: '2024-01-15',
    endDate: '2024-01-19',
    image: 'https://images.unsplash.com/photo-1673505413451-196fe5fb12c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxha2UlMjByZWZsZWN0aW9ufGVufDF8fHx8MTc2NTczMjk1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'OPEN',
    content: {
      introduction: 'Chương trình thiền định núi rừng được thiết kế dành cho những ai đang tìm kiếm sự bình yên và muốn kết nối sâu sắc với thiên nhiên. Bạn sẽ được hướng dẫn bởi các thiền sư có kinh nghiệm, thực hành yoga buổi sáng, thiền hành trong rừng, và tham gia các buổi chia sẻ tâm tư.',
      schedule: 'Ngày 1: Đón tại Hà Nội - Di chuyển đến Sapa - Nhận phòng và nghỉ ngơi\nNgày 2-4: Yoga buổi sáng (6:00) - Thiền định (9:00) - Thiền hành rừng (14:00) - Chia sẻ nhóm (19:00)\nNgày 5: Thiền buổi sáng cuối - Trở về Hà Nội',
      activities: '- Yoga và thiền định hướng dẫn\n- Thiền hành trong rừng\n- Tắm rừng (Forest bathing)\n- Chia sẻ và kết nối nhóm\n- Âm thanh trị liệu\n- Viết nhật ký tâm tư',
      suitableFor: 'Người có stress cao, cần nghỉ ngơi và tái tạo năng lượng. Phù hợp cho mọi lứa tuổi từ 18-60. Không yêu cầu kinh nghiệm thiền định trước đó.',
      notes: 'Mang theo quần áo thoải mái, giày đi bộ đường rừng, áo ấm. Không sử dụng điện thoại trong thời gian thiền định. Chi phí đã bao gồm ăn chay 3 bữa/ngày.'
    }
  },
  {
    id: '2',
    name: 'Yoga & Biển Phú Quốc',
    location: 'Phú Quốc, Kiên Giang',
    description: 'Kết hợp yoga trên bãi biển với các liệu pháp chữa lành, mang đến trải nghiệm thư giãn tuyệt đối.',
    duration: '4 ngày 3 đêm',
    price: 12000000,
    startDate: '2024-02-10',
    endDate: '2024-02-13',
    image: 'https://images.unsplash.com/photo-1610112836912-12d9b160c333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHBlYWNlZnVsJTIwc3Vuc2V0fGVufDF8fHx8MTc2NTgxMTM5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'OPEN',
    content: {
      introduction: 'Chương trình yoga biển kết hợp với các liệu pháp spa, massage và chăm sóc sức khỏe toàn diện. Tận hưởng không khí trong lành của biển đảo, thức dậy với ánh bình minh và yoga trên bãi cát trắng.',
      schedule: 'Ngày 1: Bay đến Phú Quốc - Check-in resort - Welcome session\nNgày 2-3: Yoga sunrise (6:00) - Bơi biển tự do - Spa therapy (14:00) - Yoga sunset (17:00)\nNgày 4: Yoga buổi sáng - Trở về',
      activities: '- Yoga trên bãi biển 2 buổi/ngày\n- Massage trị liệu\n- Tắm bùn khoáng\n- Thiền walking trên biển\n- Khóa học nấu ăn healthy\n- Detox juice workshop',
      suitableFor: 'Những người yêu biển, muốn kết hợp nghỉ dưỡng và rèn luyện sức khỏe. Phù hợp cho cả gia đình, couples và nhóm bạn.',
      notes: 'Resort 4 sao view biển. Bao gồm vé máy bay khứ hồi, ăn 3 bữa, 2 buổi spa. Mang theo đồ bơi, kem chống nắng và thảm yoga cá nhân nếu có.'
    }
  },
  {
    id: '3',
    name: 'Trekking Chữa Lành Tà Năng - Phan Dũng',
    location: 'Lâm Đồng - Ninh Thuận',
    description: 'Chinh phục cung đường trekking đẹp nhất Việt Nam, thử thách bản thân và tìm thấy sức mạnh nội tâm.',
    duration: '3 ngày 2 đêm',
    price: 4500000,
    startDate: '2024-03-05',
    endDate: '2024-03-07',
    image: 'https://images.unsplash.com/photo-1563141415-2ae640ce9c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBwYXRoJTIwaGlraW5nfGVufDF8fHx8MTc2NTgxMTQwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'OPEN',
    content: {
      introduction: 'Hành trình trekking không chỉ là thử thách thể chất mà còn là hành trình khám phá bản thân. Bạn sẽ vượt qua giới hạn của chính mình, học cách kiên trì và đồng hành cùng đội nhóm.',
      schedule: 'Ngày 1: Đà Lạt - Tà Năng - Trekking 12km - Cắm trại\nNgày 2: Trekking 18km - Phan Dũng - Cắm trại\nNgày 3: Hoàn thành cung đường - Về Đà Lạt',
      activities: '- Trekking có hướng dẫn viên\n- Cắm trại dưới trời sao\n- Lửa trại và chia sẻ câu chuyện\n- Team building activities\n- Thiền buổi sáng trên núi\n- Chụp ảnh phong cảnh',
      suitableFor: 'Người từ 18-45 tuổi, có sức khỏe tốt, thích thử thách và phiêu lưu. Cần có kinh nghiệm trekking cơ bản.',
      notes: 'Yêu cầu sức khỏe tốt, không có bệnh tim mạch. Mang theo giày trekking, ba lô, áo mưa, túi ngủ (hoặc thuê). Có hướng dẫn viên và đội ngũ y tế đi cùng.'
    }
  },
  {
    id: '4',
    name: 'Retreat Thiền Viện Miền Trung',
    location: 'Huế, Thừa Thiên Huế',
    description: 'Trải nghiệm cuộc sống thiền viện, học cách sống chánh niệm và tìm về sự thanh tịnh.',
    duration: '7 ngày 6 đêm',
    price: 6000000,
    startDate: '2024-04-01',
    endDate: '2024-04-07',
    image: 'https://images.unsplash.com/photo-1694614513690-25cfb8e764f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbmF0dXJlJTIwZm9yZXN0fGVufDF8fHx8MTc2NTgxMTM5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'CLOSED',
    content: {
      introduction: 'Chương trình retreat 7 ngày tại thiền viện, theo lối sống tối giản và chánh niệm. Bạn sẽ học cách thiền hành, thiền tọa, ăn chánh niệm và làm việc chánh niệm.',
      schedule: 'Mỗi ngày: Thức dậy 5:00 - Thiền tọa - Ăn sáng chánh niệm - Pháp thoại - Thiền hành - Ăn trưa - Nghỉ ngơi - Thiền tọa - Ăn tối - Thiền walking - Nghỉ ngơi 21:00',
      activities: '- Thiền tọa và thiền hành\n- Pháp thoại với thầy\n- Ăn chánh niệm\n- Làm việc chánh niệm (dọn dẹp, làm vườn)\n- Noble silence (3 ngày không nói)\n- Viết thư cho chính mình',
      suitableFor: 'Người muốn sống chậm lại, học cách chánh niệm. Phù hợp cho mọi lứa tuổi. Có thể tham gia với kinh nghiệm thiền bất kỳ.',
      notes: 'Đã đủ chỗ, vui lòng đăng ký tour khác. Tour kế tiếp mở vào tháng 6/2024. Không sử dụng điện thoại trong suốt 7 ngày. Ăn chay 100%.'
    }
  }
];

export const registrations: Registration[] = [
  {
    id: 'r1',
    tourId: '1',
    tourName: 'Thiền Định Núi Rừng Tây Bắc',
    fullName: 'Nguyễn Văn An',
    phone: '0901234567',
    participants: 2,
    notes: 'Vợ chồng tôi muốn tham gia cùng nhau',
    date: '2024-12-10',
    status: 'contacted'
  },
  {
    id: 'r2',
    tourId: '2',
    tourName: 'Yoga & Biển Phú Quốc',
    fullName: 'Trần Thị Bình',
    phone: '0912345678',
    participants: 1,
    notes: '',
    date: '2024-12-12',
    status: 'pending'
  },
  {
    id: 'r3',
    tourId: '1',
    tourName: 'Thiền Định Núi Rừng Tây Bắc',
    fullName: 'Lê Hoàng Minh',
    phone: '0923456789',
    participants: 1,
    notes: 'Tôi chưa có kinh nghiệm thiền, có được không?',
    date: '2024-12-13',
    status: 'pending'
  },
  {
    id: 'r4',
    tourId: '3',
    tourName: 'Trekking Chữa Lành Tà Năng - Phan Dũng',
    fullName: 'Phạm Thu Hà',
    phone: '0934567890',
    participants: 4,
    notes: 'Nhóm bạn 4 người, có hỗ trợ thuê thiết bị không?',
    date: '2024-12-14',
    status: 'contacted'
  },
  {
    id: 'r5',
    tourId: '2',
    tourName: 'Yoga & Biển Phú Quốc',
    fullName: 'Võ Thành Đạt',
    phone: '0945678901',
    participants: 2,
    notes: 'Tôi và bạn gái muốn có phòng riêng',
    date: '2024-12-15',
    status: 'pending'
  }
];
