import { Button } from '@/shared/ui/button'
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { InvitationPopup } from '@/features/invitation/ui/InvitationPopup'

/**
 * 조직 선택 페이지 컴포넌트
 */
export const SelectOrgPage = () => {
  const joinOrg = [
    {
      id :'1',
      title : '삼성운용자산',
      group : '삼성보험설계부',
      badge:'대표관리자'
    },
    {
      id :'2',
      title : '삼성운용자산',
      group : '삼성보험설계부삼성보험설계부삼성보험설계삼성보험설계부삼성',
      badge:'일반'
    }
  ]
  const inviteOrg = [
    {
      id :'1',
      title : '삼성운용자산',
      group : '삼성보험설계부',
      badge:'대표관리자',
      date: '2025.12.03'
    },
    {
      id :'2',
      title : '삼성운용자산',
      group : '삼성보험설계부삼성보험설계부삼성보험설계삼성보험설계부삼성',
      badge:'일반',
      date: '2025.12.03'
    }
  ]

  const [inviteOpen, setInviteOpen] = useState(false)
  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case '관리자':
        return 'greenLight'
      case '대표관리자':
        return 'greenDeep'
      case '운영파트너':
        return 'blueLight'
      default:
        return 'default'
    }
  }
  
  return (    
      <div className="flex flex-col gap-32 px-24 pt-24 pb-60">
        <div className="flex flex-col gap-16">
          <div className="text-m-4">가입 조직</div>
          {joinOrg.map((item) => (
            <Card key={item.id} className="w-full p-18">
              <CardHeader>
                <CardTitle className="flex justify-between text-m-10 text-gray-2">
                  {item.title}
                  <Badge variant={getBadgeVariant(item.badge)}>{item.badge}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-m-4">
                  {item.group}
                </div>
                <Button
                  className="w-full mt-24"
                  variant="common"
                  type="button"
                  onClick={() => setInviteOpen(true)}
                >
                  바로가기
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex flex-col gap-16">
          <div className="text-m-4">초대된 조직</div>
          {inviteOrg.map((item) => (
            <Card key={item.id} className="w-full p-18">
              <CardHeader>
                <CardTitle className="flex justify-between text-m-10 text-gray-2">
                  {item.title}
                  <Badge variant={getBadgeVariant(item.badge)}>{item.badge}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-m-4">
                  {item.group}
                </div>
                <div className="flex gap-12 mt-16 text-m-10 text-gray-4">
                  <div>유효기간</div>
                  <div className="text-primary">{item.date}</div>
                </div>
                <div className="flex gap-8 mt-24">
                  <Button className="flex-1" variant="common">
                    초대 거절
                  </Button>
                  <Button className="flex-1" variant="secondary">
                    초대 수락
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          <div className="flex flex-col items-center gap-16 p-24 bg-disabled rounded-lg">
            <img src="/images/common/icon_empty_event.svg" alt="nodata"/>
            <div className="text-m-7 text-gray-4">초대 받은 조직이 없습니다.</div>
          </div>
          <div className="mt-8 text-body-4 text-gray-3 underline underline-offset-2 text-center">
            초대 받은 조직이 안 보여요.
          </div>
        </div>

        <InvitationPopup
          open={inviteOpen}
          onOpenChange={setInviteOpen}
          onConfirm={async () => {
          }}
        />
      </div>
  )
}

SelectOrgPage.displayName = "SelectOrgPage"
