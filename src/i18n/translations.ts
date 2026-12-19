import { translatePlaceNameViToEn, tryTranslatePlaceNameViToEn } from './placeNameEn';

export { translatePlaceNameViToEn };

export type AppLanguage = 'vi' | 'en';

/**
 * Từ điển dịch chính xác các nhãn UI Du khách (Tiếng Việt → English).
 * Chỉ chứa chuỗi giao diện cố định — dữ liệu từ DB/API (tên địa điểm, nhận xét, hướng dẫn Goong)
 * không nằm trong bảng này nên luôn được giữ nguyên.
 */
const EXACT_VI_TO_EN: Record<string, string> = {
  // Tabs & Điều hướng
  'Trang chủ': 'Home',
  'Khám phá': 'Explore',
  'Chuyến đi': 'Trips',
  'Yêu thích': 'Favorites',
  'Tài khoản': 'Account',
  'Hồ sơ': 'Profile',
  'Quay lại': 'Back',
  Đóng: 'Close',
  Hủy: 'Cancel',
  'Xác nhận': 'Confirm',
  Lưu: 'Save',
  'Lưu thay đổi': 'Save changes',
  'Thử lại': 'Retry',
  'Xem tất cả': 'See all',
  'Đang tải…': 'Loading…',
  'Đang tải...': 'Loading...',
  'Đang tải thêm…': 'Loading more…',
  'Đang mở…': 'Opening…',

  // Đăng nhập / Đăng ký / Chào mừng
  'Đăng nhập': 'Sign in',
  'Đăng ký': 'Sign up',
  'Đăng xuất': 'Sign out',
  'Quên mật khẩu?': 'Forgot password?',
  'Quên mật khẩu': 'Forgot password',
  'Tiếp tục với Google': 'Continue with Google',
  'Khám phá không cần đăng nhập': 'Explore as guest',
  'Chưa có tài khoản?': "Don't have an account?",
  'Đã có tài khoản?': 'Already have an account?',
  'Mật khẩu': 'Password',
  'Nhập mật khẩu': 'Enter password',
  'Xác nhận mật khẩu': 'Confirm password',
  'Họ và tên': 'Full name',
  'Số điện thoại': 'Phone number',
  'Gửi mã OTP': 'Send OTP code',
  'Xác thực OTP': 'Verify OTP',
  'Đổi mật khẩu': 'Change password',
  'Đổi mật khẩu đăng nhập': 'Update login password',

  // Trang chủ
  'Việt Nam theo cách': 'Vietnam, your own',
  'của riêng bạn': 'way',
  'Tìm địa điểm, nhận gợi ý cá nhân hóa và để SmartTravel sắp xếp lịch trình theo sở thích, ngân sách của bạn.':
    'Discover places, get personalized AI suggestions, and let SmartTravel organize your itinerary by your interests and budget.',
  'Lập kế hoạch': 'Plan a trip',
  'Được tài trợ': 'Sponsored',
  'Đối tác đã xác minh': 'Verified partner',
  'Mới trên SmartTravel': 'New on SmartTravel',
  'Khám phá ngay': 'Explore now',
  'CHUYẾN ĐI SẮP TỚI': 'UPCOMING TRIP',
  'Chuyến đi sắp tới': 'Upcoming trip',
  'ĐANG DIỄN RA': 'IN PROGRESS',
  'Xem chuyến đi': 'View trip',
  'Hoàn thiện sở thích du lịch': 'Complete travel preferences',
  'Càng hiểu bạn, gợi ý càng sát: chế độ ăn, người đi cùng, nhu cầu đặc biệt…':
    'The more we know you, the better our suggestions: diet, companions, special needs…',
  'Thiết lập sở thích': 'Set preferences',
  'Vừa cập nhật': 'Just updated',
  'VỪA CẬP NHẬT': 'JUST UPDATED',
  'Mới có trên SmartTravel': 'New on SmartTravel',
  'Cách hoạt động': 'How it works',
  '3 bước để có lịch trình hoàn chỉnh': '3 steps to a complete itinerary',
  'Cho chúng tôi biết bạn thích gì': 'Tell us what you like',
  'Chọn điểm đến, ngân sách, người đi cùng và kiểu trải nghiệm bạn mong muốn.':
    'Choose destination, budget, companions, and your preferred travel style.',
  'AI gợi ý kèm % phù hợp': 'AI picks with match %',
  'Mỗi địa điểm có độ phù hợp và lý do được gợi ý, bạn tự do thêm hay bỏ.':
    'Each place includes a match score and reason — freely add or remove.',
  'Lịch trình tự chia theo ngày': 'Auto day-by-day schedule',
  'Hệ thống sắp xếp thứ tự, giờ giấc và cảnh báo nếu một ngày quá dày.':
    'Automatically arranges order, timing, and warns if a day is too packed.',
  'địa điểm': 'places',
  'tỉnh thành': 'provinces',
  'gợi ý': 'suggestions',
  'Tìm địa điểm, ví dụ: Chùa Hương, Hồ Tây…': 'Search places, e.g. West Lake…',
  'Tìm địa điểm, ví dụ: Chùa Hương, Hồ Tây...': 'Search places, e.g. West Lake...',
  // 34 tỉnh/thành Việt Nam
  'Hà Nội': 'Ha Noi',
  Huế: 'Hue',
  'Hải Phòng': 'Hai Phong',
  'Đà Nẵng': 'Da Nang',
  'TP. Hồ Chí Minh': 'Ho Chi Minh City',
  'Cần Thơ': 'Can Tho',
  'Lai Châu': 'Lai Chau',
  'Điện Biên': 'Dien Bien',
  'Sơn La': 'Son La',
  'Lạng Sơn': 'Lang Son',
  'Quảng Ninh': 'Quang Ninh',
  'Thanh Hóa': 'Thanh Hoa',
  'Nghệ An': 'Nghe An',
  'Hà Tĩnh': 'Ha Tinh',
  'Cao Bằng': 'Cao Bang',
  'Tuyên Quang': 'Tuyen Quang',
  'Lào Cai': 'Lao Cai',
  'Thái Nguyên': 'Thai Nguyen',
  'Phú Thọ': 'Phu Tho',
  'Bắc Ninh': 'Bac Ninh',
  'Hưng Yên': 'Hung Yen',
  'Ninh Bình': 'Ninh Binh',
  'Quảng Trị': 'Quang Tri',
  'Quảng Ngãi': 'Quang Ngai',
  'Gia Lai': 'Gia Lai',
  'Khánh Hòa': 'Khanh Hoa',
  'Lâm Đồng': 'Lam Dong',
  'Đắk Lắk': 'Dak Lak',
  'Đồng Nai': 'Dong Nai',
  'Tây Ninh': 'Tay Ninh',
  'Vĩnh Long': 'Vinh Long',
  'Đồng Tháp': 'Dong Thap',
  'Cà Mau': 'Ca Mau',
  'An Giang': 'An Giang',

  // Danh mục tham chiếu cố định từ DB (nhóm loại hình, loại hình con, sở thích, phương tiện, nhu cầu)
  'Lưu trú': 'Stays',
  'Ẩm thực': 'Food & Drink',
  'Vui chơi & Tham quan': 'Attractions',
  'Mua sắm & Đặc sản': 'Shopping & Specialties',
  'Khách sạn': 'Hotel',
  'Nhà hàng': 'Restaurant',
  'Quán cà phê': 'Cafe',
  'Quán ăn địa phương': 'Local Eatery',
  'Di tích & Di sản': 'Heritage & History',
  'Khu vui chơi': 'Amusement Park',
  'Công viên': 'Park',
  'Danh lam thắng cảnh': 'Scenic Spot',
  'Điểm check-in': 'Check-in Spot',
  'Chợ đêm': 'Night Market',
  'Cửa hàng đặc sản': 'Specialty Store',
  'Cửa hàng lưu niệm': 'Souvenir Shop',
  'Làng nghề': 'Craft Village',
  'Thiên nhiên & Ngoài trời': 'Nature & Outdoors',
  'Văn hóa & Lịch sử': 'Culture & History',
  'Chụp ảnh': 'Photography',
  'Mua sắm': 'Shopping',
  'Cuộc sống về đêm': 'Nightlife',
  Biển: 'Beach',
  'Máy bay': 'Flight',
  'Tàu hỏa': 'Train',
  'Xe khách': 'Bus',
  'Đi bộ': 'Walking',
  'Ăn chay': 'Vegetarian',
  'Phù hợp trẻ em': 'Kid-friendly',
  'Phù hợp người lớn tuổi': 'Senior-friendly',
  'Thân thiện với thú cưng': 'Pet-friendly',
  'Người khuyết tật': 'Accessible',
  'Nhóm đông người': 'Large group',
  'Hạn chế vận động mạnh': 'Low physical effort',
  'Ưu tiên không gian yên tĩnh': 'Quiet space preferred',
  'Tìm địa điểm theo tên, ví dụ: Chùa Hương, Hồ Tây...':
    'Search places by name, e.g. Huong Pagoda, West Lake...',
  'Tìm địa điểm du lịch, món ăn, khách sạn…': 'Search places, food, hotels…',

  // Khám phá & Bộ lọc
  'Khám phá Việt Nam': 'Explore Vietnam',
  'Bạn muốn đi đâu?': 'Where do you want to go?',
  'Nhập tỉnh/thành, ví dụ: Đà Nẵng': 'Enter province/city, e.g. Da Nang',
  'Điều gì khiến bạn hứng thú?': 'What interests you?',
  'Tất cả địa điểm': 'All places',
  'Bộ lọc': 'Filters',
  'Tinh chỉnh trải nghiệm': 'Refine experience',
  'Đặt lại': 'Reset',
  'Xem kết quả': 'Show results',
  'Khám phá tất cả': 'Explore all',
  'Chưa tìm thấy điểm đến phù hợp': 'No matching places found',
  'Thử bỏ bớt bộ lọc hoặc chọn tỉnh/thành khác.':
    'Try clearing filters or choosing another province.',
  'Địa chỉ đang cập nhật': 'Address updating',
  'Chưa có địa chỉ': 'No address yet',
  Mới: 'New',
  'Điểm đến': 'Destination',
  'Việt Nam': 'Vietnam',

  // Chi tiết địa điểm
  'Chi tiết điểm đến': 'Place details',
  'Chi tiết địa điểm': 'Place details',
  'Đang mở cửa': 'Open now',
  'Đã đóng cửa': 'Closed',
  'Mở cả ngày': 'Open all day',
  'Đóng cửa hôm nay': 'Closed today',
  'Cả ngày': 'All day',
  'Chưa có giá': 'No price info',
  'Miễn phí': 'Free',
  'Chưa cập nhật': 'Not updated',
  'Giờ mở cửa': 'Opening hours',
  'Giá tham khảo': 'Reference price',
  'Điện thoại': 'Phone',
  'Trang web': 'Website',
  'Giới thiệu': 'About',
  'Vị trí & Đường đi': 'Location & Directions',
  'Mở Bản Đồ': 'Open Map',
  'Chỉ đường': 'Directions',
  'Đánh giá địa điểm': 'Place reviews',
  'Viết đánh giá': 'Write a review',
  'Gửi đánh giá': 'Submit review',
  'Báo cáo đánh giá': 'Report review',
  'Không tìm thấy địa điểm': 'Place not found',
  'Địa điểm có thể đã bị ẩn hoặc xoá.': 'This place may have been hidden or removed.',
  'Thứ 2': 'Monday',
  'Thứ 3': 'Tuesday',
  'Thứ 4': 'Wednesday',
  'Thứ 5': 'Thursday',
  'Thứ 6': 'Friday',
  'Thứ 7': 'Saturday',
  'Chủ nhật': 'Sunday',
  'Vé vào cổng': 'Entrance ticket',
  'Giá phòng / đêm': 'Room / night',
  'Giá món / bữa ăn': 'Avg. meal',
  'Giá đồ uống': 'Avg. drink',
  Khác: 'Other',

  // Yêu thích
  'Địa điểm yêu thích': 'Favorite places',
  'Chưa có địa điểm yêu thích': 'No favorite places yet',
  'Bấm vào trái tim trên địa điểm bạn thích để lưu lại xem sau.':
    'Tap the heart icon on places you like to save them for later.',
  'Không có địa điểm nào trong nhóm này': 'No places in this category',
  'Khám phá địa điểm': 'Explore places',
  'Tất cả': 'All',
  'Lưu gần đây': 'Recently saved',
  'Đánh giá cao': 'Top rated',

  // Chuyến đi & Lập kế hoạch
  'Chuyến đi của tôi': 'My trips',
  'Các kế hoạch đã lưu trong tài khoản Smart Travel': 'Saved plans in your SmartTravel account',
  'Mở chuyến đi': 'Open trip',
  'Đang kiểm tra...': 'Checking...',
  'Tạo chuyến đi mới': 'Create new trip',
  'Chưa có kế hoạch nào': 'No trips yet',
  'Chưa có chuyến đi nào kết thúc': 'No finished trips yet',
  'Đang lên kế hoạch': 'Planning',
  'Đã hoàn thành': 'Completed',
  'Đang diễn ra': 'In progress',
  'Sắp tới': 'Upcoming',
  'Kết thúc': 'Finished',
  'Thời gian': 'Duration',
  'Số người': 'Group size',
  'Còn lại': 'Remaining',
  'Kế hoạch của tôi': 'My plan',
  'Lập kế hoạch chuyến đi': 'Plan a trip',
  'Tạo lịch trình': 'Generate itinerary',
  'Sửa kế hoạch': 'Edit plan',
  'Địa điểm gợi ý': 'Suggested places',
  'Địa điểm đã chọn': 'Selected places',
  'Lịch trình chi tiết': 'Itinerary details',
  'Tổng quan lịch trình': 'Itinerary overview',
  'Chưa có chi phí ước tính': 'No estimated cost',

  // Bản đồ & Dẫn đường
  'Ô tô': 'Car',
  'Xe máy': 'Motorbike',
  'Bắt đầu đi': 'Start',
  'Bắt đầu dẫn đường': 'Start navigation',
  Thoát: 'Exit',
  'Các bước': 'Steps',
  'Tuyến đường Goong': 'Goong route',
  'Tính lại': 'Recalculate',
  'Tuyến nhanh nhất': 'Fastest route',
  'Đổi cây xăng': 'Change station',
  'Về tuyến chính': 'Back to main route',
  'Tiếp tục bám theo': 'Recenter',
  'Toàn tuyến': 'Overview',
  'Rẽ qua': 'Detour',
  'Đổi sang': 'Switch',
  'Đang chọn': 'Selected',
  'Cây xăng gần bạn (≤ 5 km)': 'Nearby gas stations (≤ 5 km)',
  'Đang tìm cây xăng gần vị trí của bạn...': 'Searching for nearby gas stations...',
  'Bỏ qua': 'Skip',
  'Đã đến · Tiếp tục': 'Arrived · Next',
  'Hoàn thành ngày': 'Complete day',
  'ĐIỂM TIẾP THEO': 'NEXT STOP',
  'Điểm tiếp theo': 'Next stop',
  'Sau đó:': 'Then:',
  'Bản đồ': 'Map',
  'Vệ tinh': 'Satellite',

  // Thông báo
  'Thông báo': 'Notifications',
  'Đọc tất cả': 'Mark all read',
  'Chưa đọc': 'Unread',
  'Chưa có thông báo nào': 'No notifications yet',
  'Không có thông báo chưa đọc': 'No unread notifications',
  'Thời tiết': 'Weather',
  'Đánh giá': 'Reviews',
  'Niêm yết': 'Listings',
  'Quảng cáo': 'Ads',

  // Hồ sơ & Cài đặt
  'Du khách': 'Traveller',
  'Đối tác': 'Partner',
  'Quản trị viên': 'Admin',
  'HÀNH TRÌNH & YÊU THÍCH': 'TRIPS & FAVORITES',
  'CÀI ĐẶT & TIỆN ÍCH': 'SETTINGS & UTILITIES',
  'Chỉnh sửa hồ sơ': 'Edit profile',
  'Cập nhật thông tin cá nhân & ảnh': 'Update personal info & photo',
  'Quản lý kế hoạch & lịch trình': 'Manage plans & itineraries',
  'Bộ sưu tập điểm đến & quán ăn': 'Saved places & restaurants',
  'Sở thích du lịch': 'Travel preferences',
  'Trải nghiệm, phong cách, yêu cầu đặc biệt': 'Experiences, style, special needs',
  'Cập nhật đánh giá, chuyến đi & hệ thống': 'Reviews, trips & system updates',
  'Bảo mật tài khoản': 'Account security',
  'Cài đặt ứng dụng': 'App settings',
  'Thông báo, định vị, hỗ trợ': 'Notifications, permissions, support',
  'Đăng xuất khỏi thiết bị này': 'Sign out from this device',
  'Điểm đã lưu': 'Saved places',
  'NGÔN NGỮ': 'LANGUAGE',
  'Ngôn ngữ': 'Language',
  'Chọn ngôn ngữ hiển thị cho ứng dụng': 'Choose display language for the app',
  'THÔNG BÁO & QUYỀN ỨNG DỤNG': 'NOTIFICATIONS & PERMISSIONS',
  'Bật thông báo': 'Enable notifications',
  'Hiện thông báo nổi & trên thanh trạng thái': 'Show banners & status-bar alerts',
  'Thông báo đẩy': 'Push notifications',
  'Cập nhật quan trọng về tài khoản': 'Important account & trip updates',
  'Nhắc lịch trình': 'Trip reminders',
  'Nhắc trước ngày khởi hành & đánh giá chuyến': 'Remind before departure & trip review',
  'Cảnh báo thời tiết': 'Weather alerts',
  'Khi thời tiết ảnh hưởng lịch trình': 'When bad weather affects your itinerary',
  'Quyền ứng dụng (GPS & Thông báo)': 'App permissions (GPS & Notifications)',
  'Mở cài đặt hệ thống để cấp lại quyền vị trí, thông báo':
    'Open system settings to manage location & notification permissions',
  'HỖ TRỢ & THÔNG TIN': 'SUPPORT & INFO',
  'Tổng đài hỗ trợ': 'Support hotline',
  'Email hỗ trợ': 'Support email',
  'Phiên bản': 'Version',
  'Tài khoản của bạn': 'Your account',
  'Đăng nhập để quản lý hồ sơ, chuyến đi và sở thích du lịch.':
    'Sign in to manage your profile, trips, and travel preferences.',
  'Đăng nhập để lưu và xem lại các địa điểm bạn thích.':
    'Sign in to save and revisit your favorite places.',
  // Chuỗi mới: Gợi ý yêu thích, bộ lọc Chuyến đi, Thêm địa điểm vào ngày & GPS
  'Đã lấy GPS': 'GPS acquired',
  'Lấy GPS': 'Get GPS',
  'Thêm địa điểm': 'Add place',
  'Tiếp tục lập kế hoạch': 'Continue planning',
  'Xem lại hành trình': 'Review itinerary',
  'Đã lên kế hoạch': 'Planned',
  'Bản nháp': 'Draft',
  'Đang mở...': 'Opening...',
  'Đang thêm...': 'Adding...',
  'Chưa có chuyến đi nào': 'No trips yet',
  'Không có chuyến đi đang diễn ra': 'No ongoing trips',
  'Chưa có chuyến đi đã lên kế hoạch': 'No planned trips yet',
  'Không có bản nháp nào': 'No drafts yet',
  'Giờ bắt đầu': 'Start time',
  'Giờ kết thúc': 'End time',
  'Không tìm thấy địa điểm khác. Thử nhập từ khóa khác.':
    'No other places found. Try another keyword.',
  // Hộp thoại xác nhận bắt đầu sớm & lỗi tuần tự ngày
  'Bắt đầu chuyến đi sớm?': 'Start trip early?',
  'Bắt đầu ngay hôm nay': 'Start today',
  'Bắt đầu ngay': 'Start now',
  'Về tổng quan lịch trình': 'Back to itinerary overview',
  'Chúc mừng bạn đã hoàn thành toàn bộ lịch trình! Quay về tổng quan để xem lại và đánh giá chuyến đi.':
    'Congratulations on completing your itinerary! Return to the overview to review and rate your trip.',
  // Xem trước chặng trong ngày trên bản đồ live
  'Lộ trình trong ngày · Bấm để xem vị trí': 'Day route · Tap to preview on map',
  'Địa điểm này chưa có tọa độ trên bản đồ.': 'This place does not have map coordinates yet.',
  // Bản đồ trong Plan & Bản đồ ngoài Khám phá + Nhãn thời tiết
  'Cây xăng gần': 'Nearby gas',
  'Đang tìm...': 'Searching...',
  'Dừng đi': 'Stop',
  'Đang đọc': 'Voice on',
  'Tắt tiếng': 'Muted',
  'Tuyến đường Goong Maps': 'Goong Maps route',
  'Bạn đã đến nơi': 'You have arrived',
  'Bạn đã chệch tuyến': 'Off route',
  'Bạn đã tới cây xăng': 'Arrived at gas station',
  'Đang tính lại đường...': 'Recalculating route...',
  'Đang tính lại tuyến đường...': 'Recalculating route...',
  'Đã kiểm tra lại — Bạn đang ở tuyến đường tối ưu nhất.':
    'Route checked — You are already on the fastest route.',
  'Đã cập nhật tuyến đường mới theo vị trí hiện tại.':
    'Route updated for your current location.',
  'Đã cập nhật lại tuyến tới cây xăng theo vị trí hiện tại.':
    'Gas station route updated for your current location.',
  'Đang tính...': 'Calculating...',
  'Chưa có tuyến': 'No route',
  'Xong hết điểm': 'All stops done',
  'Goong cung cấp tuyến và thời gian dự kiến. Bạn tự xác nhận đã đến địa điểm; không tự động đánh dấu chỉ dựa vào GPS.':
    'Goong provides routes and estimated travel times. Confirm arrival manually; stops are not auto-completed from GPS.',
  'Trời quang': 'Clear sky',
  'Nhiều mây': 'Cloudy',
  'Sương mù': 'Foggy',
  'Mưa phùn': 'Drizzle',
  Mưa: 'Rain',
  'Mưa đóng băng': 'Freezing rain',
  Tuyết: 'Snow',
  'Mưa rào': 'Rain showers',
  'Mưa tuyết rào': 'Snow showers',
  'Giông bão': 'Thunderstorm',
  'Không rõ': 'Unknown',
  'Hôm nay': 'Today',
  'Tiếng Việt': 'Tiếng Việt',

  // Live Map (vehicle picker, route switcher, auto GPS retry, modals)
  'Chưa có vị trí GPS để tìm cây xăng gần bạn.': 'No GPS location to search nearby gas stations.',
  'Không tìm thấy cây xăng nào trong bán kính 5 km.': 'No gas stations found within 5 km.',
  'Chưa có vị trí GPS để chỉ đường tới cây xăng.': 'No GPS location to navigate to gas station.',
  'Bỏ qua địa điểm này?': 'Skip this stop?',
  'Giữ địa điểm': 'Keep stop',
  'Các địa điểm của ngày đã được hoàn thành hoặc bỏ qua. Tiến độ sẽ được lưu vĩnh viễn.':
    'All stops for today are completed or skipped. Progress will be saved permanently.',
  'Để sau': 'Later',
  'Xem bản đồ': 'View map',
  'Đóng bản đồ?': 'Close map?',
  'Tiến độ đã được lưu. Bạn có thể trở lại và tiếp tục hành trình sau.':
    'Progress has been saved. You can come back and continue your trip later.',
  'Ở lại': 'Stay',
  'Về lịch trình': 'Back to itinerary',
  'Không tải được lịch trình.': 'Could not load itinerary.',
  'Đang tính đường...': 'Calculating route...',
  'Đang tính đường đi…': 'Calculating route...',
  'Đã dùng vị trí bạn chọn trên bản đồ để chỉ đường.':
    'Using your selected map location for directions.',
  'Đóng bản đồ': 'Close map',
  'Vị trí của tôi': 'My location',
  'Tắt giọng đọc': 'Mute voice guidance',
  'Bật giọng đọc': 'Enable voice guidance',
  'Chọn tuyến đường khác': 'Choose another route',
  'Bản đồ mặc định': 'Default map',
  'Ảnh vệ tinh': 'Satellite view',
  'Về vị trí của tôi': 'Recenter to my location',
  'Xem toàn tuyến': 'Fit full route',
  'Ngày này không có địa điểm tham quan.': 'No stops scheduled for this day.',
  'Đã xử lý tất cả địa điểm của ngày.': 'All stops for today have been handled.',
  'Vị trí GPS có vẻ không đúng': 'GPS location looks inaccurate',
  'Về chi tiết lịch trình': 'Back to itinerary details',
  'Ẩn chi tiết chuyến đi': 'Hide trip details',
  'Xem chi tiết & bước rẽ': 'View details & turn steps',
  'Chạm lên bản đồ để chọn vị trí của bạn': 'Tap on the map to pick your location',
  'Sai số GPS lớn, vị trí chỉ mang tính tham khảo.':
    'Low GPS accuracy, location is approximate.',
  'Chưa bật định vị': 'Location not enabled',
  'Đang lấy vị trí chính xác...': 'Getting accurate location...',
  'GPS báo vị trí ngoài Việt Nam nên có vẻ không đúng (giả lập vị trí hoặc VPN?).':
    'GPS reported a location outside Vietnam (mock location or VPN?).',
  'Bỏ qua vị trí GPS nhảy bất thường, đang chờ xác nhận...':
    'Ignored abnormal GPS jump, waiting for confirmation...',
  'Bạn chưa cấp quyền vị trí. Hãy bật định vị cho ứng dụng trong Cài đặt.':
    'Location permission denied. Please enable location for the app in Settings.',
  'Thiết bị chưa xác định được vị trí GPS. Đang thử lại...':
    'Device could not determine GPS location. Retrying...',
  'Đang dùng vị trí bạn chọn trên bản đồ': 'Using your picked location on the map',

  // Tổng quan & Chi tiết lịch trình, Sửa hoạt động, Địa điểm đã chọn (ItineraryOverviewScreen, ItineraryDayScreen, EditActivitySheet, AddActivitySheet, SelectedPlacesScreen)
  'Chưa ước tính': 'Not estimated',
  'Chưa có ước tính': 'Not estimated',
  'Vượt ngân sách dự kiến': 'Over estimated budget',
  'Còn lại so với ngân sách': 'Remaining budget',
  'Đổi giờ': 'Change time',
  'Thay địa điểm': 'Replace place',
  'Hoán đổi': 'Swap',
  'Lịch trình của bạn': 'Your itinerary',
  'Chưa tìm thấy lịch trình đã tạo': 'No generated itinerary found',
  'Không thể tải lịch trình': 'Could not load itinerary',
  'Kế hoạch này chưa có lịch trình đang dùng. Hãy kiểm tra địa điểm đã chọn và tạo lịch trình.':
    'This plan has no active itinerary yet. Check selected places and generate an itinerary.',
  'Thử tải lại': 'Retry',
  'Xem địa điểm đã chọn': 'View selected places',
  'Đóng cảnh báo': 'Dismiss warning',
  'Thời lượng': 'Duration',
  'Hoạt động': 'Activities',
  'Chi phí dự kiến': 'Estimated cost',
  'Ngân sách': 'Budget',
  'Tùy chỉnh từng điểm dừng theo cách của bạn.': 'Customize each stop your way.',
  'Theo dõi các điểm dừng trong hành trình.': 'Track the stops along your journey.',
  'Bạn có thể đổi giờ, thay địa điểm hoặc hoán đổi các hoạt động trước khi khởi hành.':
    'You can change times, replace places, or swap activities before departure.',
  'Chỉnh sửa chỉ khả dụng trước khi chuyến đi bắt đầu.':
    'Editing is only available before the trip starts.',
  'Bạn': 'You',
  'Đánh giá chuyến đi': 'Rate this trip',
  'Ngân sách chuyến đi': 'Trip budget',
  'Tổng chi phí dự kiến': 'Total estimated cost',
  'Ngân sách kế hoạch': 'Planned budget',
  'Chi phí chỉ là ước tính; có thể chưa bao gồm lưu trú, ăn uống, đi lại và các dịch vụ chưa có giá.':
    'Costs are estimates only; lodging, dining, transport, and unpriced services may not be included.',
  'Ngày': 'Day',
  'Chi phí': 'Cost',
  'Chưa có hoạt động': 'No activities',
  'Ngày này chưa được sắp xếp địa điểm.': 'No places scheduled for this day yet.',
  'Lịch trình đã được tạo, nhưng có vài điểm cần lưu ý':
    'Itinerary created, with a few notes to review',
  'HÀNH TRÌNH CỦA BẠN': 'YOUR ITINERARY',
  'Lịch trình từng ngày': 'Daily schedule',
  'Đã chọn': 'Selected',
  'Đã lưu thay đổi lịch trình.': 'Itinerary changes saved.',
  'Lịch trình chưa có ngày hoặc hoạt động nào.': 'This itinerary has no days or activities yet.',
  'Đánh giá của bạn': 'Your review',
  'Chưa cập nhật địa chỉ': 'Address not updated',
  'Đã tham quan': 'Visited',
  'Đã bỏ qua': 'Skipped',
  'Không tìm thấy lịch trình đang hoạt động của kế hoạch này.':
    'No active itinerary found for this plan.',
  'Chia sẻ lịch trình ngày': 'Share day itinerary',
  'Ngày này không thuộc lịch trình đang hoạt động.':
    'This day does not belong to the active itinerary.',
  'Xem tất cả các ngày': 'View all days',
  'Đang bắt đầu ngày...': 'Starting day...',
  'Tiếp tục chỉ đường': 'Continue navigation',
  'Ngày trước': 'Previous day',
  'Ngày tiếp theo': 'Next day',
  'Về tổng quan': 'Back to overview',
  'Ngày tham quan đã hoàn thành': 'Day completed',
  'Các hoạt động trong ngày': "Today's activities",
  'Ngày này chưa có hoạt động được sắp xếp.': 'No activities scheduled for this day yet.',
  'Giờ tham quan, thời gian di chuyển và chi phí do Backend ước tính. Lịch trình được sắp bằng thuật toán, không phải AI.':
    'Visit times, travel durations, and costs are estimated and arranged by our scheduling algorithm.',
  'Chưa có giá tham khảo': 'No reference price yet',
  'Bỏ địa điểm đã chọn': 'Remove selected place',
  'Bỏ địa điểm': 'Remove place',
  'Vui lòng chọn ít nhất một địa điểm để tạo lịch trình.':
    'Please select at least one place to generate an itinerary.',
  'Lịch trình được tự động sắp xếp từ các địa điểm Traveller đã chọn.':
    'Itinerary automatically arranged from your selected places.',
  'Không tải được kế hoạch.': 'Could not load plan.',
  'Đang tạo lịch trình...': 'Generating itinerary...',
  'Tự động tạo lịch trình': 'Auto-generate itinerary',
  'Chưa có địa điểm nào': 'No places selected yet',
  'Hãy chọn ít nhất một địa điểm trước khi tạo lịch trình.':
    'Please select at least one place before generating an itinerary.',
  'Chọn địa điểm': 'Select places',
  'Cộng các giá tham khảo đã có': 'Sum of available reference prices',
  'Chỉ những địa điểm đã chọn mới được đưa vào lịch trình. Backend sẽ xếp theo ngày, giờ mở cửa, khoảng cách ước lượng và nhịp độ; không dùng AI để xếp lịch.':
    'Only selected places are included, scheduled by day, opening hours, estimated distance, and pace.',
  'Không xác định được mã tỉnh/thành của chuyến đi.': 'Could not determine trip province code.',
  'Hãy chọn hoạt động cần hoán đổi.': 'Please choose an activity to swap.',
  'Hãy chọn địa điểm thay thế.': 'Please choose a replacement place.',
  'Giờ kết thúc phải sau giờ bắt đầu (định dạng HH:mm).':
    'End time must be after start time (HH:mm format).',
  'Chỉnh sửa hoạt động': 'Edit activity',
  'Đang lưu...': 'Saving...',
  'Bắt đầu': 'Start',
  'Không có địa điểm phù hợp chưa nằm trong lịch trình.':
    'No available places outside the itinerary.',
  'Không có hoạt động nào khác để hoán đổi.': 'No other activities to swap.',
  'Thay đổi được kiểm tra trước khi lưu. Chi phí và thời gian di chuyển sẽ được cập nhật theo dữ liệu hiện có.':
    'Changes are validated before saving. Costs and travel times will update with available data.',
  'Vui lòng chọn một địa điểm để thêm vào ngày.': 'Please select a place to add to the day.',
  'Giờ phải theo định dạng HH:mm (vd. 09:30).': 'Time must be in HH:mm format (e.g., 09:30).',
  'Giờ kết thúc phải sau giờ bắt đầu.': 'End time must be after start time.',

  // Lập & Sửa kế hoạch, Gợi ý & Tạo chuyến đi (PlanTripScreen, EditPlanScreen, PlanForm, GeneratingTripScreen, SuggestedPlacesScreen, SuggestionDetailScreen)
  'Hãy chọn điểm đến.': 'Please select a destination.',
  'Ngày bắt đầu không thể ở trong quá khứ.': 'Start date cannot be in the past.',
  'Ngân sách phải lớn hơn 0 và không vượt quá 1 tỷ đồng.':
    'Budget must be greater than 0 and not exceed 1 billion VND.',
  'Không tải được danh mục trải nghiệm.': 'Could not load experience categories.',
  'Gợi ý địa điểm với AI': 'AI place recommendations',
  'Điểm đến mơ ước': 'Dream destination',
  'Chọn tỉnh/thành du lịch': 'Choose destination province/city',
  'Không tải được danh sách tỉnh/thành': 'Could not load provinces/cities',
  'Chọn tỉnh/thành': 'Select province/city',
  'Thời gian chuyến đi': 'Trip duration',
  'Chọn ngày bắt đầu và số ngày': 'Pick start date and number of days',
  'số ngày': 'days',
  'ngày': 'days',
  'Bạn đồng hành': 'Travel companions',
  'Số lượng và kiểu nhóm du lịch': 'Group size and travel style',
  'số người': 'people',
  'Ngân sách dự kiến': 'Estimated budget',
  'Tổng ngân sách cho cả chuyến đi': 'Total budget for the entire trip',
  'Cá nhân hóa chuyến đi của bạn': 'Personalize your trip',
  'Dựa trên sở thích bạn đã thiết lập — dùng cho mọi chuyến đi mới.':
    'Based on your saved preferences — applied to every new trip.',
  'Đang tải sở thích…': 'Loading preferences...',
  'Bạn chưa thiết lập sở thích. Thiết lập để AI gợi ý đúng gu hơn.':
    "You haven't set preferences yet. Set them up for better AI recommendations.",
  'Nhịp độ chuyến đi': 'Trip pace',
  'Tần suất và mật độ hoạt động': 'Activity frequency and density',
  'Ngày bắt đầu': 'Start date',
  'Tạo lịch trình du lịch cá nhân hóa': 'Create personalized travel itinerary',
  'Chọn điểm đến, ngân sách và sở thích để bắt đầu hành trình.':
    'Choose destination, budget, and preferences to start planning.',
  'Số ngày': 'Days',
  'Chỉnh sửa sở thích': 'Edit preferences',
  'Hãy nhập tên kế hoạch.': 'Please enter a plan name.',
  'Tên kế hoạch tối đa 255 ký tự.': 'Plan name can be at most 255 characters.',
  'Hãy chọn ngày đi và ngày về.': 'Please select start and end dates.',
  'Ngày về phải bằng hoặc sau ngày đi.': 'End date must be on or after start date.',
  'Ngân sách phải là số không âm.': 'Budget must be a non-negative number.',
  'Hãy chọn tối đa 50 loại hình trải nghiệm.': 'Please select at most 50 experience types.',
  'Lưu kế hoạch': 'Save plan',
  'Thông tin chung': 'General info',
  'Tên và mô tả kế hoạch': 'Plan name and description',
  'Tên kế hoạch': 'Plan name',
  'Mô tả': 'Description',
  'Điểm đến & thời gian': 'Destination & dates',
  'Số người & ngân sách': 'Group size & budget',
  'Ngân sách cho cả nhóm': 'Budget for the whole group',
  'Loại hình trải nghiệm': 'Experience categories',
  'Dùng để gợi ý địa điểm cho chuyến đi': 'Used to suggest places for the trip',
  'Ngày đi': 'Start date',
  'Ngày về': 'End date',
  'Chỉ sửa được kế hoạch ở trạng thái Bản nháp hoặc Đã lên kế hoạch.':
    'Only plans in Draft or Planned status can be edited.',
  'Kế hoạch đã có lịch trình nên không đổi được điểm đến, ngày đi và ngày về. Các thông tin khác vẫn sửa được.':
    'This plan already has an itinerary, so destination and dates cannot be changed. Other details can still be edited.',
  'Bỏ chọn': 'Deselect',
  'Hiện chưa có danh mục trải nghiệm.': 'No experience categories available yet.',
  'Chọn điểm đến': 'Select destination',
  'Tìm tỉnh/thành': 'Search province/city',
  'Nhập ngân sách': 'Enter budget',
  'Không có tỉnh/thành phù hợp.': 'No matching province/city.',
  'Tổng ngân sách cho cả chuyến đi · tối đa 1 tỷ': 'Total budget for the trip · up to 1B VND',
  'Đang xác nhận kế hoạch chuyến đi': 'Confirming trip plan',
  'Đã xác nhận kế hoạch được lưu': 'Trip plan confirmed',
  'Đang đọc sở thích trải nghiệm của bạn': 'Reading your travel preferences',
  'Đã tải sở thích trải nghiệm': 'Travel preferences loaded',
  'SmartTravel đang tìm và xếp hạng địa điểm phù hợp':
    'SmartTravel is finding and ranking matching places',
  'SmartTravel đã xếp hạng các địa điểm': 'SmartTravel has ranked the places',
  'Đang chuẩn bị màn hình lựa chọn địa điểm': 'Preparing place selection screen',
  'Sẵn sàng để bạn chọn địa điểm': 'Ready for you to select places',
  'Quay lại trang chuyến đi?': 'Return to trips page?',
  'Kế hoạch đã được lưu. Quay lại sẽ không xóa kế hoạch này.':
    'Your plan is saved. Going back will not delete it.',
  'Chưa thể chuẩn bị danh sách địa điểm': 'Could not prepare place list',
  'Địa điểm cho chuyến đi đã sẵn sàng!': 'Places for your trip are ready!',
  'Đang chuẩn bị hành trình hoàn hảo...': 'Preparing your ideal journey...',
  'Đang xác nhận thông tin chuyến đi đã lưu trên hệ thống.':
    'Verifying your saved trip details.',
  'Đang chuẩn bị...': 'Preparing...',
  'Quay lại chuyến đi': 'Back to trips',
  'Hành trình cá nhân hóa': 'Personalized journey',
  'Đang tổng hợp thông tin địa điểm': 'Gathering place details',
  'Địa điểm du lịch': 'Travel destination',
  'Gợi ý': 'Suggestions',
  'Đã chọn · Bỏ chọn': 'Selected · Deselect',
  'Thêm vào kế hoạch': 'Add to plan',
  'Chưa có đánh giá': 'No reviews yet',
  'Địa điểm cho chuyến đi': 'Places for this trip',
  'SmartTravel tạm thời không khả dụng; hệ thống dùng loại hình và ngân sách để xếp hạng.':
    'AI ranking is temporarily unavailable; places are ranked by category and budget.',
  'Địa điểm được xếp hạng theo mức độ phù hợp với sở thích, loại hình và ngân sách của bạn.':
    'Places are ranked by your preferences, categories, and budget.',
  'Ẩn bản đồ': 'Hide map',
  'Chọn địa điểm để tiếp tục': 'Select places to continue',
  'Chưa có địa điểm phù hợp': 'No matching places yet',
  'SmartTravel chưa tìm thấy địa điểm khớp điểm đến và danh mục đã chọn. Bạn vẫn có thể mở danh sách địa điểm đã chọn ở nút bên trên.':
    'No places matched your destination and categories. You can still view your selected places above.',
  'Vì sao gợi ý?': 'Why recommended?',
  'Địa điểm gợi ý cho chuyến đi': 'Recommended places for this trip',
  'Địa điểm do doanh nghiệp đã được xác minh đăng ký. Không tính vào % phù hợp.':
    'Listed by a verified partner. Not included in match score.',
  'Ảnh': 'Photos',
  'Liên hệ': 'Contact',
  'Không tải được địa điểm.': 'Could not load place.',
  'Đang cập nhật...': 'Updating...',
  'Đã chọn · Bỏ khỏi kế hoạch': 'Selected · Remove from plan',
  'Địa điểm này chưa có phần giới thiệu.': 'This place does not have a description yet.',
  'Giá': 'Price',
  'Đóng cửa': 'Closed',
  'Địa chỉ': 'Address',
  'Đang tải đánh giá…': 'Loading reviews...',
  'Khách Smart Travel': 'SmartTravel Guest',
  'Chưa có ảnh.': 'No photos yet.',
  'Chưa có đánh giá nào.': 'No reviews yet.',

  // Tài khoản, Auth, Đổi/Quên mật khẩu, Hồ sơ, Sở thích (Login, Register, ForgotPassword, ChangePassword, Welcome, EditProfile, Preferences)
  'Tối thiểu 8 ký tự': 'At least 8 characters',
  'Có ít nhất 1 chữ in hoa (A-Z)': 'At least 1 uppercase letter (A-Z)',
  'Có ít nhất 1 chữ thường (a-z)': 'At least 1 lowercase letter (a-z)',
  'Có ít nhất 1 số (0-9)': 'At least 1 number (0-9)',
  'Khác mật khẩu hiện tại': 'Different from current password',
  'Chưa nhập': 'Not entered',
  'Yếu': 'Weak',
  'Trung bình': 'Medium',
  'Khá mạnh': 'Strong',
  'Vui lòng nhập đầy đủ các trường mật khẩu.': 'Please fill in all password fields.',
  'Mật khẩu mới phải khác mật khẩu hiện tại.':
    'New password must be different from current password.',
  'Mật khẩu xác nhận chưa trùng khớp.': 'Confirmation password does not match.',
  'Về trang cá nhân': 'Back to profile',
  'Mật khẩu hiện tại': 'Current password',
  'Nhập mật khẩu hiện tại': 'Enter current password',
  'Mật khẩu mới': 'New password',
  'Tạo mật khẩu mới': 'Create new password',
  'Xác nhận mật khẩu mới': 'Confirm new password',
  'Nhập lại mật khẩu mới': 'Re-enter new password',
  'Mật khẩu xác nhận chưa trùng khớp': 'Confirmation password does not match',
  'Cập nhật mật khẩu': 'Update password',
  'Đã đổi mật khẩu': 'Password changed',
  'Bạn vẫn đang đăng nhập trên thiết bị này. Các thiết bị khác đã được đăng xuất — hãy dùng mật khẩu mới khi đăng nhập lại.':
    'You remain signed in on this device. Other devices have been signed out — use your new password to sign back in.',
  'Mật khẩu mới phải có tối thiểu 8 ký tự, bao gồm chữ hoa, chữ thường và số. Thêm ký tự đặc biệt để bảo vệ tài khoản tốt hơn.':
    'New password must be at least 8 characters with uppercase, lowercase, and a number. Add a symbol for stronger security.',
  'Thông tin': 'Details',
  'Xác thực email': 'Verify email',
  'Tạo tài khoản': 'Create account',
  'Nhập họ tên và email — chúng tôi sẽ gửi mã xác thực 6 số.':
    'Enter your full name and email — we will send a 6-digit verification code.',
  'Nhập mã 6 số trong email vừa nhận để xác nhận địa chỉ.':
    'Enter the 6-digit code from your email to confirm your address.',
  'Đặt mật khẩu': 'Set password',
  'Bước cuối: tạo mật khẩu để đăng nhập lần sau.':
    'Final step: create a password for future sign-ins.',
  'Họ tên phải có ít nhất 2 ký tự': 'Full name must be at least 2 characters',
  'Email không hợp lệ': 'Invalid email address',
  'Mật khẩu nhập lại chưa khớp': 'Passwords do not match',
  'Đăng nhập ngay': 'Sign in now',
  'Đăng ký tài khoản thành công! Hãy đăng nhập bằng mật khẩu vừa tạo.':
    'Account created! Sign in with your new password.',
  'Mã xác thực sẽ được gửi tới email này': 'A verification code will be sent to this email',
  'Gửi mã xác thực': 'Send verification code',
  'Tạo mật khẩu': 'Create password',
  'Nhập lại mật khẩu': 'Confirm password',
  'Đăng ký thành công!': 'Registration successful!',
  'hoặc': 'or',
  'lấy lại mật khẩu': 'reset password',
  'Mật khẩu khớp': 'Passwords match',
  'Xác thực': 'Verify',
  'Nhập email đã đăng ký — chúng tôi sẽ gửi mã 6 số để đặt lại mật khẩu.':
    'Enter your registered email — we will send a 6-digit code to reset your password.',
  'Nhập mã 6 số trong email vừa nhận.': 'Enter the 6-digit code from your email.',
  'Tạo mật khẩu mới. Các thiết bị đang đăng nhập sẽ được đăng xuất để an toàn.':
    'Create a new password. Other signed-in devices will be logged out for security.',
  'Vui lòng nhập email hợp lệ': 'Please enter a valid email',
  'Đã đặt lại mật khẩu. Hãy đăng nhập bằng mật khẩu mới.':
    'Password reset. Please sign in with your new password.',
  'Đặt lại mật khẩu': 'Reset password',
  'Nhớ ra mật khẩu?': 'Remember your password?',
  'Nếu email này đã đăng ký, mã sẽ được gửi tới hộp thư của bạn.':
    'If this email is registered, a code will be sent to your inbox.',
  'Nhập địa chỉ email hợp lệ': 'Enter a valid email address',
  'Vui lòng nhập mật khẩu': 'Please enter your password',
  'Chào mừng trở lại! Tiếp tục hành trình khám phá Việt Nam của bạn.':
    'Welcome back! Continue exploring Vietnam.',
  'Phiên đăng nhập đã hết hạn': 'Session expired',
  'Phiên làm việc đã hết hạn hoặc tài khoản vừa đăng xuất ở nơi khác. Vui lòng đăng nhập lại.':
    'Your session expired or was signed out elsewhere. Please sign in again.',
  'Ứng dụng di động dành cho du khách. Tài khoản đối tác vui lòng đăng nhập trên trang web SmartTravel.':
    'Mobile app is for travellers. Partner accounts please sign in on the SmartTravel website.',
  'Ghi nhớ đăng nhập': 'Remember me',
  'Khám phá điểm đến': 'Discover destinations',
  'Hàng trăm địa điểm có ảnh, giờ mở cửa, giá và bản đồ.':
    'Hundreds of places with photos, opening hours, prices, and maps.',
  'Gợi ý theo sở thích': 'Tailored recommendations',
  'AI chấm % phù hợp và giải thích vì sao gợi ý từng nơi.':
    'AI scores match percentage and explains why each place fits you.',
  'Lập lịch trình': 'Build itineraries',
  'Tự chia lịch theo ngày, chỉ đường và theo dõi chuyến đi.':
    'Auto-schedule by day, get directions, and track your trip.',
  'Lên kế hoạch du lịch Việt Nam dễ dàng hơn': 'Plan your Vietnam trip with ease',
  'Khám phá ngay, chưa cần tài khoản': 'Explore now, no account needed',
  'Đã gửi mã mới, vui lòng kiểm tra hộp thư (cả mục Spam / Quảng cáo).':
    'New code sent. Please check your inbox (and Spam/Promotions folder).',
  'Mã đã hết hạn, hãy gửi mã mới': 'Code expired, please request a new one',
  'Đang gửi…': 'Sending...',
  'Gửi lại mã': 'Resend code',
  'Đang đăng nhập với Google…': 'Signing in with Google...',
  'Mã 6 số đã được gửi tới': 'A 6-digit code was sent to',
  'Đổi email': 'Change email',
  'Họ tên phải có từ 2 đến 150 ký tự': 'Full name must be between 2 and 150 characters',
  'Số điện thoại không hợp lệ': 'Invalid phone number',
  'Ngày sinh phải ở trong quá khứ': 'Date of birth must be in the past',
  'Thay đổi ảnh đại diện': 'Change avatar',
  'Họ và tên *': 'Full name *',
  'Email dùng để đăng nhập, không đổi được': 'Login email cannot be changed',
  'Chọn ngày sinh': 'Select date of birth',
  'Xóa ngày sinh': 'Clear date of birth',
  'Ngày sinh': 'Date of birth',
  'Nhấn để thay đổi ảnh đại diện (lưu ngay)': 'Tap to change avatar (saves immediately)',
  'Gỡ ảnh đại diện': 'Remove avatar',
  'Yêu cầu đặc biệt': 'Special requirements',
  'Bạn có yêu cầu đặc biệt nào không? (Chọn nếu có)':
    'Do you have any special requirements? (Optional)',
  'Lưu sở thích': 'Save preferences',
  'Tiếp tục': 'Continue',
  'Hãy chọn ít nhất một mục hoặc bấm "Bỏ qua".':
    'Please select at least one option or tap "Skip".',
  'Đã lưu sở thích. SmartTravel sẽ gợi ý điểm đến và lịch trình phù hợp hơn với bạn.':
    'Preferences saved. SmartTravel will tailor destinations and itineraries better for you.',

  // Trang chủ, Khám phá, Chi tiết địa điểm, Đánh giá, Thời tiết, Yêu thích, Thông báo & Chung
  'Chia sẻ': 'Share',
  'Đang mở': 'Open now',
  'Chưa có mô tả cho địa điểm này.': 'No description available for this place yet.',
  'Thu gọn': 'Show less',
  'Xem thêm': 'Show more',
  'Giờ mở cửa hôm nay': "Today's opening hours",
  '(hôm nay)': '(today)',
  'Thời tiết hôm nay': "Today's weather",
  'Bảng giá tham khảo': 'Reference prices',
  'Chưa có thông tin giá.': 'No price information yet.',
  'Chưa cập nhật giờ mở cửa.': 'Opening hours not updated yet.',
  'Đăng nhập để viết đánh giá cho địa điểm này.': 'Sign in to write a review for this place.',
  'Chưa có đánh giá nào. Hãy là người đầu tiên!': 'No reviews yet. Be the first!',
  'Tiếp tục tự chuyển': 'Resume slideshow',
  'Dừng tự chuyển': 'Pause slideshow',
  'Đối tác trước': 'Previous partner',
  'Đối tác tiếp theo': 'Next partner',
  'Chưa có chuyến đi nào sắp tới': 'No upcoming trips yet',
  'Lưu và theo dõi chuyến đi của bạn': 'Save and track your trips',
  'Tạo một kế hoạch mới, SmartTravel sẽ gợi ý địa điểm và chia lịch trình giúp bạn.':
    'Create a new plan and SmartTravel will suggest places and build your itinerary.',
  'Đăng nhập để tạo kế hoạch, nhận gợi ý cá nhân hóa và xem lịch trình theo ngày.':
    'Sign in to create plans, get personalized suggestions, and view daily itineraries.',
  'Tạo chuyến đi': 'Create trip',
  'Chào mừng bạn! Trả lời vài câu hỏi để SmartTravel gợi ý đúng gu bạn.':
    'Welcome! Answer a few questions so SmartTravel can tailor recommendations for you.',
  'Chuyển sang Tiếng Việt': 'Switch to Vietnamese',
  'Đăng nhập để nhận thông báo': 'Sign in to receive notifications',
  'Lịch trình hoàn chỉnh chỉ với 3 bước': 'A complete itinerary in just 3 steps',
  'Mới cập nhật': 'Recently updated',
  'Nhiều đánh giá': 'Most reviewed',
  'Xóa tỉnh đã chọn': 'Clear selected province',
  'Không tìm thấy tỉnh/thành phù hợp trong danh sách của hệ thống.':
    'No matching province/city found.',
  'Sắp xếp': 'Sort',
  'Đánh giá tối thiểu': 'Minimum rating',
  'Lọc đánh giá trên các địa điểm đã tải.': 'Filter ratings on loaded places.',
  'Chuyến đi của bạn': 'Your trips',
  'Đăng nhập để tạo kế hoạch, nhận gợi ý AI và theo dõi lịch trình.':
    'Sign in to create plans, get AI suggestions, and track itineraries.',
  'Xóa kế hoạch': 'Delete plan',
  'Xóa': 'Delete',
  'Chưa đặt ngân sách': 'No budget set',
  'Tạo kế hoạch đầu tiên, SmartTravel sẽ gợi ý địa điểm phù hợp cho bạn.':
    'Create your first plan and SmartTravel will suggest matching places.',
  'Mới lưu gần đây': 'Recently saved',
  'Tên A - Z': 'Name A - Z',
  'Bỏ yêu thích': 'Remove favorite',
  'Loại hình': 'Category',
  'Xem chi tiết': 'View details',
  'Thêm vào yêu thích': 'Add to favorites',
  'Cần cho phép truy cập thư viện ảnh để thêm ảnh.':
    'Photo library permission is required to add photos.',
  'Hãy chọn số sao cho địa điểm này.': 'Please select a star rating for this place.',
  'Chia sẻ trải nghiệm của bạn (không bắt buộc)': 'Share your experience (optional)',
  'Bỏ ảnh': 'Remove photo',
  'Gửi nhận xét': 'Submit review',
  'Đang kiểm tra quyền đánh giá…': 'Checking review eligibility...',
  'Đã gửi nhận xét': 'Review submitted',
  'Bạn đã ghé thăm địa điểm này trong chuyến đi của mình — hãy chia sẻ trải nghiệm nhé!':
    'You visited this place on your trip — feel free to share your experience!',
  'Bạn có thể viết đánh giá sau khi hoàn thành địa điểm này trong một chuyến đi. Mỗi lần đi được đánh giá một lần.':
    'You can write a review after visiting this place on a trip (one review per visit).',
  'Thêm ảnh': 'Add photo',
  'Đánh giá đã gửi không sửa hoặc xoá được.': 'Submitted reviews cannot be edited or deleted.',
  'Hãy chọn số sao đánh giá.': 'Please select a star rating.',
  'Cảm ơn bạn!': 'Thank you!',
  'Nhận xét (không bắt buộc)': 'Comment (optional)',
  'Chuyến đi của bạn thế nào?': 'How was your trip?',
  'Cảm ơn bạn đã đánh giá!': 'Thank you for your feedback!',
  'Nhận xét của bạn giúp chúng tôi cải thiện trải nghiệm chuyến đi.':
    'Your feedback helps us improve future trip experiences.',
  'Chuyến đi của bạn đã hoàn thành. Hãy chấm sao và chia sẻ cảm nhận của bạn.':
    'Your trip is complete. Rate it and share your experience.',
  'Hãy chọn lý do báo cáo.': 'Please select a report reason.',
  'Hãy ghi rõ lý do.': 'Please specify a reason.',
  'Gửi báo cáo': 'Submit report',
  'người dùng này': 'this user',
  'Ghi chú': 'Notes',
  'Mô tả vấn đề': 'Describe the issue',
  'Bạn cần cấp quyền vị trí để xem đường đi từ vị trí hiện tại.':
    'Location permission is required to get directions from your current location.',
  'Không lấy được vị trí GPS hiện tại. Vui lòng bật định vị và thử lại.':
    'Could not get current GPS location. Please enable location and try again.',
  'Bạn cần cấp quyền vị trí để bắt đầu dẫn đường.':
    'Location permission is required to start navigation.',
  'Không thể theo dõi GPS lúc này. Vui lòng thử lại.':
    'Could not track GPS right now. Please try again.',
  'Tắt giọng đọc chỉ đường': 'Mute voice directions',
  'Bật giọng đọc chỉ đường': 'Enable voice directions',
  'Chuyển sang bản đồ mặc định': 'Switch to default map',
  'Chuyển sang ảnh vệ tinh': 'Switch to satellite view',
  'Tìm cây xăng gần đây': 'Find nearby gas stations',
  'Xem các bước rẽ': 'View turn-by-turn steps',
  'Đóng chỉ đường': 'Close directions',
  'Đã hiển thị tuyến đường trên bản đồ Goong.': 'Route displayed on Goong Maps.',
  'Đang tải dự báo thời tiết...': 'Loading weather forecast...',
  'Không tải được dự báo thời tiết.': 'Could not load weather forecast.',
  'Chưa có dự báo thời tiết cho địa điểm này.':
    'No weather forecast available for this location.',
  'Dự báo 7 ngày tới': '7-day forecast',
  'Theo giờ': 'Hourly',
  'Chưa có dự báo cho ngày này.': 'No forecast available for this day.',
  'Đang hiển thị dữ liệu dự báo đã lưu trước đó.': 'Showing previously cached forecast data.',
  'Đang áp dụng...': 'Applying...',
  'Áp dụng': 'Apply',
  'Đề xuất điều chỉnh — bạn chọn, hệ thống không tự sửa lịch':
    'Suggested adjustment — you choose, the system will not auto-edit your schedule',
  'Đã áp dụng': 'Applied',
  'Cần cho phép truy cập thư viện ảnh để đổi ảnh đại diện.':
    'Photo library permission is required to change your avatar.',
  'Chỉ nhận ảnh JPG, PNG hoặc WEBP': 'Only JPG, PNG, or WEBP images are supported',
  'Ảnh tối đa 5MB': 'Image must be at most 5MB',
  'Đã đánh dấu tất cả thông báo là đã đọc': 'Marked all notifications as read',
  'Đánh dấu tất cả đã đọc': 'Mark all as read',
  'Bạn có chắc chắn muốn đăng xuất khỏi thiết bị này?':
    'Are you sure you want to sign out of this device?',
  'Đổi ảnh đại diện': 'Change avatar',
  'Ảnh trước': 'Previous photo',
  'Ảnh tiếp theo': 'Next photo',
  'Xóa từ khóa': 'Clear search',
  'Vị trí của bạn': 'Your location',
  'Quay bản đồ về hướng Bắc': 'Reset map to North',
  'Tháng trước': 'Previous month',
  'Tháng sau': 'Next month',
  'Ẩn mật khẩu': 'Hide password',
  'Hiện mật khẩu': 'Show password',
  'Đã chuyển sang Tiếng Việt': 'Switched to Vietnamese',
  'Đóng thông báo': 'Close announcement',
  'Đăng nhập để dùng tính năng này.': 'Sign in to use this feature.',
  'Lên đầu trang': 'Back to top',

  // Các tính năng vừa đồng bộ từ Web sang Mobile (đa tỉnh, tùy chọn gợi ý, yêu thích chọn nhiều, cảnh báo lịch trình)
  'Hãy đặt tên cho chuyến đi.': 'Please enter a trip name.',
  'Hãy chọn ít nhất một phương tiện.': 'Please select at least one transport mode.',
  'Đặt tên chuyến đi': 'Name your trip',
  'Tên chuyến đi': 'Trip name',
  'VD: Du lịch Đà Nẵng 4 ngày': 'e.g., Da Nang 4-day trip',
  'Có thể chọn nhiều tỉnh/thành': 'You can select multiple provinces/cities',
  'Thêm tỉnh/thành': 'Add province/city',
  'Không tải được tỉnh/thành': 'Could not load provinces/cities',
  'Phương tiện': 'Transport',
  'Có thể chọn nhiều phương tiện': 'You can select multiple transport modes',
  'Ăn uống': 'Dining',
  'Lựa chọn ăn chay được lấy mặc định từ hồ sơ sở thích':
    'Vegetarian option is prefilled from your preference profile',
  'Lựa chọn phong cách ăn uống': 'Choose your dining style',
  'Mọi phong cách': 'All styles',
  'Nghỉ ngơi': 'Accommodation',
  'Chọn loại lưu trú hoặc để trống để xem tất cả':
    'Choose lodging type or leave empty to view all',
  'Ưu tiên gợi ý': 'Suggestion priority',
  'Chọn tiêu chí dùng để xếp hạng địa điểm': 'Choose criteria for ranking places',
  'Ưu tiên độ phù hợp của địa điểm': 'Prioritize place match score',
  'Ưu tiên chi phí phù hợp ngân sách': 'Prioritize budget fit',
  'Xem gợi ý chuyến đi': 'View trip suggestions',
  'Tên đã khóa vì kế hoạch có lịch trình': 'Name is locked because the plan has an itinerary',
  'Điểm đến đã khóa — ngày đi/ngày về vẫn sửa được':
    'Destination is locked — start/end dates can still be edited',
  'Tỉnh/thành, ngày đi và ngày về': 'Provinces/cities, start and end dates',
  'Kế hoạch đã có lịch trình nên không đổi được tên và điểm đến. Ngày đi/ngày về vẫn sửa được, trừ khi rút ngắn mà cắt mất ngày đã có hoạt động — khi đó cần xóa hoạt động ở những ngày đó trước.':
    'This plan already has an itinerary, so name and destination cannot be changed. Dates can still be edited unless shortening removes days with activities — remove those activities first.',
  'Bỏ chọn địa điểm': 'Deselect place',
  'Chọn địa điểm để thêm vào chuyến đi': 'Select places to add to a trip',
  'Bấm vào ô tròn trên mỗi địa điểm để chọn, rồi thêm vào chuyến đi hoặc tạo chuyến đi mới từ đây.':
    'Tap the circle on each card to select places, then add them to an existing trip or create a new one.',
  'Thêm vào chuyến đi có sẵn': 'Add to existing trip',
  'Tạo kế hoạch mới': 'Create new plan',
  'Thêm vào chuyến đi nào?': 'Which trip would you like to add to?',
  'Bạn chưa có chuyến đi nào còn sửa được (Bản nháp/Đã lên kế hoạch).':
    'You have no editable trips (Draft/Planned) yet.',
  'Ô tô / Xe máy': 'Car / Motorbike',
  'Đang tối ưu lịch trình...': 'Optimizing itinerary...',
  'Chưa có khung giờ phù hợp': 'No suitable time slot yet',

  // Đồng bộ DiningStyle mới từ Web + HTTP, Google Sign-In, Báo cáo đánh giá, Sở thích & Màn chi tiết
  'Có thể chọn nhiều phong cách': 'You can select multiple styles',
  'Ẩm thực địa phương': 'Local cuisine',
  'Ẩm thực quốc tế': 'International cuisine',
  'Hải sản': 'Seafood',
  'Đồ ăn nhanh': 'Fast food',
  'Bánh ngọt': 'Pastries',
  'Không kết nối được máy chủ, vui lòng kiểm tra mạng và thử lại':
    'Could not reach the server. Please check your network and try again.',
  'Máy chủ phản hồi quá lâu, vui lòng thử lại':
    'Server response timed out. Please try again.',
  'Không thể xử lý yêu cầu, vui lòng thử lại':
    'Unable to process the request. Please try again.',
  'Spam / quảng cáo': 'Spam / advertising',
  'Rao vặt, chèn link, lặp đi lặp lại': 'Classifieds, spam links, or repetitive posts',
  'Ngôn từ xúc phạm, thù ghét': 'Offensive or hateful language',
  'Chửi bới, công kích cá nhân': 'Profanity or personal attacks',
  'Nội dung hoặc ảnh phản cảm': 'Inappropriate content or photos',
  'Bạo lực, khiêu dâm, gây sốc': 'Violence, explicit, or shocking content',
  'Sai sự thật / không liên quan': 'Misleading or irrelevant',
  'Nói về nơi khác, thông tin bịa đặt': 'About another place or fabricated information',
  'Đánh giá giả': 'Fake review',
  'Chưa từng đến, đối thủ chơi xấu, mua đánh giá':
    'Never visited, competitor sabotage, or paid review',
  'Lộ thông tin cá nhân': 'Privacy violation',
  'Số điện thoại, địa chỉ, ảnh người khác': "Another person's phone number, address, or photo",
  'Ghi rõ lý do bên dưới': 'Specify the reason below',
  'Đăng nhập để lưu địa điểm yêu thích': 'Sign in to save favorite places',
  'Đăng nhập Google chưa được cấu hình (thiếu EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID).':
    'Google Sign-In is not configured (missing EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID).',
  'Google không trả về thông tin đăng nhập, vui lòng thử lại.':
    'Google did not return sign-in credentials. Please try again.',
  'Đang mở đăng nhập Google, vui lòng chờ.': 'Opening Google Sign-In, please wait.',
  'Thiết bị chưa có Google Play Services nên không đăng nhập Google được.':
    'Google Play Services is unavailable on this device for Google Sign-In.',
  'Cấu hình Google chưa khớp với app (OAuth Client Android: package + SHA-1).':
    'Google OAuth configuration mismatch (Android OAuth Client package + SHA-1).',
  'Không đăng nhập được với Google, vui lòng thử lại.':
    'Could not sign in with Google. Please try again.',
  'Chưa tốt': 'Poor',
  'Bình thường': 'Okay',
  'Tuyệt vời': 'Excellent',
  'Dự báo thời tiết': 'Weather forecast',
  'Mặc định': 'Default',
  'Đang ghé tạm:': 'Detouring to:',
  'Điểm chính:': 'Main stop:',
  'Đang chờ tuyến đường mới': 'Waiting for new route',
  'Đi thẳng': 'Go straight',
  'Cặp đôi': 'Couple',
  '2 người lớn': '2 adults',
  'Gia đình': 'Family',
  'Có trẻ nhỏ': 'With kids',
  'Nhóm bạn': 'Friends',
  '3+ người': '3+ people',
  'Thư giãn': 'Relaxed',
  '2-3 điểm/ngày': '2-3 stops/day',
  'Thong thả tận hưởng, không hối hả, nhiều thời gian tự do cafe ngắm cảnh.':
    'Take it easy with unhurried sightseeing and relaxed cafe breaks.',
  'Cân bằng': 'Balanced',
  '3-4 điểm/ngày': '3-4 stops/day',
  'Hài hòa giữa nghỉ ngơi, ẩm thực và tham quan các địa danh tiêu biểu.':
    'A balanced mix of rest, local food, and key highlights.',
  'Khám phá tối đa': 'Packed',
  '5-6 điểm/ngày': '5-6 stops/day',
  'Trải nghiệm phong phú, tận dụng trọn vẹn từng khoảnh khắc trong ngày.':
    'Action-packed itinerary making the most of every hour.',
  'Bạn mong muốn điều gì từ chuyến đi này?': 'What do you hope to get from this trip?',
  'Chọn cảm xúc hoặc mục đích bạn hướng đến.': 'Choose the feeling or goal you are looking for.',
  'Thư giãn & chữa lành': 'Relaxation & healing',
  'Khám phá & phiêu lưu': 'Exploration & adventure',
  'Gắn kết người thân': 'Bonding with loved ones',
  'Vui chơi & giải trí': 'Fun & entertainment',
  'Tìm hiểu văn hóa': 'Cultural discovery',
  'Tạo kỷ niệm lãng mạn': 'Romantic memories',
  'Bạn thích du lịch theo phong cách nào?': 'What is your preferred travel style?',
  'Hãy chọn cách bạn thích tận hưởng hành trình.': 'Pick how you like to enjoy your journey.',
  'Yên tĩnh, nhẹ nhàng': 'Quiet & gentle',
  'Năng động, sôi nổi': 'Active & lively',
  'Tự do, ngẫu hứng': 'Free & spontaneous',
  'Có kế hoạch rõ ràng': 'Well-planned',
  'Thoải mái, tiện nghi': 'Comfortable & convenient',
  'Gần gũi địa phương': 'Close to locals',
  'Trải nghiệm nào khiến bạn hào hứng?': 'Which experiences excite you?',
  'Chọn những hoạt động mà bạn thực sự muốn thử.': 'Pick activities you really want to try.',
  'Khám phá thiên nhiên': 'Nature exploration',
  'Thưởng thức ẩm thực': 'Food tasting',
  'Chụp ảnh, check-in': 'Photography & check-in',
  'Hoạt động ngoài trời': 'Outdoor activities',
  'Nghệ thuật & văn hóa': 'Arts & culture',
  'Nghỉ dưỡng & chăm sóc': 'Spa & wellness',
  'Bạn muốn mang điều gì về sau chuyến đi?': 'What do you want to bring back?',
  'Điều khiến một chuyến đi trở nên đáng nhớ.': 'What makes a trip memorable for you.',
  'Những bức ảnh đẹp': 'Beautiful photos',
  'Câu chuyện & kiến thức': 'Stories & knowledge',
  'Trải nghiệm khó quên': 'Unforgettable experiences',
  'Kỷ niệm cùng mọi người': 'Shared memories',
  'Vé vào cửa': 'Entrance ticket',
  'Bữa ăn trung bình': 'Average meal',
  'Đồ uống trung bình': 'Average drink',
  'Đã hủy': 'Cancelled',
  'Đã kết thúc': 'Finished',
  'Về bản nháp': 'Move to draft',
  'Đưa kế hoạch về bản nháp?': 'Move this plan back to draft?',
  'Chốt kế hoạch': 'Confirm plan',
  'Chốt kế hoạch này? Sau khi chốt vẫn sửa được thông tin, nhưng không quay lại bản nháp được.':
    'Confirm this plan? You can still edit details, but cannot revert to draft.',
  'Bắt đầu chuyến đi': 'Start trip',
  'Bắt đầu chuyến đi? Khi chuyến đi đang diễn ra, bạn không sửa hoặc xóa kế hoạch được nữa.':
    'Start this trip? While in progress, you can no longer edit or delete the plan.',
  'Hoàn thành chuyến đi': 'Complete trip',
  'Đánh dấu chuyến đi đã hoàn thành? Không thể đổi trạng thái sau bước này.':
    'Mark this trip as completed? Status cannot be changed afterward.',
  'Hủy kế hoạch': 'Cancel plan',
  'Hủy kế hoạch này? Kế hoạch đã hủy không mở lại được, nhưng vẫn được lưu trong mục Đã kết thúc.':
    'Cancel this plan? Cancelled plans cannot be reopened, but remain saved under Finished.',
  'Chưa rõ': 'Unknown',
  'Ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số':
    'At least 8 characters with uppercase, lowercase, and a number',
  'Ít nhất 8 ký tự': 'At least 8 characters',
  'Có chữ hoa': 'Uppercase letter',
  'Có chữ thường': 'Lowercase letter',
  'Có chữ số': 'Number',
  'Đang chuẩn bị danh sách địa điểm phù hợp với sở thích của bạn tại':
    'Preparing places matching your preferences in',
  'Bạn có thể thêm hoặc bỏ địa điểm.': 'You can add or remove places.',
  'Lịch trình được sắp xếp bằng thuật toán, không phải AI. Thời gian di chuyển là ước lượng.':
    'Itinerary is arranged algorithmically, not AI. Travel times are estimates.',
  'Di chuyển ước tính:': 'Estimated travel:',
  'Di chuyển ước tính ·': 'Estimated travel ·',
  'Hệ thống vẫn đang tiếp tục dò lại GPS.': 'Still scanning for GPS.',
  'Nhận xét': 'Comments',
  'địa điểm đã thêm vào kế hoạch': 'places added to plan',
  'Chưa nhân theo số người, chưa tính di chuyển và các chi phí khác.':
    'Not multiplied by group size; excludes transport and other costs.',
  'Backend sẽ tính chi phí dự kiến khi tạo lịch trình.':
    'The system will calculate estimated costs when building the itinerary.',
  'Khám phá Việt Nam theo cách thông minh nhất ✨':
    'Explore Vietnam the smartest way ✨',
  'Độ mạnh:': 'Strength:',
  'Xin chào,': 'Hello,',
  'ngày nữa': 'days left',
  'đánh giá': 'reviews',
  'hoạt động': 'activities',
  'loại hình': 'categories',
  'chưa đặt ngân sách': 'no budget set',
  'Chọn tuyến đường (': 'Choose route (',
  'Không tìm thấy địa điểm nào có tên “': 'No places found matching “',
  'Xem thêm kết quả (': 'View more results (',
  'Quản trị viên sẽ xem xét đánh giá của': 'Admins will review the rating by',
  '. Mỗi người chỉ báo cáo một đánh giá một lần.': '. Each person can only report a review once.',
  'Cảm ơn bạn đã chia sẻ trải nghiệm tại': 'Thank you for sharing your experience at',
  'Bạn thấy': 'How was',
  'thế nào?': '?',
  'Gửi lại mã sau': 'Resend code in',
  'đã được tạo. Hãy đăng nhập bằng mật khẩu vừa đặt.':
    'has been created. Please sign in with your new password.',
  'đánh giá)': 'reviews)',
  'điểm đã lưu)': 'saved places)',
  'Chi phí ngày:': 'Daily cost:',
  'Tổng chuyến đi:': 'Trip total:',
  '% ngân sách dự kiến': '% of estimated budget',
  'Đã hoàn thành ngày': 'Completed day',
  'Thêm địa điểm vào Ngày': 'Add place to Day',
  'điểm tiếp theo': 'next stops',
  'Tuyến chính:': 'Main route:',
  'điểm dừng': 'stops',
  'điểm ·': 'stops ·',
  '· giờ dự kiến': '· scheduled',
  'Bạn đã ở gần': 'You are near',
  '. Bấm “Đã đến” khi tham quan xong.': '. Tap "Arrived" when you finish visiting.',
  '% phù hợp': '% match',
  'Cần khoảng': 'Need about',
  'điểm · Có': 'places ·',
  'ứng viên · SmartTravel gợi ý': 'candidates · SmartTravel suggests',
  'địa điểm có tọa độ': 'places with coordinates',
  'Đối tác tại': 'Partners in',
  'Yêu thích của bạn tại': 'Your favorites in',
  'Các địa điểm bạn đã thả tim tại': 'Places you favorited in',
  ', kèm % phù hợp theo chuyến đi này.': ', with match score for this trip.',
  Xong: 'Done',
  'Tham quan': 'Sightseeing',
  'Trang trước': 'Previous page',
  'Trang sau': 'Next page',
  'Mọi tỉnh/thành': 'All provinces/cities',
  'Chỉ hiện yêu thích': 'Favorites only',
  'Ứng dụng SmartTravel Mobile chỉ dành cho tài khoản du khách.':
    'SmartTravel Mobile is for traveller accounts only.',
  'Tìm theo tên địa điểm': 'Search by place name',
  'Bạn có thể mở danh sách để chọn địa điểm.': 'You can open the list to pick places.',
  'SmartTravel đang chuẩn bị danh sách địa điểm cho chuyến đi.':
    'SmartTravel is preparing places for your trip.',
  'Xem địa điểm gợi ý': 'View suggested places',
  'Tối đa 20 người': 'Up to 20 people',
  'Bạn chưa thiết lập sở thích. Thiết lập để nhận gợi ý phù hợp hơn.':
    'You have not set preferences yet. Set them up for better recommendations.',
  'SmartTravel tạm thời không khả dụng; hệ thống dùng loại hình, ngân sách và đánh giá để xếp hạng.':
    'SmartTravel AI is temporarily unavailable; places are ranked by category, budget, and ratings.',
  'Địa điểm được xếp hạng theo mức độ phù hợp với sở thích, loại hình, ngân sách và đánh giá của địa điểm.':
    'Places are ranked by match with your preferences, categories, budget, and ratings.',
};

