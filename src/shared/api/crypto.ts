/**
 * RSA 암호화 유틸리티 (Web 플랫폼 전용)
 * 
 * ⚠️ RN 전환 시 이 파일은 platform/web/crypto.ts로 이동하고,
 * platform/rn/crypto.ts를 별도로 구현해야 합니다.
 * 
 * @see react-native-rsa-native for RN implementation
 */
import JSEncrypt from 'jsencrypt'

/**
 * RSA 공개키 저장소 (메모리에만 저장)
 * ⚠️ LocalStorage에 저장하지 마세요!
 */
let cachedPublicKey: string | null = null

/**
 * RSA 공개키 설정
 * @param publicKey Base64 인코딩된 RSA 공개키
 */
export const setPublicKey = (publicKey: string): void => {
  cachedPublicKey = publicKey
}

/**
 * RSA 공개키 초기화 (로그아웃 시 호출)
 */
export const clearPublicKey = (): void => {
  cachedPublicKey = null
}

/**
 * 저장된 공개키 존재 여부 확인
 */
export const hasPublicKey = (): boolean => {
  return cachedPublicKey !== null
}

/**
 * RSA 공개키로 데이터 암호화
 * @param plainText 암호화할 평문
 * @returns Base64 인코딩된 암호문
 * @throws Error 공개키가 설정되지 않았거나 암호화 실패 시
 */
export const encryptWithPublicKey = (plainText: string): string => {
  if (!cachedPublicKey) {
    throw new Error('공개키가 설정되지 않았습니다. 먼저 공개키를 조회하세요.')
  }

  const encrypt = new JSEncrypt()

  try {
    // PEM 형식으로 변환
    // 공개키가 이미 PEM 형식인지 확인
    let pemKey: string
    if (cachedPublicKey.includes('BEGIN PUBLIC KEY')) {
      // 이미 PEM 형식
      pemKey = cachedPublicKey
    } else {
      // Base64만 있는 경우 PEM 형식으로 변환
      // 64자리마다 줄바꿈 추가
      const formattedKey = cachedPublicKey.match(/.{1,64}/g)?.join('\n') || cachedPublicKey
      pemKey = `-----BEGIN PUBLIC KEY-----\n${formattedKey}\n-----END PUBLIC KEY-----`
    }

    encrypt.setPublicKey(pemKey)

    const encrypted = encrypt.encrypt(plainText)

    if (!encrypted) {
      throw new Error('암호화에 실패했습니다.')
    }

    return encrypted
  } catch {
    throw new Error('암호화에 실패했습니다.')
  }
}

/**
 * 공개키 가져오기 (디버깅용)
 * ⚠️ 프로덕션에서는 사용하지 마세요
 */
export const getPublicKey = (): string | null => {
  return cachedPublicKey
}
