import { create } from 'zustand'

/**
 * 초대 인증 후 회원가입 플로우에 전달할 데이터
 */
export interface InviteData {
  email: string
  /** 초대자가 등록한 구성원 이름 (가입 시 수정 가능) */
  userName: string
}

interface SignupState {
  inviteEmail: string | null
  inviteUserName: string | null
  setInviteData: (data: InviteData) => void
  clearInviteData: () => void
}

export const useSignupStore = create<SignupState>((set) => ({
  inviteEmail: null,
  inviteUserName: null,
  setInviteData: (data) =>
    set({
      inviteEmail: data.email,
      inviteUserName: data.userName,
    }),
  clearInviteData: () =>
    set({ inviteEmail: null, inviteUserName: null }),
}))
