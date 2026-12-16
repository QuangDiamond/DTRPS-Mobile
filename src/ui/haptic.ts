import { Platform, Vibration } from 'react-native';

/**
 * Tiện ích rung phản hồi xúc giác (Haptic Feedback) gọn nhẹ — dùng quyền VIBRATE sẵn có,
 * không cần cài thêm thư viện native hay build lại APK.
 */

/** Rung cực nhẹ (~10ms) khi thả tim, chấm sao, chuyển tab hoặc thêm điểm vào chuyến đi */
export function hapticLight() {
  if (Platform.OS === 'web') return;
  try {
    Vibration.vibrate(10);
  } catch {
    // Bỏ qua an toàn nếu thiết bị không hỗ trợ rung
  }
}

/** Rung nhịp đôi ăn mừng nhẹ khi hoàn thành ngày du lịch hoặc AI tạo xong gợi ý */
export function hapticSuccess() {
  if (Platform.OS === 'web') return;
  try {
    if (Platform.OS === 'android') {
      Vibration.vibrate([0, 14, 55, 18]);
    } else {
      Vibration.vibrate(18);
    }
  } catch {
    // Bỏ qua an toàn nếu thiết bị không hỗ trợ rung
  }
}

/** Rung báo lỗi nhẹ khi nhập sai biểu mẫu hoặc mã OTP */
export function hapticError() {
  if (Platform.OS === 'web') return;
  try {
    if (Platform.OS === 'android') {
      Vibration.vibrate([0, 20, 45, 20]);
    } else {
      Vibration.vibrate(20);
    }
  } catch {
    // Bỏ qua an toàn nếu thiết bị không hỗ trợ rung
  }
}
