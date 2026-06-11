import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'
import { useOrgWithdrawalConfirmPage } from '@/features/myinfo/hook/useOrgWithdrawalConfirmPage'

/**
 * 조직 탈퇴 신청 확인 페이지 컴포넌트
 */
export const OrgWithdrawalConfirmPage = () => {
  const { notices, isAgreed, handleAgreementChange, handleSubmit } = useOrgWithdrawalConfirmPage()

  return (
    <div className="flex flex-col h-[100vh]">
      <div className="flex-1 p-24 max-w-[44rem] mx-auto space-y-40 pb-60">
        {/* 헤딩 */}
        <div className="space-y-4">
          <h2 className="text-m-4 mb-4">조직 탈퇴 신청 유의사항</h2>
          <p className="text-m-8 text-gray-2">
            조직 탈퇴 시 아래 유의사항을 확인 후 동의해 주셔야 탈퇴 신청이 접수됩니다.
          </p>
        </div>

        {/* 유의사항 목록 */}
        <div className="space-y-16">
          {notices.map((notice) => (
            <div
              key={notice.number}
              className="bg-muted rounded-[1.6rem] p-24 flex flex-col gap-8"
            >
              {/* 번호 아이콘 */}
              <div className="flex items-center gap-8">
                <div className="w-26 h-26 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                  <span className="text-m-6 text-white">{notice.number}</span>
                </div>
                <h3 className="text-m-6">{notice.title}</h3>
              </div>
              {/* 내용 */}
              <div className="text-m-8 text-gray-2">
                {notice.description}
              </div>
            </div>
          ))}
        </div>

        {/* 동의 체크박스 */}
        <Checkbox
          checked={isAgreed}
          onChange={(e) => handleAgreementChange(e.target.checked)}
          label="유의사항을 모두 확인하였으며 동의합니다."
        />
      </div>

      {/* 하단 버튼 */}
      <div className="sticky bottom-0 safe-area-bottom">
        <Button
          variant="default"
          size="lg"
          className="w-full rounded-none"
          disabled={!isAgreed}
          onClick={handleSubmit}
        >
          조직 탈퇴 신청하기
        </Button>
      </div>
    </div>
  )
}

OrgWithdrawalConfirmPage.displayName = "OrgWithdrawalConfirmPage"
