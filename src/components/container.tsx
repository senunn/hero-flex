
interface ContainerProps extends React.HTMLAttributes<HTMLDivElement>{
    FullMargin ?: boolean;
    LeftMargin ?: boolean;
    RightMargin ?: boolean
}

const Container = ({FullMargin, LeftMargin, RightMargin, ...rest}: ContainerProps) => {
  return (
    <div className={`${FullMargin ? "mx-32 max-lg:mx-32 max-sm:mx-8 max-md:mx-16" : ""} ${LeftMargin ? "ml-32 max-lg:ml-32 max-sm:ml-8 max-md:ml-16" : ""} ${RightMargin ? "mr-32 max-lg:mr-32 max-sm:mr-8 max-md:mr-16" : ""}  ${rest.className ?? ""}`}>
        {rest.children}
    </div>
  )
}
export default Container