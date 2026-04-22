import { useLocation, useNavigate, useParams } from "react-router-dom";

export function withHooks(Component){
    return props => <Component {...props} navigate={useNavigate()} params={useParams()} location={useLocation()} />
}