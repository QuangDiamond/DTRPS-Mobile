import { translatePlaceNameViToEn } from './placeNameEn';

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
    return `Places in ${m[1]}`;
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
    return `Your favorites in ${EXACT_VI_TO_EN[m[1].trim()] ?? m[1]}`;
  }
  if ((m = trimmed.match(/^Đối tác tại\s+(.+)$/))) {
    return `Partners in ${EXACT_VI_TO_EN[m[1].trim()] ?? m[1]}`;
  }
  if (
    (m = trimmed.match(
      /^Các địa điểm bạn đã thả tim tại\s+(.+?),\s*kèm % phù hợp theo chuyến đi này\.?$/,
    ))
  ) {
    return `Places you favorited in ${EXACT_VI_TO_EN[m[1].trim()] ?? m[1]}, with match score for this trip.`;
  }
  if ((m = trimmed.match(/^Tìm địa điểm tại\s+(.+?)\.{3}$/))) {
    return `Search places in ${EXACT_VI_TO_EN[m[1].trim()] ?? m[1]}...`;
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
  if (/(\d+\s+(?:giờ|phút)|\([+-]?\d+p\))/.test(trimmed)) {
    return translateDurationViToEn(trimmed);
  }
  if ((m = trimmed.match(/^Ngày\s+(\d+)\s*·\s*(.+)$/))) {
    const right = EXACT_VI_TO_EN[m[2].trim()] ?? translatePlaceNameViToEn(m[2].trim());
    return `Day ${m[1]} · ${right}`;
  }
  if ((m = trimmed.match(/^đến\s+(.+)$/))) {
    return `to ${translatePlaceNameViToEn(m[1])}`;
  }
  if ((m = trimmed.match(/^([^·]+?)\s*·\s*(.+)$/))) {
    const rawLeft = m[1].trim();
    const rawRight = m[2].trim();
    const left = EXACT_VI_TO_EN[rawLeft] ?? translatePlaceNameViToEn(rawLeft);
    const right = EXACT_VI_TO_EN[rawRight] ?? translatePlaceNameViToEn(rawRight);
    if (left !== rawLeft || right !== rawRight) return `${left} · ${right}`;
  }

  // Chuẩn hóa tên địa điểm tiếng Việt sang tiếng Anh (3 lớp: ngoại lệ → đảo tiền tố → bỏ dấu)
  return translatePlaceNameViToEn(input);
}