function translateDurationViToEn(text: string): string {
  return text
    .replace(/(\d+)\s+giờ\s+(\d+)\s+phút/g, '$1 hr $2 min')
    .replace(/(\d+)\s+giờ/g, '$1 hr')
    .replace(/(\d+)\s+phút/g, '$1 min')
    .replace(/\(([+-]?\d+)p\)/g, '($1 min)');
}

/** Dịch các chuỗi UI có số / biến động (vd. "Xin chào, Nam 👋", "Còn 4 ngày nữa", "2 người") */
export function translateViToEn(input: string): string {
  const trimmed = input.replace(/\s+/g, ' ').trim();
  if (!trimmed) return input;

  const exact = EXACT_VI_TO_EN[trimmed];
  if (exact) return exact;

  // Các mẫu câu động phổ biến
  let m: RegExpMatchArray | null;

  if ((m = trimmed.match(/^Xin chào,\s*(.+?)\s*👋$/))) {
    return `Hello, ${m[1] === 'bạn' ? 'there' : m[1]} 👋`;
  }
  if ((m = trimmed.match(/^(Thứ [2-7]|Chủ nhật)\s*\(hôm nay\)$/i))) {
    const dayEn = EXACT_VI_TO_EN[m[1]] ?? m[1];
    return `${dayEn} (today)`;
  }
  if ((m = trimmed.match(/^Còn\s+(\d+)\s+ngày nữa$/))) {
    return `${m[1]} days left`;
  }
  if ((m = trimmed.match(/^(\d+)\s+người$/))) {
    return `${m[1]} ${Number(m[1]) === 1 ? 'person' : 'people'}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+điểm$/))) {
    return `${m[1]} places`;
  }
  if ((m = trimmed.match(/^(\d+)\s+sắp tới$/))) {
    return `${m[1]} upcoming`;
  }
  if ((m = trimmed.match(/^(\d+)\s+loại hình$/))) {
    return `${m[1]} categories`;
  }
  if ((m = trimmed.match(/^(\d+)\s+chưa đọc$/))) {
    return `${m[1]} unread`;
  }
  if ((m = trimmed.match(/^(\d+)\s+đánh giá$/))) {
    return `${m[1]} reviews`;
  }
  if ((m = trimmed.match(/^·\s*(\d+)\s+đánh giá$/))) {
    return `· ${m[1]} reviews`;
  }
  if ((m = trimmed.match(/^(\d+)\s*\/\s*(\d+)\s+địa điểm$/))) {
    return `${m[1]} / ${m[2]} places`;
  }
  if ((m = trimmed.match(/^Địa điểm tại\s+(.+)$/))) {
    const p = m[1].trim();
    return `Places in ${EXACT_VI_TO_EN[p] ?? translatePlaceNameViToEn(p)}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+ngày$/))) {
    return `${m[1]} ${Number(m[1]) === 1 ? 'day' : 'days'}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+địa điểm$/))) {
    return `${m[1]} ${Number(m[1]) === 1 ? 'place' : 'places'}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+mới$/))) {
    return `${m[1]} new`;
  }
  if ((m = trimmed.match(/^(\d+(?:\.\d+)?)\s*\((\d+)\s+đánh giá\)$/))) {
    return `${m[1]} (${m[2]} reviews)`;
  }
  if ((m = trimmed.match(/^Tất cả\s+(.+)$/))) {
    const g = m[1].trim();
    return `All ${EXACT_VI_TO_EN[g] ?? translatePlaceNameViToEn(g)}`;
  }
  if ((m = trimmed.match(/^Tìm địa điểm ở\s+(.+)$/))) {
    return `Search places in ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^Xem chi tiết\s+(.+)$/))) {
    return `View details for ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^(.+?)\s*\(ghé tạm\)$/))) {
    return `${translatePlaceNameViToEn(m[1].trim())} (detour stop)`;
  }
  if ((m = trimmed.match(/^Đã tới\s*·\s*Tiếp tục đi\s+(.+)$/))) {
    return `Arrived · Continue to ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^Tuyến chính:\s*(.+)$/))) {
    return `Main route: ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^\(đến lúc\s+(.+?)\)$/))) {
    return `(ETA ${m[1]})`;
  }
  if ((m = trimmed.match(/^Còn\s+(.+)$/))) {
    return `${m[1]} left`;
  }
  if ((m = trimmed.match(/^Thông báo,\s*(\d+)\s+chưa đọc$/))) {
    return `Notifications, ${m[1]} unread`;
  }
  if ((m = trimmed.match(/^Mã hết hạn sau\s+(.+)$/))) {
    return `Code expires in ${m[1]}`;
  }
  if ((m = trimmed.match(/^Mật khẩu mới chưa đủ mạnh:\s*(.+?)\.?$/))) {
    return `New password is too weak: ${EXACT_VI_TO_EN[m[1].trim()] ?? m[1]}.`;
  }
  if ((m = trimmed.match(/^Không tải được\s+(.+?):\s*(.+)$/))) {
    const thingMap: Record<string, string> = {
      'địa điểm': 'places',
      'sở thích đã lưu': 'saved preferences',
      'tỉnh/thành': 'provinces/cities',
    };
    return `Could not load ${thingMap[m[1].trim()] ?? m[1].trim()}: ${m[2]}`;
  }
  if ((m = trimmed.match(/^Bỏ\s*[“"](.+?)[”"]\s*khỏi danh sách yêu thích\?$/))) {
    return `Remove "${translatePlaceNameViToEn(m[1])}" from favorites?`;
  }
  if ((m = trimmed.match(/^Bạn có chắc muốn bỏ\s*[“"](.+?)[”"]\s*khỏi kế hoạch\?$/))) {
    return `Are you sure you want to remove "${translatePlaceNameViToEn(m[1])}" from the plan?`;
  }
  if ((m = trimmed.match(/^Bỏ\s+(.+?)\s+khỏi kế hoạch$/))) {
    return `Remove ${translatePlaceNameViToEn(m[1])} from plan`;
  }
  if ((m = trimmed.match(/^Xóa kế hoạch\s*[“"](.+?)[”"]\?\s*Thao tác này không hoàn tác được\.$/))) {
    return `Delete plan "${translatePlaceNameViToEn(m[1])}"? This cannot be undone.`;
  }
  if ((m = trimmed.match(/^Đã xóa kế hoạch\s*[“"](.+?)[”"]\.$/))) {
    return `Deleted plan "${translatePlaceNameViToEn(m[1])}".`;
  }
  if ((m = trimmed.match(/^Đã chuyển\s*[“"](.+?)[”"]\s*sang\s+(.+?)\.\s*Xem trong mục Đã kết thúc\.$/))) {
    const status = EXACT_VI_TO_EN[m[2].trim()] ?? m[2].trim();
    return `Moved "${translatePlaceNameViToEn(m[1])}" to ${status}. View in Finished.`;
  }
  if ((m = trimmed.match(/^Đã chuyển\s*[“"](.+?)[”"]\s*sang\s+(.+?)\.?$/))) {
    const status = EXACT_VI_TO_EN[m[2].trim()] ?? m[2].trim();
    return `Moved "${translatePlaceNameViToEn(m[1])}" to ${status}.`;
  }
  if ((m = trimmed.match(/^Kế hoạch đang ở trạng thái\s*[“"](.+?)[”"]\s*nên không sửa được\.$/))) {
    const status = EXACT_VI_TO_EN[m[1].trim()] ?? m[1].trim();
    return `This plan is currently "${status}" and cannot be edited.`;
  }
  if ((m = trimmed.match(/^Xem\s+(\d+)\s+địa điểm gợi ý$/))) {
    return `View ${m[1]} suggested ${Number(m[1]) === 1 ? 'place' : 'places'}`;
  }
  if ((m = trimmed.match(/^Xem\s+(\d+)\s+địa điểm đã chọn$/))) {
    return `View ${m[1]} selected ${Number(m[1]) === 1 ? 'place' : 'places'}`;
  }
  if ((m = trimmed.match(/^(.+?)\s*—\s*Ngày\s+(\d+)$/))) {
    return `${translatePlaceNameViToEn(m[1].trim())} — Day ${m[2]}`;
  }
  if ((m = trimmed.match(/^Ngày tham quan:\s*(.+)$/))) {
    return `Visit date: ${m[1]}`;
  }
  if ((m = trimmed.match(/^Không tìm thấy ngày\s+(\d+)$/))) {
    return `Day ${m[1]} not found`;
  }
  if ((m = trimmed.match(/^Có\s+(\d+)\s+địa điểm chưa có giá\.$/))) {
    return `${m[1]} ${Number(m[1]) === 1 ? 'place has' : 'places have'} no reference price.`;
  }
  if ((m = trimmed.match(/^(.+?)\s*·\s*Xếp hạng\s*#(\d+)$/))) {
    const lbl = EXACT_VI_TO_EN[m[1].trim()] ?? m[1].trim();
    return `${lbl} · Rank #${m[2]}`;
  }
  if ((m = trimmed.match(/^(.+?)\s*•\s*(\d+)\s+ngày\s*•\s*(\d+)\s+người$/))) {
    return `${translatePlaceNameViToEn(m[1].trim())} • ${m[2]} ${Number(m[2]) === 1 ? 'day' : 'days'} • ${m[3]} ${Number(m[3]) === 1 ? 'person' : 'people'}`;
  }
  if ((m = trimmed.match(/^Lịch trình\s+(.+)$/))) {
    return `${translatePlaceNameViToEn(m[1].trim())} Itinerary`;
  }
  if ((m = trimmed.match(/^Du lịch\s+(.+?)\s+(\d+)\s+ngày$/i))) {
    return `${translatePlaceNameViToEn(m[1].trim())} ${m[2]}-day trip`;
  }
  if ((m = trimmed.match(/^Bắt đầu:\s*(.+)$/))) {
    return `Starts: ${m[1]}`;
  }
  if ((m = trimmed.match(/^Điểm đến:\s*(.+)$/))) {
    return `Destination: ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^Thời gian:\s*(.+)$/))) {
    return `Dates: ${m[1]}`;
  }
  if ((m = trimmed.match(/^Số người:\s*(.+)$/))) {
    return `Group size: ${m[1]}`;
  }
  if ((m = trimmed.match(/^Ngân sách:\s*(.+)$/))) {
    return `Budget: ${m[1]}`;
  }
  if ((m = trimmed.match(/^Hình thức đồng hành:\s*(.+)$/))) {
    const c = EXACT_VI_TO_EN[m[1].trim()] ?? m[1].trim();
    return `Travel companion: ${c}`;
  }
  if ((m = trimmed.match(/^Tiếp tục đi tới\s+(.+?)\.\s*(.+)$/))) {
    return `Continue to ${translatePlaceNameViToEn(m[1])}. ${m[2]}`;
  }
  if ((m = trimmed.match(/^Đã bỏ qua\s+(\d+)\s+địa điểm không thuộc\s+(.+?)\.?$/))) {
    return `Skipped ${m[1]} ${Number(m[1]) === 1 ? 'place' : 'places'} outside ${translatePlaceNameViToEn(m[2])}.`;
  }
  if (
    (m = trimmed.match(
      /^Đã tạo chuyến đi,\s*thêm được\s+(\d+)\/(\d+)\s+địa điểm yêu thích\s*\(phần còn lại khác tỉnh\/thành\)\.$/,
    ))
  ) {
    return `Created trip and added ${m[1]}/${m[2]} favorites (others were in a different province).`;
  }
  if (
    (m = trimmed.match(
      /^Không địa điểm nào thuộc\s+(.+?)\s*\(điểm đến của\s*"(.+?)"\)\s*nên không thêm được\.\s*Hãy chọn chuyến đi khác hoặc địa điểm khác\.$/,
    ))
  ) {
    return `No selected places belong to ${translatePlaceNameViToEn(m[1])} (destination of "${translatePlaceNameViToEn(m[2])}"), so none could be added. Choose another trip or other places.`;
  }
  if (
    (m = trimmed.match(
      /^Cần khoảng\s+(\d+)\s+điểm\s*·\s*Có\s+(\d+)\s+ứng viên\s*·\s*SmartTravel gợi ý\s+(\d+)\s+địa điểm$/,
    ))
  ) {
    return `Need about ${m[1]} places · ${m[2]} candidates · SmartTravel suggests ${m[3]} places`;
  }
  if ((m = trimmed.match(/^(\d+)\s+địa điểm có tọa độ$/))) {
    return `${m[1]} places with coordinates`;
  }
  if ((m = trimmed.match(/^Chia sẻ\s+(.+)$/))) {
    return `Share ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Thao tác với\s+(.+)$/))) {
    return `Actions for ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Địa điểm đã chọn của\s+(.+)$/))) {
    return `Selected places for ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Danh sách địa điểm cho\s+(.+)$/))) {
    return `Place list for ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Giảm\s+(.+)$/))) {
    const inner = m[1].trim();
    return `Decrease ${EXACT_VI_TO_EN[inner] ?? inner}`;
  }
  if ((m = trimmed.match(/^Tăng\s+(.+)$/))) {
    const inner = m[1].trim();
    return `Increase ${EXACT_VI_TO_EN[inner] ?? inner}`;
  }
  if ((m = trimmed.match(/^Bỏ\s+(.+)$/))) {
    return `Remove ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Dự báo thời tiết\s+(\d+)\s+ngày$/))) {
    return `${m[1]}-day weather forecast`;
  }
  if ((m = trimmed.match(/^Chọn tuyến đường\s*\((\d+)\s+tuyến\)$/))) {
    return `Choose route (${m[1]} routes)`;
  }
  if ((m = trimmed.match(/^Tuyến\s+(\d+)$/))) {
    return `Route ${m[1]}`;
  }
  if ((m = trimmed.match(/^Ngày\s+(\d+)$/))) {
    return `Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Cách\s+(.+)$/))) {
    return `${m[1]} away`;
  }
  if ((m = trimmed.match(/^Từ\s+(.+)$/))) {
    return `From ${m[1]}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+phút trước$/))) {
    return `${m[1]} min ago`;
  }
  if ((m = trimmed.match(/^(\d+)\s+giờ trước$/))) {
    return `${m[1]} hr ago`;
  }
  if ((m = trimmed.match(/^(\d+)\s+ngày trước$/))) {
    return `${m[1]}d ago`;
  }
  if (trimmed === 'Vừa xong') {
    return 'Just now';
  }
  if ((m = trimmed.match(/^Xem thêm đánh giá\s*\((\d+)\)$/))) {
    return `Load more reviews (${m[1]})`;
  }
  if ((m = trimmed.match(/^Bắt đầu chuyến đi — Ngày\s+(\d+)$/))) {
    return `Start trip — Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Tiếp tục ngày\s+(\d+)$/i))) {
    return `Continue Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Đã hoàn thành ngày\s+(\d+)$/i))) {
    return `Completed Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Thêm địa điểm vào Ngày\s+(\d+)$/i))) {
    return `Add place to Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Thêm địa điểm · Ngày\s+(\d+)$/i))) {
    return `Add place · Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Thêm vào Ngày\s+(\d+)$/i))) {
    return `Add to Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Yêu thích của bạn tại\s+(.+)$/))) {
    const p = m[1].trim();
    return `Your favorites in ${EXACT_VI_TO_EN[p] ?? translatePlaceNameViToEn(p)}`;
  }
  if ((m = trimmed.match(/^Đối tác tại\s+(.+)$/))) {
    const p = m[1].trim();
    return `Partners in ${EXACT_VI_TO_EN[p] ?? translatePlaceNameViToEn(p)}`;
  }
  if (
    (m = trimmed.match(
      /^Các địa điểm bạn đã thả tim tại\s+(.+?),\s*kèm % phù hợp theo chuyến đi này\.?$/,
    ))
  ) {
    const p = m[1].trim();
    return `Places you favorited in ${EXACT_VI_TO_EN[p] ?? translatePlaceNameViToEn(p)}, with match score for this trip.`;
  }
  if ((m = trimmed.match(/^Tìm địa điểm tại\s+(.+?)\.{3}$/))) {
    const p = m[1].trim();
    return `Search places in ${EXACT_VI_TO_EN[p] ?? translatePlaceNameViToEn(p)}...`;
  }
  if (
    (m = trimmed.match(/^(Tất cả|Đang diễn ra|Đã lên kế hoạch|Bản nháp|Đã kết thúc)\s*\((\d+)\)$/))
  ) {
    const label = EXACT_VI_TO_EN[m[1]] ?? m[1];
    return `${label} (${m[2]})`;
  }
  if ((m = trimmed.match(/^Bắt đầu Ngày\s+(\d+)\s+sớm\?$/i))) {
    return `Start Day ${m[1]} early?`;
  }
  if ((m = trimmed.match(/^Sang Ngày\s+(\d+)$/i))) {
    return `Go to Day ${m[1]}`;
  }
  if (
    (m = trimmed.match(
      /^Tiến độ đã lưu thành công\.\s*Bạn có thể chuyển sang Ngày\s+(\d+)\s+ngay bây giờ\.$/,
    ))
  ) {
    return `Progress saved. You can move on to Day ${m[1]} now.`;
  }
  if (
    (m = trimmed.match(
      /^Chuyến đi dự kiến khởi hành vào\s+(.+?)\.\s*Nếu bắt đầu ngay hôm nay\s*\((.+?)\),\s*toàn bộ lịch trình sẽ tự cập nhật sang\s+(.+?)\s*[–-]\s*(.+?)\s+để đồng bộ dự báo thời tiết\.$/,
    ))
  ) {
    return `This trip is scheduled to start on ${m[1]}. Starting today (${m[2]}) will automatically shift the entire itinerary to ${m[3]} – ${m[4]} to sync the weather forecast.`;
  }
  if (
    (m = trimmed.match(
      /^Ngày\s+(\d+)\s+dự kiến vào\s+(.+?)\.\s*Bạn có chắc muốn bắt đầu sớm ngay hôm nay không\?$/,
    ))
  ) {
    return `Day ${m[1]} is scheduled for ${m[2]}. Are you sure you want to start it early today?`;
  }
  if ((m = trimmed.match(/^Bạn cần hoàn thành Ngày\s+(\d+)\s+trước\.?$/))) {
    return `Please complete Day ${m[1]} first.`;
  }
  if ((m = trimmed.match(/^Hãy hoàn thành Ngày\s+(\d+)\s+trước\.?$/))) {
    return `Please complete Day ${m[1]} first.`;
  }
  if ((m = trimmed.match(/^Ngày\s+(\d+)\s+đang thực hiện\.\s*Hãy hoàn thành ngày đó trước\.?$/))) {
    return `Day ${m[1]} is currently in progress. Please complete it first.`;
  }
  if ((m = trimmed.match(/^Đang xem vị trí:\s*(.+?)\s*\(đi sau chặng hiện tại\)$/))) {
    return `Previewing location: ${translatePlaceNameViToEn(m[1])} (after current stop)`;
  }
  if ((m = trimmed.match(/^Đang xem vị trí:\s*(.+)$/))) {
    return `Previewing location: ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Đang xem chặng hiện tại:\s*(.+)$/))) {
    return `Viewing current stop: ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Đổi tuyến\s*\((\d+)\)$/))) {
    return `Routes (${m[1]})`;
  }
  if ((m = trimmed.match(/^Sau\s+(.+)$/))) {
    return `In ${m[1]}`;
  }
  if ((m = trimmed.match(/^(.+?)\s*·\s*giờ dự kiến$/))) {
    return `${m[1]} · scheduled`;
  }
  if ((m = trimmed.match(/^GPS đã bật\s*·\s*sai số khoảng\s+(\d+)\s*m$/))) {
    return `GPS active · accuracy ~${m[1]} m`;
  }
  if ((m = trimmed.match(/^GPS chưa chính xác\s*·\s*sai số khoảng\s+(\d+)\s*m$/))) {
    return `Low GPS accuracy · ~${m[1]} m`;
  }
  if ((m = trimmed.match(/^Đang tìm vị trí chính xác\s*\(hiện sai số khoảng\s+(\d+)\s*m\)\.{3}$/))) {
    return `Acquiring accurate location (currently ~${m[1]} m)...`;
  }
  if ((m = trimmed.match(/^Đã hoàn thành:\s*(.+)$/))) {
    return `Completed: ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Đã bỏ qua:\s*(.+)$/))) {
    return `Skipped: ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Đang ghé tạm:\s*(.+)$/))) {
    return `Detouring to: ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Hoàn thành Ngày\s+(\d+)\?$/))) {
    return `Complete Day ${m[1]}?`;
  }
  if ((m = trimmed.match(/^Hoàn thành Ngày\s+(\d+)$/))) {
    return `Complete Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Đã hoàn thành Ngày\s+(\d+)$/))) {
    return `Completed Day ${m[1]}`;
  }
  if ((m = trimmed.match(/^Đã bắt đầu Ngày\s+(\d+)\.\s*Đang lấy vị trí GPS\.{3}$/))) {
    return `Started Day ${m[1]}. Getting GPS location...`;
  }
  if ((m = trimmed.match(/^Bỏ qua\s*[“"](.+?)[”"]\s*và chuyển tới địa điểm tiếp theo\?$/))) {
    return `Skip "${translatePlaceNameViToEn(m[1])}" and move to the next stop?`;
  }
  if ((m = trimmed.match(/^·\s*Đến lúc\s+(.+)$/))) {
    return `· ETA ${m[1]}`;
  }
  if ((m = trimmed.match(/^Đã chọn\s+(\d+)\s+địa điểm$/))) {
    return `Selected ${m[1]} ${Number(m[1]) === 1 ? 'place' : 'places'}`;
  }
  if ((m = trimmed.match(/^Đã tạo chuyến đi và thêm\s+(\d+)\s+địa điểm yêu thích\.$/))) {
    return `Created trip and added ${m[1]} favorite ${Number(m[1]) === 1 ? 'place' : 'places'}.`;
  }
  if ((m = trimmed.match(/^Đã thêm\s+(\d+)\s+địa điểm vào chuyến đi\.$/))) {
    return `Added ${m[1]} ${Number(m[1]) === 1 ? 'place' : 'places'} to the trip.`;
  }
  if ((m = trimmed.match(/^Đã thêm\s+(\d+)\/(\d+)\s+địa điểm phù hợp\.$/))) {
    return `Added ${m[1]}/${m[2]} matching places.`;
  }
  if ((m = trimmed.match(/^Đang dẫn đường tới cây xăng\s+(.+)$/))) {
    return `Navigating to gas station ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Quay lại tuyến đi\s+(.+)$/))) {
    return `Back to route to ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Về tuyến đi\s+(.+)$/))) {
    return `Back to route to ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Tuyến tới\s+(.+)$/))) {
    return `Route to ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Đi tới\s+(.+)$/))) {
    return `Head to ${translatePlaceNameViToEn(m[1])}`;
  }
  if (
    trimmed.length <= 35 &&
    !/[.?!;,\n]/.test(trimmed) &&
    /^(?:(?:khoảng|tầm|~)\s*)?[\d\s\-–~+()·]*(?:\d+\s+(?:giờ|phút)|\([+-]?\d+p\))[\d\s\-–~+()·]*(?:\d+\s+(?:giờ|phút)|\([+-]?\d+p\))?$/i.test(
      trimmed,
    )
  ) {
    return translateDurationViToEn(trimmed);
  }
  if (/^Giá trung bình một bữa ăn\s*[–-]\s*giá tham khảo$/i.test(trimmed)) {
    return 'Average meal price – reference price';
  }
  if (/^Giá phòng mỗi đêm\s*[–-]\s*giá tham khảo$/i.test(trimmed)) {
    return 'Room rate per night – reference price';
  }
  if (/^Giá vé vào cổng\s*[–-]\s*giá tham khảo$/i.test(trimmed)) {
    return 'Entrance ticket – reference price';
  }
  if (/^Giá đồ uống trung bình\s*[–-]\s*giá tham khảo$/i.test(trimmed)) {
    return 'Average drink price – reference price';
  }
  if ((m = trimmed.match(/^Ngày\s+(\d+)\s*·\s*(.+)$/))) {
    const right = EXACT_VI_TO_EN[m[2].trim()] ?? translatePlaceNameViToEn(m[2].trim());
    return `Day ${m[1]} · ${right}`;
  }
  if ((m = trimmed.match(/^đến\s+(.+)$/))) {
    return `to ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^Khu vực trung tâm,\s*(.+)$/i))) {
    return `Central area, ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^Trung tâm thành phố,\s*(.+)$/i))) {
    return `City center, ${translatePlaceNameViToEn(m[1].trim())}`;
  }
  if ((m = trimmed.match(/^([^·]+?)\s*·\s*(.+)$/))) {
    const rawLeft = m[1].trim();
    const rawRight = m[2].trim();
    const left = EXACT_VI_TO_EN[rawLeft] ?? translatePlaceNameViToEn(rawLeft);
    const right = EXACT_VI_TO_EN[rawRight] ?? translatePlaceNameViToEn(rawRight);
    if (left !== rawLeft || right !== rawRight) return `${left} · ${right}`;
  }

  // Chuẩn hóa tên địa điểm / tên riêng ngắn; câu văn, mô tả & nhận xét trả về nguyên để autoTranslate dịch
  return tryTranslatePlaceNameViToEn(input) ?? input;
}
