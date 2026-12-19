import { NativeModules, Platform } from 'react-native';
import type { GoongRouteStep } from '../api/tripFlowApi';

export type NavVoiceLang = 'vi' | 'en';

interface VoiceGuidanceNative {
  speak?: (text: string) => void;
  speakWithLang?: (text: string, lang: string) => void;
  stop?: () => void;
}

const voiceModule = NativeModules.VoiceGuidance as VoiceGuidanceNative | undefined;

function stripDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

const NAV_PHRASE_RULES: [RegExp, string][] = [
  [/\bTiếp tục đi tới\b/gi, 'Continue to'],
  [/\bBạn đã đến đích\b/gi, 'You have arrived at your destination'],
  [/\bĐiểm đến ở bên phải\b/gi, 'Your destination is on the right'],
  [/\bĐiểm đến ở bên trái\b/gi, 'Your destination is on the left'],
  [/\bĐiểm đến ở phía trước\b/gi, 'Your destination is ahead'],
  [/\bTrong\s+(\d+(?:[.,]\d+)?)\s*(?:ki lô mét|km)\b/gi, 'In $1 kilometers'],
  [/\bTrong\s+(\d+)\s*(?:mét|m)\b/gi, 'In $1 meters'],
  [/\bCòn\s+(\d+(?:[.,]\d+)?)\s*(?:ki lô mét|km)\b/gi, '$1 kilometers remaining'],
  [/\bCòn\s+(\d+)\s*(?:mét|m)\b/gi, '$1 meters remaining'],
  [/\bRẽ ngoặt sang phải\b/gi, 'Make a sharp right'],
  [/\bRẽ ngoặt sang trái\b/gi, 'Make a sharp left'],
  [/\bChếch sang phải\b/gi, 'Keep right'],
  [/\bChếch sang trái\b/gi, 'Keep left'],
  [/\bĐi về bên phải\b/gi, 'Keep right'],
  [/\bĐi về bên trái\b/gi, 'Keep left'],
  [/\bRẽ phải\b/gi, 'Turn right'],
  [/\bRẽ trái\b/gi, 'Turn left'],
  [/\bQuay đầu\b/gi, 'Make a U-turn'],
  [/\bĐi thẳng\b/gi, 'Continue straight'],
  [/\bTiếp tục đi thẳng\b/gi, 'Continue straight'],
  [/\bTiếp tục trên\b/gi, 'Continue on'],
  [/\bTiếp tục theo\b/gi, 'Continue along'],
  [/\bĐi về hướng Đông Bắc\b/gi, 'Head northeast'],
  [/\bĐi về hướng Tây Bắc\b/gi, 'Head northwest'],
  [/\bĐi về hướng Đông Nam\b/gi, 'Head southeast'],
  [/\bĐi về hướng Tây Nam\b/gi, 'Head southwest'],
  [/\bĐi về hướng Bắc\b/gi, 'Head north'],
  [/\bĐi về hướng Nam\b/gi, 'Head south'],
  [/\bĐi về hướng Đông\b/gi, 'Head east'],
  [/\bĐi về hướng Tây\b/gi, 'Head west'],
  [/\bVào vòng xuyến\b/gi, 'Enter the roundabout'],
  [/\bTại vòng xuyến\b/gi, 'At the roundabout'],
  [/\bRa khỏi vòng xuyến\b/gi, 'Exit the roundabout'],
  [/\blối ra thứ\s*(\d+)\b/gi, 'take exit $1'],
  [/\btại ngã tư\b/gi, 'at the intersection'],
  [/\btại ngã ba\b/gi, 'at the junction'],
  [/\bvào đường\b/gi, 'onto'],
  [/\bvào phố\b/gi, 'onto'],
  [/\bvào\b/gi, 'onto'],
  [/\btrên đường\b/gi, 'on'],
  [/\btrên\b/gi, 'on'],
  [/\btheo hướng\b/gi, 'toward'],
  [/\bvề phía\b/gi, 'toward'],
  [/\bQuốc lộ\b/gi, 'National Highway'],
  [/\bCao tốc\b/gi, 'Expressway'],
  [/\bCầu vượt\b/gi, 'Overpass'],
  [/(\d+)\s*phẩy\s*(\d+)/gi, '$1.$2'],
];

/** Dịch nhanh câu chỉ đường Goong (tiếng Việt) sang tiếng Anh tự nhiên để đọc TTS */
export function translateNavSpeechToEn(text: string): string {
  let out = text.trim();
  if (!out) return '';
  for (const [pattern, replacement] of NAV_PHRASE_RULES) {
    out = out.replace(pattern, replacement);
  }
  return stripDiacritics(out).replace(/\s+/g, ' ').trim();
}

/** Đọc câu hướng dẫn song ngữ VI/EN (Android dùng TextToSpeech native, an toàn trên iOS/Web) */
export function speakNavigation(text: string, lang: NavVoiceLang = 'vi'): void {
  const spoken = lang === 'en' ? translateNavSpeechToEn(text) : text.trim();
  if (!spoken) return;
  if (Platform.OS === 'android') {
    try {
      if (voiceModule?.speakWithLang) {
        voiceModule.speakWithLang(spoken, lang);
      } else {
        voiceModule?.speak?.(spoken);
      }
    } catch {
      // Bỏ qua nếu bản build chưa có VoiceGuidanceModule
    }
  }
}

/** Dừng ngay giọng đọc hiện tại */
export function stopNavigationSpeech(): void {
  if (Platform.OS === 'android') {
    try {
      voiceModule?.stop?.();
    } catch {
      // Bỏ qua
    }
  }
}

/** Tạo câu đọc tự nhiên từ bước rẽ Goong theo ngôn ngữ VI hoặc EN */
export function buildStepSpeech(step: GoongRouteStep, lang: NavVoiceLang = 'vi'): string {
  const instruction = step.instruction.trim();
  if (!instruction) return '';
  if (lang === 'en') {
    const enInstr = translateNavSpeechToEn(instruction);
    if (step.distanceMeters >= 1000) {
      const km = (step.distanceMeters / 1000).toFixed(1);
      return `In ${km} kilometers, ${enInstr}`;
    }
    if (step.distanceMeters >= 30) {
      const rounded = Math.round(step.distanceMeters / 10) * 10;
      return `In ${rounded} meters, ${enInstr}`;
    }
    return enInstr;
  }
  if (step.distanceMeters >= 1000) {
    const km = (step.distanceMeters / 1000).toFixed(1).replace('.', ' phẩy ');
    return `Trong ${km} ki lô mét, ${instruction}`;
  }
  if (step.distanceMeters >= 30) {
    const rounded = Math.round(step.distanceMeters / 10) * 10;
    return `Trong ${rounded} mét, ${instruction}`;
  }
  return instruction;
}
