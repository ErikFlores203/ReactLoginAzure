import {Lazy} from 'react'
import { Outlet } from 'react-router-dom'
//Render routes
const AuthLogin = Loadable(Lazy(()=>import('')))
const AuthRegister = Loadable(Lazy(()=>import('')))


const AuthRoutes = {

}