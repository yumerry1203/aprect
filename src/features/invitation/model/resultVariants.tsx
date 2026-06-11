import type { ReactNode } from 'react'

/**
 * 결과 화면 Variant 타입
 */
export type ResultVariant = 'signup' | 'participation' | 'absence'

/**
 * Variant 콘텐츠 타입
 */

type VariantContent = {
  title: ReactNode
  buttonText: string
  buttonUrl: string
  image: string
  description?: ReactNode
  icon1?: string
  icon2?: string
  text1?:ReactNode
  text2?:ReactNode
}

export const RESULT_VARIANTS: Record<ResultVariant, VariantContent> = {
  signup:{
    title:(
      <>
        반가워요, <div className="inline text-primary">홍길동</div> 님<br />
        회원가입이 완료되었어요!
      </>
    ),
    buttonText:'시작하기',
    buttonUrl:'/',
    image:'/images/common/img_smile.svg',
    description:(
      <>
        초대받은 행사가 있다면<br />
        <div className="inline text-m-6">[행사] </div>에서 확인할 수 있어요.<br />
        필요한 안내를 차근차근 도와드릴게요.
      </>
    ),    
  },
  participation:{
    title:(
      <>
        참가 등록이 완료되었어요<br />
        행사에서 <div className="inline text-primary">곧 만나요!</div>
      </>
    ),
    buttonText:'확인',
    buttonUrl:'/home',
    image:'/images/common/img_applause.svg',
    icon1:'⏰',
    icon2:'🗓️',
    text1:(
      <>
        <div className="inline text-destructive">1월 1일(월) 23:59 </div>까지
        앱에서 참석 여부 변경 가능
      </>
    ),
    text2:(
      <>
        행사 일정, 변경 사항은
        앱에서 실시간 확인 가능
      </>
    ),
  },
  absence:{
    title:(
      <>
        불참 등록이 완료되었어요<br />
        다음에 <div className="inline text-primary">꼭 함께해요!</div>
      </>
    ),
    buttonText:'확인',
    buttonUrl:'/home',
    image:'/images/common/img_sad.svg',
    icon1:'⏰',
    icon2:'📢',
    text1:(
      <>
        <div className="inline text-destructive">1월 1일(월) 23:59 </div>&nbsp;까지<br />
        앱에서 참석 여부 변경 가능
      </>
    ),
    text2:(
      <>
        이후 공지사항은 별도<br />
        안내 예정
      </>
    ),
  }

}