/**
 * Storage 추상화 레이어
 * 
 * ## 목적
 * 플랫폼 독립적인 저장소 인터페이스 제공
 * 
 * ## 버전별 구현
 * - v1 (Capacitor/WebView): localStorage 기반
 * - v2 (React Native): AsyncStorage/SecureStore로 교체
 */

/**
 * Storage 인터페이스
 * RN 전환 시 이 인터페이스를 구현하는 새 클래스를 만들면 됨
 */
export interface IStorage {
  getItem(key: string): Promise<string | null>
  setItem(key: string, value: string): Promise<void>
  removeItem(key: string): Promise<void>
  clear(): Promise<void>
}

/**
 * Web/Capacitor Storage 구현
 * localStorage 기반 (동기 API를 Promise로 래핑)
 */
class WebStorage implements IStorage {
  async getItem(key: string): Promise<string | null> {
    return localStorage.getItem(key)
  }

  async setItem(key: string, value: string): Promise<void> {
    localStorage.setItem(key, value)
  }

  async removeItem(key: string): Promise<void> {
    localStorage.removeItem(key)
  }

  async clear(): Promise<void> {
    localStorage.clear()
  }
}

/**
 * 현재 플랫폼의 Storage 인스턴스
 * v1: WebStorage
 * v2: RNStorage (AsyncStorage/SecureStore 기반)
 */
export const storage: IStorage = new WebStorage()

/**
 * Auth 토큰 전용 헬퍼
 */
export const authStorage = {
  getToken: async (): Promise<string | null> => {
    return await storage.getItem('auth-token')
  },
  
  setToken: async (token: string): Promise<void> => {
    await storage.setItem('auth-token', token)
  },
  
  getRefreshToken: async (): Promise<string | null> => {
    return await storage.getItem('refresh-token')
  },
  
  setRefreshToken: async (token: string): Promise<void> => {
    await storage.setItem('refresh-token', token)
  },
  
  clearAll: async (): Promise<void> => {
    await storage.removeItem('auth-token')
    await storage.removeItem('refresh-token')
  },
}
