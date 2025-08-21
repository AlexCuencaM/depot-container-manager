import type { SvgIconProps } from "@mui/material"

export type ListMenuItem = {
    icon?:React.ComponentType<SvgIconProps>,
    text:string,
    to?: string
}