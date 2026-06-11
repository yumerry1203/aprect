interface FloatingButtonProps {
  show:boolean
  onClick: () => void
  label:string
  className?:string
}

export const FloatingAnchorButton = ({
  show,
  onClick,
  label,
  className,
}:FloatingButtonProps) => {
  if (!show) return null

  return (
    <button
      type="button"
      onClick={onClick}
      className={`sticky bottom-100 flex justify-between items-center mx-auto bg-white text-m-7 border border-gray-2 rounded-full px-24 py-14 shadow-lg cursor-pointer ${className}`}
      style={{ width: 'calc(100% - 48px)' }}
    >
      <div>{label}</div>
      <img src="/images/common/icon_arrow_down.svg" alt="아래 화살표" className="w-16" />
    </button>
  )
}