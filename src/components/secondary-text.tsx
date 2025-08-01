import { type ReactNode } from 'react'

interface secondaryTextChildren extends React.HTMLAttributes<HTMLDivElement>{
    children: ReactNode
}

const SecondaryText = ({children, ...rest}:secondaryTextChildren) => {
  return (
    <p className={`text-lg text-gray-600 font-luxury max-md:text-base max-lg:text-center ${rest.className ?? ""}`}>{children}</p>
  )
}

export default SecondaryText