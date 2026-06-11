/**
 * Core 레이어
 * 
 * ## 플랫폼 독립 레이어
 * 이 폴더의 모든 코드는 플랫폼(Web/RN)에 독립적이어야 합니다.
 * 
 * ## 포함되는 것
 * - storage: localStorage → AsyncStorage 추상화
 * - navigation: window.location → React Navigation 추상화
 * - (미래) location: navigator.geolocation → RN Location 추상화
 * - (미래) notification: Web Push → RN Push 추상화
 * 
 * ## 포함되지 않는 것
 * - React 컴포넌트
 * - UI 로직
 * - hooks (React 의존)
 * 
 * ## RN 전환 전략
 * v1 (Capacitor) → v2 (RN) 전환 시:
 * 1. 이 폴더의 구현만 교체
 * 2. 나머지 앱 코드는 수정 불필요
 * 3. 인터페이스는 동일하게 유지
 */

export { storage, authStorage, type IStorage } from './storage'
