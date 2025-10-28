import {Link, type LinkProps} from "react-router";

export default function AppLogo(props: Omit<LinkProps, "to">) {
    return (
        <Link {...props} to="/">Telzz Limited</Link>
    )
}
